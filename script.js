window.onload = function() {
  const employees = [
    { EmployeeID: 'E101', Name: 'Rahul', Department: 'Engineering', JoiningDate: '2022-03-15', MonthlySalary: 75000, PerformanceScore: 8.5 },
    { EmployeeID: 'E102', Name: 'Priya', Department: 'Marketing', JoiningDate: '2021-06-20', MonthlySalary: 65000, PerformanceScore: 7.8 },
    { EmployeeID: 'E103', Name: 'Arjun', Department: 'Sales', JoiningDate: '2023-01-10', MonthlySalary: 55000, PerformanceScore: 8.9 },
    { EmployeeID: 'E104', Name: 'Meena', Department: 'HR', JoiningDate: '2020-09-05', MonthlySalary: 60000, PerformanceScore: 7.5 },
    { EmployeeID: 'E105', Name: 'Karthik', Department: 'Engineering', JoiningDate: '2022-11-01', MonthlySalary: 80000, PerformanceScore: 9.2 },
    { EmployeeID: 'E106', Name: 'Anita', Department: 'Sales', JoiningDate: '2021-04-18', MonthlySalary: 58000, PerformanceScore: 8.1 },
    { EmployeeID: 'E107', Name: 'Vijay', Department: 'Marketing', JoiningDate: '2023-02-12', MonthlySalary: 62000, PerformanceScore: 7.9 }
  ];

  // Example: Salary Chart
  new Chart(document.getElementById('salaryChart'), {
    type: 'bar',
    data: {
      labels: employees.map(e => e.Name),
      datasets: [{
        label: 'Monthly Salary',
        data: employees.map(e => e.MonthlySalary),
        backgroundColor: '#4f46e5'
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      }
    }
  });

  // Repeat similar for other charts...
};
