document.addEventListener('DOMContentLoaded', () => {
    const dice1 = document.getElementById('dice1');
    const dice2 = document.getElementById('dice2');
    const rollButton = document.getElementById('rollButton');
    const totalElement = document.getElementById('total');
    const historyList = document.getElementById('historyList');
    
    let isRolling = false;
    let rollHistory = [];
    
    // Dice face configurations (positions of dots for each face)
    const diceFaces = {
        1: [{ x: 50, y: 50 }],
        2: [{ x: 25, y: 25 }, { x: 75, y: 75 }],
        3: [{ x: 25, y: 25 }, { x: 50, y: 50 }, { x: 75, y: 75 }],
        4: [
            { x: 25, y: 25 },
            { x: 75, y: 25 },
            { x: 25, y: 75 },
            { x: 75, y: 75 }
        ],
        5: [
            { x: 20, y: 20 },
            { x: 80, y: 20 },
            { x: 20, y: 80 },
            { x: 80, y: 80 },
            { x: 50, y: 50 }
        ],
        6: [
            { x: 20, y: 20 },
            { x: 20, y: 50 },
            { x: 20, y: 80 },
            { x: 80, y: 20 },
            { x: 80, y: 50 },
            { x: 80, y: 80 }
        ]
    };

    // Initialize dice with face 1
    updateDiceFace(dice1, 1);
    updateDiceFace(dice2, 1);

    // Roll button click handler
    rollButton.addEventListener('click', rollDice);

    // Handle spacebar press to roll
    document.addEventListener('keydown', (e) => {
        if ((e.code === 'Space' || e.key === ' ' || e.key === 'Spacebar') && !isRolling) {
            e.preventDefault();
            rollDice();
        }
    });

    function updateDiceFace(diceElement, value) {
        // Clear existing dots
        diceElement.innerHTML = '';
        
        // Add new dots based on the face value
        const faceDots = diceFaces[value];
        faceDots.forEach(dot => {
            const dotElement = document.createElement('div');
            dotElement.className = 'dot';
            dotElement.style.left = `${dot.x}%`;
            dotElement.style.top = `${dot.y}%`;
            dotElement.style.transform = 'translate(-50%, -50%)';
            diceElement.appendChild(dotElement);
        });
        
        // Update the data-value attribute
        diceElement.setAttribute('data-value', value);
    }

    function rollDice() {
        if (isRolling) return;
        
        isRolling = true;
        rollButton.disabled = true;
        
        // Add rolling animation
        dice1.classList.add('rolling');
        dice2.classList.add('rolling');
        
        // Simulate rolling animation
        let rolls = 0;
        const maxRolls = 10;
        const rollInterval = setInterval(() => {
            const random1 = Math.floor(Math.random() * 6) + 1;
            const random2 = Math.floor(Math.random() * 6) + 1;
            
            updateDiceFace(dice1, random1);
            updateDiceFace(dice2, random2);
            
            rolls++;
            if (rolls >= maxRolls) {
                clearInterval(rollInterval);
                finishRoll();
            }
        }, 100);
    }

    function finishRoll() {
        // Get final values
        const value1 = Math.floor(Math.random() * 6) + 1;
        const value2 = Math.floor(Math.random() * 6) + 1;
        const total = value1 + value2;
        
        // Update dice faces
        updateDiceFace(dice1, value1);
        updateDiceFace(dice2, value2);
        
        // Update total
        totalElement.textContent = `Total: ${total}`;
        
        // Add to history
        addToHistory(value1, value2, total);
        
        // Remove rolling class after animation completes
        setTimeout(() => {
            dice1.classList.remove('rolling');
            dice2.classList.remove('rolling');
            isRolling = false;
            rollButton.disabled = false;
        }, 300);
    }

    function addToHistory(value1, value2, total) {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        
        // Create history item
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.innerHTML = `
            <span>🎲 ${value1} + ${value2} = <strong>${total}</strong></span>
            <small>${timeString}</small>
        `;
        
        // Add to the beginning of the list
        historyList.insertBefore(historyItem, historyList.firstChild);
        
        // Keep only the last 10 rolls
        if (historyList.children.length > 10) {
            historyList.removeChild(historyList.lastChild);
        }
        
        // Add to roll history array
        rollHistory.unshift({
            value1,
            value2,
            total,
            timestamp: now
        });
    }
});
