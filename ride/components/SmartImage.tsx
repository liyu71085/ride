import React from 'react';

interface SmartImageProps {
  src?: string;
  alt?: string;
  className?: string;
  listingName?: string;
  description?: string;
}

const SmartImage: React.FC<SmartImageProps> = ({ 
  className = "", 
}) => {
  return (
    <div className={`bg-slate-300 dark:bg-slate-700 ${className}`}>
      <div className="w-full h-full flex items-center justify-center">
        <span className="material-symbols-outlined text-slate-400 opacity-50">image</span>
      </div>
    </div>
  );
};

export default SmartImage;
