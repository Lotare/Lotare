// Игровое состояние
class EconomicGame {
    constructor() {
        this.gameState = {
            money: 1000,
            energy: 50,
            population: 10,
            happiness: 75,
            level: 1,
            experience: 0,
            totalIncome: 0,
            clickValue: 10,
            incomePerSecond: 10,
            buildings: {},
            upgrades: {},
            achievements: []
        };

        // Определения зданий
        this.buildingTypes = {
            'lemonade-stand': {
                name: 'Лимонадный Стенд',
                icon: '🥤',
                basePrice: 50,
                baseIncome: 2,
                priceMultiplier: 1.15,
                energyCost: 1,
                populationBonus: 1
            },
            'coffee-shop': {
                name: 'Кофейня',
                icon: '☕',
                basePrice: 300,
                baseIncome: 10,
                priceMultiplier: 1.15,
                energyCost: 3,
                populationBonus: 2
            },
            'restaurant': {
                name: 'Ресторан',
                icon: '🍽️',
                basePrice: 2000,
                baseIncome: 50,
                priceMultiplier: 1.15,
                energyCost: 8,
                populationBonus: 5
            },
            'factory': {
                name: 'Завод',
                icon: '🏭',
                basePrice: 15000,
                baseIncome: 200,
                priceMultiplier: 1.15,
                energyCost: 20,
                populationBonus: 15
            },
            'bank': {
                name: 'Банк',
                icon: '🏦',
                basePrice: 100000,
                baseIncome: 1000,
                priceMultiplier: 1.15,
                energyCost: 50,
                populationBonus: 25
            }
        };

        // Определения улучшений
        this.upgradeTypes = {
            'efficiency': {
                name: 'Повышение Эффективности',
                icon: '⚡',
                price: 5000,
                effect: 'income_multiplier',
                value: 1.2,
                description: '+20% к доходу всех зданий'
            },
            'automation': {
                name: 'Автоматизация',
                icon: '🤖',
                price: 25000,
                effect: 'auto_click',
                value: 5000,
                description: 'Автоматический клик каждые 5 сек'
            }
        };

        // Определения достижений
        this.achievementTypes = [
            {
                id: 'first_purchase',
                name: 'Первая Покупка',
                icon: '🛒',
                description: 'Купите первое здание',
                condition: (state) => Object.keys(state.buildings).length > 0
            },
            {
                id: 'money_1k',
                name: 'Тысячник',
                icon: '💰',
                description: 'Накопите 1000 денег',
                condition: (state) => state.money >= 1000
            },
            {
                id: 'money_10k',
                name: 'Десять тысяч',
                icon: '💎',
                description: 'Накопите 10000 денег',
                condition: (state) => state.money >= 10000
            },
            {
                id: 'buildings_5',
                name: 'Мини-Империя',
                icon: '🏢',
                description: 'Постройте 5 зданий',
                condition: (state) => Object.values(state.buildings).reduce((sum, count) => sum + count, 0) >= 5
            },
            {
                id: 'income_100',
                name: 'Хороший Доход',
                icon: '📈',
                description: 'Достигните дохода 100/сек',
                condition: (state) => state.incomePerSecond >= 100
            },
            {
                id: 'level_5',
                name: 'Опытный Бизнесмен',
                icon: '🎓',
                description: 'Достигните 5 уровня',
                condition: (state) => state.level >= 5
            }
        ];

        this.init();
    }

    init() {
        this.loadGame();
        this.setupEventListeners();
        this.updateUI();
        this.startGameLoop();
        this.checkAchievements();
    }

