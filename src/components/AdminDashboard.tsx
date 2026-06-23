import React, { useState } from 'react';
import { Booking, Bike, Service, BikeBrand, BookingStatus, InventoryItem, ChatMessage, User } from '../types';
import {
  Plus, Edit2, Check, TrendingUp, DollarSign, Activity, Users, FileText, CheckCircle, Clock,
  AlertTriangle, PlusCircle, Trash, X, Save, Sliders, MessageSquare, ShieldAlert, Sparkles, Send, ArrowUpRight, Star
} from 'lucide-react';
import { motion } from 'motion/react';

interface AdminDashboardProps {
  bookings: Booking[];
  bikes: Bike[];
  services: Service[];
  inventory: InventoryItem[];
  chatMessages: ChatMessage[];
  onUpdateBookingStatus: (bookingId: string, status: BookingStatus, comment?: string) => void;
  onAssignMechanic: (bookingId: string, mechanicId: string, mechanicName: string) => void;
  onUpdateInventoryStock: (partId: string, quantity: number) => void;
  onAddInventoryItem: (part: Omit<InventoryItem, 'id'>) => void;
  onAddBike: (bike: Bike) => void;
  onUpdateBike: (bike: Bike) => void;
  onDeleteBike: (bikeId: string) => void;
  onUpdateServicePrice: (serviceId: string, min: number, max: number) => void;
  onSendChatMessage: (bookingId: string, text: string) => void;
}

