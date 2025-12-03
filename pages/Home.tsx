import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Map, Sparkles } from 'lucide-react';
import { STORES, HERO_IMAGES } from '../constants';
import StoreCard from '../components/StoreCard';

const Home: React.FC = () => {
  const featuredStores = STORES.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_IMAGES[0]} 
            alt="Mall Atrium" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Welcome to <span className="text-indigo-400">OmniMall</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
            Experience the future of shopping. Discover premium brands, exquisite dining, and entertainment all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/directory" 
              className="inline-flex items-center justify-center px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-full transition-colors duration-200 shadow-lg hover:shadow-indigo-500/30"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Browse Stores
            </Link>
            <Link 
              to="/concierge" 
              className="inline-flex items-center justify-center px-8 py-3 bg-white hover:bg-slate-50 text-indigo-900 font-semibold rounded-full transition-colors duration-200 shadow-lg"
            >
              <Sparkles className="w-5 h-5 mr-2 text-indigo-600" />
              Ask Concierge
            </Link>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Map className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Easy Navigation</h3>
              <p className="text-slate-600">Find your way around easily with our organized directory and location details.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors">
              <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Premium Brands</h3>
              <p className="text-slate-600">Home to over 200 international and local brands for fashion, tech, and home.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:border-indigo-100 transition-colors">
              <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">AI Concierge</h3>
              <p className="text-slate-600">Not sure what to buy? Ask our AI assistant for personalized recommendations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stores */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Trending Now</h2>
              <p className="text-slate-600 mt-2">Check out the most popular spots this week</p>
            </div>
            <Link to="/directory" className="hidden sm:flex items-center text-indigo-600 hover:text-indigo-700 font-medium">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredStores.map(store => (
              <StoreCard key={store.id} store={store} />
            ))}
          </div>

          <div className="mt-8 sm:hidden text-center">
             <Link to="/directory" className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
