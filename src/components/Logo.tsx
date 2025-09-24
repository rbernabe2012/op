import React from 'react';
import { Code, Zap } from 'lucide-react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', showText = true }) => {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
          <Code className="w-5 h-5 text-white" />
        </div>
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center">
          <Zap className="w-2 h-2 text-white" />
        </div>
      </div>
      {showText && (
        <div className="flex flex-col">
          <span className="text-lg font-bold text-gray-800">Open</span>
          <span className="text-sm font-medium text-blue-600 -mt-1">Revolution</span>
        </div>
      )}
    </div>
  );
};

export default Logo;