    // Настройка обработчиков событий
    setupEventListeners() {
        // Ручной заработок
        document.getElementById('manual-earn').addEventListener('click', () => {
            this.manualEarn();
        });

        // Сохранение игры
        document.getElementById('save-game').addEventListener('click', () => {
            this.saveGame();
            this.showNotification('Игра сохранена! 💾');
        });

        // Сброс игры
        document.getElementById('reset-game').addEventListener('click', () => {
            if (confirm('Вы уверены, что хотите сбросить игру? Весь прогресс будет потерян!')) {
                this.resetGame();
            }
        });

        // Переключение вкладок магазина
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', () => {
                this.switchTab(button.dataset.tab);
            });
        });

        // Покупка зданий
        document.querySelectorAll('#buildings-shop .shop-item').forEach(item => {
            item.querySelector('.buy-button').addEventListener('click', () => {
                this.buyBuilding(item.dataset.building);
            });
        });

        // Покупка улучшений
        document.querySelectorAll('#upgrades-shop .shop-item').forEach(item => {
            item.querySelector('.buy-button').addEventListener('click', () => {
                this.buyUpgrade(item.dataset.upgrade);
            });
        });

        // Закрытие модальных окон
        document.querySelectorAll('.modal-close').forEach(button => {
            button.addEventListener('click', () => {
                this.closeModal();
            });
        });
    }

    // Ручной заработок
    manualEarn() {
        const earnAmount = this.gameState.clickValue * this.getIncomeMultiplier();
        this.gameState.money += earnAmount;
        this.gameState.totalIncome += earnAmount;
        this.addExperience(1);
        
        // Анимация кнопки
        const button = document.getElementById('manual-earn');
        button.classList.add('bounce');
        setTimeout(() => button.classList.remove('bounce'), 600);
        
        // Показать заработанные деньги
        this.showFloatingText(`+${Math.round(earnAmount)}`, '#4CAF50');
        
        this.updateUI();
        this.checkAchievements();
    }

    // Покупка здания
    buyBuilding(buildingType) {
        const building = this.buildingTypes[buildingType];
        const currentCount = this.gameState.buildings[buildingType] || 0;
        const price = this.getBuildingPrice(buildingType, currentCount);

        if (this.gameState.money >= price && this.gameState.energy >= building.energyCost) {
            this.gameState.money -= price;
            this.gameState.energy -= building.energyCost;
            this.gameState.buildings[buildingType] = currentCount + 1;
            this.gameState.population += building.populationBonus;
            
            this.addExperience(5);
            this.updateIncomePerSecond();
            this.updateUI();
            this.checkAchievements();
            
            this.showNotification(`Куплено: ${building.name}! ${building.icon}`);
        } else {
            this.showNotification('Недостаточно денег или энергии! ❌', 'error');
        }
    }

    // Покупка улучшения
    buyUpgrade(upgradeType) {
        const upgrade = this.upgradeTypes[upgradeType];
        
        if (this.gameState.upgrades[upgradeType]) {
            this.showNotification('Улучшение уже куплено! ❌', 'error');
            return;
        }

        if (this.gameState.money >= upgrade.price) {
            this.gameState.money -= upgrade.price;
            this.gameState.upgrades[upgradeType] = true;
            
            if (upgrade.effect === 'auto_click') {
                this.startAutoClick();
            }
            
            this.addExperience(10);
            this.updateIncomePerSecond();
            this.updateUI();
            this.checkAchievements();
            
            this.showNotification(`Куплено: ${upgrade.name}! ${upgrade.icon}`);
        } else {
            this.showNotification('Недостаточно денег! ❌', 'error');
        }
    }

    // Получить цену здания
    getBuildingPrice(buildingType, currentCount) {
        const building = this.buildingTypes[buildingType];
        return Math.floor(building.basePrice * Math.pow(building.priceMultiplier, currentCount));
    }

    // Получить множитель дохода
    getIncomeMultiplier() {
        let multiplier = 1;
        if (this.gameState.upgrades.efficiency) {
            multiplier *= this.upgradeTypes.efficiency.value;
        }
        return multiplier;
    }

    // Обновить доход в секунду
    updateIncomePerSecond() {
        let income = 0;
        
        Object.entries(this.gameState.buildings).forEach(([buildingType, count]) => {
            const building = this.buildingTypes[buildingType];
            income += building.baseIncome * count;
        });
        
        income *= this.getIncomeMultiplier();
        this.gameState.incomePerSecond = Math.floor(income);
    }

    // Добавить опыт
    addExperience(amount) {
        this.gameState.experience += amount;
        const expNeeded = this.getExpNeeded(this.gameState.level);
        
        if (this.gameState.experience >= expNeeded) {
            this.gameState.level++;
            this.gameState.experience -= expNeeded;
            this.gameState.clickValue += 5;
            this.gameState.energy += 10;
            this.gameState.happiness = Math.min(100, this.gameState.happiness + 5);
            
            this.showNotification(`Новый уровень: ${this.gameState.level}! 🎉`);
        }
    }

    // Получить необходимый опыт для уровня
    getExpNeeded(level) {
        return 100 + (level - 1) * 50;
    }

    // Проверка достижений
    checkAchievements() {
        this.achievementTypes.forEach(achievement => {
            if (!this.gameState.achievements.includes(achievement.id) && 
                achievement.condition(this.gameState)) {
                this.unlockAchievement(achievement);
            }
        });
    }

    // Разблокировать достижение
    unlockAchievement(achievement) {
        this.gameState.achievements.push(achievement.id);
        this.showAchievementModal(achievement);
        this.gameState.money += 100; // Бонус за достижение
        this.addExperience(20);
    }

    // Показать модальное окно достижения
    showAchievementModal(achievement) {
        const modal = document.getElementById('achievement-modal');
        const info = document.getElementById('achievement-info');
        
        info.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 10px;">${achievement.icon}</div>
            <h4>${achievement.name}</h4>
            <p>${achievement.description}</p>
            <p style="color: #4CAF50; font-weight: bold; margin-top: 10px;">Бонус: +100 💰 +20 EXP</p>
        `;
        
        modal.classList.add('show');
        
        setTimeout(() => {
            modal.classList.remove('show');
        }, 5000);
    }

    // Закрыть модальное окно
    closeModal() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('show');
        });
    }

    // Переключение вкладок
    switchTab(tabName) {
        document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.shop-content').forEach(content => content.classList.remove('active'));
        
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}-shop`).classList.add('active');
    }

    // Автоматический клик
    startAutoClick() {
        if (this.gameState.upgrades.automation) {
            setInterval(() => {
                this.manualEarn();
            }, 5000);
        }
    }

    // Показать уведомление
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'error' ? '#f44336' : '#4CAF50'};
            color: white;
            border-radius: 8px;
            font-weight: 500;
            z-index: 1001;
            animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }

    // Показать плавающий текст
    showFloatingText(text, color) {
        const floatingText = document.createElement('div');
        floatingText.textContent = text;
        floatingText.style.cssText = `
            position: fixed;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            color: ${color};
            font-size: 2rem;
            font-weight: bold;
            pointer-events: none;
            z-index: 1000;
            animation: floatUp 2s ease forwards;
        `;
        
        document.body.appendChild(floatingText);
        setTimeout(() => floatingText.remove(), 2000);
    }

    // Обновление UI
    updateUI() {
        // Обновление ресурсов
        document.getElementById('money').textContent = Math.floor(this.gameState.money).toLocaleString();
        document.getElementById('energy').textContent = this.gameState.energy;
        document.getElementById('population').textContent = this.gameState.population;
        document.getElementById('happiness').textContent = this.gameState.happiness + '%';

        // Обновление статистики
        document.getElementById('income-per-second').textContent = '+' + this.gameState.incomePerSecond;
        document.getElementById('total-income').textContent = Math.floor(this.gameState.totalIncome).toLocaleString();
        document.getElementById('level').textContent = this.gameState.level;
        document.getElementById('experience').textContent = 
            `${this.gameState.experience}/${this.getExpNeeded(this.gameState.level)}`;
        document.getElementById('click-value').textContent = Math.floor(this.gameState.clickValue * this.getIncomeMultiplier());

        // Обновление зданий
        this.updateBuildingsDisplay();
        this.updateShopPrices();
        this.updateAchievements();
    }

    // Обновление отображения зданий
    updateBuildingsDisplay() {
        const buildingsList = document.getElementById('buildings-list');
        buildingsList.innerHTML = '';

        Object.entries(this.gameState.buildings).forEach(([buildingType, count]) => {
            if (count > 0) {
                const building = this.buildingTypes[buildingType];
                const income = building.baseIncome * count * this.getIncomeMultiplier();
                
                const buildingCard = document.createElement('div');
                buildingCard.className = 'building-card';
                buildingCard.innerHTML = `
                    <span class="building-icon">${building.icon}</span>
                    <div class="building-name">${building.name}</div>
                    <div class="building-count">Количество: ${count}</div>
                    <div class="building-income">Доход: +${Math.floor(income)}/сек</div>
                `;
                
                buildingsList.appendChild(buildingCard);
            }
        });

        if (buildingsList.children.length === 0) {
            buildingsList.innerHTML = '<p style="text-align: center; color: #666; padding: 40px;">Пока нет зданий. Купите первое здание в магазине!</p>';
        }
    }

    // Обновление цен в магазине
    updateShopPrices() {
        document.querySelectorAll('#buildings-shop .shop-item').forEach(item => {
            const buildingType = item.dataset.building;
            const building = this.buildingTypes[buildingType];
            const currentCount = this.gameState.buildings[buildingType] || 0;
            const price = this.getBuildingPrice(buildingType, currentCount);
            const button = item.querySelector('.buy-button');
            
            item.querySelector('.price').textContent = `💰 ${price.toLocaleString()}`;
            
            if (this.gameState.money >= price && this.gameState.energy >= building.energyCost) {
                button.disabled = false;
                button.textContent = 'Купить';
            } else {
                button.disabled = true;
                button.textContent = this.gameState.money < price ? 'Мало денег' : 'Мало энергии';
            }
        });

        document.querySelectorAll('#upgrades-shop .shop-item').forEach(item => {
            const upgradeType = item.dataset.upgrade;
            const upgrade = this.upgradeTypes[upgradeType];
            const button = item.querySelector('.buy-button');
            
            if (this.gameState.upgrades[upgradeType]) {
                button.disabled = true;
                button.textContent = 'Куплено';
                item.style.opacity = '0.6';
            } else if (this.gameState.money >= upgrade.price) {
                button.disabled = false;
                button.textContent = 'Купить';
            } else {
                button.disabled = true;
                button.textContent = 'Мало денег';
            }
        });
    }

    // Обновление достижений
    updateAchievements() {
        const achievementsList = document.getElementById('achievements');
        achievementsList.innerHTML = '';

        this.achievementTypes.forEach(achievement => {
            const isUnlocked = this.gameState.achievements.includes(achievement.id);
            const achievementEl = document.createElement('div');
            achievementEl.className = `achievement ${isUnlocked ? 'unlocked' : ''}`;
            achievementEl.innerHTML = `
                <span class="achievement-icon">${achievement.icon}</span>
                <div>
                    <div style="font-weight: 500;">${achievement.name}</div>
                    <div style="font-size: 0.8rem; opacity: 0.8;">${achievement.description}</div>
                </div>
            `;
            
            achievementsList.appendChild(achievementEl);
        });
    }

    // Игровой цикл
    startGameLoop() {
        setInterval(() => {
            // Пассивный доход
            this.gameState.money += this.gameState.incomePerSecond;
            this.gameState.totalIncome += this.gameState.incomePerSecond;
            
            // Восстановление энергии
            if (this.gameState.energy < 100) {
                this.gameState.energy = Math.min(100, this.gameState.energy + 1);
            }
            
            this.updateUI();
            this.checkAchievements();
        }, 1000);

        // Автосохранение каждые 30 секунд
        setInterval(() => {
            this.saveGame();
        }, 30000);
    }

    // Сохранение игры
    saveGame() {
        localStorage.setItem('economicGame', JSON.stringify(this.gameState));
    }

    // Загрузка игры
    loadGame() {
        const saved = localStorage.getItem('economicGame');
        if (saved) {
            this.gameState = { ...this.gameState, ...JSON.parse(saved) };
            this.updateIncomePerSecond();
            
            // Перезапуск автоклика если куплен
            if (this.gameState.upgrades.automation) {
                this.startAutoClick();
            }
        }
    }

    // Сброс игры
    resetGame() {
        localStorage.removeItem('economicGame');
        location.reload();
    }
}

// Дополнительные CSS анимации
const additionalStyles = `
@keyframes slideInRight {
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
}

@keyframes fadeOut {
    to { opacity: 0; transform: translateX(100%); }
}

@keyframes floatUp {
    0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
    100% { opacity: 0; transform: translate(-50%, -200px) scale(1.5); }
}
`;

// Добавление стилей
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Запуск игры
document.addEventListener('DOMContentLoaded', () => {
    window.game = new EconomicGame();
});

// Предотвращение случайного закрытия страницы
window.addEventListener('beforeunload', (e) => {
    if (window.game) {
        window.game.saveGame();
    }
});