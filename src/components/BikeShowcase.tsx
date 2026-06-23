import React, { useState } from 'react';
import { Bike, BikeBrand } from '../types';
import { Search, ChevronLeft, ChevronRight, Maximize2, Sliders, CalendarClock, Info, X, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface BikeShowcaseProps {
  bikes: Bike[];
  onBookBike: (bikeModel: string) => void;
}

export default function BikeShowcase({ bikes, onBookBike }: BikeShowcaseProps) {
  const [selectedBrand, setSelectedBrand] = useState<BikeBrand | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [zoomedBike, setZoomedBike] = useState<Bike | null>(null);
  const [currentZoomImageIndex, setCurrentZoomImageIndex] = useState(0);
  const [galleryIndexes, setGalleryIndexes] = useState<Record<string, number>>({});

  // Get unique brands from the actual bikes dataset to build dynamic selectors
  const brands: (BikeBrand | 'ALL')[] = ['ALL', 'KTM', 'Royal Enfield', 'Yamaha', 'Honda', 'Bajaj', 'TVS', 'Suzuki', 'Kawasaki', 'Ducati', 'BMW Motorrad', 'Harley Davidson', 'Electric EV', 'Scooters & Mopeds'];

  // Handle local inner card slider navigation
  const nextCardImage = (bikeId: string, maxImages: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setGalleryIndexes((prev) => ({
      ...prev,
      [bikeId]: ((prev[bikeId] || 0) + 1) % maxImages,
    }));
  };

  const prevCardImage = (bikeId: string, maxImages: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setGalleryIndexes((prev) => ({
      ...prev,
      [bikeId]: ((prev[bikeId] || 0) - 1 + maxImages) % maxImages,
    }));
  };

  const filteredBikes = bikes.filter((bike) => {
    const matchesBrand = selectedBrand === 'ALL' || bike.brand === selectedBrand;
    const matchesSearch =
      bike.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bike.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bike.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  const openZoomModal = (bike: Bike, initialIndex: number) => {
    setZoomedBike(bike);
    setCurrentZoomImageIndex(initialIndex);
  };

  const closeZoomModal = () => {
    setZoomedBike(null);
  };

  return (
    <section className="py-12 bg-transparent text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header Elements */}
        <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-8 border-b border-zinc-900 pb-6">
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-[0_0_8px_#ef4444] animate-pulse" />
              <p className="text-red-500 font-mono text-xs uppercase tracking-widest font-bold">Showroom Showcase</p>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white mb-2">
              THE <span className="text-red-500 text-glow-red">BIKERS</span> ROSTER
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl">
              Explore the pinnacle of automotive design. Filter by premium brands, review high-res details, and schedule maintenance in just a click.
            </p>
          </div>

          {/* Search bar */}
          <div className="mt-6 md:mt-0 relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search bike models (e.g., Duke, Classic)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900/80 border border-zinc-800 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-xl py-2.5 pl-10 pr-4 text-xs font-mono text-zinc-200 placeholder-zinc-500 outline-none transition"
            />
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-550" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white text-xs font-mono"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Brand Selector Scrollable Bar */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3 text-zinc-400 font-mono text-xs uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5 text-red-500" />
            <span>Select Brand Garage / Category</span>
          </div>
          <div className="flex items-center overflow-x-auto pb-3 gap-2 scrollbar-thin scrollbar-thumb-red-600 scrollbar-track-zinc-900 border-b border-zinc-900/50">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`py-2 px-4 rounded-lg font-mono text-xs uppercase font-extrabold tracking-wider transition shrink-0 cursor-pointer ${
                  selectedBrand === brand
                    ? 'bg-red-600 text-white shadow-[0_0_15px_rgba(239,68,68,0.3)] border border-red-500'
                    : 'bg-zinc-900 text-zinc-400 border border-zinc-850 hover:bg-zinc-800 hover:text-zinc-200'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* Empty Search/Filter Results */}
        {filteredBikes.length === 0 && (
          <div className="p-16 text-center bg-zinc-900/30 border border-zinc-900 rounded-2xl">
            <Info className="w-12 h-12 text-zinc-650 mx-auto mb-3" />
            <p className="text-zinc-400 font-mono text-sm uppercase tracking-wide">No bikes match your selection</p>
            <p className="text-zinc-600 text-xs mt-1">Try relaxing your search terms or choosing another brand.</p>
            <button
              onClick={() => {
                setSelectedBrand('ALL');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 bg-zinc-900 border border-zinc-800 text-xs text-red-400 hover:text-red-300 rounded-lg transition font-mono uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bikes Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBikes.map((bike) => {
            const currentImgIdx = galleryIndexes[bike.id] || 0;
            const currentImage = bike.images[currentImgIdx] || 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc';

            return (
              <div
                key={bike.id}
                className="group bg-zinc-950/40 backdrop-blur-md border border-zinc-900/80 hover:border-red-500/50 rounded-xl overflow-hidden shadow-md hover:shadow-[0_0_25px_rgba(244,63,94,0.12)] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Showcase Slider Container */}
                <div className="relative aspect-[4/3] bg-black overflow-hidden select-none">
                  <img
                    src={currentImage}
                    alt={bike.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    onClick={() => openZoomModal(bike, currentImgIdx)}
                  />

                  {/* Red Gradient Shading overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-transparent to-transparent h-16 pointer-events-none" />

                  {/* Zoom indicator icon */}
                  <button
                    onClick={() => openZoomModal(bike, currentImgIdx)}
                    title="Zoom Screen"
                    className="absolute top-3 right-3 p-1.5 bg-black/60 hover:bg-red-600 border border-zinc-800 hover:border-red-500 rounded-lg transition cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-zinc-300 hover:text-white" />
                  </button>

                  <span className="absolute top-3 left-3 bg-red-600/90 border border-red-500 font-mono text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded shadow">
                    {bike.brand}
                  </span>

                  {/* Sliding controls only if multiple images */}
                  {bike.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => prevCardImage(bike.id, bike.images.length, e)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/80 border border-zinc-800/40 flex items-center justify-center transition cursor-pointer focus:outline-none"
                      >
                        <ChevronLeft className="w-4 h-4 text-white" />
                      </button>
                      <button
                        onClick={(e) => nextCardImage(bike.id, bike.images.length, e)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/80 border border-zinc-800/40 flex items-center justify-center transition cursor-pointer focus:outline-none"
                      >
                        <ChevronRight className="w-4 h-4 text-white" />
                      </button>

                      {/* Dots indices indicator */}
                      <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1 bg-black/50 px-2 py-1 rounded-full border border-zinc-800/20">
                        {bike.images.map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full transition-all ${
                              currentImgIdx === i ? 'bg-red-500 w-3' : 'bg-zinc-650'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Bike Card details description */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-black text-lg tracking-tight uppercase group-hover:text-red-500 transition duration-300">
                      {bike.name}
                    </h3>
                    <p className="text-zinc-400 text-xs mt-1.5 line-clamp-2 leading-relaxed min-h-[2.5rem]">
                      {bike.description}
                    </p>

                    {/* Specs Bullet Grid */}
                    <div className="mt-4 p-3 bg-zinc-950 rounded-lg border border-zinc-900 grid grid-cols-2 gap-x-3 gap-y-2 text-[10px] font-mono">
                      <div>
                        <span className="text-zinc-550 block font-light">ENGINE</span>
                        <span className="text-zinc-300 font-bold truncate block">{bike.specs.engine.split(' ')[0]} {bike.specs.engine.split(' ')[1] || ''}</span>
                      </div>
                      <div>
                        <span className="text-zinc-550 block font-light">POWER</span>
                        <span className="text-zinc-300 font-bold truncate block">{bike.specs.power}</span>
                      </div>
                      <div>
                        <span className="text-zinc-550 block font-light">TORQUE</span>
                        <span className="text-zinc-300 font-bold truncate block">{bike.specs.torque}</span>
                      </div>
                      <div>
                        <span className="text-zinc-550 block font-light">WEIGHT</span>
                        <span className="text-zinc-300 font-bold truncate block">{bike.specs.weight}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-900/80 flex items-center justify-between">
                    <span className="text-zinc-500 font-mono text-[10px] tracking-wide uppercase">
                      SHOWROOM CERTIFIED
                    </span>
                    <button
                      onClick={() => onBookBike(`${bike.brand} ${bike.name}`)}
                      className="px-4 py-2 bg-red-950/20 hover:bg-red-650 text-red-400 hover:text-white font-mono text-xs font-bold rounded-lg border border-red-900/50 hover:border-red-500 hover:shadow-[0_0_12px_rgba(239,68,68,0.2)] transition duration-300 flex items-center gap-1.5 cursor-pointer"
                    >
                      <CalendarClock className="w-3.5 h-3.5" />
                      Book Service
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stunning Zoom Lightbox Modal */}
      {zoomedBike && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="absolute top-4 right-4 flex items-center gap-3">
            <span className="text-zinc-400 font-mono text-xs uppercase tracking-wide hidden sm:inline">
              IMAGE {currentZoomImageIndex + 1} OF {zoomedBike.images.length}
            </span>
            <button
              onClick={closeZoomModal}
              className="p-2 bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800 rounded-full transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="max-w-4xl w-full flex flex-col gap-4 relative">
            <div className="relative aspect-video max-h-[70vh] bg-neutral-950 rounded-2xl overflow-hidden border border-zinc-850 flex items-center justify-center">
              <img
                src={zoomedBike.images[currentZoomImageIndex]}
                alt={zoomedBike.name}
                referrerPolicy="no-referrer"
                className="max-h-full max-w-full object-contain pointer-events-none"
              />

              {zoomedBike.images.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentZoomImageIndex((prev) => (prev - 1 + zoomedBike.images.length) % zoomedBike.images.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/70 hover:bg-black border border-zinc-800 flex items-center justify-center transition cursor-pointer"
                  >
                    <ChevronLeft className="w-6 h-6 text-white" />
                  </button>
                  <button
                    onClick={() => setCurrentZoomImageIndex((prev) => (prev + 1) % zoomedBike.images.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/70 hover:bg-black border border-zinc-800 flex items-center justify-center transition cursor-pointer"
                  >
                    <ChevronRight className="w-6 h-6 text-white" />
                  </button>
                </>
              )}
            </div>

            {/* Spec drawer inside Lightbox */}
            <div className="p-6 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="px-2 py-0.5 bg-red-950 text-red-400 border border-red-900 font-mono text-[10px] uppercase font-bold tracking-widest rounded mb-2 inline-block">
                  {zoomedBike.brand} Showroom
                </span>
                <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white">
                  {zoomedBike.name}
                </h3>
                <p className="text-zinc-400 text-sm mt-1">{zoomedBike.description}</p>
              </div>

              <div className="flex flex-wrap gap-4 border-t sm:border-t-0 sm:border-l border-zinc-900 pt-4 sm:pt-0 sm:pl-6 shrink-0">
                <div className="min-w-[100px]">
                  <span className="text-zinc-600 font-mono text-[9px] block">ENGINE DISP</span>
                  <span className="text-zinc-200 text-sm font-bold">{zoomedBike.specs.engine.split(' ')[0]} cc</span>
                </div>
                <div className="min-w-[100px]">
                  <span className="text-zinc-600 font-mono text-[9px] block">PEAK OUTPUT</span>
                  <span className="text-zinc-200 text-sm font-bold">{zoomedBike.specs.power.split(' ')[0]} HP</span>
                </div>
                <button
                  onClick={() => {
                    onBookBike(`${zoomedBike.brand} ${zoomedBike.name}`);
                    closeZoomModal();
                  }}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-500 font-mono text-xs font-bold rounded-xl text-white shadow-[0_0_15px_rgba(239,68,68,0.3)] border border-red-500 transition duration-300 shrink-0 cursor-pointer"
                >
                  Book Service Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
