// FinancePunk Game Logic
class FinancePunkGame {
    constructor() {
        this.coins = 0;
        this.totalCoinsEarned = 0;
        this.totalClicks = 0;
        this.coinsPerClick = 1;
        this.coinsPerSecond = 0;
        
        // Upgrade levels
        this.upgrades = {
            autoSaver: { level: 0, cost: 10, baseCost: 10 },
            interestBoost: { level: 0, cost: 50, baseCost: 50 },
            bankManager: { level: 0, cost: 200, baseCost: 200 },
            nationalMint: { level: 0, cost: 1000, baseCost: 1000 }
        };
        
        // Game state
        this.currentBank = 'Copper Workshop';
        this.gameStarted = false;
        this.lastSaveTime = Date.now();
        
        this.initializeGame();
        this.setupEventListeners();
        this.startGameLoop();
        this.loadGame();
    }
    
    initializeGame() {
        this.updateDisplay();
        this.updateUpgradeButtons();
        this.createCoinSound();
    }
    
    setupEventListeners() {
        // Click button
        document.getElementById('clickButton').addEventListener('click', () => {
            this.handleClick();
        });
        
        // Upgrade buttons
        document.getElementById('buyAutoSaver').addEventListener('click', () => {
            this.buyUpgrade('autoSaver');
        });
        
        document.getElementById('buyInterestBoost').addEventListener('click', () => {
            this.buyUpgrade('interestBoost');
        });
        
        document.getElementById('buyBankManager').addEventListener('click', () => {
            this.buyUpgrade('bankManager');
        });
        
        document.getElementById('buyNationalMint').addEventListener('click', () => {
            this.buyUpgrade('nationalMint');
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.handleClick();
            }
        });
        
