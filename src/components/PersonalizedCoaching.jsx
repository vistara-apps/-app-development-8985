import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Target, Award, Calendar, Lock, BarChart } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PersonalizedCoaching = ({ user, hasSubscription }) => {
  const [coachingData, setCoachingData] = useState(null);
  const [paid, setPaid] = useState(hasSubscription);
  
  const { createSession } = usePaymentContext();

  useEffect(() => {
    if (paid && user) {
      // Simulate personalized coaching data based on user profile
      setCoachingData({
        overallScore: 78,
        improvementAreas: [
          { skill: 'Weld Consistency', current: 75, target: 90, priority: 'high' },
          { skill: 'Safety Protocols', current: 92, target: 95, priority: 'medium' },
          { skill: 'Speed Efficiency', current: 65, target: 85, priority: 'high' },
          { skill: 'Quality Control', current: 88, target: 95, priority: 'low' }
        ],
        weeklyGoals: [
          'Complete 5 practice welds with AR guidance',
          'Improve travel speed by 10%',
          'Achieve 85% quality score average',
          'Complete electrical safety training'
        ],
        achievements: [
          { name: 'Consistent Performer', description: 'Maintained quality above 80% for 7 days', date: '2 days ago' },
          { name: 'Safety First', description: 'Zero safety incidents for 30 days', date: '1 week ago' },
          { name: 'Speed Demon', description: 'Improved welding speed by 15%', date: '2 weeks ago' }
        ],
        recommendations: [
          {
            type: 'training',
            title: 'Focus on TIG Welding Consistency',
            description: 'Your weld quality varies by 20%. Practice steady hand movements with AR guidance.',
            priority: 'high'
          },
          {
            type: 'equipment',
            title: 'Upgrade to Digital Multimeter',
            description: 'For better electrical diagnostics, consider a true RMS multimeter.',
            priority: 'medium'
          },
          {
            type: 'technique',
            title: 'Work on Travel Speed',
            description: 'Your travel speed is 23% below optimal. Focus on maintaining consistent movement.',
            priority: 'high'
          }
        ]
      });
    }
  }, [paid, user]);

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
          <TrendingUp className="w-8 h-8 mr-3 text-green-500" />
          Personalized Coaching
        </h1>
        <p className="text-gray-600 mt-2">
          AI-powered insights and recommendations tailored to your skills
        </p>
      </div>

      {!paid ? (
        <div className="card p-8 text-center">
          <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Feature</h3>
          <p className="text-gray-600 mb-6">
            Get personalized coaching insights with our premium subscription.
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
      ) : coachingData ? (
        <div className="space-y-8">
          {/* Overall Performance */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Performance</h3>
            <div className="flex items-center space-x-6">
              <div className="flex-1">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Skill Level</span>
                  <span className="text-sm font-medium text-gray-900">{coachingData.overallScore}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${coachingData.overallScore}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-center">
                <BarChart className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <p className="text-xs text-gray-600">Trending Up</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Improvement Areas */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Areas for Improvement
              </h3>
              <div className="space-y-4">
                {coachingData.improvementAreas.map((area, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">{area.skill}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">{area.current}%</span>
                        <div className={`w-2 h-2 rounded-full ${
                          area.priority === 'high' ? 'bg-red-500' :
                          area.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}></div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          area.priority === 'high' ? 'bg-red-500' :
                          area.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${(area.current / area.target) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-500">
                      Target: {area.target}% | Gap: {area.target - area.current}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Goals */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                This Week's Goals
              </h3>
              <div className="space-y-3">
                {coachingData.weeklyGoals.map((goal, index) => (
                  <div key={index} className="flex items-start">
                    <input
                      type="checkbox"
                      className="mt-1 mr-3"
                      defaultChecked={Math.random() > 0.7}
                    />
                    <span className="text-sm text-gray-700">{goal}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {coachingData.recommendations.map((rec, index) => (
                <div key={index} className={`p-4 rounded-lg border-l-4 ${
                  rec.priority === 'high' ? 'border-red-500 bg-red-50' :
                  rec.priority === 'medium' ? 'border-yellow-500 bg-yellow-50' :
                  'border-green-500 bg-green-50'
                }`}>
                  <div className="flex items-center mb-2">
                    <div className={`w-3 h-3 rounded-full mr-2 ${
                      rec.priority === 'high' ? 'bg-red-500' :
                      rec.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></div>
                    <h4 className="font-medium text-gray-900">{rec.title}</h4>
                  </div>
                  <p className="text-sm text-gray-700">{rec.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Recent Achievements
            </h3>
            <div className="space-y-4">
              {coachingData.achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-yellow-50 rounded-lg">
                  <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{achievement.name}</h4>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                  <span className="text-xs text-gray-500">{achievement.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your personalized coaching data...</p>
        </div>
      )}
    </div>
  );
};

export default PersonalizedCoaching;