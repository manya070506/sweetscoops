/**
 * Neon Scoops Confetti & Text Particle Engine
 * Draws responsive animations on the overlay canvas.
 */
class ParticleEngine {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.texts = [];
        this.isActive = false;
        
        // Colors corresponding to icecream themes, plus bright gold/white accents
        this.accentColors = ['#ffd700', '#ffffff', '#ff00ff', '#00ffff'];

        this.init();
        window.addEventListener('resize', () => this.resize());
    }

    init() {
        this.resize();
    }

    resize() {
        if (!this.canvas) return;
        const rect = this.canvas.getBoundingClientRect();
        // Set internal resolution to match screen layout for crisp drawing
        this.canvas.width = rect.width * window.devicePixelRatio;
        this.canvas.height = rect.height * window.devicePixelRatio;
        this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    }

    startLoop() {
        if (this.isActive) return;
        this.isActive = true;
        this.loop();
    }

    loop() {
        if (!this.isActive) return;

        const rect = this.canvas.getBoundingClientRect();
        this.ctx.clearRect(0, 0, rect.width, rect.height);

        // Update and draw particles
        this.particles = this.particles.filter(p => {
            p.update();
            p.draw(this.ctx);
            return p.alpha > 0;
        });

        // Update and draw floating texts
        this.texts = this.texts.filter(t => {
            t.update();
            t.draw(this.ctx);
            return t.alpha > 0;
        });

        if (this.particles.length === 0 && this.texts.length === 0) {
            this.isActive = false;
        } else {
            requestAnimationFrame(() => this.loop());
        }
    }

    /**
     * Spawn a burst of confetti particles at a grid cell
     * @param {number} row - Grid row
     * @param {number} col - Grid column
     * @param {string} baseColor - Hex or HSL color of the matched icecream flavor
     */
    spawnConfetti(row, col, baseColor) {
        const rect = this.canvas.getBoundingClientRect();
        const cellWidth = rect.width / 6;
        const cellHeight = rect.height / 6;
        const startX = (col + 0.5) * cellWidth;
        const startY = (row + 0.5) * cellHeight;

        // Choose colors: blend flavor color with shiny accents
        const colors = [baseColor, baseColor, ...this.accentColors];
        const particleCount = 20 + Math.floor(Math.random() * 15);

        for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 7;
            const size = 4 + Math.random() * 6;
            const shape = Math.random() > 0.5 ? 'circle' : 'square';
            const color = colors[Math.floor(Math.random() * colors.length)];

            this.particles.push(new ConfettiParticle(
                startX,
                startY,
                Math.cos(angle) * speed,
                Math.sin(angle) * speed - (1 + Math.random() * 3), // bias upwards
                size,
                color,
                shape
            ));
        }

        this.startLoop();
    }

    /**
     * Spawn floating score/combo texts rising up from a cell
     * @param {number} row 
     * @param {number} col 
     * @param {string} text 
     * @param {string} color 
     */
    spawnFloatyText(row, col, text, color) {
        const rect = this.canvas.getBoundingClientRect();
        const cellWidth = rect.width / 6;
        const cellHeight = rect.height / 6;
        const startX = (col + 0.5) * cellWidth;
        const startY = (row + 0.5) * cellHeight;

        this.texts.push(new FloatingText(startX, startY, text, color));
        this.startLoop();
    }
}

class ConfettiParticle {
    constructor(x, y, vx, vy, size, color, shape) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.size = size;
        this.color = color;
        this.shape = shape;
        this.alpha = 1;
        this.decay = 0.015 + Math.random() * 0.015;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
        this.gravity = 0.15; // lower gravity for floaty arcade feel
        this.friction = 0.96; // air resistance
    }

    update() {
        this.vx *= this.friction;
        this.vy *= this.friction;
        this.vy += this.gravity;
        
        this.x += this.vx;
        this.y += this.vy;
        
        this.alpha -= this.decay;
        this.rotation += this.rotationSpeed;
    }

    draw(ctx) {
        if (this.alpha <= 0) return;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;

        // Draw shadow/glow
        ctx.shadowBlur = 4;
        ctx.shadowColor = this.color;

        if (this.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Square/rectangle
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        }

        ctx.restore();
    }
}

class FloatingText {
    constructor(x, y, text, color) {
        this.x = x;
        this.y = y;
        this.text = text;
        this.color = color;
        this.alpha = 1;
        this.vy = -0.8 - Math.random() * 0.8; // move upward
        this.decay = 0.015;
        this.scale = 1.0;
        this.targetScale = 1.25;
    }

    update() {
        this.y += this.vy;
        this.vy *= 0.98; // slow down rising
        this.alpha -= this.decay;
        if (this.scale < this.targetScale) {
            this.scale += 0.025;
        }
    }

    draw(ctx) {
        if (this.alpha <= 0) return;

        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.font = '800 16px "Outfit", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Glowing text shadow
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 3;

        ctx.translate(this.x, this.y);
        ctx.scale(this.scale, this.scale);

        // Stroke background then fill foreground
        ctx.strokeText(this.text, 0, 0);
        ctx.fillText(this.text, 0, 0);

        ctx.restore();
    }
}

// Global particle engine handle
let effectsEngine;
window.addEventListener('DOMContentLoaded', () => {
    effectsEngine = new ParticleEngine('game-canvas');
});
