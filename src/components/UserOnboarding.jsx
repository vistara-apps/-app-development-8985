import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Wrench, Zap, Users } from 'lucide-react';

const UserOnboarding = ({ setUser }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    experience_level: '',
    specialization: ''
  });
  
  const navigate = useNavigate();

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    const user = {
      id: Date.now(),
      ...formData
    };
    setUser(user);
    navigate('/');
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
          <h2 className="mt-6 text-3xl font-bold text-white drop-shadow-lg">
            Welcome to TradesMentor
          </h2>
          <p className="mt-2 text-sm text-white/90 drop-shadow">
            Elevate your trade skills with real-time AR coaching
          </p>
        </div>

        <div className="card p-8">
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input
                    id="fullName"
                    type="text"
                    className="input w-full mt-1"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    required
                    aria-describedby="fullName-help"
                  />
                  <div id="fullName-help" className="sr-only">Enter your full legal name</div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    className="input w-full mt-1"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="Enter your email"
                    required
                    aria-describedby="email-help"
                  />
                  <div id="email-help" className="sr-only">Enter a valid email address for account notifications</div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <fieldset>
                <legend className="text-lg font-semibold text-gray-900 mb-4">Select Your Role</legend>
                <div className="space-y-3" role="radiogroup" aria-labelledby="role-legend">
                  {['Individual Tradesperson', 'Team Lead', 'Training Manager', 'Enterprise Admin'].map((role) => (
                    <label key={role} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50 focus-within:ring-2 focus-within:ring-blue-500">
                      <input
                        type="radio"
                        name="role"
                        value={role}
                        checked={formData.role === role}
                        onChange={(e) => handleInputChange('role', e.target.value)}
                        className="mr-3 focus:ring-2 focus:ring-blue-500"
                        aria-describedby={`role-${role.replace(/\s+/g, '-').toLowerCase()}-desc`}
                      />
                      <div className="flex items-center">
                        <Users className="w-5 h-5 mr-2 text-blue-500" aria-hidden="true" />
                        <span className="font-medium">{role}</span>
                      </div>
                      <div id={`role-${role.replace(/\s+/g, '-').toLowerCase()}-desc`} className="sr-only">
                        Select {role} as your primary role
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Experience Level</h3>
              <div className="space-y-3">
                {['Beginner (0-2 years)', 'Intermediate (3-7 years)', 'Advanced (8-15 years)', 'Expert (15+ years)'].map((level) => (
                  <label key={level} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="experience"
                      value={level}
                      checked={formData.experience_level === level}
                      onChange={(e) => handleInputChange('experience_level', e.target.value)}
                      className="mr-3"
                    />
                    <span className="font-medium">{level}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Trade Specialization</h3>
              <div className="space-y-3">
                {[
                  { name: 'Welding', icon: Wrench },
                  { name: 'Electrical Work', icon: Zap },
                  { name: 'Both Welding & Electrical', icon: Users }
                ].map(({ name, icon: Icon }) => (
                  <label key={name} className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="specialization"
                      value={name}
                      checked={formData.specialization === name}
                      onChange={(e) => handleInputChange('specialization', e.target.value)}
                      className="mr-3"
                    />
                    <div className="flex items-center">
                      <Icon className="w-5 h-5 mr-2 text-blue-500" />
                      <span className="font-medium">{name}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                onClick={prevStep}
                className="btn-secondary"
              >
                Previous
              </button>
            )}
            
            {step < 4 ? (
              <button
                onClick={nextStep}
                disabled={step === 1 && (!formData.name || !formData.email)}
                className="btn-primary ml-auto flex items-center"
              >
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!formData.specialization}
                className="btn-primary ml-auto flex items-center"
              >
                Get Started <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            )}
          </div>

          <div className="flex justify-center mt-6">
            <div className="flex space-x-2">
              {[1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  className={`w-3 h-3 rounded-full ${
                    num <= step ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserOnboarding;
