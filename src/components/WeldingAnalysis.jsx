import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Play, Square, AlertCircle, CheckCircle, Lock } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useToast } from '../hooks/useToast';
import { ToastContainer } from './Toast';
import LoadingSpinner, { ButtonSpinner } from './LoadingSpinner';

const WeldingAnalysis = ({ user, hasSubscription }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [stream, setStream] = useState(null);
  const [paid, setPaid] = useState(hasSubscription);
  const [isLoadingCamera, setIsLoadingCamera] = useState(false);
  const videoRef = useRef(null);
  
  const { createSession } = usePaymentContext();
  const { toasts, removeToast, showSuccess, showError } = useToast();

  const startAnalysis = async () => {
    if (!paid) return;
    
    setIsLoadingCamera(true);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsAnalyzing(true);
      showSuccess('Camera connected successfully. Starting weld analysis...');
      
      // Simulate real-time weld analysis
      const interval = setInterval(() => {
        const quality = Math.random() > 0.7 ? 'good' : Math.random() > 0.4 ? 'warning' : 'poor';
        const score = quality === 'good' ? 85 + Math.random() * 15 : 
                     quality === 'warning' ? 60 + Math.random() * 25 : 
                     30 + Math.random() * 30;
        
        setAnalysisData({
          quality,
          score: Math.round(score),
          temperature: 1200 + Math.random() * 400,
          speed: 15 + Math.random() * 10,
          timestamp: new Date().toLocaleTimeString()
        });
      }, 2000);
      
      return () => clearInterval(interval);
    } catch (error) {
      console.error('Error accessing camera:', error);
      showError('Failed to access camera. Please check permissions and try again.');
    } finally {
      setIsLoadingCamera(false);
    }
  };

  const stopAnalysis = () => {
    setIsAnalyzing(false);
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setAnalysisData(null);
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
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
          <Camera className="w-8 h-8 mr-3 text-orange-500" />
          Welding Analysis
        </h1>
        <p className="text-gray-600 mt-2">
          Real-time computer vision analysis of your welding process
        </p>
      </div>

      {!paid ? (
        <div className="card p-8 text-center">
          <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Feature</h3>
          <p className="text-gray-600 mb-6">
            Access real-time welding analysis with our premium subscription.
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
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Camera Feed</h3>
              <div className={`ar-overlay bg-gray-900 rounded-lg overflow-hidden h-64 ${isAnalyzing ? 'weld-analysis-active' : ''}`}>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                {!stream && (
                  <div className="absolute inset-0 flex items-center justify-center text-white">
                    <Camera className="w-16 h-16 text-gray-400" />
                  </div>
                )}
                
                {analysisData && (
                  <div className="absolute top-4 left-4 right-4">
                    <div className="bg-black bg-opacity-75 text-white p-3 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Quality Score</span>
                        <span className={`font-bold ${
                          analysisData.quality === 'good' ? 'text-green-400' :
                          analysisData.quality === 'warning' ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                          {analysisData.score}%
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex justify-center mt-4 space-x-4">
                {!isAnalyzing ? (
                  <button 
                    onClick={startAnalysis} 
                    disabled={isLoadingCamera}
                    className="btn-primary flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoadingCamera ? (
                      <>
                        <ButtonSpinner className="mr-2" />
                        Connecting Camera...
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Start Analysis
                      </>
                    )}
                  </button>
                ) : (
                  <button onClick={stopAnalysis} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium flex items-center">
                    <Square className="w-4 h-4 mr-2" />
                    Stop Analysis
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {analysisData && (
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Real-time Metrics</h3>
                <div className="space-y-4">
                  <div className={`quality-indicator p-3 rounded-lg border ${
                    analysisData.quality === 'good' ? 'quality-good' :
                    analysisData.quality === 'warning' ? 'quality-warning' : 'quality-poor'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        {analysisData.quality === 'good' ? 
                          <CheckCircle className="w-5 h-5 mr-2" /> :
                          <AlertCircle className="w-5 h-5 mr-2" />
                        }
                        <span className="font-medium">Weld Quality</span>
                      </div>
                      <span className="font-bold">{analysisData.score}%</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">Temperature</p>
                      <p className="font-semibold text-lg">{Math.round(analysisData.temperature)}°F</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">Travel Speed</p>
                      <p className="font-semibold text-lg">{analysisData.speed.toFixed(1)} in/min</p>
                    </div>
                  </div>
                  
                  <div className="text-xs text-gray-500">
                    Last updated: {analysisData.timestamp}
                  </div>
                </div>
              </div>
            )}

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Analysis Guidelines</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p>Position camera 12-18 inches from weld area</p>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p>Ensure adequate lighting for optimal detection</p>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p>Keep camera steady during welding process</p>
                </div>
                <div className="flex items-start">
                  <AlertCircle className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                  <p>Wear appropriate protective equipment</p>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Sessions</h3>
              <div className="space-y-3">
                {[
                  { date: 'Today 2:30 PM', score: 89, quality: 'Good' },
                  { date: 'Today 10:15 AM', score: 76, quality: 'Fair' },
                  { date: 'Yesterday', score: 92, quality: 'Excellent' }
                ].map((session, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <div>
                      <p className="font-medium text-gray-900">{session.date}</p>
                      <p className="text-sm text-gray-600">Quality: {session.quality}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-blue-600">{session.score}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default WeldingAnalysis;
