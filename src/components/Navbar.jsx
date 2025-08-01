import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Link } from 'react-router-dom';
import { Settings, User, LogOut } from 'lucide-react';

const Navbar = ({ user }) => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">TM</span>
              </div>
              <span className="text-xl font-bold text-gray-900">TradesMentor</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {user && (
              <div className="hidden md:flex items-center space-x-6">
                <Link to="/welding-analysis" className="text-gray-600 hover:text-gray-900 font-medium">
                  Welding Analysis
                </Link>
                <Link to="/electrical-diagnostics" className="text-gray-600 hover:text-gray-900 font-medium">
                  Electrical Diagnostics
                </Link>
                <Link to="/ar-training" className="text-gray-600 hover:text-gray-900 font-medium">
                  AR Training
                </Link>
                <Link to="/coaching" className="text-gray-600 hover:text-gray-900 font-medium">
                  Coaching
                </Link>
              </div>
            )}
            
            <ConnectButton />
            
            {user && (
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
                <span className="text-sm font-medium text-gray-700">{user.name}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;