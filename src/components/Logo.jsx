import { Wrench, Zap } from 'lucide-react';

const Logo = ({ size = 'md', variant = 'full', className = '' }) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return {
          container: 'w-6 h-6',
          text: 'text-sm',
          icon: 'w-3 h-3'
        };
      case 'lg':
        return {
          container: 'w-12 h-12',
          text: 'text-2xl',
          icon: 'w-6 h-6'
        };
      case 'xl':
        return {
          container: 'w-16 h-16',
          text: 'text-3xl',
          icon: 'w-8 h-8'
        };
      default:
        return {
          container: 'w-8 h-8',
          text: 'text-xl',
          icon: 'w-4 h-4'
        };
    }
  };

  const sizeClasses = getSizeClasses();

  if (variant === 'icon') {
    return (
      <div className={`${sizeClasses.container} bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md ${className}`}>
        <div className="relative">
          <Wrench className={`${sizeClasses.icon} text-white transform rotate-45`} />
          <Zap className={`${sizeClasses.icon} text-yellow-300 absolute top-0 left-0 transform -rotate-12 scale-75`} />
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className={`${sizeClasses.container} bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md`}>
        <div className="relative">
          <Wrench className={`${sizeClasses.icon} text-white transform rotate-45`} />
          <Zap className={`${sizeClasses.icon} text-yellow-300 absolute top-0 left-0 transform -rotate-12 scale-75`} />
        </div>
      </div>
      {variant === 'full' && (
        <span className={`${sizeClasses.text} font-bold text-gray-900 tracking-tight`}>
          TradesMentor
        </span>
      )}
    </div>
  );
};

export default Logo;
