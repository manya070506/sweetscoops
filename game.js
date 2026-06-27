/**
 * Neon Scoops Match-3 Game Engine
 */

//// Beautiful Realistic Vector SVGs for Ice Cream Objects
const TILE_SVGs = [
    // 0: Realistic Strawberry Cone
    `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="strawRealistic" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#fff5f6" />
                <stop offset="25%" stop-color="#ffb3c1" />
                <stop offset="70%" stop-color="#ff758f" />
                <stop offset="100%" stop-color="#c9184a" />
            </radialGradient>
            <linearGradient id="coneRealistic" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fae1cc" />
                <stop offset="45%" stop-color="#eec3a2" />
                <stop offset="85%" stop-color="#cf946d" />
                <stop offset="100%" stop-color="#a86842" />
            </linearGradient>
            <radialGradient id="cherryRealistic" cx="35%" cy="35%" r="60%">
                <stop offset="0%" stop-color="#ff6b6b" />
                <stop offset="60%" stop-color="#b81d1d" />
                <stop offset="100%" stop-color="#6e0505" />
            </radialGradient>
        </defs>
        <!-- Cone & Shadow -->
        <path d="M30,56 L50,94 L70,56 Z" fill="url(#coneRealistic)" stroke="#8c5839" stroke-width="1.2" stroke-linejoin="round" />
        <!-- Waffle Grids -->
        <path d="M34,56 L50,94 M38,56 L50,94 M42,56 L50,94 M46,56 L50,94 M50,56 L50,94 M54,56 L50,94 M58,56 L50,94 M62,56 L50,94 M66,56 L50,94" stroke="#a36b4b" stroke-width="0.8" opacity="0.6" />
        <path d="M30,56 Q50,65 70,56" fill="none" stroke="#8c5839" stroke-width="1.8" />
        <!-- Strawberry Soft Scoop Fold Layers -->
        <path d="M26,56 C20,56 22,46 30,46 C24,46 26,36 34,36 C28,36 32,25 42,25 C38,25 42,16 48,16 C55,16 59,25 55,25 C65,25 69,36 63,36 C71,36 73,46 67,46 C75,46 77,56 71,56 Z" fill="url(#strawRealistic)" stroke="#bd465e" stroke-width="0.8" />
        <!-- Swirl Folds & Shading Details -->
        <path d="M32,51 Q50,57 65,51" fill="none" stroke="#b02c46" stroke-width="1.5" opacity="0.35" />
        <path d="M35,42 Q50,47 62,42" fill="none" stroke="#b02c46" stroke-width="1.5" opacity="0.35" />
        <path d="M40,32 Q50,36 57,32" fill="none" stroke="#b02c46" stroke-width="1.2" opacity="0.35" />
        <!-- Highlights -->
        <path d="M42,24 C45,20 48,19 50,19 C52,19 55,20 58,24" fill="none" stroke="#ffffff" stroke-width="1.8" opacity="0.6" stroke-linecap="round" />
        <path d="M35,39 C40,34 56,34 61,39" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.4" stroke-linecap="round" />
        <!-- Cherry & Detailed Stem -->
        <circle cx="50" cy="12" r="5" fill="url(#cherryRealistic)" />
        <circle cx="48" cy="10" r="1.5" fill="#ffffff" opacity="0.8" />
        <path d="M50,8 Q54,1 59,2" fill="none" stroke="#5c443b" stroke-width="1.2" stroke-linecap="round" />
    </svg>`,

    // 1: Realistic Chocolate Scoop Cone
    `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="chocoRealistic" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#b09587" />
                <stop offset="30%" stop-color="#805e4d" />
                <stop offset="75%" stop-color="#54382b" />
                <stop offset="100%" stop-color="#331e15" />
            </radialGradient>
            <radialGradient id="vanillaRealistic" cx="40%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="50%" stop-color="#fdf4e2" />
                <stop offset="85%" stop-color="#ecd9b6" />
                <stop offset="100%" stop-color="#cfb993" />
            </radialGradient>
        </defs>
        <!-- Cone -->
        <path d="M32,58 L50,92 L68,58 Z" fill="url(#coneRealistic)" stroke="#8c5839" stroke-width="1" />
        <path d="M38,58 L50,92 M44,58 L50,92 M50,58 L50,92 M56,58 L50,92 M62,58 L50,92" stroke="#ebd2b9" stroke-width="0.8" opacity="0.6" />
        <!-- Bottom Scoop (Vanilla Cream) -->
        <path d="M28,52 C28,40 72,40 72,52 C72,58 64,60 50,60 C36,60 28,58 28,52 Z" fill="url(#vanillaRealistic)" stroke="#cfb993" stroke-width="0.5" />
        <!-- Top Scoop (Rich Chocolate) -->
        <circle cx="50" cy="35" r="16.5" fill="url(#chocoRealistic)" stroke="#331e15" stroke-width="0.5" />
        <!-- Highlights -->
        <ellipse cx="45" cy="30" rx="3" ry="1.5" fill="#ffffff" opacity="0.35" transform="rotate(-20, 45, 30)" />
        <!-- Drips -->
        <path d="M38,38 C38,45 42,48 44,48 C46,48 47,42 50,42 C53,42 54,46 56,46 C58,46 62,42 62,38 Z" fill="#54382b" />
        <circle cx="44" cy="49" r="1.5" fill="#54382b" />
        <!-- Sprinkle Flakes -->
        <path d="M42,26 L46,24" stroke="#ffb3b3" stroke-width="2.5" stroke-linecap="round" />
        <path d="M54,23 L58,26" stroke="#9dd1f0" stroke-width="2.5" stroke-linecap="round" />
        <path d="M49,31 L53,31" stroke="#eada7b" stroke-width="2.5" stroke-linecap="round" />
    </svg>`,

    // 2: Realistic Creamsicle Popsicle
    `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="orangeRealistic" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#fff8f5" />
                <stop offset="25%" stop-color="#ffcaa8" />
                <stop offset="70%" stop-color="#ff914d" />
                <stop offset="100%" stop-color="#e06216" />
            </linearGradient>
            <linearGradient id="stickWood" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#ebd2b9" />
                <stop offset="50%" stop-color="#fae2cd" />
                <stop offset="100%" stop-color="#cca785" />
            </linearGradient>
        </defs>
        <!-- Wooden Stick -->
        <rect x="46" y="66" width="8" height="22" rx="4" fill="url(#stickWood)" stroke="#ab8b6d" stroke-width="1" />
        <path d="M48,68 L48,84 M52,70 L52,80" stroke="#ab8b6d" stroke-width="0.5" opacity="0.5" />
        
        <!-- Popsicle Body with Bite Clip -->
        <g>
            <clipPath id="biteClip">
                <path d="M 28 14 L 56 14 A 8 8 0 0 0 64 22 A 8 8 0 0 0 72 24 L 72 66 L 28 66 Z" />
            </clipPath>
            <rect x="28" y="16" width="44" height="50" rx="14" fill="url(#orangeRealistic)" stroke="#e06216" stroke-width="1.5" clip-path="url(#biteClip)" />
            <!-- White Inner Cream Bite Detail -->
            <path d="M54,16 Q58,22 62,17 Q66,25 72,21" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.9" />
            <path d="M54,16 Q58,22 62,17 Q66,25 72,21" fill="none" stroke="#e06216" stroke-width="1.5" />
            
            <!-- Highlights & Glare -->
            <path d="M34,24 L34,58" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />
            <path d="M42,24 L42,56" stroke="#e06216" stroke-width="1" opacity="0.3" />
            <path d="M50,24 L50,56" stroke="#e06216" stroke-width="1" opacity="0.3" />
            <path d="M58,24 L58,56" stroke="#e06216" stroke-width="1" opacity="0.3" />
        </g>
    </svg>`,

    // 3: Realistic Mint Sundae Glass
    `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="mintRealistic" cx="40%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#f2faf5" />
                <stop offset="50%" stop-color="#b6e7bd" />
                <stop offset="85%" stop-color="#7abf83" />
                <stop offset="100%" stop-color="#55995e" />
            </radialGradient>
            <linearGradient id="glassReflection" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="rgba(255, 255, 255, 0.6)" />
                <stop offset="30%" stop-color="rgba(255, 255, 255, 0.2)" />
                <stop offset="70%" stop-color="rgba(255, 255, 255, 0.1)" />
                <stop offset="100%" stop-color="rgba(255, 255, 255, 0.4)" />
            </linearGradient>
        </defs>
        <!-- Mint Scoops -->
        <circle cx="39" cy="40" r="14.5" fill="url(#mintRealistic)" stroke="#55995e" stroke-width="0.5" />
        <circle cx="61" cy="40" r="14.5" fill="url(#mintRealistic)" stroke="#55995e" stroke-width="0.5" />
        <circle cx="50" cy="29" r="14" fill="url(#mintRealistic)" stroke="#55995e" stroke-width="0.5" />
        <!-- Chocolate Chip Shavings -->
        <polygon points="35,32 38,31 39,34 36,35" fill="#382521" />
        <polygon points="63,37 66,35 67,39 63,39" fill="#382521" />
        <polygon points="48,22 51,21 52,24 49,24" fill="#382521" />
        <polygon points="53,33 56,31 57,34 54,35" fill="#382521" />
        <polygon points="44,42 47,40 48,43 45,44" fill="#382521" />
        <!-- Mint Leaf -->
        <path d="M50,19 Q55,10 60,14 Q53,19 50,19 Z" fill="#7abf83" stroke="#488251" stroke-width="0.8" />
        <path d="M51,18 L55,14 M52,17 L57,16" stroke="#488251" stroke-width="0.5" />
        <!-- Glass Bowl -->
        <path d="M26,45 L32,74 C33,78 37,80 40,80 L60,80 C63,80 67,78 68,74 L74,45 Z" fill="rgba(230, 245, 245, 0.45)" stroke="#abbcb2" stroke-width="1.8" />
        <ellipse cx="50" cy="45" rx="24" ry="3.5" fill="none" stroke="#abbcb2" stroke-width="1.8" />
        <!-- Shine Reflections -->
        <path d="M28,49 L33,73" stroke="#ffffff" stroke-width="2" opacity="0.6" stroke-linecap="round" />
        <path d="M72,49 L67,73" fill="none" stroke="url(#glassReflection)" stroke-width="2.5" opacity="0.45" />
    </svg>`,

    // 4: Realistic Blueberry Gelato Bowl
    `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="gelatoRealistic" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#faf5ff" />
                <stop offset="50%" stop-color="#dbbfff" />
                <stop offset="85%" stop-color="#b08bee" />
                <stop offset="100%" stop-color="#805cc2" />
            </radialGradient>
            <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="40%" stop-color="#cccccc" />
                <stop offset="80%" stop-color="#888888" />
                <stop offset="100%" stop-color="#555555" />
            </linearGradient>
        </defs>
        <!-- Metallic Spoon -->
        <path d="M66,16 L53,42 L57,44 L70,18 Z" fill="url(#silverGrad)" stroke="#666666" stroke-width="0.8" />
        <ellipse cx="68" cy="17" rx="3.5" ry="5.5" fill="url(#silverGrad)" stroke="#666666" stroke-width="0.8" transform="rotate(30, 68, 17)" />
        <ellipse cx="67.2" cy="16.5" rx="1" ry="2.5" fill="#ffffff" opacity="0.7" transform="rotate(30, 67.2, 16.5)" />
        <!-- Gelato Swirls -->
        <path d="M31,48 Q20,38 32,32 Q35,21 50,21 Q65,21 68,32 Q80,38 69,48 Z" fill="url(#gelatoRealistic)" stroke="#805cc2" stroke-width="0.8" />
        <!-- Blueberry Sauce Swirl Layers -->
        <path d="M34,36 C42,28 58,28 66,36 Q50,42 34,36 Z" fill="#603099" opacity="0.85" />
        <path d="M35,35 Q50,38 65,35" fill="none" stroke="#3c1569" stroke-width="1" />
        <path d="M28,44 C40,36 60,36 72,44 Q50,49 28,44 Z" fill="#603099" opacity="0.85" />
        <!-- Ceramic Bowl -->
        <path d="M26,48 L31,78 C32,82 35,84 38,84 L62,84 C65,84 68,82 69,78 L74,48 Z" fill="#ffe3e3" stroke="#f0b4b4" stroke-width="1.8" />
        <ellipse cx="50" cy="48" rx="24" ry="3.5" fill="#ffd5d5" stroke="#f0b4b4" stroke-width="1.5" />
        <path d="M27,53 Q50,60 73,53" fill="none" stroke="#fcaaa6" stroke-width="1.5" />
    </svg>`,

    // 5: Realistic Blue Raspberry Cup
    `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <radialGradient id="raspberryRealistic" cx="40%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#f0faff" />
                <stop offset="50%" stop-color="#bfe5ff" />
                <stop offset="85%" stop-color="#80c6f2" />
                <stop offset="100%" stop-color="#4d99c4" />
            </radialGradient>
        </defs>
        <!-- Blue Raspberry Soft Serve Scoops -->
        <circle cx="37" cy="42" r="14" fill="url(#raspberryRealistic)" stroke="#4d99c4" stroke-width="0.5" />
        <circle cx="63" cy="42" r="14" fill="url(#raspberryRealistic)" stroke="#4d99c4" stroke-width="0.5" />
        <circle cx="50" cy="32" r="14" fill="url(#raspberryRealistic)" stroke="#4d99c4" stroke-width="0.5" />
        <!-- Whipped Cream Swirl -->
        <path d="M45,24 C45,21 48,18 50,15 C52,18 55,21 55,24 C55,27 45,27 45,24 Z" fill="#ffffff" stroke="#ebdccb" stroke-width="0.8" />
        <!-- Candy Sprinkles -->
        <circle cx="36" cy="38" r="1.2" fill="#ffb3b3" />
        <circle cx="42" cy="43" r="1.2" fill="#eada7b" />
        <circle cx="62" cy="40" r="1.2" fill="#b7e4c7" />
        <circle cx="50" cy="28" r="1.2" fill="#ffb3b3" />
        <circle cx="54" cy="34" r="1.2" fill="#eada7b" />
        <!-- Striped Cup -->
        <path d="M26,48 L32,78 C33,81 36,83 39,83 L61,83 C64,83 67,81 68,78 L74,48 Z" fill="#ffffff" stroke="#b4d6eb" stroke-width="1.8" />
        <path d="M37,49 L41,82 M50,49 L50,82 M63,49 L59,82" stroke="#b4d6eb" stroke-width="1.2" opacity="0.6" />
        <ellipse cx="50" cy="48" rx="24" ry="3.5" fill="#ffffff" stroke="#b4d6eb" stroke-width="1.5" />
    </svg>`
];

