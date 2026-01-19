import { useState, useEffect } from 'react';
import AssessmentForm from './components/AssessmentForm';
import ResultsView from './components/ResultsView';
import SubmissionsViewer from './components/SubmissionsViewer';
import ConfigurationManager from './components/ConfigurationManager';
import AdminLogin from './components/AdminLogin';
import { calculateScore } from './utils/scoringEngine';
import { runAllTests } from './utils/scoringTests';

function App() {
  const [currentView, setCurrentView] = useState('form'); // 'form', 'results', 'test', 'admin', 'submissions', 'config'
  const [results, setResults] = useState(null);
  const [testResults, setTestResults] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  // Check if admin is already authenticated
  useEffect(() => {
    const session = sessionStorage.getItem('tidy-haus-admin-session');
    if (session === 'authenticated') {
      setIsAdminAuthenticated(true);
    }
  }, []);

  const handleAdminClick = () => {
    if (isAdminAuthenticated) {
      setCurrentView('admin');
    } else {
      setShowAdminLogin(true);
    }
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setShowAdminLogin(false);
    setCurrentView('admin');
  };

  const handleAdminLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      sessionStorage.removeItem('tidy-haus-admin-session');
      setIsAdminAuthenticated(false);
      setCurrentView('form');
    }
  };

  const handleSubmitAssessment = (assessmentData) => {
    try {
      const calculatedResults = calculateScore(assessmentData);
      setResults({ ...calculatedResults, workerName: assessmentData.workerName });
      setCurrentView('results');
      
      // Save to localStorage
      const submissions = JSON.parse(localStorage.getItem('tidy-haus-submissions') || '[]');
      submissions.push({
        id: Date.now(),
        timestamp: new Date().toISOString(),
        data: assessmentData,
        results: calculatedResults
      });
      localStorage.setItem('tidy-haus-submissions', JSON.stringify(submissions));
    } catch (error) {
      console.error('Error calculating results:', error);
      alert('Error calculating results. Please check your input.');
    }
  };

  const handleNewAssessment = () => {
    setResults(null);
    setSelectedSubmission(null);
    setCurrentView('form');
    localStorage.removeItem('tidy-haus-assessment-draft');
  };

  const handleRunTests = () => {
    const originalLog = console.log;
    let output = '';
    
    console.log = (...args) => {
      output += args.join(' ') + '\n';
      originalLog(...args);
    };
    
    runAllTests();
    
    console.log = originalLog;
    setTestResults(output);
  };

  const handleViewSubmissionDetails = (submission) => {
    setSelectedSubmission(submission);
    setResults({ ...submission.results, workerName: submission.data.workerName });
    setCurrentView('results');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Admin Login Modal */}
      {showAdminLogin && !isAdminAuthenticated && (
        <div className="fixed inset-0 z-50">
          <AdminLogin onLoginSuccess={handleAdminLoginSuccess} />
        </div>
      )}

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Logo */}
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg shadow-lg">
                <span className="text-white font-bold text-xl">TH</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Tidy Haus</h1>
                <p className="text-sm text-gray-600 mt-1">Skills Assessment & Pay Calculator</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentView('form')}
                className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                New Assessment
              </button>
              {isAdminAuthenticated && (
                <>
                  <button
                    onClick={() => setCurrentView('submissions')}
                    className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    View All
                  </button>
                  <button
                    onClick={() => setCurrentView('test')}
                    className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Tests
                  </button>
                </>
              )}
              <button
                onClick={handleAdminClick}
                className={`px-4 py-2 text-sm rounded-lg transition-colors flex items-center gap-2 ${
                  isAdminAuthenticated 
                    ? 'bg-purple-600 text-white hover:bg-purple-700' 
                    : 'border border-purple-600 text-purple-600 hover:bg-purple-50'
                }`}
              >
                {isAdminAuthenticated && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )}
                Admin
              </button>
              {isAdminAuthenticated && (
                <button
                  onClick={handleAdminLogout}
                  className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {currentView === 'form' && (
          <AssessmentForm onSubmit={handleSubmitAssessment} />
        )}

        {currentView === 'results' && results && (
          <ResultsView 
            results={results} 
            onNewAssessment={handleNewAssessment}
            isHistorical={!!selectedSubmission}
          />
        )}

        {currentView === 'submissions' && (
          <SubmissionsViewer
            onViewDetails={handleViewSubmissionDetails}
          />
        )}

        {currentView === 'admin' && (
          <div className="space-y-6">
            {/* Admin Menu */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Admin Panel</h2>
              <p className="text-gray-600 mb-6">Manage system settings and view analytics</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => setCurrentView('submissions')}
                  className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">
                      View Submissions
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Browse, filter, and export all assessment submissions
                  </p>
                </button>

                <button
                  onClick={() => setCurrentView('config')}
                  className="p-6 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-left group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600">
                      Configuration
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Manage pay rates, skills, and system settings
                  </p>
                </button>

                <button
                  onClick={() => {
                    const currentPassword = prompt('Enter current admin password:');
                    const adminPassword = localStorage.getItem('tidy-haus-admin-password') || 'admin123';
                    
                    if (currentPassword === adminPassword) {
                      const newPassword = prompt('Enter new admin password (minimum 6 characters):');
                      if (newPassword && newPassword.length >= 6) {
                        const confirmPassword = prompt('Confirm new password:');
                        if (newPassword === confirmPassword) {
                          localStorage.setItem('tidy-haus-admin-password', newPassword);
                          alert('Admin password updated successfully!');
                        } else {
                          alert('Passwords do not match.');
                        }
                      } else {
                        alert('Password must be at least 6 characters.');
                      }
                    } else {
                      alert('Incorrect current password.');
                    }
                  }}
                  className="p-6 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-left group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                    </svg>
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-green-600">
                      Change Password
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    Update your admin password for security
                  </p>
                </button>
              </div>
            </div>
          </div>
        )}

        {currentView === 'config' && (
          <ConfigurationManager />
        )}

        {currentView === 'test' && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Scoring Engine Tests</h2>
              <button
                onClick={handleRunTests}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
              >
                Run Tests
              </button>
            </div>
            
            {testResults ? (
              <div className="bg-gray-900 text-green-400 font-mono text-sm p-4 rounded-lg overflow-x-auto">
                <pre>{testResults}</pre>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-12">
                Click "Run Tests" to verify the scoring engine
              </div>
            )}

            <div className="mt-6">
              <button
                onClick={() => setCurrentView('form')}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                ← Back to Assessment Form
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 text-center text-sm text-gray-500">
        <p>Tidy Haus Skills Assessment System • Phase 3: Admin Panel Complete</p>
      </footer>
    </div>
  );
}

export default App;
