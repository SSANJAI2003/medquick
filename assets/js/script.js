// Patient Visits Chart
const visitsCtx = document.getElementById('visitsChart').getContext('2d');
new Chart(visitsCtx, {
    type: 'bar',
    data: {
        labels: ['Jun', 'Jul', 'Sep', 'Nov', 'Dec'],
        datasets: [
            // {
            //     data: [40000, 40000, 40000, 40000, 40000],
            //     backgroundColor: ['#0A7FFF', '#34C759', '#F06E46', '#B899EB', '#4802BC'],
            //     borderRadius: 12,
            //     barThickness: 45,
            //     grouped: false
            // },
            {
                label: 'Visits',
                data: [32000, 18000, 26000, 35000, 14000],
                backgroundColor: ['#3485fd', '#34C759', '#FF7043', '#B388FF', '#6200EA'],
                borderRadius: 12,
                barThickness: 45,
                grouped: false
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { enabled: true }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: '#94A3B8', font: { family: 'Inter', size: 12 } }
            },
            y: {
                grid: { color: '#F1F5F9' },
                border: { display: false },
                ticks: {
                    color: '#94A3B8',
                    font: { family: 'Inter', size: 12 },
                    callback: value => value >= 1000 ? (value / 1000) + 'K' : value
                }
            }
        }
    }
});

// Payments Donut Chart
const paymentsCtx = document.getElementById('paymentsChart').getContext('2d');
new Chart(paymentsCtx, {
    type: 'doughnut',
    data: {
        labels: ['Claim Date', 'Service Date'],
        datasets: [{
            data: [65, 35],
            backgroundColor: ['#526BE8', '#A05ACE'],
            borderWidth: 0,
            cutout: '60%',
            borderRadius: 12,
            spacing: 8


        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        }
    }
});

// Claims Chart
const claimsCtx = document.getElementById('claimsChart').getContext('2d');
new Chart(claimsCtx, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [
            // {
            //     data: [40000, 40000, 40000, 40000, 40000],
            //     backgroundColor: ['#E0F7F9', '#E8F5E9', '#F3E5F5', '#E3F2FD', '#E8F5E9'],
            //     borderRadius: 12,
            //     barThickness: 45,
            //     grouped: false
            // },
            {
                label: 'Claims',
                data: [28000, 24000, 33000, 33000, 24000],
                backgroundColor: ['#6BE6D3', '#71DD8C', '#B899EB', '#7DBBFF', '#71DD8C'],
                borderRadius: 12,
                barThickness: 45,
                grouped: false
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: '#94A3B8' }
            },
            y: {
                grid: { color: 'rgba(0,0,0,0.03)' },
                border: { display: false },
                ticks: {
                    color: '#94A3B8',
                    callback: value => value >= 1000 ? (value / 1000) + 'K' : value
                }
            }
        }
    }
});

// Account Receivable Area Chart
const arCtx = document.getElementById('arChart').getContext('2d');

new Chart(arCtx, {
    type: 'line',
    data: {
        labels: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
            data: [19500, 23500, 21000, 29500, 23500, 26000, 24500],

            borderColor: '#0DBAB5',
            borderWidth: 3,
            fill: true,

            // 🔥 EXACT WAVE SETTINGS
            tension: 0.55,
            cubicInterpolationMode: 'monotone',

            backgroundColor: (context) => {
                const ctx = context.chart.ctx;
                const gradient = ctx.createLinearGradient(0, 0, 0, 320);
                gradient.addColorStop(0, 'rgba(13,186,181,0.45)');
                gradient.addColorStop(1, 'rgba(13,186,181,0)');
                return gradient;
            },

            // Only Dec dot visible
            pointRadius: (ctx) => ctx.dataIndex === 6 ? 8 : 0,
            pointBackgroundColor: '#0DBAB5',
            pointBorderColor: '#fff',
            pointBorderWidth: 3,
            pointHoverRadius: 10
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: { display: false }
        },

        scales: {
            x: {
                grid: { display: false },
                ticks: {
                    color: (ctx) =>
                        ctx.tick.label === 'Sep' ? '#0DBAB5' : '#94A3B8',
                    font: (ctx) => ({
                        size: 14,
                        weight: ctx.tick.label === 'Sep' ? '700' : '400'
                    })
                }
            },
            y: {
                display: false
            }
        }
    }
});

// Toggle button functionality
document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        // Remove active class from siblings
        this.parentElement.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
    });
});