        // Auto-save every 30 seconds
        setInterval(() => {
            this.saveGame();
        }, 30000);
    }
    
    handleClick() {
        if (!this.gameStarted) {
            this.gameStarted = true;
        }
        
        this.totalClicks++;
        const coinsEarned = this.calculateCoinsPerClick();
        this.coins += coinsEarned;
        this.totalCoinsEarned += coinsEarned;
        
        this.createCoinAnimation();
        this.playCoinSound();
        this.updateDisplay();
        this.updateUpgradeButtons();
        this.updateBankType();
        
        // Visual feedback
        this.showFloatingCoin(coinsEarned);
    }
    
    calculateCoinsPerClick() {
        let baseCoins = this.coinsPerClick;
        
        // National Mint multiplier
        if (this.upgrades.nationalMint.level > 0) {
            baseCoins *= (1 + this.upgrades.nationalMint.level * 0.5);
        }
        
        return Math.floor(baseCoins);
    }
    
    calculateCoinsPerSecond() {
        let cps = 0;
        
        // Auto-saver contribution
        if (this.upgrades.autoSaver.level > 0) {
            cps += this.upgrades.autoSaver.level * 0.5;
        }
        
        // Bank manager speed boost
        if (this.upgrades.bankManager.level > 0) {
            cps *= (1 + this.upgrades.bankManager.level * 0.2);
        }
        
        return cps;
    }
    
    buyUpgrade(upgradeType) {
        const upgrade = this.upgrades[upgradeType];
        
        if (this.coins >= upgrade.cost) {
            this.coins -= upgrade.cost;
            upgrade.level++;
            
            // Increase cost for next purchase
            upgrade.cost = Math.floor(upgrade.baseCost * Math.pow(1.5, upgrade.level));
            
            this.updateDisplay();
            this.updateUpgradeButtons();
            this.updateUpgradeStats();
            this.updateBankType();
            
            // Special effects for certain upgrades
            if (upgradeType === 'nationalMint') {
                this.showUpgradeEffect('Industrial Foundry Activated!');
            }
        }
    }
    
    updateDisplay() {
        document.getElementById('coinCount').textContent = this.formatNumber(this.coins);
        document.getElementById('totalCoinsEarned').textContent = this.formatNumber(this.totalCoinsEarned);
        document.getElementById('totalClicks').textContent = this.formatNumber(this.totalClicks);
        document.getElementById('coinsPerSecond').textContent = this.formatNumber(this.calculateCoinsPerSecond());
        document.getElementById('currentBank').textContent = this.currentBank;
        document.getElementById('clickValue').textContent = `+${this.calculateCoinsPerClick()}`;
    }
    
    updateUpgradeButtons() {
        Object.keys(this.upgrades).forEach(upgradeType => {
            const upgrade = this.upgrades[upgradeType];
            const button = document.getElementById(`buy${upgradeType.charAt(0).toUpperCase() + upgradeType.slice(1)}`);
            const costElement = document.getElementById(`${upgradeType}Cost`);
            
            costElement.textContent = this.formatNumber(upgrade.cost);
            button.disabled = this.coins < upgrade.cost;
            
            if (this.coins < upgrade.cost) {
                button.style.opacity = '0.5';
            } else {
                button.style.opacity = '1';
            }
        });
    }
    
    updateUpgradeStats() {
        // Update interest rate display
        const interestRate = this.upgrades.interestBoost.level * 0.1;
        document.getElementById('interestRate').textContent = (interestRate * 100).toFixed(1);
        
        // Update manager speed display
        const managerSpeed = this.upgrades.bankManager.level * 20;
        document.getElementById('managerSpeed').textContent = managerSpeed;
        
        // Update mint multiplier display
        const mintMultiplier = 1 + this.upgrades.nationalMint.level * 0.5;
        document.getElementById('mintMultiplier').textContent = mintMultiplier.toFixed(1);
        
        // Update upgrade levels
        Object.keys(this.upgrades).forEach(upgradeType => {
            const levelElement = document.getElementById(`${upgradeType}Level`);
            if (levelElement) {
                levelElement.textContent = this.upgrades[upgradeType].level;
            }
        });
    }
    
    updateBankType() {
        if (this.upgrades.nationalMint.level >= 5) {
            this.currentBank = 'Industrial Foundry';
        } else if (this.upgrades.bankManager.level >= 3) {
            this.currentBank = 'Mechanical Assembly';
        } else if (this.upgrades.interestBoost.level >= 2) {
            this.currentBank = 'Tesla Laboratory';
        } else if (this.upgrades.autoSaver.level >= 1) {
            this.currentBank = 'Steam Workshop';
        } else {
            this.currentBank = 'Copper Workshop';
        }
    }
    
    createCoinAnimation() {
        const coinPile = document.getElementById('coinPile');
        const coin = document.createElement('div');
        coin.className = 'coin';
        
        // Random position within the coin pile
        coin.style.left = Math.random() * 150 + 'px';
        coin.style.top = Math.random() * 50 + 'px';
        
        coinPile.appendChild(coin);
        
        // Remove coin after animation
        setTimeout(() => {
            if (coin.parentNode) {
                coin.parentNode.removeChild(coin);
            }
        }, 600);
        
        // Limit number of coins displayed
        const coins = coinPile.querySelectorAll('.coin');
        if (coins.length > 15) {
            coins[0].remove();
        }
    }
    
    showFloatingCoin(amount) {
        const floatingCoin = document.createElement('div');
        floatingCoin.className = 'floating-coin';
        floatingCoin.textContent = `+${amount}`;
        floatingCoin.style.left = Math.random() * window.innerWidth + 'px';
        floatingCoin.style.top = Math.random() * window.innerHeight + 'px';
        floatingCoin.style.color = '#f6ad55';
        floatingCoin.style.fontWeight = 'bold';
        floatingCoin.style.fontSize = '1.5rem';
        
        document.body.appendChild(floatingCoin);
        
        setTimeout(() => {
            if (floatingCoin.parentNode) {
                floatingCoin.parentNode.removeChild(floatingCoin);
            }
        }, 1000);
    }
    
    showUpgradeEffect(message) {
        const effect = document.createElement('div');
        effect.textContent = message;
        effect.style.position = 'fixed';
        effect.style.top = '50%';
        effect.style.left = '50%';
        effect.style.transform = 'translate(-50%, -50%)';
        effect.style.fontSize = '2rem';
        effect.style.fontWeight = 'bold';
        effect.style.color = '#48bb78';
        effect.style.zIndex = '1000';
        effect.style.pointerEvents = 'none';
        effect.style.textShadow = '2px 2px 4px rgba(0,0,0,0.5)';
        
        document.body.appendChild(effect);
        
        setTimeout(() => {
            if (effect.parentNode) {
                effect.parentNode.removeChild(effect);
            }
        }, 2000);
    }
    
    createCoinSound() {
        // Create audio context for coin sound
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    
    playCoinSound() {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }
    
    startGameLoop() {
        setInterval(() => {
            this.gameTick();
        }, 1000);
    }
    
    gameTick() {
        // Passive coin generation
        const passiveCoins = this.calculateCoinsPerSecond();
        if (passiveCoins > 0) {
            this.coins += passiveCoins;
            this.totalCoinsEarned += passiveCoins;
            
            // Create visual feedback for passive coins
            if (Math.random() < 0.3) { // 30% chance to show coin animation
                this.createCoinAnimation();
            }
        }
        
        // Interest boost
        if (this.upgrades.interestBoost.level > 0) {
            const interestRate = this.upgrades.interestBoost.level * 0.001; // 0.1% per level per second
            const interestCoins = Math.floor(this.coins * interestRate);
            if (interestCoins > 0) {
                this.coins += interestCoins;
                this.totalCoinsEarned += interestCoins;
            }
        }
        
        this.updateDisplay();
        this.updateUpgradeButtons();
    }
    
    formatNumber(num) {
        if (num >= 1e12) {
            return (num / 1e12).toFixed(1) + 'T';
        } else if (num >= 1e9) {
            return (num / 1e9).toFixed(1) + 'B';
        } else if (num >= 1e6) {
            return (num / 1e6).toFixed(1) + 'M';
        } else if (num >= 1e3) {
            return (num / 1e3).toFixed(1) + 'K';
        }
        return Math.floor(num).toString();
    }
    
    saveGame() {
        const gameData = {
            coins: this.coins,
            totalCoinsEarned: this.totalCoinsEarned,
            totalClicks: this.totalClicks,
            upgrades: this.upgrades,
            lastSaveTime: Date.now()
        };
        
        localStorage.setItem('financePunkGame', JSON.stringify(gameData));
    }
    
    loadGame() {
        const savedData = localStorage.getItem('financePunkGame');
        if (savedData) {
            try {
                const gameData = JSON.parse(savedData);
                this.coins = gameData.coins || 0;
                this.totalCoinsEarned = gameData.totalCoinsEarned || 0;
                this.totalClicks = gameData.totalClicks || 0;
                this.upgrades = gameData.upgrades || this.upgrades;
                this.lastSaveTime = gameData.lastSaveTime || Date.now();
                
                this.updateDisplay();
                this.updateUpgradeButtons();
                this.updateUpgradeStats();
                this.updateBankType();
            } catch (e) {
                console.error('Error loading game data:', e);
            }
        }
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.game = new FinancePunkGame();
    
    // Add some helpful tips
    console.log('FinancePunk Tips:');
    console.log('- Click the mechanical coin press or press SPACE to forge coins');
    console.log('- Buy mechanical upgrades to automate your coin production');
    console.log('- Your progress is automatically saved every 30 seconds');
    console.log('- Try to reach the Industrial Foundry level!');
});