// Cozy Pastel Colors corresponding to flavors for particle effects
const FLAVOR_COLORS = [
    '#ffb3b3', // Strawberry Pink
    '#cca785', // Chocolate Brown
    '#ffd7ba', // Orange Popsicle
    '#b7e4c7', // Mint Green
    '#d6c3f7', // Blueberry Purple
    '#b4d6eb'  // Blue Raspberry Blue
];

const FLAVOR_NAMES = [
    'Strawberry Swirl',
    'Choco Waffle',
    'Orange Creamsicle',
    'Mint Choc Chip',
    'Blueberry Gelato',
    'Blue Raspberry'
];

const LEVEL_CONFIGS = [
    { level: 1, targetScore: 1000, moves: 20, activeFlavors: 4 }, // Strawberry, Choco, Popsicle, Mint (4 flavors)
    { level: 2, targetScore: 2500, moves: 22, activeFlavors: 5 }, // Adds Blueberry Gelato (5 flavors)
    { level: 3, targetScore: 4500, moves: 25, activeFlavors: 6 }  // Adds Blue Raspberry (6 flavors)
];

class Match3Game {
    constructor() {
        this.gridSize = 6;
        this.board = [];
        this.score = 0;
        this.highScore = 0;
        this.moves = 20;
        this.level = 1;
        this.targetScore = 1000;
        this.combo = 1;
        this.comboProgress = 0;
        this.comboTimer = null;
        
        this.selectedTile = null;
        this.isLocked = false;
        
        // Touch/Drag tracking
        this.dragStartX = 0;
        this.dragStartY = 0;
        this.dragTile = null;
        this.isDragging = false;
        this.dragThreshold = 30; // pixels

        // DOM elements
        this.gridContainer = document.getElementById('grid-container');
        this.scoreVal = document.getElementById('current-score');
        this.highScoreVal = document.getElementById('high-score');
        this.movesVal = document.getElementById('moves-left');
        this.targetVal = document.getElementById('target-score');
        this.comboVal = document.getElementById('combo-multiplier');
        this.comboProgressFill = document.getElementById('combo-progress-bar');
        
        this.gameOverScreen = document.getElementById('game-over-screen');
        this.introScreen = document.getElementById('intro-screen');
        this.finalScoreVal = document.getElementById('final-score');
        
        // Level Complete elements
        this.levelCompleteScreen = document.getElementById('level-complete-screen');
        this.levelClearTitle = document.getElementById('level-clear-title');
        this.levelClearDesc = document.getElementById('level-clear-desc');
        this.levelClearScore = document.getElementById('level-clear-score');
        this.nextLevelBtn = document.getElementById('next-level-btn');
        
        this.playAgainBtn = document.getElementById('play-again-btn');
        this.startGameBtn = document.getElementById('start-game-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.audioToggleBtn = document.getElementById('audio-toggle');

        this.audioOnIcon = this.audioToggleBtn.querySelector('.audio-on-icon');
        this.audioOffIcon = this.audioToggleBtn.querySelector('.audio-off-icon');

        this.tileUniqueId = 0;

        this.init();
    }

    init() {
        // Load High Score
        this.highScore = parseInt(localStorage.getItem('neon_scoops_highscore')) || 0;
        this.updateStats();

        // Setup Event Listeners
        this.startGameBtn.addEventListener('click', () => {
            gameAudio.playClick();
            this.introScreen.classList.add('hidden');
            this.startNewGame();
        });

        this.playAgainBtn.addEventListener('click', () => {
            gameAudio.playClick();
            this.gameOverScreen.classList.add('hidden');
            this.startNewGame();
        });

        this.restartBtn.addEventListener('click', () => {
            gameAudio.playClick();
            if (confirm("Restart game? Your current score will be lost!")) {
                this.startNewGame();
            }
        });

        this.audioToggleBtn.addEventListener('click', () => {
            const muted = gameAudio.toggleMute();
            gameAudio.playClick();
            if (muted) {
                this.audioOnIcon.classList.add('hidden');
                this.audioOffIcon.classList.remove('hidden');
            } else {
                this.audioOnIcon.classList.remove('hidden');
                this.audioOffIcon.classList.add('hidden');
            }
        });

        this.nextLevelBtn.addEventListener('click', () => {
            gameAudio.playClick();
            this.levelCompleteScreen.classList.add('hidden');
            this.startNextLevel();
        });

        // Swipe / Touch / Mouse bindings on Grid
        this.gridContainer.addEventListener('mousedown', (e) => this.handleDragStart(e));
        this.gridContainer.addEventListener('touchstart', (e) => this.handleDragStart(e), { passive: true });

        // Keep standard dragging off
        this.gridContainer.addEventListener('dragstart', (e) => e.preventDefault());

        // Show intro screen
        this.introScreen.classList.remove('hidden');
    }

    getLevelConfig(levelNum) {
        if (levelNum <= LEVEL_CONFIGS.length) {
            return LEVEL_CONFIGS[levelNum - 1];
        }
        // Endless mode scaling beyond level 3
        const lastConfig = LEVEL_CONFIGS[LEVEL_CONFIGS.length - 1];
        return {
            level: levelNum,
            targetScore: Math.floor(lastConfig.targetScore * Math.pow(1.6, levelNum - 3)),
            moves: 25,
            activeFlavors: 6
        };
    }

    startNewGame() {
        this.score = 0;
        this.level = 1;
        const config = this.getLevelConfig(this.level);
        this.moves = config.moves;
        this.targetScore = config.targetScore;
        this.combo = 1;
        this.comboProgress = 0;
        this.isLocked = false;
        this.selectedTile = null;
        this.clearBoardDOM();
        this.updateStats();
        this.generateBoardNoMatches();
    }

    startNextLevel() {
        const config = this.getLevelConfig(this.level + 1); // increment will happen on load config
        this.level = config.level;
        this.moves = config.moves;
        this.targetScore = config.targetScore;
        this.combo = 1;
        this.comboProgress = 0;
        this.selectedTile = null;
        this.clearBoardDOM();
        this.updateStats();
        this.generateBoardNoMatches();
        this.isLocked = false;
    }

    clearBoardDOM() {
        this.gridContainer.innerHTML = '';
        this.board = Array.from({ length: this.gridSize }, () => Array(this.gridSize).fill(null));
    }

    /**
     * Generates a random board guarantee-ing no matches of 3 are formed initially
     */
    generateBoardNoMatches() {
        const config = this.getLevelConfig(this.level);
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                let type;
                let attempts = 0;
                
                do {
                    type = Math.floor(Math.random() * config.activeFlavors);
                    attempts++;
                } while (this.wouldFormMatch(row, col, type) && attempts < 100);

                this.createAndPlaceTile(row, col, type);
            }
        }
    }

    wouldFormMatch(row, col, type) {
        // Check horizontally (left side scan)
        if (col >= 2) {
            if (this.board[row][col - 1] && this.board[row][col - 1].type === type &&
                this.board[row][col - 2] && this.board[row][col - 2].type === type) {
                return true;
            }
        }
        // Check vertically (top side scan)
        if (row >= 2) {
            if (this.board[row - 1][col] && this.board[row - 1][col].type === type &&
                this.board[row - 2][col] && this.board[row - 2][col].type === type) {
                return true;
            }
        }
        return false;
    }

    createAndPlaceTile(row, col, type, isSpawnAnimation = false) {
        const tileId = `tile_${this.tileUniqueId++}`;
        const tile = {
            id: tileId,
            row: row,
            col: col,
            type: type,
            element: null
        };

        const tileEl = document.createElement('div');
        tileEl.className = 'tile';
        if (isSpawnAnimation) {
            tileEl.classList.add('spawned');
        }
        tileEl.id = tileId;
        tileEl.setAttribute('data-type', type);
        tileEl.setAttribute('data-row', row);
        tileEl.setAttribute('data-col', col);
        
        // CSS properties drive the translation animations
        tileEl.style.setProperty('--row', row);
        tileEl.style.setProperty('--col', col);

        tileEl.innerHTML = `<div class="tile-inner">${TILE_SVGs[type]}</div>`;
        
        this.gridContainer.appendChild(tileEl);
        tile.element = tileEl;
        if (row >= 0 && row < this.gridSize) {
            this.board[row][col] = tile;
        }

        return tile;
    }

    // Handles layout / stats updates
    updateStats() {
        this.scoreVal.textContent = String(this.score).padStart(5, '0');
        this.highScoreVal.textContent = String(this.highScore).padStart(5, '0');
        
        this.movesVal.textContent = this.moves;
        if (this.moves <= 5) {
            this.movesVal.classList.add('moves-critical');
        } else {
            this.movesVal.classList.remove('moves-critical');
        }

        this.targetVal.textContent = String(this.targetScore).padStart(5, '0');
        this.comboVal.textContent = `x${this.combo}`;
        this.comboProgressFill.style.width = `${this.comboProgress}%`;

        // Check if High Score is beaten
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('neon_scoops_highscore', this.highScore);
            this.highScoreVal.textContent = String(this.highScore).padStart(5, '0');
        }
    }

    /* ==========================================================================
       Interaction & Drag-and-Drop Handler
       ========================================================================== */

    handleDragStart(e) {
        if (this.isLocked || this.moves <= 0) return;

        const tileEl = e.target.closest('.tile');
        if (!tileEl) return;

        const id = tileEl.id;
        const row = parseInt(tileEl.getAttribute('data-row'));
        const col = parseInt(tileEl.getAttribute('data-col'));
        this.dragTile = this.board[row][col];

        const touch = e.touches ? e.touches[0] : e;
        this.dragStartX = touch.clientX;
        this.dragStartY = touch.clientY;
        this.isDragging = true;

        // Click selection logic (tap fallback)
        if (!e.touches) {
            this.handleTileClick(this.dragTile);
        }

        // Attach global moves listeners
        this.onDragMove = (moveEvt) => this.handleDragMove(moveEvt);
        this.onDragEnd = () => this.handleDragEnd();

        window.addEventListener('mousemove', this.onDragMove);
        window.addEventListener('mouseup', this.onDragEnd);
        window.addEventListener('touchmove', this.onDragMove, { passive: false });
        window.addEventListener('touchend', this.onDragEnd);
    }

    handleDragMove(e) {
        if (!this.isDragging || !this.dragTile) return;

        const touch = e.touches ? e.touches[0] : e;
        const dx = touch.clientX - this.dragStartX;
        const dy = touch.clientY - this.dragStartY;

        // Prevent page scroll if dragging on mobile
        if (e.touches && e.cancelable) {
            e.preventDefault();
        }

        if (Math.abs(dx) > this.dragThreshold || Math.abs(dy) > this.dragThreshold) {
            let targetRow = this.dragTile.row;
            let targetCol = this.dragTile.col;

            if (Math.abs(dx) > Math.abs(dy)) {
                // Horizontal
                targetCol += (dx > 0) ? 1 : -1;
            } else {
                // Vertical
                targetRow += (dy > 0) ? 1 : -1;
            }

            this.cancelDragListeners();

            if (this.isValidGridCell(targetRow, targetCol)) {
                this.executeSwap(this.dragTile, this.board[targetRow][targetCol]);
            }
        }
    }

    handleDragEnd() {
        this.cancelDragListeners();
    }

    cancelDragListeners() {
        this.isDragging = false;
        window.removeEventListener('mousemove', this.onDragMove);
        window.removeEventListener('mouseup', this.onDragEnd);
        window.removeEventListener('touchmove', this.onDragMove);
        window.removeEventListener('touchend', this.onDragEnd);
    }

    isValidGridCell(row, col) {
        return row >= 0 && row < this.gridSize && col >= 0 && col < this.gridSize;
    }

    // Tap/Click interaction logic
    handleTileClick(tile) {
        if (this.selectedTile === null) {
            this.selectedTile = tile;
            tile.element.classList.add('selected');
            gameAudio.playClick();
        } else {
            // Already had one selected. Check if adjacent
            if (this.selectedTile.id === tile.id) {
                // Clicked same tile, deselect
                this.selectedTile.element.classList.remove('selected');
                this.selectedTile = null;
                gameAudio.playClick();
            } else if (this.isAdjacent(this.selectedTile, tile)) {
                this.selectedTile.element.classList.remove('selected');
                const first = this.selectedTile;
                this.selectedTile = null;
                this.executeSwap(first, tile);
            } else {
                // Clicked another non-adjacent tile, shift selection
                this.selectedTile.element.classList.remove('selected');
                this.selectedTile = tile;
                tile.element.classList.add('selected');
                gameAudio.playClick();
            }
        }
    }

    isAdjacent(tile1, tile2) {
        const dRow = Math.abs(tile1.row - tile2.row);
        const dCol = Math.abs(tile1.col - tile2.col);
        return (dRow === 1 && dCol === 0) || (dRow === 0 && dCol === 1);
    }

    /* ==========================================================================
       Match-3 Board Swapping & Gravity Engine
       ========================================================================== */

    async executeSwap(tile1, tile2, autoRevert = true) {
        this.isLocked = true;
        gameAudio.playSwap();

        // 1. Swap in internal board array
        const r1 = tile1.row, c1 = tile1.col;
        const r2 = tile2.row, c2 = tile2.col;

        this.board[r1][c1] = tile2;
        this.board[r2][c2] = tile1;

        tile1.row = r2; tile1.col = c2;
        tile2.row = r1; tile2.col = c1;

        // Update DOM attributes and custom CSS properties to fire transition
        tile1.element.style.setProperty('--row', r2);
        tile1.element.style.setProperty('--col', c2);
        tile1.element.setAttribute('data-row', r2);
        tile1.element.setAttribute('data-col', c2);

        tile2.element.style.setProperty('--row', r1);
        tile2.element.style.setProperty('--col', c1);
        tile2.element.setAttribute('data-row', r1);
        tile2.element.setAttribute('data-col', c1);

        // Wait for CSS slide transition to complete
        await this.delay(220);

        // 2. Check for matches
        const matches = this.findMatches();

        if (matches.size > 0) {
            // Valid move! Deduct move
            this.moves--;
            this.updateStats();
            
            // Process the matched cells
            await this.processMatches(matches);
        } else {
            // No matches formed. Swap back if autoRevert is enabled
            if (autoRevert) {
                gameAudio.playNoMatch();
                
                // Swap back internally
                this.board[r1][c1] = tile1;
                this.board[r2][c2] = tile2;

                tile1.row = r1; tile1.col = c1;
                tile2.row = r2; tile2.col = c2;

                tile1.element.style.setProperty('--row', r1);
                tile1.element.style.setProperty('--col', c1);
                tile1.element.setAttribute('data-row', r1);
                tile1.element.setAttribute('data-col', c1);

                tile2.element.style.setProperty('--row', r2);
                tile2.element.style.setProperty('--col', c2);
                tile2.element.setAttribute('data-row', r2);
                tile2.element.setAttribute('data-col', c2);

                await this.delay(220);
            }
            this.isLocked = false;
        }
    }

    /**
     * Scans rows and columns to find horizontal or vertical runs >= 3
     */
    findMatches() {
        const matchingTiles = new Set();

        // 1. Scan horizontally
        for (let row = 0; row < this.gridSize; row++) {
            let matchRun = [];
            for (let col = 0; col < this.gridSize; col++) {
                const current = this.board[row][col];
                if (!current) continue;

                if (matchRun.length === 0) {
                    matchRun.push(current);
                } else if (current.type === matchRun[0].type) {
                    matchRun.push(current);
                } else {
                    if (matchRun.length >= 3) {
                        matchRun.forEach(t => matchingTiles.add(t));
                    }
                    matchRun = [current];
                }
            }
            if (matchRun.length >= 3) {
                matchRun.forEach(t => matchingTiles.add(t));
            }
        }

        // 2. Scan vertically
        for (let col = 0; col < this.gridSize; col++) {
            let matchRun = [];
            for (let row = 0; row < this.gridSize; row++) {
                const current = this.board[row][col];
                if (!current) continue;

                if (matchRun.length === 0) {
                    matchRun.push(current);
                } else if (current.type === matchRun[0].type) {
                    matchRun.push(current);
                } else {
                    if (matchRun.length >= 3) {
                        matchRun.forEach(t => matchingTiles.add(t));
                    }
                    matchRun = [current];
                }
            }
            if (matchRun.length >= 3) {
                matchRun.forEach(t => matchingTiles.add(t));
            }
        }

        return matchingTiles;
    }

    /**
     * Performs match explosions, cascades, refilling and combos
     */
    async processMatches(matches) {
        // 1. Calculate scores and multipliers
        const matchCount = matches.size;
        
        // Base points: 50 points per cleared tile.
        // Combo multiplier: matches are multiplied by current combo value.
        // Large matches get heavy bonuses!
        let matchMultiplier = 1;
        let bonusText = '';
        
        if (matchCount === 4) {
            matchMultiplier = 1.5;
            bonusText = 'SWEET! ';
        } else if (matchCount >= 5) {
            matchMultiplier = 2.5;
            bonusText = 'SCOOPACULAR! ';
        }

        const earnedPoints = Math.floor(matchCount * 60 * matchMultiplier * this.combo);
        this.score += earnedPoints;

        // Play combo chimes
        gameAudio.playMatch(this.combo);

        // Update Combo progression variables
        this.comboProgress = Math.min(100, this.comboProgress + 35);
        this.resetComboDecayTimer();

        // 2. Explode! Trigger CSS pop animation + Canvas Confetti + rising Floaty text
        matches.forEach(tile => {
            const el = tile.element;
            if (el) {
                el.classList.add('matching');
                
                // Spawn particle sparks using our engine
                const color = FLAVOR_COLORS[tile.type];
                effectsEngine.spawnConfetti(tile.row, tile.col, color);
            }
        });

        // Spawn floaty text at center of first matched tile
        const matchedArray = Array.from(matches);
        if (matchedArray.length > 0) {
            const anchor = matchedArray[Math.floor(matchedArray.length / 2)];
            const label = `${bonusText}+${earnedPoints}`;
            effectsEngine.spawnFloatyText(anchor.row, anchor.col, label, FLAVOR_COLORS[anchor.type]);
        }

        // Wait for matched pop out animations to finish
        await this.delay(350);

        // 3. Clear DOM nodes and nullify board references
        matches.forEach(tile => {
            if (tile.element && tile.element.parentNode) {
                tile.element.parentNode.removeChild(tile.element);
            }
            this.board[tile.row][tile.col] = null;
        });

        // 4. Apply Gravity (tiles cascade down)
        await this.applyGravity();

        // 5. Fill empty spots at the top of the columns
        await this.refillBoard();

        // 6. Wait for all tiles to slide in and settle
        await this.delay(420);

        // 7. Check if new matches are formed recursively (Cascades!)
        const nextMatches = this.findMatches();

        if (nextMatches.size > 0) {
            this.combo++; // Level up combo multiplier
            this.updateStats();
            await this.processMatches(nextMatches);
        } else {
            // Cascades finished. Check target score / level completions
            this.checkLevelProgression();
            this.updateStats();
            this.isLocked = false;
            
            // Check for game over (runs out of moves)
            this.checkGameOver();
        }
    }

    /**
     * Shift tiles down in columns into empty slots
     */
    async applyGravity() {
        for (let col = 0; col < this.gridSize; col++) {
            let emptySpaces = 0;
            // Scan columns bottom-up
            for (let row = this.gridSize - 1; row >= 0; row--) {
                if (this.board[row][col] === null) {
                    emptySpaces++;
                } else if (emptySpaces > 0) {
                    // Fall down
                    const tile = this.board[row][col];
                    const targetRow = row + emptySpaces;

                    this.board[targetRow][col] = tile;
                    this.board[row][col] = null;

                    tile.row = targetRow;
                    tile.element.setAttribute('data-row', targetRow);
                    tile.element.style.setProperty('--row', targetRow);
                }
            }
        }
        // Minimal delay to let gravity sliding start
        await this.delay(50);
    }

    /**
     * Spawns new tiles at the top and slides them in
     */
    async refillBoard() {
        for (let col = 0; col < this.gridSize; col++) {
            let emptyCount = 0;
            // Count null elements in this column (always at the top)
            for (let row = 0; row < this.gridSize; row++) {
                if (this.board[row][col] === null) {
                    emptyCount++;
                }
            }

            // Create new tiles and position them above the visible grid screen
            for (let i = 0; i < emptyCount; i++) {
                const targetRow = emptyCount - 1 - i;
                const spawnRow = -(i + 1); // negative positions look like falling in from top bezel
                const config = this.getLevelConfig(this.level);
                const type = Math.floor(Math.random() * config.activeFlavors);

                const tile = this.createAndPlaceTile(spawnRow, col, type, true);
                
                // Shift coordinates internally to the real destination
                this.board[targetRow][col] = tile;
                tile.row = targetRow;
                
                // Allow browser to register negative layout, then update CSS variable
                this.triggerReflow(tile.element);
                
                tile.element.setAttribute('data-row', targetRow);
                tile.element.style.setProperty('--row', targetRow);
            }
        }
    }

    // Force style reflow for instant negative coordinate rendering
    triggerReflow(element) {
        return element.offsetHeight;
    }

    resetComboDecayTimer() {
        if (this.comboTimer) clearInterval(this.comboTimer);

        // Combo decays slowly over time (adds arcade pressure)
        this.comboTimer = setInterval(() => {
            this.comboProgress = Math.max(0, this.comboProgress - 4);
            if (this.comboProgress <= 0 && this.combo > 1) {
                this.combo = 1;
                this.updateStats();
            }
            this.comboProgressFill.style.width = `${this.comboProgress}%`;
        }, 150);
    }

    checkLevelProgression() {
        if (this.score >= this.targetScore) {
            this.isLocked = true;
            if (this.comboTimer) clearInterval(this.comboTimer);

            const curConfig = this.getLevelConfig(this.level);
            const nextConfig = this.getLevelConfig(this.level + 1);

            this.levelClearTitle.textContent = `LEVEL ${this.level} COMPLETE!`;
            
            let desc = `Fantastic! You cleared Level ${this.level}. `;
            if (nextConfig.activeFlavors > curConfig.activeFlavors) {
                desc += `Next level adds a new ice cream flavor: <strong>${FLAVOR_NAMES[nextConfig.activeFlavors - 1]}</strong>!`;
            } else {
                desc += `Next level increases target score to ${nextConfig.targetScore}!`;
            }
            
            this.levelClearDesc.innerHTML = desc;
            this.levelClearScore.textContent = this.score;
            this.nextLevelBtn.textContent = `GO TO LEVEL ${this.level + 1}`;
            
            // Show overlay screen
            this.levelCompleteScreen.classList.remove('hidden');
            gameAudio.playMatch(3); // extra happy sound
        }
    }

    checkGameOver() {
        if (this.moves <= 0 && this.score < this.targetScore && !this.isLocked) {
            if (this.comboTimer) clearInterval(this.comboTimer);
            this.finalScoreVal.textContent = this.score;
            this.gameOverScreen.classList.remove('hidden');
            gameAudio.playGameOver();
        }
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Instantiate game engine
let activeGame;
window.addEventListener('DOMContentLoaded', () => {
    activeGame = new Match3Game();
});
