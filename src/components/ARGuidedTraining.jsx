import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Play, Book, Award, Lock, ArrowRight } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const ARGuidedTraining = ({ user, hasSubscription }) => {
  const [selectedModule, setSelectedModule] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [paid, setPaid] = useState(hasSubscription);
  
  const { createSession } = usePaymentContext();

  const trainingModules = [
    {
      id: 1,
      title: 'TIG Welding Fundamentals',
      description: 'Learn the basics of Tungsten Inert Gas welding with AR guidance',
      duration: '45 min',
      difficulty: 'Beginner',
      steps: [
        'Equipment setup and safety check',
        'Electrode selection and preparation',
        'Arc initiation techniques',
        'Bead formation and control',
        'Quality assessment'
      ]
    },
    {
      id: 2,
      title: 'Electrical Panel Diagnosis',
      description: 'Step-by-step guide to electrical panel troubleshooting',
      duration: '60 min',
      difficulty: 'Intermediate',
      steps: [
        'Safety procedures and lockout',
        'Visual inspection techniques',
        'Voltage testing methods',
        'Circuit analysis',
        'Problem resolution'
      ]
    },
    {
      id: 3,
      title: 'Advanced Pipe Welding',
      description: 'Master pipe welding techniques with AR overlay guidance',
      duration: '90 min',
      difficulty: 'Advanced',
      steps: [
        'Pipe preparation and fitting',
        'Root pass techniques',
        'Fill pass progression',
        'Cap pass finishing',
        'Final inspection'
      ]
    }
  ];

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const startTraining = (module) => {
    if (!paid) return;
    setSelectedModule(module);
    setActiveStep(0);
  };

  const nextStep = () => {
    if (activeStep < selectedModule.steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const prevStep = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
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
          <Eye className="w-8 h-8 mr-3 text-purple-500" />
          AR-Guided Training
        </h1>
        <p className="text-gray-600 mt-2">
          Immersive augmented reality training with step-by-step guidance
        </p>
      </div>

      {!paid ? (
        <div className="card p-8 text-center">
          <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Feature</h3>
          <p className="text-gray-600 mb-6">
            Access AR-guided training modules with our premium subscription.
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
      ) : selectedModule ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{selectedModule.title}</h3>
                <button
                  onClick={() => setSelectedModule(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="ar-overlay bg-gray-900 rounded-lg p-8 text-center h-64 flex items-center justify-center">
                <div className="text-white">
                  <Eye className="w-16 h-16 mx-auto mb-4 text-purple-400" />
                  <p className="text-lg font-medium">AR View Active</p>
                  <p className="text-sm text-gray-300">Step {activeStep + 1} of {selectedModule.steps.length}</p>
                </div>
                
                {/* AR overlay indicators */}
                <div className="absolute top-4 left-4 right-4">
                  <div className="bg-purple-600 bg-opacity-90 text-white p-3 rounded-lg text-sm">
                    📍 {selectedModule.steps[activeStep]}
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between mt-4">
                <button
                  onClick={prevStep}
                  disabled={activeStep === 0}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={nextStep}
                  disabled={activeStep === selectedModule.steps.length - 1}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  Next <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Training Progress</h3>
              
              <div className="space-y-3">
                {selectedModule.steps.map((step, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg transition-colors ${
                      index === activeStep
                        ? 'bg-purple-100 border border-purple-300'
                        : index < activeStep
                        ? 'bg-green-100 border border-green-300'
                        : 'bg-gray-50 border border-gray-200'
                    }`}
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium mr-3 ${
                          index === activeStep
                            ? 'bg-purple-500 text-white'
                            : index < activeStep
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-300 text-gray-600'
                        }`}
                      >
                        {index < activeStep ? '✓' : index + 1}
                      </div>
                      <span className={`${
                        index === activeStep ? 'font-medium text-purple-700' : 
                        index < activeStep ? 'text-green-700' : 'text-gray-600'
                      }`}>
                        {step}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AR Instructions</h3>
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start">
                    <Eye className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-blue-800">Current Step</p>
                      <p className="text-blue-700 text-sm">{selectedModule.steps[activeStep]}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <p>• Follow the AR overlays on your device</p>
                  <p>• Complete each step before proceeding</p>
                  <p>• Use voice commands for hands-free navigation</p>
                  <p>• Pause training anytime for safety</p>
                </div>
              </div>
            </div>

            {activeStep === selectedModule.steps.length - 1 && (
              <div className="card p-6 bg-green-50">
                <div className="text-center">
                  <Award className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <h3 className="text-lg font-semibold text-green-800">Training Complete!</h3>
                  <p className="text-green-700 text-sm">
                    Congratulations on completing {selectedModule.title}
                  </p>
                  <button
                    onClick={() => setSelectedModule(null)}
                    className="btn-primary mt-4"
                  >
                    Return to Modules
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainingModules.map((module) => (
            <div key={module.id} className="card p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <Book className="w-8 h-8 text-purple-500" />
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  module.difficulty === 'Beginner' ? 'bg-green-100 text-green-800' :
                  module.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {module.difficulty}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{module.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{module.description}</p>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>Duration: {module.duration}</span>
                <span>{module.steps.length} steps</span>
              </div>
              
              <button
                onClick={() => startTraining(module)}
                className="btn-primary w-full flex items-center justify-center"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Training
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ARGuidedTraining;