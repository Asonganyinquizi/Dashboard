
// Line Chart
const ctx = document.getElementById('lineChart').getContext('2d');
new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Viewers',
                data: [45, 60, 76, 50, 65, 70],
                borderColor: 'rgba(54, 162, 235, 1)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#fff',
                pointHoverBackgroundColor: '#000',
                pointHoverBorderColor: 'rgba(54, 162, 235, 1)',
            },
        ],
    },
    options: {
        responsive: true,
        plugins: {
            tooltip: {
                callbacks: {
                    title: (tooltipItems) => `Viewers: ${tooltipItems[0].raw}`,
                    label: (tooltipItems) => `Likes: ${Math.round(tooltipItems.raw * 0.75)}`,
                },
            },
        },
        scales: {
            y: { beginAtZero: true },
        },
    },
});

// Doughnut Chart
const doughnutCtx = document.getElementById('doughnutChart').getContext('2d');
new Chart(doughnutCtx, {
    type: 'doughnut',
    data: {
        labels: ['Meetings', 'Discussions', 'Blog Contributions'],
        datasets: [
            {
                label: 'Activity Summary',
                data: [50, 20, 30],
                backgroundColor: ['#e69df3', '#f39d94', '#92e6a7'],
                hoverOffset: 4,
            },
        ],
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
            },
        },
    },
});
