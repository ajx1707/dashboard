// ===================================
// MACHINE DETAIL MODAL
// ===================================

let machineHealthChart = null;

function openMachineModal(machineId) {
    const machine = machineData.find(m => m.id === machineId);
    if (!machine) return;
    
    const modal = document.getElementById('machineModal');
    const status = getHealthStatus(machine.health);
    
    // Update modal content
    document.getElementById('modalMachineName').textContent = machine.name;
    document.getElementById('modalHealth').textContent = machine.health + '%';
    document.getElementById('modalHealth').style.color = 
        status === 'safe' ? 'var(--status-safe)' : 
        status === 'warning' ? 'var(--status-warning)' : 'var(--status-critical)';
    document.getElementById('modalNextFailure').textContent = machine.nextFailure + ' days';
    document.getElementById('modalConfidence').textContent = machine.confidence + '%';
    
    // Update sensor readings based on health
    const vibration = machine.health < 70 ? 75 : 45;
    const temp = machine.health < 70 ? 82 : 62;
    const power = machine.health < 70 ? 68 : 38;
    const cycle = machine.health < 70 ? 85 : 50;
    
    document.getElementById('sensorVibration').style.width = vibration + '%';
    document.getElementById('sensorTemp').style.width = temp + '%';
    document.getElementById('sensorPower').style.width = power + '%';
    document.getElementById('sensorCycle').style.width = cycle + '%';
    
    // Show modal
    modal.classList.add('active');
    
    // Create health trend chart
    setTimeout(() => createMachineHealthChart(machine), 100);
}

function closeMachineModal() {
    const modal = document.getElementById('machineModal');
    modal.classList.remove('active');
    
    // Destroy chart
    if (machineHealthChart) {
        machineHealthChart.destroy();
        machineHealthChart = null;
    }
}

function createMachineHealthChart(machine) {
    const ctx = document.getElementById('modalHealthChart');
    
    if (machineHealthChart) {
        machineHealthChart.destroy();
    }
    
    // Generate simulated health trend data
    const days = 30;
    const currentHealth = machine.health;
    const healthData = [];
    
    for (let i = 0; i < days; i++) {
        const dayOffset = days - i;
        const variance = Math.random() * 6 - 3;
        const trend = (100 - currentHealth) / days * dayOffset;
        healthData.push(Math.min(100, Math.max(0, currentHealth + trend + variance)));
    }
    
    machineHealthChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: Array.from({length: days}, (_, i) => i + 1),
            datasets: [{
                label: 'Health Score',
                data: healthData,
                borderColor: '#3B82F6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 4,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 3,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1E1E1E',
                    titleColor: '#FFFFFF',
                    bodyColor: '#A0A0A0',
                    borderColor: '#2A2A2A',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        title: context => 'Day ' + context[0].label,
                        label: context => 'Health: ' + context.parsed.y.toFixed(1) + '%'
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { 
                        color: '#666666',
                        font: { size: 10, family: 'Inter' },
                        maxTicksLimit: 10
                    },
                    border: { color: '#2A2A2A' }
                },
                y: {
                    grid: { color: '#1A1A1A' },
                    ticks: { 
                        color: '#666666',
                        font: { size: 10, family: 'Inter' },
                        callback: value => value + '%'
                    },
                    border: { display: false },
                    min: 0,
                    max: 100
                }
            },
            animation: { duration: 200 }
        }
    });
}

// ===================================
// PAGE NAVIGATION
// ===================================

function switchPage(pageName) {
    // Hide all pages
    document.querySelectorAll('.page-content').forEach(page => {
        page.classList.remove('active');
    });
    
    // Remove active state from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected page
    const selectedPage = document.getElementById(`page-${pageName}`);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Set active nav item
    const selectedNav = document.querySelector(`[data-page="${pageName}"]`);
    if (selectedNav) {
        selectedNav.classList.add('active');
    }
}

// ===================================
// DATA MODELS
// ===================================

