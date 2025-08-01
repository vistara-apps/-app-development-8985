import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Activity, AlertTriangle, CheckCircle, Lock, Scan } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ElectricalDiagnostics = ({ user, hasSubscription }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [diagnosticData, setDiagnosticData] = useState(null);
  const [paid, setPaid] = useState(hasSubscription);
  
  const { createSession } = usePaymentContext();

  const startDiagnostic = () => {
    if (!paid) return;
    
    setIsScanning(true);
    
    // Simulate electrical diagnostic scan
    setTimeout(() => {
      const issues = [
        { type: 'voltage', severity: 'warning', message: 'Voltage fluctuation detected in Circuit A' },
        { type: 'current', severity: 'good', message: 'Current flow within normal parameters' },
        { type: 'resistance', severity: 'critical', message: 'High resistance detected in Junction B' },
        { type: 'ground', severity: 'good', message: 'Grounding system functioning properly' }
      ].filter(() => Math.random() > 0.3);

      setDiagnosticData({
        timestamp: new Date().toLocaleTimeString(),
        issues,
        overallStatus: issues.some(i => i.severity === 'critical') ? 'critical' : 
                      issues.some(i => i.severity === 'warning') ? 'warning' : 'good',
        voltage: 240 + (Math.random() - 0.5) * 20,
        current: 15 + (Math.random() - 0.5) * 5,
        frequency: 60 + (Math.random() - 0.5) * 2
      });
      setIsScanning(false);
    }, 3000);
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto py-6 px-4 text-center">
        <p className="text-gray-600">Please complete onboarding first.</p>
        <Link to="/" className="btn-primary mt-4">Go to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Zap className="w-8 h-8 mr-3 text-blue-500" />
          Electrical Diagnostics
        </h1>
        <p className="text-gray-600 mt-2">
          Intelligent analysis and fault detection for electrical systems
        </p>
      </div>

      {!paid ? (
        <div className="card p-8 text-center">
          <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Feature</h3>
          <p className="text-gray-600 mb-6">
            Access advanced electrical diagnostics with our premium subscription.
          </p>
          <div className="space-y-4">
            <button onClick={handlePayment} className="btn-primary">
              Subscribe for $29/month
            </button>
            <p className="text-sm text-gray-500">
              Or <Link to="/subscribe" className="text-blue-500 hover:underline">view all plans</Link>
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">System Scanner</h3>
              <div className="bg-gray-900 rounded-lg p-8 text-center">
                {isScanning ? (
                  <div className="space-y-4">
                    <div className="w-16 h-16 mx-auto border-4 border-blue-300 border-t-blue-600 rounded-full animate-spin"></div>
                    <p className="text-white">Scanning electrical systems...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Scan className="w-16 h-16 text-blue-400 mx-auto" />
                    <p className="text-white">Ready to scan electrical systems</p>
                    <button onClick={startDiagnostic} className="btn-primary">
                      <Activity className="w-4 h-4 mr-2" />
                      Start Diagnostic
                    </button>
                  </div>
                )}
              </div>
            </div>

            {diagnosticData && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">System Readings</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-sm text-gray-600">Voltage</p>
                    <p className="font-semibold text-lg">{diagnosticData.voltage.toFixed(1)}V</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-sm text-gray-600">Current</p>
                    <p className="font-semibold text-lg">{diagnosticData.current.toFixed(1)}A</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <p className="text-sm text-gray-600">Frequency</p>
                    <p className="font-semibold text-lg">{diagnosticData.frequency.toFixed(1)}Hz</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {diagnosticData && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Diagnostic Results</h3>
                <div className={`p-4 rounded-lg mb-4 ${
                  diagnosticData.overallStatus === 'good' ? 'bg-green-100 text-green-800' :
                  diagnosticData.overallStatus === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  <div className="flex items-center">
                    {diagnosticData.overallStatus === 'good' ? 
                      <CheckCircle className="w-5 h-5 mr-2" /> :
                      <AlertTriangle className="w-5 h-5 mr-2" />
                    }
                    <span className="font-medium">
                      System Status: {diagnosticData.overallStatus === 'good' ? 'Healthy' : 
                                     diagnosticData.overallStatus === 'warning' ? 'Needs Attention' : 'Critical Issues'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {diagnosticData.issues.map((issue, index) => (
                    <div key={index} className={`p-3 rounded-lg border ${
                      issue.severity === 'good' ? 'bg-green-50 border-green-200' :
                      issue.severity === 'warning' ? 'bg-yellow-50 border-yellow-200' :
                      'bg-red-50 border-red-200'
                    }`}>
                      <div className="flex items-start">
                        {issue.severity === 'good' ? 
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" /> :
                          <AlertTriangle className="w-4 h-4 text-yellow-500 mr-2 mt-0.5 flex-shrink-0" />
                        }
                        <p className={`text-sm ${
                          issue.severity === 'good' ? 'text-green-700' :
                          issue.severity === 'warning' ? 'text-yellow-700' :
                          'text-red-700'
                        }`}>
                          {issue.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-xs text-gray-500 mt-4">
                  Scan completed: {diagnosticData.timestamp}
                </div>
              </div>
            )}

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Safety Checklist</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p>Turn off power before diagnostic testing</p>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p>Use proper PPE and safety equipment</p>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p>Verify lockout/tagout procedures</p>
                </div>
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p>Test equipment calibration before use</p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Diagnostics</h3>
              <div className="space-y-3">
                {[
                  { date: 'Today 1:45 PM', status: 'Warning', issue: 'Voltage irregularity' },
                  { date: 'Today 9:20 AM', status: 'Good', issue: 'System healthy' },
                  { date: 'Yesterday', status: 'Critical', issue: 'Ground fault detected' }
                ].map((diagnostic, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <div>
                      <p className="font-medium text-gray-900">{diagnostic.date}</p>
                      <p className="text-sm text-gray-600">{diagnostic.issue}</p>
                    </div>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                      diagnostic.status === 'Good' ? 'bg-green-100 text-green-800' :
                      diagnostic.status === 'Warning' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {diagnostic.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ElectricalDiagnostics;