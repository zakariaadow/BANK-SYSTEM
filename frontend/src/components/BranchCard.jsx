import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaBuilding } from 'react-icons/fa';

const BranchCard = ({ branch }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        {branch.image ? (
          <img 
            src={branch.image} 
            alt={branch.branch_name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1580241963714-85c3b0cf4d73?w=600&h=400&fit=crop';
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center text-white text-6xl">
            🏦
          </div>
        )}
        <div className="absolute top-2 right-2 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
          ID: {branch.id}
        </div>
      </div>
      
      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center gap-2">
          <FaBuilding className="text-blue-600 text-sm" />
          {branch.branch_name}
        </h3>
        
        <div className="space-y-2">
          <p className="text-gray-600 flex items-start gap-2">
            <FaMapMarkerAlt className="text-blue-600 mt-1 flex-shrink-0" />
            <span>{branch.location}</span>
          </p>
          <p className="text-gray-600 flex items-center gap-2">
            <FaPhone className="text-blue-600" />
            <span>{branch.phone}</span>
          </p>
        </div>
        
        <div className="mt-4 pt-4 border-t flex justify-between items-center">
          <span className="text-xs text-gray-400">
            Added: {new Date(branch.created_at).toLocaleDateString()}
          </span>
          <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
            View Details →
          </button>
        </div>
      </div>
    </div>
  );
};

export default BranchCard;