const machineData = [
    { id: 'CNC-001', name: 'CNC Mill #1', health: 92, nextFailure: 78, confidence: 89, type: 'cnc' },
    { id: 'CNC-002', name: 'CNC Mill #2', health: 88, nextFailure: 64, confidence: 91, type: 'cnc' },
    { id: 'CNC-003', name: 'CNC Mill #3', health: 67, nextFailure: 8, confidence: 94, type: 'cnc' },
    { id: 'LATHE-001', name: 'Lathe #1', health: 78, nextFailure: 42, confidence: 87, type: 'lathe' },
    { id: 'LATHE-002', name: 'Lathe #2', health: 95, nextFailure: 118, confidence: 82, type: 'lathe' },
    { id: 'PRESS-001', name: 'Hydraulic Press #1', health: 71, nextFailure: 28, confidence: 90, type: 'press' },
    { id: 'PRESS-002', name: 'Hydraulic Press #2', health: 58, nextFailure: 5, confidence: 96, type: 'press' },
    { id: 'WELD-001', name: 'Welding Robot #1', health: 84, nextFailure: 56, confidence: 88, type: 'robot' },
    { id: 'WELD-002', name: 'Welding Robot #2', health: 91, nextFailure: 85, confidence: 85, type: 'robot' },
    { id: 'CONV-001', name: 'Conveyor Belt #1', health: 76, nextFailure: 38, confidence: 92, type: 'conveyor' },
    { id: 'CONV-002', name: 'Conveyor Belt #2', health: 89, nextFailure: 72, confidence: 86, type: 'conveyor' },
    { id: 'DRILL-001', name: 'Drill Press #1', health: 93, nextFailure: 96, confidence: 83, type: 'drill' }
];

const timelineData = [
    { machineId: 'PRESS-002', machineName: 'Hydraulic Press #2', events: [
        { type: 'predicted', start: 5, duration: 1, label: '' },
        { type: 'scheduled', start: 4, duration: 1, label: 'Maint.' }
    ]},
    { machineId: 'CNC-003', machineName: 'CNC Mill #3', events: [
        { type: 'predicted', start: 8, duration: 1, label: '' },
        { type: 'scheduled', start: 7, duration: 1, label: 'Maint.' }
    ]},
    { machineId: 'WELD-001', machineName: 'Welding Robot #1', events: [
        { type: 'completed', start: 1, duration: 1, label: 'Completed' }
    ]},
    { machineId: 'PRESS-001', machineName: 'Hydraulic Press #1', events: [
        { type: 'predicted', start: 28, duration: 1, label: '' },
        { type: 'scheduled', start: 26, duration: 1, label: 'Maint.' }
    ]}
];

const caseStudies = [
    {
        title: 'CNC Mill #3 - Bearing Failure Prevented',
        prediction: '14 days advance notice',
        costAvoided: '$280,000',
        downtimePrevented: '18 hours',
        details: 'Detected abnormal vibration patterns indicating bearing wear. Scheduled maintenance during planned downtime.'
    },
    {
        title: 'Hydraulic Press #2 - Seal Rupture Avoided',
        prediction: '9 days advance notice',
        costAvoided: '$145,000',
        downtimePrevented: '12 hours',
        details: 'Pressure anomalies detected in hydraulic system. Preventive seal replacement avoided catastrophic failure.'
    },
    {
        title: 'Welding Robot #1 - Motor Controller Failure',
        prediction: '21 days advance notice',
        costAvoided: '$320,000',
        downtimePrevented: '24 hours',
        details: 'Electrical signature analysis revealed degrading motor controller. Replacement scheduled with minimal impact.'
    },
    {
        title: 'Conveyor Belt #1 - Drive Chain Failure',
        prediction: '11 days advance notice',
        costAvoided: '$95,000',
        downtimePrevented: '8 hours',
        details: 'Acoustic monitoring detected chain wear patterns. Proactive replacement prevented production line halt.'
    },
    {
        title: 'Lathe #2 - Spindle Bearing Degradation',
        prediction: '16 days advance notice',
        costAvoided: '$210,000',
        downtimePrevented: '15 hours',
        details: 'Temperature and vibration analysis identified bearing degradation. Maintenance during weekend shift.'
    },
    {
        title: 'CNC Mill #1 - Coolant Pump Failure',
        prediction: '19 days advance notice',
        costAvoided: '$125,000',
        downtimePrevented: '10 hours',
        details: 'Flow rate anomalies detected in coolant system. Pump replacement scheduled during maintenance window.'
    }
];

