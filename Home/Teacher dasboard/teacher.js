// Subject Scores Chart
new Chart(document.getElementById('subjectChart'), {
  type: 'bar',
  data: {
    labels: ['Math', 'Science', 'English', 'History'],
    datasets: [{
      label: 'Scores (%)',
      data: [85, 77, 68, 60],
      backgroundColor: '#3a8dff'
    }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});

// Engagement Chart
new Chart(document.getElementById('engagementChart'), {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Engagement',
      data: [5, 7, 6, 8, 10, 9, 11],
      borderColor: '#3a8dff',
      fill: false,
      tension: 0.3
    }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});

// Quiz Completion Pie Chart
new Chart(document.getElementById('quizChart'), {
  type: 'pie',
  data: {
    labels: ['Completed', 'In Progress', 'Not Started'],
    datasets: [{
      data: [60, 25, 15],
      backgroundColor: ['#3a8dff', '#ffcc00', '#ff4d4d']
    }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});


// Subject Scores Chart (Blue neon bars)
new Chart(document.getElementById('subjectChart'), {
  type: 'bar',
  data: {
    labels: ['Math', 'Science', 'English', 'History'],
    datasets: [{
      label: 'Scores (%)',
      data: [85, 77, 68, 60],
      backgroundColor: 'rgba(58, 141, 255, 0.8)',
      borderColor: '#3a8dff',
      borderWidth: 2,
      hoverBackgroundColor: '#00ffff', // cyan glow effect
      hoverBorderColor: '#00ffff'
    }]
  },
  options: { 
    responsive: true, 
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#fff" } } },
    scales: {
      x: { ticks: { color: "#fff" } },
      y: { ticks: { color: "#fff" } }
    }
  }
});

// Engagement Chart (Cyan glowing line)
new Chart(document.getElementById('engagementChart'), {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Engagement',
      data: [5, 7, 6, 8, 10, 9, 11],
      borderColor: '#00ffff',
      backgroundColor: 'rgba(0,255,255,0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#00ffff',
      pointHoverRadius: 7,
      pointHoverBackgroundColor: '#ff00ff' // neon magenta on hover
    }]
  },
  options: { 
    responsive: true, 
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#fff" } } },
    scales: {
      x: { ticks: { color: "#fff" } },
      y: { ticks: { color: "#fff" } }
    }
  }
});

// Quiz Completion Pie Chart (Neon colors)
new Chart(document.getElementById('quizChart'), {
  type: 'pie',
  data: {
    labels: ['Completed', 'In Progress', 'Not Started'],
    datasets: [{
      data: [60, 25, 15],
      backgroundColor: [
        'rgba(58, 141, 255, 0.9)',  // neon blue
        'rgba(0, 255, 255, 0.8)',   // neon cyan
        'rgba(255, 0, 128, 0.8)'    // neon pink
      ],
      borderColor: '#fff',
      borderWidth: 2
    }]
  },
  options: { 
    responsive: true, 
    maintainAspectRatio: false,
    plugins: { legend: { labels: { color: "#fff" } } }
  }
});