export default function AdminDashboard({
  bookings,
  bikes,
  services,
  inventory,
  chatMessages,
  onUpdateBookingStatus,
  onAssignMechanic,
  onUpdateInventoryStock,
  onAddInventoryItem,
  onAddBike,
  onUpdateBike,
  onDeleteBike,
  onUpdateServicePrice,
  onSendChatMessage,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'ANALYTICS' | 'BOOKINGS' | 'SPARES_ENGINE' | 'CLIENTS_DATABASE' | 'BIKES_MANAGEMENT' | 'SERVICES_MANAGEMENT'>('ANALYTICS');

  // Booking states
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<BookingStatus | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [commentNotes, setCommentNotes] = useState<Record<string, string>>({});

  // Mechanic listing
  const DEMO_MECHANICS = [
    { id: 'M01', name: 'Engineer Carlos Sainz' },
    { id: 'M02', name: 'Engineer Charles Leclerc' },
    { id: 'M03', name: 'Engineer Roy Chennai' },
    { id: 'M04', name: 'Engineer Marcus Stoner' },
  ];

  // Inventory adding form
  const [showAddPart, setShowAddPart] = useState(false);
  const [partName, setPartName] = useState('');
  const [partCategory, setPartCategory] = useState<'Spares' | 'Lubricants' | 'Consumables' | 'Custom Decals' | 'Electricals'>('Spares');
  const [partStock, setPartStock] = useState(15);
  const [partPrice, setPartPrice] = useState(120);
  const [partAlert, setPartAlert] = useState(3);

  // Bike addition form state
  const [isAddingBike, setIsAddingBike] = useState(false);
  const [editingBikeId, setEditingBikeId] = useState<string | null>(null);
  const [bikeName, setBikeName] = useState('');
  const [bikeBrand, setBikeBrand] = useState<BikeBrand>('KTM');
  const [bikeDesc, setBikeDesc] = useState('');
  const [bikeImgInput, setBikeImgInput] = useState('');
  const [bikeImgList, setBikeImgList] = useState<string[]>([]);
  const [bikeEngine, setBikeEngine] = useState('');
  const [bikePower, setBikePower] = useState('');
  const [bikeTorque, setBikeTorque] = useState('');
  const [bikeWeight, setBikeWeight] = useState('');

  // Service pricing adjustments
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [editPriceStart, setEditPriceStart] = useState(0);
  const [editPriceEnd, setEditPriceEnd] = useState(0);

  // Chat/Pit radio state
  const [adminChatBookingId, setAdminChatBookingId] = useState<string | null>(null);
  const [chatInputText, setChatInputText] = useState('');

  // Derived metrics calculations for analytical displays
  const completedBookings = bookings.filter(b => b.status === 'Completed');
  const totalRevenue = completedBookings.reduce((sum, b) => {
    // If invoice exists with actual total, use it, else calculate from bounds
    if (b.invoice) return sum + b.invoice.total;
    const partsSum = b.partsUsed?.reduce((s, p) => s + (p.price * p.quantity), 0) || 0;
    const labor = b.timeSpentHours ? b.timeSpentHours * 75 : 120;
    return sum + (partsSum + labor);
  }, 0);

  const activeWorkloadCount = bookings.filter(b => b.status !== 'Completed' && b.status !== 'Cancelled').length;

  // Extract unique customers dynamically
  const uniqueCustomerEmails = Array.from(new Set(bookings.map(b => b.customerEmail.toLowerCase())));
  const repeatCustomerCount = uniqueCustomerEmails.filter(email => {
    const userOrders = bookings.filter(b => b.customerEmail.toLowerCase() === email);
    return userOrders.length > 1;
  }).length;
  const repeatCustomerRate = uniqueCustomerEmails.length > 0 
    ? Math.round((repeatCustomerCount / uniqueCustomerEmails.length) * 100) 
    : 0;

  // Mechanic tasks distribution metrics
  const mechanicMetrics = DEMO_MECHANICS.map(mech => {
    const assigned = bookings.filter(b => b.assignedMechanicId === mech.id);
    const completed = assigned.filter(b => b.status === 'Completed').length;
    return {
      name: mech.name,
      assignedCount: assigned.length,
      completedCount: completed,
      productivity: assigned.length > 0 ? Math.round((completed / assigned.length) * 100) : 0
    };
  });

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = selectedStatusFilter === 'ALL' || b.status === selectedStatusFilter;
    const matchesSearch = b.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.bikeModel.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleSaveInventoryPart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partName.trim()) return;
    onAddInventoryItem({
      name: partName.trim(),
      category: partCategory,
      stock: Number(partStock),
      price: Number(partPrice),
      lowStockAlert: Number(partAlert)
    });
    setPartName('');
    setShowAddPart(false);
  };

  const startEditBike = (bk: Bike) => {
    setEditingBikeId(bk.id);
    setIsAddingBike(true);
    setBikeName(bk.name);
    setBikeBrand(bk.brand);
    setBikeDesc(bk.description);
    setBikeImgList(bk.images);
    setBikeEngine(bk.specs.engine);
    setBikePower(bk.specs.power);
    setBikeTorque(bk.specs.torque);
    setBikeWeight(bk.specs.weight);
  };

  const handleSaveBike = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bikeName.trim() || !bikeDesc.trim()) return;

    const finalImgs = bikeImgList.length > 0 
      ? bikeImgList 
      : ['https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop'];

    const bikePayload: Bike = {
      id: editingBikeId || `bike-${Math.random().toString(36).substring(2, 9)}`,
      name: bikeName.trim(),
      brand: bikeBrand,
      description: bikeDesc.trim(),
      images: finalImgs,
      specs: {
        engine: bikeEngine.trim() || '250 cc Single cylinder',
        power: bikePower.trim() || '24 HP',
        torque: bikeTorque.trim() || '20 Nm',
        weight: bikeWeight.trim() || '155 kg',
      },
    };

    if (editingBikeId) {
      onUpdateBike(bikePayload);
      setEditingBikeId(null);
    } else {
      onAddBike(bikePayload);
    }

    setIsAddingBike(false);
    resetBikeForm();
  };

  const resetBikeForm = () => {
    setBikeName('');
    setBikeBrand('KTM');
    setBikeDesc('');
    setBikeImgList([]);
    setBikeEngine('');
    setBikePower('');
    setBikeTorque('');
    setBikeWeight('');
  };

  const handleSaveServicePrice = (sid: string) => {
    onUpdateServicePrice(sid, editPriceStart, editPriceEnd);
    setEditingServiceId(null);
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 text-white min-h-screen">

      {/* Top Admin Branding Panel */}
      <div className="p-6 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-2xl mb-8 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2 py-0.5 bg-red-650/10 border border-red-900/50 text-red-500 font-mono text-[9px] uppercase tracking-widest font-bold rounded mb-2 inline-block">
            GARAGE COMMAND INTERFACE
          </span>
          <h2 className="font-display font-black text-2xl uppercase">
            ADMINISTRATOR <span className="text-red-500 text-glow-red">CONTROL SUITE</span>
          </h2>
          <p className="text-zinc-550 text-xs font-mono mt-0.5">
            Manage Service Appointments, track spares, delegate to Mechanics, and review Operations metrics.
          </p>
        </div>

        {/* Short info widgets */}
        <div className="flex gap-4 font-mono text-[10px] sm:gap-6 shrink-0 border-t md:border-t-0 md:border-l border-zinc-900 pt-4 md:pt-0 md:pl-8">
          <div>
            <span className="text-zinc-650 block">PROCESSED ORDERS</span>
            <span className="text-zinc-350 text-lg font-bold font-display">{bookings.length}</span>
          </div>
          <div>
            <span className="text-zinc-650 block text-red-500 font-bold">TOTAL REVENUE (USD)</span>
            <span className="text-red-500 text-lg font-black font-display text-glow-red">${totalRevenue}</span>
          </div>
          <div>
            <span className="text-zinc-650 block">ACTIVE PIT LANE WOs</span>
            <span className="text-zinc-350 text-lg font-bold font-display">{activeWorkloadCount}</span>
          </div>
        </div>
      </div>

      {/* Admin Dashboard Sidebar Navigation */}
      <div className="flex border-b border-zinc-900 mb-8 gap-4 overflow-x-auto pb-1.5 scrollbar-none">
        <button
          onClick={() => setActiveTab('ANALYTICS')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition shrink-0 cursor-pointer ${
            activeTab === 'ANALYTICS' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Operations Analytics
        </button>
        <button
          onClick={() => setActiveTab('BOOKINGS')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition shrink-0 cursor-pointer ${
            activeTab === 'BOOKINGS' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Bookings & Mechanics Allocation ({bookings.length})
        </button>
        <button
          onClick={() => setActiveTab('SPARES_ENGINE')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition shrink-0 cursor-pointer ${
            activeTab === 'SPARES_ENGINE' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Spares Inventory Management ({inventory.length})
        </button>
        <button
          onClick={() => setActiveTab('CLIENTS_DATABASE')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition shrink-0 cursor-pointer ${
            activeTab === 'CLIENTS_DATABASE' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Riders Hub Ledger & Review Forum
        </button>
        <button
          onClick={() => setActiveTab('BIKES_MANAGEMENT')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition shrink-0 cursor-pointer ${
            activeTab === 'BIKES_MANAGEMENT' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Bike Showcase Catalog ({bikes.length})
        </button>
        <button
          onClick={() => setActiveTab('SERVICES_MANAGEMENT')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition shrink-0 cursor-pointer ${
            activeTab === 'SERVICES_MANAGEMENT' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Price Calibration ({services.length})
        </button>
      </div>

      {/* 1. OPERATIONS REVENUE & ANALYSIS SECTION */}
      {activeTab === 'ANALYTICS' && (
        <div className="space-y-8">
          
          {/* Quick Metrics Bento Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-zinc-950/40 border border-zinc-900 rounded-2xl relative overflow-hidden">
              <span className="text-zinc-600 font-mono text-[9px] uppercase">Riders Net Volume</span>
              <h3 className="font-display font-black text-3xl mt-1 text-slate-100">${totalRevenue}</h3>
              <p className="text-[10px] text-zinc-500 font-mono mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                Live pit operations calculations
              </p>
            </div>

            <div className="p-6 bg-zinc-950/40 border border-zinc-900 rounded-2xl relative overflow-hidden">
              <span className="text-zinc-600 font-mono text-[9px] uppercase">Active Garage Cycles</span>
              <h3 className="font-display font-black text-3xl mt-1 text-red-500 text-glow-red">{activeWorkloadCount}</h3>
              <p className="text-[10px] text-zinc-500 font-mono mt-1">Work orders actively in repair lane</p>
            </div>

            <div className="p-6 bg-zinc-950/40 border border-zinc-900 rounded-2xl relative overflow-hidden">
              <span className="text-zinc-600 font-mono text-[9px] uppercase">Brand Loyalty Repeat Rate</span>
              <h3 className="font-display font-black text-3xl mt-1 text-amber-500">{repeatCustomerRate}%</h3>
              <p className="text-[10px] text-zinc-500 font-mono mt-1">Riders with multiple service orders</p>
            </div>

            <div className="p-6 bg-zinc-950/40 border border-zinc-900 rounded-2xl relative overflow-hidden">
              <span className="text-zinc-600 font-mono text-[9px] uppercase">Stock Spares SKU Balance</span>
              <h3 className="font-display font-black text-3xl mt-1 text-emerald-500">
                {inventory.reduce((sum, item) => sum + item.stock, 0)} Units
              </h3>
              <p className="text-[10px] text-zinc-550 font-mono mt-1 flex items-center gap-1">
                {inventory.filter(i => i.stock <= i.lowStockAlert).length > 0 ? (
                  <span className="text-red-500 animate-pulse">✦ Low Stock Alerts active!</span>
                ) : (
                  <span>Authentic parts stores verified</span>
                )}
              </p>
            </div>
          </div>

          {/* Graphical Analytics Canvas Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Visual Chart 1: Revenue Velocity Tracking */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-6 space-y-4">
              <div>
                <h4 className="font-display font-black text-base uppercase text-white">Daily Revenue Velocity</h4>
                <p className="text-[11px] text-zinc-500 font-mono mt-0.5">Rolling operational volume across high-profile bookings</p>
              </div>

              {/* Custom High-Fidelity SVG Bar Chart */}
              <div className="h-48 flex items-end gap-3 pt-6 border-b border-l border-zinc-900 px-2">
                {[1200, 3200, 2400, 5800, 6400, 8900, totalRevenue || 500].map((val, idx) => {
                  const maxMap = 9500;
                  const pct = Math.min(100, Math.round((val / maxMap) * 100));
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                      <span className="opacity-0 group-hover:opacity-100 text-[8px] font-mono text-zinc-400 bg-zinc-900 px-1 border border-zinc-850 rounded transition">
                        ${val}
                      </span>
                      <div
                        style={{ height: `${pct}%` }}
                        className="w-full bg-linear-to-t from-red-950 hover:from-red-650 to-red-550 hover:to-red-400 rounded-lg transition duration-300 relative shadow-[0_0_10px_rgba(239,68,68,0.1)] group-hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                      />
                      <span className="text-[8px] font-mono text-zinc-600 uppercase">D-{6 - idx}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visual Chart 2: Mechanic Fleet Allocations & Productivity */}
            <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-6 space-y-4">
              <div>
                <h4 className="font-display font-black text-base uppercase text-white">Pit Crew Allocations & Completion</h4>
                <p className="text-[11px] text-zinc-500 font-mono mt-0.5">Individual mechanic workloads and completed workorders ratio</p>
              </div>

              <div className="space-y-4 pt-4">
                {mechanicMetrics.map((mech, i) => (
                  <div key={i} className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-zinc-350 font-bold">{mech.name}</span>
                      <span className="text-zinc-500">
                        {mech.completedCount} / {mech.assignedCount} Completed ({mech.productivity}%)
                      </span>
                    </div>
                    {/* Progress track */}
                    <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-900 relative">
                      <div
                        style={{ width: `${mech.productivity || 5}%` }}
                        className="h-full bg-linear-to-r from-red-650 to-amber-500 rounded-full transition-all duration-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Lower Bento row describing work order status densities */}
          <div className="bg-zinc-950/40 border border-zinc-900 p-6 sm:p-8 rounded-3xl">
            <h4 className="font-display font-black text-base uppercase text-slate-100 mb-4">Workshop Workflow Densities</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
              {['Booked', 'Vehicle Received', 'Inspection', 'Repair Started', 'Quality Check', 'Ready for Pickup', 'Completed'].map((st) => {
                const count = bookings.filter(b => b.status === st).length;
                return (
                  <div key={st} className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col items-center justify-center text-center">
                    <span className="text-[10px] text-zinc-600 font-mono block uppercase truncate max-w-full">{st}</span>
                    <span className="font-display font-extrabold text-2xl text-zinc-300 mt-1">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* 2. DETAILED BOOKINGS & MECHANICS ASSIGNER */}
      {activeTab === 'BOOKINGS' && (
        <div className="space-y-6">
          
          {/* Filters shelf */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-950/20 border border-zinc-900 p-4 rounded-2xl">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest mr-2">STATE FILTER:</span>
              <button
                onClick={() => setSelectedStatusFilter('ALL')}
                className={`px-3 py-1 text-xs font-mono rounded-lg border transition cursor-pointer ${
                  selectedStatusFilter === 'ALL'
                    ? 'bg-red-650 border-red-500 text-white'
                    : 'bg-zinc-950 border-zinc-900 text-zinc-450 hover:text-zinc-200'
                }`}
              >
                ALL
              </button>
              {['Booked', 'Vehicle Received', 'Inspection', 'Repair Started', 'Quality Check', 'Ready for Pickup', 'Completed', 'Cancelled'].map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStatusFilter(st as any)}
                  className={`px-2.5 py-1 text-[11px] font-mono rounded-lg border transition cursor-pointer ${
                    selectedStatusFilter === st
                      ? 'bg-red-650 border-red-500 text-white'
                      : 'bg-zinc-950 border-zinc-900 text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <input
              type="text"
              placeholder="Search by Rider name, model or booking ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-80 bg-zinc-904 border border-zinc-800 text-xs font-mono text-zinc-300 py-2 px-3.5 rounded-lg outline-none placeholder-zinc-700"
            />
          </div>

          {/* Bookings table */}
          {filteredBookings.length === 0 ? (
            <div className="p-16 border border-zinc-900/60 bg-zinc-950/20 rounded-2xl text-center">
              <Clock className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
              <p className="text-zinc-400 font-mono text-xs">No match found inside repair lists.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((bk) => (
                <div key={bk.id} className="bg-zinc-950/40 border border-zinc-900 hover:border-zinc-850 p-6 rounded-2xl flex flex-col md:flex-row justify-between gap-6 transition">
                  
                  {/* Left column: ride & owner info */}
                  <div className="space-y-3 md:max-w-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-red-500">{bk.id}</span>
                        <span className="text-[10px] text-zinc-650 font-mono">Date: {bk.bookingDate}</span>
                      </div>
                      <h4 className="font-display font-black text-lg uppercase text-zinc-100 mt-1">{bk.bikeModel}</h4>
                      {bk.bikeNumber && <p className="text-[10px] font-mono text-zinc-550 mt-0.5">REG NO: {bk.bikeNumber}</p>}
                    </div>

                    <div className="text-xs font-mono text-zinc-400 space-y-0.5 leading-normal">
                      <p><strong className="text-zinc-350">Client:</strong> {bk.customerName}</p>
                      <p><strong className="text-zinc-350">Phone:</strong> {bk.customerPhone}</p>
                      <p><strong className="text-zinc-350">Mode:</strong> {bk.deliveryOption}</p>
                    </div>
                  </div>

                  {/* Middle Column: Spares fitment details or comments */}
                  <div className="flex-grow space-y-2 max-w-md">
                    <div>
                      <span className="text-[9px] text-zinc-600 font-mono block uppercase">Requested Services / Custom Wrap</span>
                      <div className="text-zinc-450 text-[11px] font-mono space-y-1 mt-1 max-h-16 overflow-y-auto">
                        {bk.servicesSelected.map((sid) => {
                          const name = services.find(s => s.id === sid)?.name || sid;
                          return <span key={sid} className="inline-block bg-zinc-900 border border-zinc-850 py-0.5 px-2 rounded text-[10px] text-zinc-300 mr-1.5 mb-1">% {name}</span>;
                        })}
                      </div>
                    </div>

                    {bk.partsUsed && bk.partsUsed.length > 0 && (
                      <div>
                        <span className="text-[9px] text-zinc-550 font-mono block uppercase">Refit Spares Fitted:</span>
                        <p className="text-[10px] text-zinc-400 font-mono leading-relaxed truncate">
                          {bk.partsUsed.map(p => `${p.name} (x${p.quantity})`).join(', ')}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Decisions, status changes, mechanic allocation */}
                  <div className="flex flex-col justify-between items-end gap-3 min-w-[200px] border-t md:border-t-0 pt-4 md:pt-0 border-zinc-900">
                    
                    {/* Status updater */}
                    <div className="w-full flex justify-between md:justify-end items-center gap-2">
                      <span className="text-[10px] text-zinc-600 font-mono uppercase">State:</span>
                      <select
                        value={bk.status}
                        onChange={(e) => onUpdateBookingStatus(bk.id, e.target.value as BookingStatus, "Admin manual state update")}
                        className="bg-zinc-904 border border-zinc-805 text-zinc-300 text-xs font-mono rounded py-1 px-2.5 outline-none"
                      >
                        <option value="Booked">Booked</option>
                        <option value="Vehicle Received">Vehicle Received</option>
                        <option value="Inspection">Inspection</option>
                        <option value="Repair Started">Repair Started</option>
                        <option value="Quality Check">Quality Check</option>
                        <option value="Ready for Pickup">Ready for Pickup</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>

                    {/* Mechanic Assigner */}
                    <div className="w-full flex justify-between md:justify-end items-center gap-2">
                      <span className="text-[10px] text-zinc-650 font-mono uppercase">Pit-Eng:</span>
                      <select
                        value={bk.assignedMechanicId || ''}
                        onChange={(e) => {
                          const mId = e.target.value;
                          const name = mId ? (DEMO_MECHANICS.find(m => m.id === mId)?.name || 'Lead Engineer') : '';
                          onAssignMechanic(bk.id, mId, name);
                        }}
                        className="bg-zinc-904 border border-zinc-805 text-zinc-350 text-xs font-mono rounded py-1 px-2.5 outline-none max-w-[150px]"
                      >
                        <option value="">-- Assign Mechanic --</option>
                        {DEMO_MECHANICS.map((m) => (
                          <option key={m.id} value={m.id}>{m.name}</option>
                        ))}
                      </select>
                    </div>

                    {/* Quick message portal button */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => setAdminChatBookingId(bk.id)}
                        className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white rounded text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Pit Radio
                      </button>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. SPARES & LUBRICANTS INVENTORY ENGINE */}
      {activeTab === 'SPARES_ENGINE' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-zinc-950/20 border border-zinc-900 rounded-2xl p-4">
            <div>
              <h3 className="font-display font-black text-lg uppercase text-white">Pit Spares Depot</h3>
              <p className="text-xs text-zinc-550 font-mono">Register motor parts stock or alter reserves manually.</p>
            </div>
            <button
              onClick={() => setShowAddPart(!showAddPart)}
              className="px-3.5 py-1.5 bg-red-650 hover:bg-red-500 font-mono text-[10px] font-bold uppercase rounded-lg border border-red-500 transition cursor-pointer flex items-center gap-1"
            >
              <PlusCircle className="w-4 h-4" />
              Add SKU Card
            </button>
          </div>

          {showAddPart && (
            <form onSubmit={handleSaveInventoryPart} className="p-6 bg-zinc-950/60 border border-zinc-900 rounded-3xl grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="md:col-span-2">
                <label className="text-[10px] font-mono uppercase text-zinc-500 block mb-1">Part / SKU Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Brembo Carbon-Ceramic Brake Pads..."
                  value={partName}
                  onChange={(e) => setPartName(e.target.value)}
                  className="w-full bg-zinc-904 border border-zinc-800 rounded py-2 px-3 text-xs outline-none focus:border-red-650"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase text-zinc-500 block mb-1">Stock Category</label>
                <select
                  value={partCategory}
                  onChange={(e) => setPartCategory(e.target.value as any)}
                  className="w-full bg-zinc-904 border border-zinc-800 rounded py-2 px-2.5 text-xs outline-none"
                >
                  <option value="Spares">Spares</option>
                  <option value="Lubricants">Lubricants</option>
                  <option value="Consumables">Consumables</option>
                  <option value="Custom Decals">Custom Decals</option>
                  <option value="Electricals">Electricals</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2 col-span-1 md:col-span-2">
                <div>
                  <label className="text-[10px] font-mono uppercase text-zinc-550 block mb-1">Qnty</label>
                  <input
                    type="number"
                    min="1"
                    value={partStock}
                    onChange={(e) => setPartStock(Number(e.target.value))}
                    className="w-full bg-zinc-904 border border-zinc-800 rounded py-2 text-center text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono uppercase text-zinc-550 block mb-1">Price</label>
                  <input
                    type="number"
                    min="1"
                    value={partPrice}
                    onChange={(e) => setPartPrice(Number(e.target.value))}
                    className="w-full bg-zinc-904 border border-zinc-800 rounded py-2 text-center text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono uppercase text-zinc-550 block mb-1">Low Alrt</label>
                  <input
                    type="number"
                    min="1"
                    value={partAlert}
                    onChange={(e) => setPartAlert(Number(e.target.value))}
                    className="w-full bg-zinc-904 border border-zinc-800 rounded py-2 text-center text-xs"
                  />
                </div>
              </div>

              <div className="md:col-span-5 flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddPart(false)}
                  className="px-4 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-500 rounded text-xs font-mono uppercase cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-red-650 hover:bg-red-500 border border-red-500 text-white rounded text-xs font-mono font-bold uppercase cursor-pointer"
                >
                  Register SKU
                </button>
              </div>
            </form>
          )}

          {/* Table display */}
          <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs font-mono text-zinc-300">
                <thead className="bg-zinc-950/80 text-zinc-500 border-b border-zinc-900 font-extrabold uppercase">
                  <tr>
                    <th className="p-4">SKU Card</th>
                    <th className="p-4">Category</th>
                    <th className="p-4 text-center">Unit Price</th>
                    <th className="p-4 text-center">Storage stock</th>
                    <th className="p-4 text-right">Alter Reserve</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/60 font-mono">
                  {inventory.map((item) => {
                    const isLow = item.stock <= item.lowStockAlert;
                    return (
                      <tr key={item.id} className={`hover:bg-zinc-900/10 transition ${isLow ? 'bg-red-950/5' : ''}`}>
                        <td className="p-4">
                          <div>
                            <span className="font-bold text-zinc-150 block">{item.name}</span>
                            <span className="text-[10px] text-zinc-600 block mt-0.5">ID: {item.id}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-850 rounded text-zinc-400 text-[10px]">
                            {item.category}
                          </span>
                        </td>
                        <td className="p-4 text-center text-amber-500 font-bold">${item.price}</td>
                        <td className="p-4 text-center">
                          <span className={`font-bold ${isLow ? 'text-red-500 animate-pulse' : 'text-zinc-200'}`}>
                            {item.stock} items
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <div className="inline-flex gap-1.5 justify-end">
                            <button
                              onClick={() => onUpdateInventoryStock(item.id, -1)}
                              disabled={item.stock === 0}
                              className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 border border-zinc-850 text-red-500 hover:text-red-400 rounded cursor-pointer leading-none text-[11px]"
                            >
                              -1
                            </button>
                            <button
                              onClick={() => onUpdateInventoryStock(item.id, 5)}
                              className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 text-green-500 hover:text-green-400 rounded cursor-pointer leading-none text-[11px]"
                            >
                              +5
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 4. CLIENTS DATABASE & FORUM COMPLAINTS */}
      {activeTab === 'CLIENTS_DATABASE' && (
        <div className="space-y-6">
          <div className="bg-zinc-950/20 border border-zinc-900 rounded-2xl p-4">
            <h3 className="font-display font-black text-lg uppercase text-white">Riders Hub Registry</h3>
            <p className="text-xs text-zinc-550 font-mono">Dossier logs of every customer with calculated total expense statistics.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Customer List Column */}
            <div className="space-y-4">
              <h4 className="font-mono text-xs text-zinc-500 uppercase tracking-wider px-1">Registered Superbike Pilots</h4>
              
              {uniqueCustomerEmails.map((email) => {
                const customerOrders = bookings.filter(b => b.customerEmail.toLowerCase() === email);
                const firstOrder = customerOrders[0];
                const totalSpent = customerOrders
                  .filter(b => b.status === 'Completed')
                  .reduce((sum, b) => sum + (b.totalEstimatedMax || b.totalEstimatedMin || 250), 0);

                return (
                  <div key={email} className="p-5 bg-zinc-950/40 border border-zinc-900 rounded-2xl space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="font-sans font-bold text-sm text-zinc-150">{firstOrder?.customerName || 'Anonymous Rider'}</h5>
                        <span className="text-[10px] text-zinc-650 font-mono block mt-0.5">{email}</span>
                      </div>
                      <span className="px-2 py-0.5 bg-red-950/40 border border-red-500/20 text-red-500 font-mono text-[9px] uppercase rounded">
                        {customerOrders.length} order{customerOrders.length !== 1 ? 's' : ''}
                      </span>
                    </div>

                    <div className="flex justify-between items-end border-t border-zinc-900 pt-3 text-xs font-mono">
                      <div>
                        <span className="text-[9px] text-zinc-600 block">TOTAL EXPENSE COMPLETED</span>
                        <span className="text-sm font-extrabold text-amber-500">${totalSpent}</span>
                      </div>
                      <span className="text-[10px] text-zinc-500">Contact: {firstOrder?.customerPhone || 'N/A'}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Customers reviews forum */}
            <div className="space-y-4">
              <h4 className="font-mono text-xs text-zinc-500 uppercase tracking-wider px-1">Lead Workmanship Reviews</h4>
              
              {bookings.filter(b => b.review).length === 0 ? (
                <div className="p-12 border border-zinc-900 bg-zinc-950/10 rounded-2xl text-center">
                  <p className="text-zinc-600 text-xs font-mono">No customer reviews submitted yet.</p>
                </div>
              ) : (
                bookings.filter(b => b.review).map((bk, idx) => (
                  <div key={idx} className="p-5 bg-zinc-950/40 border border-zinc-900 rounded-2xl space-y-2.5">
                    <div className="flex justify-between items-center">
                      <div>
                        <h5 className="font-sans font-bold text-sm text-zinc-200">{bk.customerName}</h5>
                        <span className="text-[9px] font-mono text-zinc-600 block mt-0.5">Model: {bk.bikeModel}</span>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: bk.review?.rating || 5 }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-red-500 text-red-500" />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-zinc-400 font-light italic leading-normal border-t border-zinc-900 pt-2">
                      "{bk.review?.comment}"
                    </p>
                    <span className="text-[8px] font-mono text-zinc-650 block text-right">Submitted at: {bk.review?.date}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. BIKE CATALOG ARCHIVE */}
      {activeTab === 'BIKES_MANAGEMENT' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-zinc-950/20 border border-zinc-900 rounded-2xl p-4">
            <div>
              <h3 className="font-display font-black text-lg uppercase text-white">Showcase Operations</h3>
              <p className="text-xs text-zinc-550 font-mono">Coordinate superbike specs profiles displaying inside of client options.</p>
            </div>
            <button
              onClick={() => {
                setIsAddingBike(!isAddingBike);
                setEditingBikeId(null);
                resetBikeForm();
              }}
              className="px-3.5 py-1.5 bg-red-650 hover:bg-red-500 font-mono text-[10px] font-bold uppercase rounded-lg border border-red-500 transition cursor-pointer flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              Add Showcase Bike
            </button>
          </div>

          {isAddingBike && (
            <form onSubmit={handleSaveBike} className="bg-zinc-950/60 border border-zinc-900 p-6 sm:p-8 rounded-3xl space-y-4">
              <h4 className="font-display font-bold uppercase text-red-500 text-sm">
                {editingBikeId ? 'Edit Motorprofile specs' : 'Register Showcase Motorprofile'}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Bike Model Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ninja H2R"
                    value={bikeName}
                    onChange={(e) => setBikeName(e.target.value)}
                    className="w-full bg-zinc-904 border border-zinc-805 rounded p-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Brand Alliance</label>
                  <select
                    value={bikeBrand}
                    onChange={(e) => setBikeBrand(e.target.value as BikeBrand)}
                    className="w-full bg-zinc-904 border border-zinc-805 rounded p-2 text-xs font-mono"
                  >
                    {['KTM', 'Royal Enfield', 'Yamaha', 'Honda', 'Bajaj', 'TVS', 'Suzuki', 'Kawasaki', 'Ducati', 'BMW Motorrad', 'Harley Davidson', 'Electric EV'].map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Engine specs CC</label>
                  <input
                    type="text"
                    placeholder="e.g. 998 CC Liquid-Cooled inline 4"
                    value={bikeEngine}
                    onChange={(e) => setBikeEngine(e.target.value)}
                    className="w-full bg-zinc-904 border border-zinc-805 rounded p-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">Description</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Describe custom features and high speed specifications of moped..."
                  value={bikeDesc}
                  onChange={(e) => setBikeDesc(e.target.value)}
                  className="w-full bg-zinc-904 border border-zinc-805 rounded p-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="text-[10px] font-mono text-zinc-550 block mb-1">Power Output</label>
                  <input type="text" placeholder="310 HP" value={bikePower} onChange={(e) => setBikePower(e.target.value)} className="w-full bg-zinc-904 border border-zinc-805 rounded p-2 text-xs" />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-zinc-550 block mb-1">Torque Specs</label>
                  <input type="text" placeholder="165 Nm" value={bikeTorque} onChange={(e) => setBikeTorque(e.target.value)} className="w-full bg-zinc-904 border border-zinc-805 rounded p-2 text-xs" />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-zinc-550 block mb-1 flex items-center justify-between">Weight<span>(KG)</span></label>
                  <input type="text" placeholder="216 kg" value={bikeWeight} onChange={(e) => setBikeWeight(e.target.value)} className="w-full bg-zinc-904 border border-zinc-805 rounded p-2 text-xs" />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-zinc-550 block mb-1">Hook Image URL</label>
                  <div className="flex gap-1">
                    <input type="text" placeholder="https://..." value={bikeImgInput} onChange={(e) => setBikeImgInput(e.target.value)} className="w-full bg-zinc-904 border border-zinc-805 rounded p-2 text-xs" />
                    <button type="button" onClick={() => {
                      if (bikeImgInput.trim()) {
                        setBikeImgList(prev => [...prev, bikeImgInput.trim()]);
                        setBikeImgInput('');
                      }
                    }} className="px-2 bg-zinc-900 border border-zinc-800 text-xs rounded font-mono">+</button>
                  </div>
                </div>
              </div>

              {bikeImgList.length > 0 && (
                <div className="flex gap-2 pt-2">
                  {bikeImgList.map((img, idx) => (
                    <div key={idx} className="relative w-16 h-12 border border-zinc-850 rounded overflow-hidden">
                      <img src={img} className="w-full h-full object-cover" />
                      <button type="button" onClick={() => setBikeImgList(p => p.filter((_, i) => i !== idx))} className="absolute top-0 right-0 bg-black text-[8px] text-red-500 p-0.5">X</button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-3">
                <button type="button" onClick={() => setIsAddingBike(false)} className="px-4 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-500 rounded text-xs">Close</button>
                <button type="submit" className="px-4 py-1.5 bg-red-650 hover:bg-red-500 border border-red-500 text-white rounded text-xs font-mono font-bold uppercase">Save Specifications</button>
              </div>
            </form>
          )}

          {/* Bike card outputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bikes.map((b) => (
              <div key={b.id} className="p-5 bg-zinc-950/40 border border-zinc-900 rounded-3xl space-y-4 flex flex-col justify-between">
                <div>
                  <img src={b.images[0]} className="w-full h-40 object-cover rounded-2xl border border-zinc-900" />
                  <div className="flex justify-between items-start mt-4">
                    <div>
                      <span className="font-mono text-[9px] text-zinc-650 uppercase tracking-widest">{b.brand}</span>
                      <h4 className="font-sans font-black text-base text-zinc-150 uppercase tracking-tight">{b.name}</h4>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 mt-2 line-clamp-2 leading-relaxed font-light">{b.description}</p>
                </div>

                <div className="pt-4 border-t border-zinc-900/60 font-mono text-[10px] text-zinc-450 grid grid-cols-2 gap-2">
                  <p>ECU: <strong className="text-zinc-300">{b.specs.engine}</strong></p>
                  <p>HP: <strong className="text-zinc-300">{b.specs.power}</strong></p>
                  <p>Torque: <strong className="text-zinc-300">{b.specs.torque}</strong></p>
                  <p>Weight: <strong className="text-zinc-300">{b.specs.weight}</strong></p>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-zinc-900/40 mt-3">
                  <button onClick={() => startEditBike(b)} className="p-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded text-zinc-400 hover:text-white cursor-pointer"><Edit2 className="w-3.5 h-3.5" /></button>
                  <button onClick={() => onDeleteBike(b.id)} className="p-1.5 bg-zinc-900 hover:bg-zinc-800 border-zinc-800 hover:border-red-900 rounded text-red-500 hover:text-red-400 cursor-pointer"><Trash className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* 6. SERVICE CALIBRATION TAB */}
      {activeTab === 'SERVICES_MANAGEMENT' && (
        <div className="space-y-6">
          <div className="bg-zinc-950/20 border border-zinc-904 rounded-2xl p-4">
            <h3 className="font-display font-black text-lg uppercase text-white">Price Matrices</h3>
            <p className="text-xs text-zinc-550 font-mono">Recalibrate pricing bounds for standard services.</p>
          </div>

          <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl overflow-hidden">
            <table className="w-full border-collapse text-left text-xs font-mono text-zinc-350">
              <thead className="bg-zinc-950 border-b border-zinc-900 text-zinc-500 uppercase font-extrabold">
                <tr>
                  <th className="p-4">Service Category</th>
                  <th className="p-4 text-center">Calibrated Bounds (USD)</th>
                  <th className="p-4 text-right">Perform Correction</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900/60">
                {services.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-900/10">
                    <td className="p-4">
                      <div>
                        <span className="font-bold text-zinc-200 block">{item.name}</span>
                        <span className="text-[9px] text-zinc-650 block mt-0.5 truncate max-w-sm">{item.description}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      {editingServiceId === item.id ? (
                        <div className="inline-flex gap-2 items-center justify-center font-mono">
                          <input
                            type="number"
                            value={editPriceStart}
                            onChange={(e) => setEditPriceStart(Number(e.target.value))}
                            className="bg-zinc-900 border border-zinc-800 text-center rounded py-1 px-1.5 text-xs text-zinc-200 w-16"
                          />
                          <span>-</span>
                          <input
                            type="number"
                            value={editPriceEnd}
                            onChange={(e) => setEditPriceEnd(Number(e.target.value))}
                            className="bg-zinc-900 border border-zinc-800 text-center rounded py-1 px-1.5 text-xs text-zinc-200 w-16"
                          />
                        </div>
                      ) : (
                        <span className="text-xs text-red-400 font-bold font-mono">
                          ${item.priceStart} - ${item.priceEnd}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      {editingServiceId === item.id ? (
                        <div className="inline-flex gap-1 justify-end">
                          <button onClick={() => setEditingServiceId(null)} className="p-1 px-2.5 bg-zinc-900 border border-zinc-800 rounded hover:text-white cursor-pointer"><X className="w-3.5 h-3.5 text-zinc-500" /></button>
                          <button onClick={() => handleSaveServicePrice(item.id)} className="p-1 px-2.5 bg-red-650 border border-red-500 text-white rounded hover:brightness-110 cursor-pointer"><Check className="w-3.5 h-3.5" /></button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setEditingServiceId(item.id);
                            setEditPriceStart(item.priceStart);
                            setEditPriceEnd(item.priceEnd);
                          }}
                          className="px-3 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-855 rounded hover:text-white transition cursor-pointer font-mono text-[10px]"
                        >
                          Modify Matrix
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* DISPATCH/PIT RADIO MODAL OVERLAY CLIENT */}
      {adminChatBookingId && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-900 rounded-3xl p-6 w-full max-w-lg space-y-4">
            <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
              <div>
                <span className="text-[10px] text-zinc-600 font-mono block">PIT COMM CHANNEL ACTIVE</span>
                <h4 className="font-display font-black text-sm uppercase text-white">
                  Radio link to: <span className="text-red-500 text-glow-red">{bookings.find(b => b.id === adminChatBookingId)?.customerName || 'RIDER'}</span>
                </h4>
              </div>
              <button
                onClick={() => setAdminChatBookingId(null)}
                className="p-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:text-red-500 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-xl max-h-64 overflow-y-auto space-y-3 font-mono scrollbar-thin">
              {chatMessages.filter(m => m.bookingId === adminChatBookingId).length === 0 ? (
                <p className="text-zinc-700 text-center text-xs py-10 font-mono">Pit channel quiet. Send calibration query below.</p>
              ) : (
                chatMessages
                  .filter(m => m.bookingId === adminChatBookingId)
                  .map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-2.5 rounded-xl flex flex-col max-w-[85%] ${
                        msg.senderRole === 'admin'
                          ? 'bg-red-950/25 border border-red-500/25 ml-auto items-end text-right'
                          : 'bg-zinc-900 border border-zinc-850 mr-auto items-start'
                      }`}
                    >
                      <span className="text-[8px] text-zinc-550 font-mono font-bold uppercase mb-0.5">{msg.senderName} ({msg.senderRole})</span>
                      <p className="text-xs text-zinc-300 leading-normal">{msg.text}</p>
                      <span className="text-[8px] text-zinc-650 font-mono mt-0.5">{msg.timestamp}</span>
                    </div>
                  ))
              )}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Transmission over Pit Channel..."
                value={chatInputText}
                onChange={(e) => setChatInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && chatInputText.trim()) {
                    onSendChatMessage(adminChatBookingId, chatInputText.trim());
                    setChatInputText('');
                  }
                }}
                className="flex-grow bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg py-2.5 px-3.5 text-xs text-zinc-200 outline-none"
              />
              <button
                onClick={() => {
                  if (chatInputText.trim()) {
                    onSendChatMessage(adminChatBookingId, chatInputText.trim());
                    setChatInputText('');
                  }
                }}
                className="bg-red-650 hover:bg-red-500 border border-red-600 text-white font-mono text-xs font-bold uppercase tracking-wider px-4 rounded-lg cursor-pointer"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