// ===================================
// MACHINE ICONS (Simple Line SVG)
// ===================================

const machineIcons = {
    cnc: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="12" width="32" height="24" rx="2" />
        <line x1="16" y1="20" x2="32" y2="20" />
        <line x1="16" y1="28" x2="32" y2="28" />
        <circle cx="24" cy="24" r="3" />
    </svg>`,
    lathe: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="18" width="36" height="12" rx="2" />
        <circle cx="12" cy="24" r="4" />
        <circle cx="36" cy="24" r="4" />
        <line x1="20" y1="24" x2="28" y2="24" />
    </svg>`,
    press: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="8" width="24" height="6" rx="1" />
        <rect x="16" y="14" width="16" height="20" rx="1" />
        <rect x="8" y="34" width="32" height="6" rx="1" />
    </svg>`,
    robot: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="14" r="6" />
        <rect x="20" y="20" width="8" height="12" rx="1" />
        <line x1="20" y1="26" x2="14" y2="32" />
        <line x1="28" y1="26" x2="34" y2="32" />
        <line x1="24" y1="32" x2="24" y2="40" />
    </svg>`,
    conveyor: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="20" width="36" height="8" rx="1" />
        <circle cx="12" cy="24" r="3" />
        <circle cx="24" cy="24" r="3" />
        <circle cx="36" cy="24" r="3" />
    </svg>`,
    drill: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="8" width="12" height="6" rx="1" />
        <rect x="20" y="14" width="8" height="16" rx="1" />
        <polygon points="24,30 20,36 28,36" />
        <rect x="8" y="36" width="32" height="4" rx="1" />
    </svg>`
};

// ===================================
// RENDER FUNCTIONS
// ===================================

function getHealthStatus(health) {
    if (health >= 85) return 'safe';
    if (health >= 60) return 'warning';
    return 'critical';
}

function renderMachines() {
    const machineGrid = document.getElementById('machineGrid');
    const machineGridDashboard = document.getElementById('machineGridDashboard');
    
    const machineHTML = machineData.map(machine => {
        const status = getHealthStatus(machine.health);
        const icon = machineIcons[machine.type] || machineIcons.cnc;
        
        return `
            <div class="machine-card status-${status}" data-machine-id="${machine.id}">
                <div class="machine-icon">${icon}</div>
                <div class="machine-name">${machine.name}</div>
                <div class="machine-health ${status}">Health: ${machine.health}%</div>
                <div class="machine-prediction">Next: ${machine.nextFailure} days (${machine.confidence}% conf)</div>
            </div>
        `;
    }).join('');
    
    // Render all machines on Production Floor page
    if (machineGrid) {
        machineGrid.innerHTML = machineHTML;
        // Add click handlers
        machineGrid.querySelectorAll('.machine-card').forEach(card => {
            card.addEventListener('click', () => {
                const machineId = card.getAttribute('data-machine-id');
                openMachineModal(machineId);
            });
        });
    }
    
    // Render top 6 machines on Dashboard
    if (machineGridDashboard) {
        const topMachines = machineData
            .sort((a, b) => a.health - b.health)
            .slice(0, 6)
            .map(machine => {
                const status = getHealthStatus(machine.health);
                const icon = machineIcons[machine.type] || machineIcons.cnc;
                
                return `
                    <div class="machine-card status-${status}" data-machine-id="${machine.id}">
                        <div class="machine-icon">${icon}</div>
                        <div class="machine-name">${machine.name}</div>
                        <div class="machine-health ${status}">Health: ${machine.health}%</div>
                        <div class="machine-prediction">Next: ${machine.nextFailure} days (${machine.confidence}% conf)</div>
                    </div>
                `;
            }).join('');
        
        machineGridDashboard.innerHTML = topMachines;
        // Add click handlers
        machineGridDashboard.querySelectorAll('.machine-card').forEach(card => {
            card.addEventListener('click', () => {
                const machineId = card.getAttribute('data-machine-id');
                openMachineModal(machineId);
            });
        });
    }
}

