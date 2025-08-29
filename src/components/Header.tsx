import React from 'react';
import { Brain } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-8 px-6">
      <div className="max-w-4xl mx-auto flex items-center justify-center">
        <Brain className="w-12 h-12 mr-4" />
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-2">Alzaware</h1>
          <p className="text-blue-100 text-lg">Alzheimer's Detection and Prevention AI</p>
        </div>
      </div>
    </header>
  );
};

export default Header;