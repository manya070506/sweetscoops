/**
 * Neon Scoops Sound Synthesizer using Web Audio API
 */
class RetroAudioEngine {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.masterVolume = null;
    }

    // Lazy initialization on first user interaction
    init() {
        if (this.ctx) return;
        
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
            
            // Master gain node for volume control
            this.masterVolume = this.ctx.createGain();
            this.masterVolume.gain.setValueAtTime(this.muted ? 0 : 0.25, this.ctx.currentTime); // keep it comfortable
            this.masterVolume.connect(this.ctx.destination);
        } catch (e) {
            console.warn("Web Audio API not supported in this browser", e);
        }
    }

    resume() {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleMute() {
        this.muted = !this.muted;
        if (this.masterVolume && this.ctx) {
            this.masterVolume.gain.setValueAtTime(this.muted ? 0 : 0.25, this.ctx.currentTime);
        }
        return this.muted;
    }

    playSwap() {
        this.init();
        this.resume();
        if (this.muted || !this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'triangle';
        // Glide from 200Hz to 600Hz (cute bubble pop)
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.08);

        gainNode.gain.setValueAtTime(0.6, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

        osc.connect(gainNode);
        gainNode.connect(this.masterVolume);

        osc.start(now);
        osc.stop(now + 0.09);
    }

    playMatch(combo = 1) {
        this.init();
        this.resume();
        if (this.muted || !this.ctx) return;

        const now = this.ctx.currentTime;
        const baseFreq = 261.63 * (1 + (combo - 1) * 0.15); // C4 scaled up with combo level
        
        // Match chime: Play two notes in quick succession (arpeggio)
        const notes = [
            { freq: baseFreq, start: 0, duration: 0.12 },
            { freq: baseFreq * 1.5, start: 0.06, duration: 0.25 } // 5th above
        ];

        notes.forEach(note => {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(note.freq, now + note.start);
            osc.frequency.exponentialRampToValueAtTime(note.freq * 1.05, now + note.start + note.duration);

            gainNode.gain.setValueAtTime(0, now + note.start);
            gainNode.gain.linearRampToValueAtTime(0.5, now + note.start + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.01, now + note.start + note.duration);

            osc.connect(gainNode);
            gainNode.connect(this.masterVolume);

            osc.start(now + note.start);
            osc.stop(now + note.start + note.duration + 0.01);
        });
    }

    playNoMatch() {
        this.init();
        this.resume();
        if (this.muted || !this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'sawtooth';
        // Buzz down: 150Hz -> 80Hz (buzz error)
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.linearRampToValueAtTime(70, now + 0.15);

        gainNode.gain.setValueAtTime(0.4, now);
        gainNode.gain.linearRampToValueAtTime(0.01, now + 0.15);

        osc.connect(gainNode);
        gainNode.connect(this.masterVolume);

        osc.start(now);
        osc.stop(now + 0.16);
    }

    playClick() {
        this.init();
        this.resume();
        if (this.muted || !this.ctx) return;

        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gainNode = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.setValueAtTime(800, now + 0.01);

        gainNode.gain.setValueAtTime(0.3, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.03);

        osc.connect(gainNode);
        gainNode.connect(this.masterVolume);

        osc.start(now);
        osc.stop(now + 0.04);
    }

    playGameOver() {
        this.init();
        this.resume();
        if (this.muted || !this.ctx) return;

        const now = this.ctx.currentTime;
        // Ascending-descending space melody (sad retro sound)
        const root = 220; // A3
        const notes = [
            { freq: root * 1.5, offset: 0.0 }, // E4
            { freq: root * 1.25, offset: 0.1 }, // C#4
            { freq: root * 1.0, offset: 0.2 }, // A3
            { freq: root * 0.75, offset: 0.3 }  // E3
        ];

        notes.forEach(note => {
            const osc = this.ctx.createOscillator();
            const gainNode = this.ctx.createGain();

            osc.type = 'square';
            osc.frequency.setValueAtTime(note.freq, now + note.offset);

            gainNode.gain.setValueAtTime(0, now + note.offset);
            gainNode.gain.linearRampToValueAtTime(0.3, now + note.offset + 0.02);
            gainNode.gain.exponentialRampToValueAtTime(0.001, now + note.offset + 0.22);

            osc.connect(gainNode);
            gainNode.connect(this.masterVolume);

            osc.start(now + note.offset);
            osc.stop(now + note.offset + 0.25);
        });
    }
}

// Global audio handle
const gameAudio = new RetroAudioEngine();
// Listen for first interaction to unlock context
window.addEventListener('click', () => gameAudio.init(), { once: true });
window.addEventListener('touchstart', () => gameAudio.init(), { once: true });
