import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Clock, Users, AlertTriangle, Shield, Search, Filter, ChevronRight, X, Eye, Activity } from 'lucide-react';

// Mock data for the dashboard
const generateMockData = () => {
  const now = new Date();
  const timelineData = [];
  const queueData = [];
  const auditData = [];
  
  // Generate timeline data for last 24 hours
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    timelineData.push({
      time: time.toISOString().substr(11, 5),
      timestamp: time.getTime(),
      HIGH: Math.floor(Math.random() * 10) + 5,
      MEDIUM: Math.floor(Math.random() * 15) + 10,
      LOW: Math.floor(Math.random() * 20) + 15
    });
  }
  
  // Generate review queue data
  const languages = ['English', 'Hindi', 'Spanish', 'French'];
  const riskLevels = ['HIGH', 'MEDIUM', 'LOW'];
  
  for (let i = 0; i < 50; i++) {
    queueData.push({
      id: `CASE_${String(i + 1).padStart(4, '0')}`,
      timestamp: new Date(now.getTime() - Math.random() * 86400000).toISOString(),
      risk_score: Math.random(),
      risk_level: riskLevels[Math.floor(Math.random() * riskLevels.length)],
      language: languages[Math.floor(Math.random() * languages.length)],
      word_count: Math.floor(Math.random() * 200) + 50,
      status: Math.random() > 0.7 ? 'REVIEWED' : 'PENDING',
      scrubbed_text: `This is a sample scrubbed text for case ${i + 1}. It contains various emotional indicators and potential risk signals that need professional review.`,
      shap_tokens: [
        { token: 'feeling', score: 0.8, isPositive: false },
        { token: 'hopeless', score: 0.9, isPositive: false },
        { token: 'but', score: 0.2, isPositive: true },
        { token: 'tomorrow', score: 0.6, isPositive: true },
        { token: 'difficult', score: 0.7, isPositive: false }
      ]
    });
  }
  
  // Generate audit log data
  for (let i = 0; i < 20; i++) {
    auditData.push({
      timestamp: new Date(now.getTime() - Math.random() * 3600000).toISOString(),
      action: ['CASE_REVIEWED', 'MODEL_PREDICTION', 'SYSTEM_ALERT', 'USER_LOGIN'][Math.floor(Math.random() * 4)],
      user: `user${Math.floor(Math.random() * 10) + 1}`,
      details: `Action performed on case CASE_${String(Math.floor(Math.random() * 50) + 1).padStart(4, '0')}`
    });
  }
  
  return { timelineData, queueData, auditData };
};