function renderTimeline() {
    const timelineBody = document.getElementById('timelineBody');
    
    timelineBody.innerHTML = timelineData.map(row => {
        const barsHTML = row.events.map(event => {
            const leftPercent = (event.start / 30) * 100;
            const widthPercent = (event.duration / 30) * 100;
            
            return `
                <div class="timeline-bar ${event.type}" 
                     style="left: ${leftPercent}%; width: ${widthPercent}%;">
                    ${event.label}
                </div>
            `;
        }).join('');
        
        return `
            <div class="timeline-row">
                <div class="timeline-machine">${row.machineName}</div>
                <div class="timeline-bars">${barsHTML}</div>
            </div>
        `;
    }).join('');
}

function renderCaseStudies() {
    const caseStudyGrid = document.getElementById('caseStudyGrid');
    
    caseStudyGrid.innerHTML = caseStudies.map(study => {
        return `
            <div class="case-study-card">
                <h3 class="case-study-title">${study.title}</h3>
                <div class="case-study-detail">
                    <span class="case-study-label">Prediction:</span>
                    <span class="case-study-value">${study.prediction}</span>
                </div>
                <div class="case-study-detail">
                    <span class="case-study-label">Cost Avoided:</span>
                    <span class="case-study-value">${study.costAvoided}</span>
                </div>
                <div class="case-study-detail">
                    <span class="case-study-label">Downtime Prevented:</span>
                    <span class="case-study-value">${study.downtimePrevented}</span>
                </div>
                <a href="#" class="case-study-link">View Full Analysis →</a>
            </div>
        `;
    }).join('');
}

// ===================================
// CHART CONFIGURATIONS
// ===================================

function createPredictorsChart() {
    const ctx = document.getElementById('predictorsChart');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Vibration', 'Temperature', 'Cycle Time', 'Pressure', 'Power Draw'],
            datasets: [{
                data: [87, 76, 68, 59, 51],
                backgroundColor: '#3B82F6',
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.8,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1E1E1E',
                    titleColor: '#FFFFFF',
                    bodyColor: '#A0A0A0',
                    borderColor: '#2A2A2A',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { 
                        color: '#666666',
                        font: { size: 11, family: 'Inter' }
                    },
                    border: { color: '#2A2A2A' }
                },
                y: {
                    grid: { color: '#1A1A1A' },
                    ticks: { 
                        color: '#666666',
                        font: { size: 11, family: 'Inter' },
                        callback: value => value + '%'
                    },
                    border: { display: false },
                    beginAtZero: true,
                    max: 100
                }
            },
            animation: { duration: 200 }
        }
    });
}

function createEquipmentChart() {
    const ctx = document.getElementById('equipmentChart');
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['CNC Mills', 'Lathes', 'Presses', 'Robots', 'Conveyors', 'Drills'],
            datasets: [{
                label: 'Before',
                data: [12, 8, 15, 6, 10, 7],
                backgroundColor: '#EF4444'
            }, {
                label: 'After',
                data: [4, 3, 5, 2, 3, 2],
                backgroundColor: '#10B981'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 1.8,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        color: '#A0A0A0',
                        font: { size: 12, family: 'Inter' },
                        padding: 16,
                        boxWidth: 16,
                        boxHeight: 16
                    }
                },
                tooltip: {
                    backgroundColor: '#1E1E1E',
                    titleColor: '#FFFFFF',
                    bodyColor: '#A0A0A0',
                    borderColor: '#2A2A2A',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { 
                        color: '#666666',
                        font: { size: 11, family: 'Inter' }
                    },
                    border: { color: '#2A2A2A' }
                },
                y: {
                    grid: { color: '#1A1A1A' },
                    ticks: { 
                        color: '#666666',
                        font: { size: 11, family: 'Inter' }
                    },
                    border: { display: false },
                    beginAtZero: true
                }
            },
            animation: { duration: 200 }
        }
    });
}

function createConfidenceChart() {
    const ctx = document.getElementById('confidenceChart');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Model Accuracy',
                data: [72, 75, 79, 82, 85, 87, 89, 90, 91, 92, 93, 94],
                borderColor: '#3B82F6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 4,
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            aspectRatio: 2,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1E1E1E',
                    titleColor: '#FFFFFF',
                    bodyColor: '#A0A0A0',
                    borderColor: '#2A2A2A',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: context => context.parsed.y + '%'
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { 
                        color: '#666666',
                        font: { size: 11, family: 'Inter' }
                    },
                    border: { color: '#2A2A2A' }
                },
                y: {
                    grid: { color: '#1A1A1A' },
                    ticks: { 
                        color: '#666666',
                        font: { size: 11, family: 'Inter' },
                        callback: value => value + '%'
                    },
                    border: { display: false },
                    min: 60,
                    max: 100
                }
            },
            animation: { duration: 200 }
        }
    });
}

// ===================================
// FINANCIAL CALCULATOR
// ===================================

function calculateROI() {
    const numMachines = parseInt(document.getElementById('numMachines').value) || 0;
    const downtimeCost = parseInt(document.getElementById('downtimeCost').value) || 0;
    const currentUptime = parseInt(document.getElementById('currentUptime').value) || 0;
    
    // Calculations based on industry averages
    const currentDowntime = (100 - currentUptime) / 100;
    const averageDowntimeHoursPerYear = 8760 * currentDowntime; // Hours in a year
    const currentAnnualCost = averageDowntimeHoursPerYear * downtimeCost * numMachines;
    
    // Assume 40% reduction in unplanned downtime with predictive maintenance
    const downtimeReduction = 0.40;
    const annualSavings = currentAnnualCost * downtimeReduction;
    
    // Assume 12% improvement in uptime
    const uptimeImprovement = 12;
    const newUptime = Math.min(currentUptime + uptimeImprovement, 99);
    
    // Implementation cost assumption: $50K per machine + $200K platform
    const implementationCost = (numMachines * 50000) + 200000;
    const roiMonths = Math.ceil((implementationCost / annualSavings) * 12);
    const breakEvenDays = Math.ceil((implementationCost / (annualSavings / 365)));
    
    // Update UI
    document.getElementById('annualSavings').textContent = '$' + (annualSavings / 1000000).toFixed(2) + 'M';
    document.getElementById('uptimeImprovement').textContent = newUptime + '%';
    document.getElementById('roiTimeline').textContent = roiMonths + ' months';
    document.getElementById('breakEven').textContent = breakEvenDays + ' days';
}

// ===================================
// CHART.JS DEFAULTS
// ===================================

Chart.defaults.color = '#666666';
Chart.defaults.backgroundColor = '#0A0A0A';
Chart.defaults.borderColor = '#2A2A2A';
Chart.defaults.font.family = 'Inter';

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Render all components
    renderMachines();
    renderTimeline();
    renderCaseStudies();
    
    // Create charts
    createPredictorsChart();
    createEquipmentChart();
    createConfidenceChart();
    
    // Setup calculator
    document.getElementById('calculateBtn').addEventListener('click', calculateROI);
    
    // Initial calculation
    calculateROI();
    
    // Add event listeners for real-time calculation
    ['numMachines', 'downtimeCost', 'currentUptime'].forEach(id => {
        document.getElementById(id).addEventListener('input', calculateROI);
    });
    
    // Setup navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const pageName = item.getAttribute('data-page');
            switchPage(pageName);
        });
    });
    
    // Setup modal
    document.getElementById('modalClose').addEventListener('click', closeMachineModal);
    document.getElementById('machineModal').addEventListener('click', (e) => {
        if (e.target.id === 'machineModal') {
            closeMachineModal();
        }
    });
    
    // Default to dashboard page
    switchPage('dashboard');
});
