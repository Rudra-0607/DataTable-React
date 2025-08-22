import React, { useState, useEffect } from 'react';

const App = () => {
  const initialEmployees = [
    { id: 1, name: 'Ava Sharma', department: 'Tech Innovation', role: 'AI Engineer', salary: 120000, joinDate: '2023-01-20' },
    { id: 2, name: 'Ben Carter', department: 'Customer Success', role: 'Product Manager', salary: 105000, joinDate: '2022-07-11' },
    { id: 3, name: 'Chloe Davies', department: 'Creative Design', role: 'UX Researcher', salary: 90000, joinDate: '2023-03-05' },
    { id: 4, name: 'Daniel Kim', department: 'Business Development', role: 'Growth Hacker', salary: 98000, joinDate: '2022-09-15' },
    { id: 5, name: 'Emily White', department: 'Operations', role: 'Logistics Coordinator', salary: 70000, joinDate: '2021-04-10' },
    { id: 6, name: 'Fiona Green', department: 'Finance', role: 'Financial Strategist', salary: 110000, joinDate: '2022-01-25' },
    { id: 7, name: 'George Hall', department: 'Research & Development', role: 'Data Scientist', salary: 115000, joinDate: '2023-06-01' },
    { id: 8, name: 'Hannah Lee', department: 'Legal', role: 'Legal Counsel', salary: 130000, joinDate: '2021-11-18' },
    { id: 9, name: 'Isaac Turner', department: 'Tech Innovation', role: 'Solutions Architect', salary: 140000, joinDate: '2022-02-28' },
    { id: 10, name: 'Jasmine Chen', department: 'Customer Success', role: 'Community Manager', salary: 75000, joinDate: '2023-04-12' },
    { id: 11, name: 'Kyle Evans', department: 'Creative Design', role: 'Content Marketing Specialist', salary: 85000, joinDate: '2022-10-03' },
    { id: 12, name: 'Lily Wong', department: 'Business Development', role: 'Partnership Manager', salary: 100000, joinDate: '2021-08-07' },
    { id: 13, name: 'Mason Brooks', department: 'Operations', role: 'Process Improvement Lead', salary: 92000, joinDate: '2022-05-20' },
    { id: 14, name: 'Nora Singh', department: 'Finance', role: 'Investment Analyst', salary: 96000, joinDate: '2023-02-14' },
    { id: 15, name: 'Oscar Ramirez', department: 'Tech Innovation', role: 'Cybersecurity Analyst', salary: 118000, joinDate: '2022-12-01' },
    { id: 16, name: 'Piper Hayes', department: 'Research & Development', role: 'Bioinformatician', salary: 108000, joinDate: '2023-07-22' },
    { id: 17, name: 'Quinn Taylor', department: 'Legal', role: 'Compliance Officer', salary: 112000, joinDate: '2020-09-01' },
    { id: 18, name: 'Ryan Scott', department: 'Business Development', role: 'Client Relations Specialist', salary: 80000, joinDate: '2023-01-10' },
    { id: 19, name: 'Sophia Adams', department: 'Creative Design', role: 'Motion Graphics Designer', salary: 93000, joinDate: '2022-03-25' },
    { id: 20, name: 'Tyler Bell', department: 'Operations', role: 'Supply Chain Manager', salary: 103000, joinDate: '2021-06-19' }
  ];

  const [employees, setEmployees] = useState(initialEmployees);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [filterDepartment, setFilterDepartment] = useState('');

  // Get unique departments for filter dropdown
  const departments = [...new Set(initialEmployees.map((emp) => emp.department))];

  // Function to apply all filters and sorting
  const applyAllFiltersAndSort = (currentSearchTerm, currentDepartment, currentSortConfig) => {
    let filtered = initialEmployees.filter(
      (employee) =>
        employee.name.toLowerCase().includes(currentSearchTerm.toLowerCase()) &&
        (currentDepartment === '' || employee.department === currentDepartment)
    );

    // Apply sorting
    const { key, direction } = currentSortConfig;
    filtered = [...filtered].sort((a, b) => {
      if (typeof a[key] === 'string') {
        return direction === 'asc'
          ? a[key].localeCompare(b[key])
          : b[key].localeCompare(a[key]);
      }
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setEmployees(filtered);
  };

  // Effect to re-apply filters and sort whenever dependencies change
  useEffect(() => {
    applyAllFiltersAndSort(searchTerm, filterDepartment, sortConfig);
  }, [searchTerm, filterDepartment, sortConfig]);

  // Search functionality
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Sort functionality
  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Filter functionality
  const handleFilter = (e) => {
    setFilterDepartment(e.target.value);
  };

  // Format salary
  const formatSalary = (salary) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(salary);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Helper function to get department badge color
  const getDepartmentBadgeClass = (department) => {
    switch (department.toLowerCase()) {
      case 'tech innovation':
        return 'bg-indigo-200 text-indigo-800';
      case 'customer success':
        return 'bg-green-200 text-green-800';
      case 'creative design':
        return 'bg-purple-200 text-purple-800';
      case 'business development':
        return 'bg-yellow-200 text-yellow-800';
      case 'operations':
        return 'bg-red-220 text-red-800'; // Changed to a slightly different red
      case 'finance':
        return 'bg-teal-200 text-teal-800';
      case 'research & development':
        return 'bg-blue-200 text-blue-800';
      case 'legal':
        return 'bg-orange-200 text-orange-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  return (
    // Main container with responsive padding, background, rounded corners, and shadow
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8 flex flex-col items-center font-inter">
      {/* Tailwind CSS CDN script - add this to your public/index.html head tag */}
      {/* <script src="https://cdn.tailwindcss.com"></script> */}

      {/* Title of the employee directory */}
      <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-6 sm:mb-8 text-center leading-tight">
        Employee <span className="text-indigo-600">Directory</span>
      </h1>

      {/* Summary of current employees */}
      <div className="text-lg sm:text-xl text-gray-600 mb-6 text-center">
        Showing <span className="font-semibold text-indigo-700">{employees.length}</span> of <span className="font-semibold text-indigo-700">{initialEmployees.length}</span> employees
      </div>

      {/* Search and Filter Controls */}
      <div className="w-full max-w-4xl flex flex-col sm:flex-row gap-4 mb-8">
        {/* Search input field */}
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-700 transition duration-150 ease-in-out"
            aria-label="Search by employee name"
          />
          {/* Search icon */}
          <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true" width="20" height="20">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Department filter dropdown */}
        <select
          value={filterDepartment}
          onChange={handleFilter}
          className="w-full sm:w-auto p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white text-gray-700 transition duration-150 ease-in-out"
          aria-label="Filter by department"
        >
          <option value="">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Data Table */}
      <div className="w-full max-w-5xl overflow-x-auto rounded-xl shadow-lg bg-white">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {/* Table headers with sort functionality */}
              {['Name', 'Department', 'Role', 'Salary', 'Join Date'].map((header) => (
                <th
                  key={header}
                  onClick={() => handleSort(header.toLowerCase().replace(' ', ''))} // Convert to key name
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer select-none hover:bg-gray-100 transition duration-150 ease-in-out"
                >
                  <div className="flex items-center">
                    {header}
                    {sortConfig.key === header.toLowerCase().replace(' ', '') && (
                      <span className="ml-2">
                        {sortConfig.direction === 'asc' ? '↑' : '↓'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {employees.length > 0 ? (
              employees.map((employee, index) => (
                <tr key={employee.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  {/* Employee data cells */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {employee.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getDepartmentBadgeClass(employee.department)}`}>
                      {employee.department}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {employee.role}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatSalary(employee.salary)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(employee.joinDate)}
                  </td>
                </tr>
              ))
            ) : (
              // No results message
              <tr>
                <td colSpan="5" className="px-6 py-10 text-center text-gray-500 text-lg">
                  No employees found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
