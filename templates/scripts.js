// Use data injected by Python
const categories = financeData.categories;
const categoryAmounts = financeData.amounts;

const ctx = document.getElementById('categoryChart').getContext('2d');
const categoryChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: categories,
        datasets: [{
            label: 'Expenses',
            data: categoryAmounts,
            backgroundColor: categoryAmounts.map(a => a > 50 ? 'rgba(255, 99, 132, 0.6)' : 'rgba(75, 192, 192, 0.6)'),
            borderColor: categoryAmounts.map(a => a > 50 ? 'rgba(255, 99, 132, 1)' : 'rgba(75, 192, 192, 1)'),
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        plugins: {
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `${context.label}: $${context.raw.toFixed(2)}`;
                    }
                }
            }
        },
        scales: { y: { beginAtZero: true } }
    }
});

document.getElementById('sortBtn').addEventListener('click', () => {
    const combined = categories.map((cat, i) => ({cat, amt: categoryAmounts[i]}));
    combined.sort((a,b) => b.amt - a.amt);

    categoryChart.data.labels = combined.map(c => c.cat);
    categoryChart.data.datasets[0].data = combined.map(c => c.amt);
    categoryChart.data.datasets[0].backgroundColor = combined.map(c => c.amt > 50 ? 'rgba(255, 99, 132, 0.6)' : 'rgba(75, 192, 192, 0.6)');
    categoryChart.data.datasets[0].borderColor = combined.map(c => c.amt > 50 ? 'rgba(255, 99, 132, 1)' : 'rgba(75, 192, 192, 1)');
    categoryChart.update();
});
