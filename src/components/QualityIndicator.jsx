import { CheckCircle, AlertTriangle, XCircle, TrendingUp, TrendingDown } from 'lucide-react';

const QualityIndicator = ({ 
  quality, 
  score, 
  size = 'md', 
  showScore = true, 
  showTrend = false,
  trend = 'stable',
  className = '' 
}) => {
  const getQualityConfig = () => {
    switch (quality) {
      case 'excellent':
        return {
          color: 'text-emerald-600',
          bgColor: 'bg-emerald-100',
          borderColor: 'border-emerald-300',
          icon: CheckCircle,
          label: 'Excellent'
        };
      case 'good':
        return {
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          borderColor: 'border-green-300',
          icon: CheckCircle,
          label: 'Good'
        };
      case 'warning':
        return {
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-100',
          borderColor: 'border-yellow-300',
          icon: AlertTriangle,
          label: 'Needs Attention'
        };
      case 'poor':
        return {
          color: 'text-red-600',
          bgColor: 'bg-red-100',
          borderColor: 'border-red-300',
          icon: XCircle,
          label: 'Poor'
        };
      default:
        return {
          color: 'text-gray-600',
          bgColor: 'bg-gray-100',
          borderColor: 'border-gray-300',
          icon: AlertTriangle,
          label: 'Unknown'
        };
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return {
          container: 'px-2 py-1 text-xs',
          icon: 'w-3 h-3',
          text: 'text-xs'
        };
      case 'lg':
        return {
          container: 'px-4 py-3 text-base',
          icon: 'w-6 h-6',
          text: 'text-base'
        };
      default:
        return {
          container: 'px-3 py-2 text-sm',
          icon: 'w-4 h-4',
          text: 'text-sm'
        };
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-3 h-3 text-green-500 ml-1" />;
      case 'down':
        return <TrendingDown className="w-3 h-3 text-red-500 ml-1" />;
      default:
        return null;
    }
  };

  const config = getQualityConfig();
  const sizeClasses = getSizeClasses();
  const Icon = config.icon;

  return (
    <div className={`inline-flex items-center rounded-full border ${config.bgColor} ${config.borderColor} ${sizeClasses.container} ${className}`}>
      <Icon className={`${config.color} ${sizeClasses.icon} mr-2 flex-shrink-0`} />
      <span className={`font-medium ${config.color} ${sizeClasses.text}`}>
        {config.label}
      </span>
      {showScore && score !== undefined && (
        <span className={`ml-2 font-bold ${config.color} ${sizeClasses.text}`}>
          {score}%
        </span>
      )}
      {showTrend && getTrendIcon()}
    </div>
  );
};

// Compact quality badge variant
export const QualityBadge = ({ quality, score, className = '' }) => {
  const config = {
    excellent: 'bg-emerald-500 text-white',
    good: 'bg-green-500 text-white',
    warning: 'bg-yellow-500 text-white',
    poor: 'bg-red-500 text-white'
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config[quality] || 'bg-gray-500 text-white'} ${className}`}>
      {score !== undefined ? `${score}%` : quality.charAt(0).toUpperCase() + quality.slice(1)}
    </span>
  );
};

// Quality meter with visual scale
export const QualityMeter = ({ score, className = '' }) => {
  const getQualityFromScore = (score) => {
    if (score >= 90) return 'excellent';
    if (score >= 75) return 'good';
    if (score >= 60) return 'warning';
    return 'poor';
  };

  const quality = getQualityFromScore(score);
  
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="flex-1">
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          <span>Poor</span>
          <span>Good</span>
          <span>Excellent</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-500 ${
              quality === 'excellent' ? 'bg-emerald-500' :
              quality === 'good' ? 'bg-green-500' :
              quality === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${Math.min(score, 100)}%` }}
          />
        </div>
      </div>
      <QualityBadge quality={quality} score={score} />
    </div>
  );
};

export default QualityIndicator;
