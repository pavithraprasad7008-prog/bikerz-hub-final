import React, { useState } from 'react';
import { Service } from '../types';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

interface ServiceCatalogProps {
  services: Service[];
  onBookService: (serviceId: string) => void;
}

// Helper to map dynamic string keys to Lucide icons safely
const renderServiceIcon = (iconName: string) => {
  const IconComponent = (Icons as any)[iconName] || Icons.Wrench;
  return <IconComponent className="w-5 h-5 text-red-500 group-hover:scale-110 transition duration-300" />;
};

export default function ServiceCatalog({ services, onBookService }: ServiceCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'MAINTENANCE' | 'AESTHETIC' | 'CONVENIENCE'>('ALL');

  // Categorize our 13 required services to make the grid highly digestible and elite
  const categorizeService = (id: string): 'MAINTENANCE' | 'AESTHETIC' | 'CONVENIENCE' => {
    switch (id) {
      case 's-ev':
      case 's-general':
      case 's-repair':
      case 's-electrical':
        return 'MAINTENANCE';
      case 's-modification':
      case 's-wrapping':
      case 's-painting':
      case 's-tinkering':
        return 'AESTHETIC';
      case 's-doorstep':
      case 's-pickup':
      case 's-used':
      case 's-accessories':
      case 's-washing':
        return 'CONVENIENCE';
      default:
        return 'MAINTENANCE';
    }
  };

  const categories = [
    { key: 'ALL' as const, label: 'All Services' },
    { key: 'MAINTENANCE' as const, label: 'Maintenance & Diagnostics' },
    { key: 'AESTHETIC' as const, label: 'Custom Aesthetics & Wraps' },
    { key: 'CONVENIENCE' as const, label: 'Convenience & Upgrades' },
  ];

  const filteredServices = services.filter((service) => {
    if (activeCategory === 'ALL') return true;
    return categorizeService(service.id) === activeCategory;
  });

  return (
    <section className="py-12 bg-transparent text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 border-b border-zinc-900 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-[0_0_8px_#ef4444] animate-pulse" />
              <p className="text-red-500 font-mono text-xs uppercase tracking-widest font-bold">Garage Core Offerings</p>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white mb-2">
              PREMIUM <span className="text-red-500 text-glow-red">SERVICES</span>
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl">
              From superbike race tuning to diagnostics, custom wrapping, painting, and electric vehicle overhauls—our workshop handles it with absolute mastery. We also provide complete premium services for all popular scooties and gearless scooters!
            </p>
          </div>

          {/* Quick Stats Banner */}
          <div className="mt-4 md:mt-0 p-3 bg-zinc-950/80 border border-zinc-900 rounded-lg hidden sm:flex items-center gap-6 text-xs font-mono">
            <div>
              <span className="text-zinc-550 block">COMPREHENSIVE</span>
              <span className="text-red-550 font-bold block">13 WORKFLOWS</span>
            </div>
            <div className="w-px h-8 bg-zinc-900" />
            <div>
              <span className="text-zinc-550 block">MODIFICATIONS</span>
              <span className="text-zinc-300 font-bold block">UP TO R15,000</span>
            </div>
          </div>
        </div>

        {/* Scooty & Scooter Service Announcement Banner */}
        <div className="mb-8 p-4 bg-gradient-to-r from-red-950/20 via-zinc-950/60 to-red-950/20 border border-red-500/20 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-400">
              <Icons.Wrench className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm tracking-wide text-white uppercase flex items-center gap-2">
                <span className="text-red-500">🛵</span> Gearless Scooters & Scooty Care
              </h4>
              <p className="text-xs text-zinc-400 font-light mt-0.5">
                We provide complete general servicing, CVT transmission belt calibrations, engine tuning, electrical diagnostics, premium paints, and custom wraps for all scooties!
              </p>
            </div>
          </div>
          <span className="px-3 py-1 bg-red-650/10 border border-red-500/30 text-red-400 rounded-full font-mono text-[10px] uppercase font-bold tracking-widest shrink-0">
            Fully Available
          </span>
        </div>

        {/* Category Tabs Selector Bar */}
        <div className="flex items-center overflow-x-auto pb-4 gap-2 mb-8 scrollbar-thin scrollbar-thumb-zinc-800">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`py-2 px-4 rounded-lg font-mono text-xs uppercase font-extrabold tracking-wider transition shrink-0 cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-red-600/10 text-red-400 border border-red-500'
                  : 'bg-zinc-950 text-zinc-500 border border-zinc-900 hover:text-zinc-350 hover:bg-zinc-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            return (
              <div
                key={service.id}
                className="group bg-zinc-950/40 backdrop-blur-md border border-zinc-900/80 hover:border-red-500/50 rounded-xl overflow-hidden hover:shadow-[0_0_25px_rgba(244,63,94,0.12)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Cover header */}
                <div className="h-44 bg-black overflow-hidden relative">
                  <img
                    src={service.imageUrl}
                    alt={service.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none" />
                  
                  {/* Floating category badge list */}
                  <span className="absolute top-3.5 left-3.5 px-2 py-0.5 bg-black/60 border border-zinc-850 rounded font-mono text-[9px] text-zinc-400 uppercase tracking-widest">
                    {categorizeService(service.id)}
                  </span>

                  {/* Icon badge */}
                  <div className="absolute bottom-3.5 left-3.5 p-2 bg-red-650/10 border border-red-950/80 rounded-xl backdrop-blur-md">
                    {renderServiceIcon(service.icon)}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-[17px] tracking-tight uppercase group-hover:text-red-500 transition duration-200">
                      {service.name}
                    </h3>
                    <p className="text-zinc-400 text-xs mt-2 line-clamp-3 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Pricing and book triggers */}
                  <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center justify-between">
                    <div>
                      <span className="text-zinc-600 font-mono text-[9px] block uppercase tracking-wide">GARAGE PRICING</span>
                      <span className="text-zinc-200 text-sm font-mono font-bold">
                        {service.isVarying ? (
                          <span className="text-red-400 uppercase tracking-wide text-xs">Price Varies</span>
                        ) : (
                          <>₹{service.priceStart.toLocaleString('en-IN')} – ₹{service.priceEnd.toLocaleString('en-IN')}</>
                        )}
                      </span>
                    </div>

                    <button
                      onClick={() => onBookService(service.id)}
                      className="px-4 py-2 bg-zinc-900 hover:bg-red-600 text-zinc-300 hover:text-white font-mono text-xs font-bold rounded-lg border border-zinc-800 hover:border-red-500 transition duration-300 cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
