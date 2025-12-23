const ctx = document.getElementById('logisticsChart');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: [
      'Jan','Feb','Mar','Apr','May','Jun',
      'Jul','Aug','Sep','Oct','Nov','Dec'
    ],
    datasets: [
      {
        label: 'Inbound / Savings',
        data: [1700, 1500, 2000, 3500, 3000, 2100, 1000, 2600, 2500, 3700, 1400, 500],
        backgroundColor: '#0f3d6e',
        borderRadius: 6
      },
      {
        label: 'Outbound / Spending',
        data: [-2300, -2500, -2000, -500, -1000, -1900, -3000, -1400, -1500, -300, -2600, -3500],
        backgroundColor: '#9b1c3f',
        borderRadius: 6
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          boxWidth: 14,
          usePointStyle: true
        }
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw;
            return `$${Math.abs(value).toLocaleString()}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: '#e5e7eb'
        },
        ticks: {
          callback: value => `$${value / 1000}k`
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  }
});
