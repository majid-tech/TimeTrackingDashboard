// Time Tracking Dashboard JavaScript

// DOM elements
const timeframeButtons = document.querySelectorAll('.nav li');
const activityCards = document.querySelectorAll('.card');

// Current timeframe (default: weekly)
let currentTimeframe = 'weekly';

// Load data from JSON file
async function loadData() {
    try {
        const response = await fetch('./data.json');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error loading data:', error);
        return [];
    }
}

// Update the display based on selected timeframe
function updateDisplay(data) {
    data.forEach((activity, index) => {
        if (index < activityCards.length) {
            const card = activityCards[index];
            const timeframe = activity.timeframes[currentTimeframe];
            
            // Update current hours
            const hoursElement = card.querySelector('.hours');
            if (hoursElement) {
                hoursElement.textContent = `${timeframe.current}hrs`;
            }
            
            // Update previous period text and hours
            const lastWeekElement = card.querySelector('.last-week');
            if (lastWeekElement) {
                let periodText = '';
                switch (currentTimeframe) {
                    case 'daily':
                        periodText = 'Yesterday';
                        break;
                    case 'weekly':
                        periodText = 'Last Week';
                        break;
                    case 'monthly':
                        periodText = 'Last Month';
                        break;
                }
                lastWeekElement.textContent = `${periodText} - ${timeframe.previous}hrs`;
            }
        }
    });
}

// Handle timeframe button clicks
function handleTimeframeClick(event) {
    const clickedButton = event.target;
    const timeframe = clickedButton.textContent.toLowerCase();
    
    // Update active state
    timeframeButtons.forEach(btn => btn.classList.remove('active'));
    clickedButton.classList.add('active');
    
    // Update current timeframe
    currentTimeframe = timeframe;
    
    // Reload and update data
    loadData().then(data => {
        updateDisplay(data);
    });
}

// Initialize the dashboard
async function initDashboard() {
    // Add click event listeners to timeframe buttons
    timeframeButtons.forEach(button => {
        button.addEventListener('click', handleTimeframeClick);
    });
    
    // Load initial data
    const data = await loadData();
    updateDisplay(data);
}

// Start the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', initDashboard);
