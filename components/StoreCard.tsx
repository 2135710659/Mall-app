import React from 'react';
import { Store } from '../types';
import { MapPin, Clock } from 'lucide-react';

interface StoreCardProps {
  store: Store;
}

const StoreCard: React.FC<StoreCardProps> = ({ store }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col h-full border border-slate-100">
      <div className="relative h-48 overflow-hidden bg-slate-200">
        <img 
          src={store.image} 
          alt={store.name} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-indigo-600 shadow-sm">
          {store.category}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-800 mb-2">{store.name}</h3>
        <p className="text-slate-600 text-sm mb-4 flex-grow line-clamp-3">
          {store.description}
        </p>
        
        <div className="space-y-2 mt-auto pt-4 border-t border-slate-100">
          <div className="flex items-center text-slate-500 text-sm">
            <MapPin className="w-4 h-4 mr-2 text-indigo-500" />
            <span>{store.location}</span>
          </div>
          <div className="flex items-center text-slate-500 text-sm">
            <Clock className="w-4 h-4 mr-2 text-indigo-500" />
            <span>{store.hours}</span>
          </div>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-2">
            {store.tags.slice(0, 3).map(tag => (
                <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md capitalize">
                    {tag}
                </span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default StoreCard;
