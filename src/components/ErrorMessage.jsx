import { AlertTriangle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ 
  type = 'error', 
  title, 
  message, 
  onRetry, 
  retryText = 'Try Again',
  className = '' 
}) => {
  const getErrorConfig = () => {
    switch (type) {
      case 'warning':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          iconColor: 'text-yellow-600',
          titleColor: 'text-yellow-800',
          textColor: 'text-yellow-700'
        };
      case 'info':
        return {
          icon: AlertCircle,
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          iconColor: 'text-blue-600',
          titleColor: 'text-blue-800',
          textColor: 'text-blue-700'
        };
      default:
        return {
          icon: XCircle,
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          iconColor: 'text-red-600',
          titleColor: 'text-red-800',
          textColor: 'text-red-700'
        };
    }
  };

  const config = getErrorConfig();
  const Icon = config.icon;

  return (
    <div className={`rounded-lg border p-4 ${config.bgColor} ${config.borderColor} ${className}`}>
      <div className="flex">
        <div className="flex-shrink-0">
          <Icon className={`h-5 w-5 ${config.iconColor}`} />
        </div>
        <div className="ml-3 flex-1">
          {title && (
            <h3 className={`text-sm font-medium ${config.titleColor} mb-1`}>
              {title}
            </h3>
          )}
          <div className={`text-sm ${config.textColor}`}>
            {message}
          </div>
          {onRetry && (
            <div className="mt-3">
              <button
                onClick={onRetry}
                className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded ${
                  type === 'warning' 
                    ? 'text-yellow-800 bg-yellow-100 hover:bg-yellow-200' 
                    : type === 'info'
                    ? 'text-blue-800 bg-blue-100 hover:bg-blue-200'
                    : 'text-red-800 bg-red-100 hover:bg-red-200'
                } transition-colors`}
              >
                <RefreshCw className="w-3 h-3 mr-1" />
                {retryText}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Common error messages for specific scenarios
export const CameraAccessError = ({ onRetry }) => (
  <ErrorMessage
    type="error"
    title="Camera Access Denied"
    message="TradesMentor needs camera access to provide real-time analysis. Please enable camera permissions in your browser settings and try again."
    onRetry={onRetry}
    retryText="Request Camera Access"
  />
);

export const NetworkError = ({ onRetry }) => (
  <ErrorMessage
    type="warning"
    title="Connection Issue"
    message="Unable to connect to TradesMentor services. Please check your internet connection and try again."
    onRetry={onRetry}
    retryText="Retry Connection"
  />
);

export const SubscriptionError = ({ onRetry }) => (
  <ErrorMessage
    type="error"
    title="Subscription Required"
    message="This feature requires an active TradesMentor subscription. Please upgrade your plan to continue."
    onRetry={onRetry}
    retryText="View Plans"
  />
);

export const FeatureUnavailable = ({ featureName }) => (
  <ErrorMessage
    type="info"
    title="Feature Coming Soon"
    message={`${featureName} is currently under development. We're working hard to bring you this feature soon!`}
  />
);

export default ErrorMessage;
