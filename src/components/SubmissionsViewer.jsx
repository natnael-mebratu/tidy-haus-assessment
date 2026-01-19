import { useState, useEffect } from 'react';

function SubmissionsViewer({ onViewDetails, onDelete }) {
  const [submissions, setSubmissions] = useState([]);
  const [filteredSubmissions, setFilteredSubmissions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');
  const [filterRegion, setFilterRegion] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  // Load submissions from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('tidy-haus-submissions');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setSubmissions(data);
        setFilteredSubmissions(data);
      } catch (e) {
        console.error('Failed to load submissions:', e);
      }
    }
  }, []);

  // Apply filters and search
  useEffect(() => {
    let filtered = [...submissions];

    // Search by name
    if (searchTerm) {
      filtered = filtered.filter(sub =>
        sub.data.workerName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by level
    if (filterLevel !== 'all') {
      filtered = filtered.filter(sub =>
        sub.results.qualifiedLevel === parseInt(filterLevel)
      );
    }

    // Filter by region
    if (filterRegion !== 'all') {
      filtered = filtered.filter(sub =>
        sub.data.region === filterRegion
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return new Date(b.timestamp) - new Date(a.timestamp);
        case 'date-asc':
          return new Date(a.timestamp) - new Date(b.timestamp);
        case 'name-asc':
          return (a.data.workerName || '').localeCompare(b.data.workerName || '');
        case 'name-desc':
          return (b.data.workerName || '').localeCompare(a.data.workerName || '');
        case 'level-desc':
          return b.results.qualifiedLevel - a.results.qualifiedLevel;
        case 'level-asc':
          return a.results.qualifiedLevel - b.results.qualifiedLevel;
        case 'points-desc':
          return b.results.totalPoints - a.results.totalPoints;
        case 'points-asc':
          return a.results.totalPoints - b.results.totalPoints;
        default:
          return 0;
      }
    });

    setFilteredSubmissions(filtered);
  }, [submissions, searchTerm, filterLevel, filterRegion, sortBy]);

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this submission?')) {
      const updated = submissions.filter(sub => sub.id !== id);
      setSubmissions(updated);
      localStorage.setItem('tidy-haus-submissions', JSON.stringify(updated));
    }
  };

  const handleDeleteAll = () => {
    if (confirm('Are you sure you want to delete ALL submissions? This cannot be undone!')) {
      setSubmissions([]);
      localStorage.setItem('tidy-haus-submissions', JSON.stringify([]));
    }
  };

  const handleExportAll = () => {
    if (filteredSubmissions.length === 0) {
      alert('No submissions to export');
      return;
    }

    const csvData = [
      ['Tidy Haus Assessment Submissions'],
      ['Exported:', new Date().toLocaleString()],
      [''],
      ['Worker Name', 'Region', 'Date', 'Total Points', 'Level', 'Pay Rate']
    ];

    filteredSubmissions.forEach(sub => {
      csvData.push([
        sub.data.workerName || 'N/A',
        sub.data.region,
        new Date(sub.timestamp).toLocaleDateString(),
        sub.results.totalPoints,
        sub.results.qualifiedLevel > 0 ? `Level ${sub.results.qualifiedLevel}` : 'Not Qualified',
        `$${sub.results.payRate}`
      ]);
    });

    const csvString = csvData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `all-submissions-${Date.now()}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Get unique regions from submissions
  const uniqueRegions = [...new Set(submissions.map(sub => sub.data.region))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">All Submissions</h2>
          <p className="text-sm text-gray-600 mt-1">
            {filteredSubmissions.length} {filteredSubmissions.length === 1 ? 'assessment' : 'assessments'} found
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleExportAll}
            disabled={filteredSubmissions.length === 0}
            className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export All
          </button>
          <button
            onClick={handleDeleteAll}
            disabled={submissions.length === 0}
            className="px-4 py-2 border-2 border-red-600 text-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Delete All
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search by Name
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Enter worker name..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Filter by Level */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Level
            </label>
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Levels</option>
              <option value="0">Not Qualified</option>
              <option value="1">Level 1</option>
              <option value="2">Level 2</option>
              <option value="3">Level 3</option>
              <option value="4">Level 4</option>
              <option value="5">Level 5</option>
              <option value="6">Level 6</option>
            </select>
          </div>

          {/* Filter by Region */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Region
            </label>
            <select
              value={filterRegion}
              onChange={(e) => setFilterRegion(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Regions</option>
              {uniqueRegions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="date-desc">Date (Newest First)</option>
              <option value="date-asc">Date (Oldest First)</option>
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="level-desc">Level (Highest First)</option>
              <option value="level-asc">Level (Lowest First)</option>
              <option value="points-desc">Points (Highest First)</option>
              <option value="points-asc">Points (Lowest First)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Submissions Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {filteredSubmissions.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No submissions found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {submissions.length === 0 
                ? 'Complete an assessment to see it here.'
                : 'Try adjusting your filters.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Worker Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Region
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Points
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Level
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pay Rate
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSubmissions.map((submission) => (
                  <tr key={submission.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {submission.data.workerName || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{submission.data.region}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(submission.timestamp).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        {new Date(submission.timestamp).toLocaleTimeString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-blue-600">
                        {submission.results.totalPoints}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        submission.results.qualifiedLevel === 0
                          ? 'bg-gray-100 text-gray-800'
                          : submission.results.qualifiedLevel <= 2
                          ? 'bg-yellow-100 text-yellow-800'
                          : submission.results.qualifiedLevel <= 4
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {submission.results.qualifiedLevel > 0 
                          ? `Level ${submission.results.qualifiedLevel}` 
                          : 'Not Qualified'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        ${submission.results.payRate}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => onViewDetails(submission)}
                        className="text-blue-600 hover:text-blue-900 mr-4"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDelete(submission.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default SubmissionsViewer;
