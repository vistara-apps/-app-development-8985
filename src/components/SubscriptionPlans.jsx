import { useState } from 'react';
import { Check, Star, Zap, Users } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useToast } from '../hooks/useToast';
import { ToastContainer } from './Toast';
import { ButtonSpinner } from './LoadingSpinner';

const SubscriptionPlans = ({ setHasSubscription }) => {
  const [selectedPlan, setSelectedPlan] = useState('individual');
  const [paid, setPaid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { createSession } = usePaymentContext();
  const { toasts, removeToast, showSuccess, showError } = useToast();

  const plans = [
    {
      id: 'individual',
      name: 'Individual',
      price: 29,
      description: 'Perfect for individual trade workers',
      icon: Star,
      features: [
        'Real-time welding analysis',
        'Electrical diagnostics',
        'AR-guided training',
        'Personalized coaching',
        'Performance tracking',
        'Mobile app access'
      ]
    },
    {
      id: 'team',
      name: 'Team',
      price: 89,
      description: 'Ideal for small teams and contractors',
      icon: Users,
      popular: true,
      features: [
        'Everything in Individual',
        'Team performance dashboard',
        'Collaborative training',
        'Progress sharing',
        'Team analytics',
        'Priority support',
        'Custom training modules'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 199,
      description: 'For large organizations and training centers',
      icon: Zap,
      features: [
        'Everything in Team',
        'Custom integrations',
        'Advanced analytics',
        'White-label options',
        'Dedicated account manager',
        'On-site training',
        'Custom development'
      ]
    }
  ];

  const handleSubscribe = async (plan) => {
    setIsLoading(true);
    try {
      await createSession();
      setPaid(true);
      setHasSubscription(true);
      showSuccess(`Successfully subscribed to ${plan.name} plan! Welcome to TradesMentor Premium.`);
    } catch (error) {
      console.error('Subscription failed:', error);
      showError('Subscription failed. Please try again or contact support.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Choose Your Plan</h1>
        <p className="text-xl text-gray-600 mt-4">
          Unlock the full potential of TradesMentor with a subscription plan
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`card p-8 relative hover:shadow-xl transition-shadow ${
              plan.popular ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}

            <div className="text-center mb-8">
              <plan.icon className={`w-12 h-12 mx-auto mb-4 ${
                plan.popular ? 'text-blue-500' : 'text-gray-600'
              }`} />
              <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
              <p className="text-gray-600 mt-2">{plan.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                <span className="text-gray-600">/month</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handleSubscribe(plan)}
              disabled={isLoading}
              className={`w-full py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center ${
                plan.popular
                  ? 'bg-blue-500 hover:bg-blue-600 text-white disabled:bg-blue-400'
                  : 'border border-gray-300 hover:border-blue-500 text-gray-900 disabled:bg-gray-100 disabled:text-gray-500'
              }`}
            >
              {isLoading ? (
                <>
                  <ButtonSpinner className="mr-2" />
                  Processing...
                </>
              ) : (
                `Start ${plan.name} Plan`
              )}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Why Choose TradesMentor?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900">Real-time Analysis</h4>
            <p className="text-gray-600 text-sm mt-2">
              Get instant feedback on your welding and electrical work
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-8 h-8 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900">AR Training</h4>
            <p className="text-gray-600 text-sm mt-2">
              Learn with immersive augmented reality guidance
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900">Expert Coaching</h4>
            <p className="text-gray-600 text-sm mt-2">
              Personalized recommendations from AI-powered analysis
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 bg-gray-50 rounded-xl p-8 text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">30-Day Money-Back Guarantee</h3>
        <p className="text-gray-600">
          Try TradesMentor risk-free. If you're not satisfied, get a full refund within 30 days.
        </p>
      </div>
      
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default SubscriptionPlans;
