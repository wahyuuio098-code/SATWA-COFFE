import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-coffee-900/75 backdrop-blur-sm shadow-lg sticky top-0 z-10">
      <div className="container mx-auto px-4 lg:px-8 py-4">
        <div className="flex items-center space-x-4">
            <img 
              src="https://storage.googleapis.com/bolt-gcs-projects/satwa-coffee-app/satwa-logo.png" 
              alt="Satwa Coffee Logo" 
              className="w-12 h-12" 
            />
            <h1 className="text-2xl font-bold tracking-tight text-white">
                Satwa Coffee Pre-order
            </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;