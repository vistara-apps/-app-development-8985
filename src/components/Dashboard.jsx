import { Link } from 'react-router-dom';
import { Activity, Zap, Eye, TrendingUp, Clock, Award } from 'lucide-react';
import ProgressBar, { CircularProgress } from './ProgressBar';
import QualityIndicator from './QualityIndicator';

const Dashboard = ({ user, hasSubscription }) => {
  const features = [
    {
      name: 'Welding Analysis',
      description: 'Real-time computer vision analysis of welding processes',
      icon: Activity,
      path: '/welding-analysis',
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      name: 'Electrical Diagnostics',
      description: 'Intelligent analysis of electrical work and fault detection',
      icon: Zap,
      path: '/electrical-diagnostics',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'AR Training',
      description: 'Augmented reality guided training and visual instructions',
      icon: Eye,
      path: '/ar-training',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      name: 'Personalized Coaching',
      description: 'AI-powered coaching based on your performance data',
      icon: TrendingUp,
      path: '/coaching',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    }
  ];

  const recentActivity = [
    { type: 'weld', quality: 'Good', time: '2 hours ago' },
    { type: 'electrical', issue: 'Voltage irregularity detected', time: '5 hours ago' },
    { type: 'training', module: 'TIG Welding Basics', time: '1 day ago' },
  ];

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user?.name}
        </h1>
        <p className="text-gray-600 mt-2">
          Track your progress and improve your trade skills with AI-powered analysis
        </p>
      </div>

      {!hasSubscription && (
        <div className="card p-6 mb-8 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Unlock Premium Features</h3>
              <p className="text-gray-600">Subscribe to access real-time analysis and personalized coaching</p>
            </div>
            <Link to="/subscribe" className="btn-primary">
              View Plans
            </Link>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {features.map((feature) => (
          <Link key={feature.name} to={feature.path} className="block">
            <div className="feature-card">
              <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.name}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                <div>
                  <p className="font-medium text-gray-900">
                    {activity.type === 'weld' && `Weld Quality: ${activity.quality}`}
                    {activity.type === 'electrical' && activity.issue}
                    {activity.type === 'training' && `Completed: ${activity.module}`}
                  </p>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
            <Award className="w-5 h-5 mr-2" />
            Performance Stats
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600 font-medium">Weld Quality Average</span>
                <QualityIndicator quality="good" score={87} size="sm" />
              </div>
              <ProgressBar value={87} color="green" animated />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600 font-medium">Projects Completed</span>
                <span className="font-semibold text-blue-600">23</span>
              </div>
              <ProgressBar value={23} max={30} color="blue" animated label="" showValue={false} />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600 font-medium">Training Progress</span>
                <span className="font-semibold text-purple-600">45h</span>
              </div>
              <ProgressBar value={75} color="purple" animated label="" showValue={false} />
            </div>
            
            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
              <span className="text-gray-600 font-medium">Skill Level</span>
              <div className="flex items-center space-x-2">
                <CircularProgress 
                  value={65} 
                  size={40} 
                  strokeWidth={4} 
                  color="orange" 
                  className="mr-2"
                />
                <span className="font-semibold text-orange-600">{user?.experience_level?.split(' ')[0]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