const SuvidhaReviewDashboard = () => {
  const [mockData, setMockData] = useState(() => generateMockData());
  const [selectedCase, setSelectedCase] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  const itemsPerPage = 10;
  
  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setMockData(generateMockData());
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Calculate KPIs
  const openCases = mockData.queueData.filter(c => c.status === 'PENDING').length;
  const highRiskCases = mockData.queueData.filter(c => c.risk_level === 'HIGH' && c.status === 'PENDING').length;
  const avgReviewTime = '2.3 min';
  const totalCases = mockData.queueData.length;
  
  // Fairness data
  const fairnessData = [
    { language: 'English', disparity: 0.08, threshold: 0.10 },
    { language: 'Hindi', disparity: 0.12, threshold: 0.10 },
    { language: 'Spanish', disparity: 0.06, threshold: 0.10 },
    { language: 'French', disparity: 0.09, threshold: 0.10 }
  ];
  
  // Filter and paginate queue data
  const filteredData = mockData.queueData.filter(item => {
    const matchesSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.language.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterRisk === 'ALL' || item.risk_level === filterRisk;
    return matchesSearch && matchesFilter;
  });
  
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  
  const getRiskColor = (risk) => {
    switch (risk) {
      case 'HIGH': return 'text-red-500 bg-red-50 dark:bg-red-900/20';
      case 'MEDIUM': return 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      case 'LOW': return 'text-green-500 bg-green-50 dark:bg-green-900/20';
      default: return 'text-gray-500 bg-gray-50 dark:bg-gray-900/20';
    }
  };
  
  const getShapColor = (score, isPositive) => {
    const intensity = Math.min(score, 1) * 255;
    if (isPositive) {
      return `rgba(34, 197, 94, ${score})`;
    } else {
      return `rgba(239, 68, 68, ${score})`;
    }
  };

  const themeClass = isDarkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900';

  return (
    <div className={`min-h-screen p-4 ${themeClass}`}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Suvidha Review Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Mental Health Risk Assessment System</p>
          </div>
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
          >
            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Open Cases</p>
                <p className="text-2xl font-bold">{openCases}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">High Risk</p>
                <p className="text-2xl font-bold text-red-500">{highRiskCases}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Avg Review Time</p>
                <p className="text-2xl font-bold">{avgReviewTime}</p>
              </div>
              <Clock className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Cases</p>
                <p className="text-2xl font-bold">{totalCases}</p>
              </div>
              <Activity className="h-8 w-8 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Risk Timeline */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Risk Timeline (Last 24 Hours)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={mockData.timelineData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="time" stroke={isDarkMode ? '#9CA3AF' : '#6B7280'} />
              <YAxis stroke={isDarkMode ? '#9CA3AF' : '#6B7280'} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
                  border: isDarkMode ? '1px solid #374151' : '1px solid #E5E7EB',
                  color: isDarkMode ? '#FFFFFF' : '#000000'
                }}
              />
              <Area type="monotone" dataKey="HIGH" stackId="1" stroke="#ef4444" fill="#ef4444" />
              <Area type="monotone" dataKey="MEDIUM" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
              <Area type="monotone" dataKey="LOW" stackId="1" stroke="#22c55e" fill="#22c55e" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Review Queue */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Review Queue</h3>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search cases..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
                  />
                </div>
                <select
                  value={filterRisk}
                  onChange={(e) => setFilterRisk(e.target.value)}
                  className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
                >
                  <option value="ALL">All Risk Levels</option>
                  <option value="HIGH">High Risk</option>
                  <option value="MEDIUM">Medium Risk</option>
                  <option value="LOW">Low Risk</option>
                </select>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-2">Case ID</th>
                    <th className="text-left py-3 px-2">Risk Level</th>
                    <th className="text-left py-3 px-2">Language</th>
                    <th className="text-left py-3 px-2">Status</th>
                    <th className="text-left py-3 px-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="py-3 px-2 font-mono text-xs">{item.id}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(item.risk_level)}`}>
                          {item.risk_level}
                        </span>
                      </td>
                      <td className="py-3 px-2">{item.language}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.status === 'REVIEWED' 
                            ? 'text-green-700 bg-green-100 dark:bg-green-900/20' 
                            : 'text-yellow-700 bg-yellow-100 dark:bg-yellow-900/20'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <button
                          onClick={() => setSelectedCase(item)}
                          className="flex items-center gap-1 px-2 py-1 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                        >
                          <Eye className="h-4 w-4" />
                          Review
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Pagination */}
            <div className="flex justify-between items-center mt-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} cases
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Fairness Widget */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold mb-4">Fairness Monitoring</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={fairnessData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                <XAxis type="number" domain={[0, 0.15]} stroke={isDarkMode ? '#9CA3AF' : '#6B7280'} />
                <YAxis type="category" dataKey="language" stroke={isDarkMode ? '#9CA3AF' : '#6B7280'} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: isDarkMode ? '#1F2937' : '#FFFFFF',
                    border: isDarkMode ? '1px solid #374151' : '1px solid #E5E7EB',
                    color: isDarkMode ? '#FFFFFF' : '#000000'
                  }}
                />
                <Bar dataKey="disparity" fill="#8884d8" />
                <Bar dataKey="threshold" fill="#ff7300" />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              Blue: Current disparity, Orange: Threshold (10%)
            </p>
          </div>
        </div>

        {/* Audit Log */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Recent Audit Events</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {mockData.auditData.map((log, index) => (
              <div key={index} className="flex justify-between items-center py-2 px-3 bg-gray-50 dark:bg-gray-700 rounded">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </span>
                  <span className="font-medium text-sm">{log.action}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{log.user}</span>
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">{log.details}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Case Detail Slide-over */}
      {selectedCase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-end z-50">
          <div className="w-full max-w-2xl bg-white dark:bg-gray-800 shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Case Details: {selectedCase.id}</h2>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Case Metadata */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">Risk Score</label>
                    <p className="text-lg font-semibold">{selectedCase.risk_score.toFixed(3)}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">Risk Level</label>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(selectedCase.risk_level)}`}>
                      {selectedCase.risk_level}
                    </span>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">Language</label>
                    <p className="text-lg">{selectedCase.language}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">Word Count</label>
                    <p className="text-lg">{selectedCase.word_count}</p>
                  </div>
                </div>

                {/* Scrubbed Text */}
                <div>
                  <label className="text-sm text-gray-600 dark:text-gray-400 block mb-2">Scrubbed Text</label>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm leading-relaxed">{selectedCase.scrubbed_text}</p>
                  </div>
                </div>

                {/* SHAP Token Heatmap */}
                <div>
                  <label className="text-sm text-gray-600 dark:text-gray-400 block mb-2">
                    SHAP Token Analysis
                  </label>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div className="flex flex-wrap gap-1">
                      {selectedCase.shap_tokens.map((token, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 rounded text-sm font-medium text-white"
                          style={{
                            backgroundColor: getShapColor(token.score, token.isPositive),
                          }}
                          title={`${token.token}: ${token.score.toFixed(3)} (${token.isPositive ? 'Positive' : 'Negative'} impact)`}
                        >
                          {token.token}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                      Red: Increases risk, Green: Decreases risk. Intensity shows contribution strength.
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
                    Mark as Reviewed
                  </button>
                  <button className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                    Flag for Follow-up
                  </button>
                  <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                    Escalate Immediately
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuvidhaReviewDashboard;