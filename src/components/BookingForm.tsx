import React, { useState, useEffect } from 'react';
import { Bike, Service, Booking, DeliveryOption } from '../types';
import { Calendar, Clock, MapPin, Phone, User, Check, AlertCircle, Sparkles, ChevronRight, Calculator, Wrench, ShieldCheck, Mail } from 'lucide-react';
import { motion } from 'motion/react';

interface BookingFormProps {
  bikes: Bike[];
  services: Service[];
  initialBikeModel?: string;
  initialServiceId?: string;
  currentUserEmail?: string;
  currentUserName?: string;
  currentUserPhone?: string;
  onSubmitBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status' | 'statusUpdates'>) => void;
  onCancel: () => void;
}

export default function BookingForm({
  bikes,
  services,
  initialBikeModel = '',
  initialServiceId = '',
  currentUserEmail = '',
  currentUserName = '',
  currentUserPhone = '',
  onSubmitBooking,
  onCancel,
}: BookingFormProps) {
  // Client state
  const [customerName, setCustomerName] = useState(currentUserName);
  const [customerEmail, setCustomerEmail] = useState(currentUserEmail);
  const [customerPhone, setCustomerPhone] = useState(currentUserPhone);
  
  const [selectedBikeId, setSelectedBikeId] = useState<string>('');
  const [customBikeName, setCustomBikeName] = useState('');
  const [isCustomBike, setIsCustomBike] = useState(false);
  const [bikeNumber, setBikeNumber] = useState('');
  
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOption>('Self Drop');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  // Initialize form options if passed from showcase/catalog triggers
  useEffect(() => {
    if (initialBikeModel) {
      const match = bikes.find(b => `${b.brand} ${b.name}`.toLowerCase() === initialBikeModel.toLowerCase());
      if (match) {
        setSelectedBikeId(match.id);
        setIsCustomBike(false);
      } else {
        setIsCustomBike(true);
        setCustomBikeName(initialBikeModel);
      }
    }

    if (initialServiceId) {
      if (!selectedServiceIds.includes(initialServiceId)) {
        setSelectedServiceIds([initialServiceId]);
      }
    } else if (services.length > 0 && selectedServiceIds.length === 0) {
      // Default to general service if nothing selected
      const genSrv = services.find(s => s.id === 's-general');
      if (genSrv) setSelectedServiceIds([genSrv.id]);
    }
  }, [initialBikeModel, initialServiceId, bikes, services]);

  // Compute live estimated pricing totals
  const estimateMin = selectedServiceIds.reduce((sum, id) => {
    const s = services.find((srv) => srv.id === id);
    return sum + (s ? s.priceStart : 0);
  }, 0);

  const estimateMax = selectedServiceIds.reduce((sum, id) => {
    const s = services.find((srv) => srv.id === id);
    return sum + (s ? s.priceEnd : 0);
  }, 0);

  const hasVaryingPrice = selectedServiceIds.some((id) => {
    const s = services.find((srv) => srv.id === id);
    return s?.isVarying === true;
  });

  // Selected Bike representation
  const selectedBikeObj = bikes.find((b) => b.id === selectedBikeId);
  const resolvedBikeModelName = isCustomBike ? customBikeName : (selectedBikeObj ? `${selectedBikeObj.brand} ${selectedBikeObj.name}` : '');
  const bikePreviewImage = isCustomBike 
    ? 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=400&auto=format&fit=crop'
    : (selectedBikeObj?.images[0] || 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=400&auto=format&fit=crop');

  const handleToggleService = (id: string) => {
    setErrorMsg('');
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName || !customerPhone || !customerEmail) {
      setErrorMsg('Please enter your contact details (Name, Phone, and Email).');
      return;
    }

    if (!resolvedBikeModelName) {
      setErrorMsg('Please select or specify your motorcycle model.');
      return;
    }

    if (selectedServiceIds.length === 0) {
      setErrorMsg('Please select at least one garage service option.');
      return;
    }

    if (!bookingDate) {
      setErrorMsg('Please select a preferred service completion/drop date.');
      return;
    }

    if (!bookingTime) {
      setErrorMsg('Please choose your preferred time slot.');
      return;
    }

    if (deliveryOption !== 'Self Drop' && !deliveryAddress.trim()) {
      setErrorMsg('Please provide your address for doorstep/pickup convenience.');
      return;
    }

    // Submit payload
    onSubmitBooking({
      userId: currentUserEmail || 'guest',
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      customerPhone: customerPhone.trim(),
      bikeModel: resolvedBikeModelName,
      bikeNumber: bikeNumber.trim() || undefined,
      bookingDate,
      bookingTime,
      servicesSelected: selectedServiceIds,
      totalEstimatedMin: estimateMin,
      totalEstimatedMax: estimateMax,
      isVaryingPrice: hasVaryingPrice,
      deliveryOption,
      address: deliveryOption !== 'Self Drop' ? deliveryAddress.trim() : undefined,
      specialInstructions: specialInstructions.trim() || undefined,
    });

    setSuccess(true);
  };

  // Get current date formatted for min input constraint (no past bookings)
  const getTodayDateString = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 text-white bg-transparent">
      
      {/* Title */}
      <div className="text-center mb-8 border-b border-zinc-900 pb-6">
        <h2 className="font-display font-black text-3xl tracking-tight uppercase">
          SECURE A <span className="text-red-500 text-glow-red">GARAGE BLOCK</span>
        </h2>
        <p className="text-zinc-400 text-xs font-mono uppercase tracking-widest mt-2">
          Precision Appointment Scheduling Engine
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: The Booking Form */}
        <form onSubmit={handleFormSubmit} className="lg:col-span-2 space-y-6">
          
          {errorMsg && (
            <div className="p-4 bg-red-950/20 border border-red-900/60 text-red-400 text-xs rounded-xl flex items-center gap-2 font-mono">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Section 1: Customer Contact Details */}
          <div className="p-5 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-xl space-y-4">
            <h3 className="text-sm font-display font-black uppercase tracking-wider text-red-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              1. Biker Contact Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.3">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Patil"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg py-2 pl-9 pr-3 text-xs text-zinc-200 placeholder-zinc-700 outline-none transition"
                  />
                  <User className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-650" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.3">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 9739175695"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg py-2 pl-9 pr-3 text-xs text-zinc-200 placeholder-zinc-700 outline-none transition"
                  />
                  <Phone className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-650" />
                </div>
                <div className="mt-1 flex items-center justify-between text-[10px] font-mono">
                  <span className="text-zinc-600">Preferred Indian format: +91 XXXXXXXXXX</span>
                  <a 
                    href="https://wa.me/919739175695" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-green-400 hover:text-green-300 hover:underline flex items-center gap-1 font-bold"
                  >
                    💬 WhatsApp Help: +91 9739175695
                  </a>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.3">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="e.g. rahul.patil@gmail.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg py-2 pl-9 pr-3 text-xs text-zinc-200 placeholder-zinc-700 outline-none transition"
                />
                <Mail className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-650" />
              </div>
            </div>
          </div>

          {/* Section 2: Choose Bike Model */}
          <div className="p-5 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-xl space-y-4">
            <h3 className="text-sm font-display font-black uppercase tracking-wider text-red-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              2. Vehicle Selection
            </h3>

            <div className="flex gap-4 mb-2">
              <button
                type="button"
                onClick={() => {
                  setIsCustomBike(false);
                  setCustomBikeName('');
                }}
                className={`flex-1 py-2 text-[10px] font-mono uppercase tracking-wider rounded-lg border ${
                  !isCustomBike
                    ? 'bg-red-950/20 border-red-600 text-red-400'
                    : 'bg-zinc-950 border-zinc-850 text-zinc-500 hover:text-zinc-350'
                }`}
              >
                Choose from Catalog
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsCustomBike(true);
                  setSelectedBikeId('');
                }}
                className={`flex-1 py-2 text-[10px] font-mono uppercase tracking-wider rounded-lg border ${
                  isCustomBike
                    ? 'bg-red-950/20 border-red-600 text-red-400'
                    : 'bg-zinc-950 border-zinc-850 text-zinc-500 hover:text-zinc-350'
                }`}
              >
                Write Custom Bike Model
              </button>
            </div>

            {!isCustomBike ? (
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.5">
                  Select listed showroom model <span className="text-red-500">*</span>
                </label>
                <select
                  value={selectedBikeId}
                  onChange={(e) => setSelectedBikeId(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 text-zinc-300 focus:border-red-600 rounded-lg p-2.5 text-xs font-mono outline-none"
                >
                  <option value="">-- Choose Brand Model --</option>
                  {bikes.map((b) => (
                    <option key={b.id} value={b.id}>
                      [{b.brand}] {b.name}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.5">
                  Specify Bike Brand & Model Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Suzuki Hayabusa Twin"
                  value={customBikeName}
                  onChange={(e) => setCustomBikeName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg p-2.5 text-xs font-mono text-zinc-200 placeholder-zinc-700 outline-none transition"
                />
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.5">
                License Plate / Registration No. <span className="text-zinc-600">(Optional)</span>
              </label>
              <input
                type="text"
                placeholder="e.g. MH-12-KL-8822"
                value={bikeNumber}
                onChange={(e) => setBikeNumber(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg p-2.5 text-xs font-mono text-zinc-200 placeholder-zinc-700 outline-none transition uppercase"
              />
            </div>
          </div>

          {/* Section 3: Tick Service Checklist */}
          <div className="p-5 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-xl space-y-4">
            <h3 className="text-sm font-display font-black uppercase tracking-wider text-red-400 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              3. Service Requirements
            </h3>

            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-2 border border-zinc-900/60 p-2.5 rounded-lg bg-zinc-950">
              {services.map((srv) => {
                const isChecked = selectedServiceIds.includes(srv.id);
                return (
                  <div
                    key={srv.id}
                    onClick={() => handleToggleService(srv.id)}
                    className={`p-3 border rounded-lg transition-all flex items-start justify-between cursor-pointer ${
                      isChecked
                        ? 'bg-red-950/10 border-red-900 text-white'
                        : 'bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-800'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className={`mt-0.5 p-1 rounded border transition-all shrink-0 ${
                        isChecked ? 'bg-red-600 border-red-500 text-white' : 'bg-zinc-900 border-zinc-850 text-transparent'
                      }`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <div>
                        <p className={`text-xs font-bold uppercase tracking-wide transition ${isChecked ? 'text-red-400' : 'text-zinc-300'}`}>
                          {srv.name}
                        </p>
                        <p className="text-[10px] text-zinc-550 line-clamp-1 mt-0.5">{srv.description}</p>
                      </div>
                    </div>

                    <p className="text-xs font-mono font-bold shrink-0 text-right">
                      {srv.isVarying ? (
                        <span className="text-[10px] text-red-400 font-bold uppercase">Varies</span>
                      ) : (
                        `₹${srv.priceStart} - ₹${srv.priceEnd}`
                      )}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 4: Schedule Appointments & logistics */}
          <div className="p-5 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-zinc-900/60 pb-3">
              <h3 className="text-sm font-display font-black uppercase tracking-wider text-red-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                4. Service logistics & Schedule
              </h3>
              <span className="text-[10px] font-mono text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-900 font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                Timezone: Indian Standard Time (IST)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.5">
                  Preferred Date <span className="text-red-500">*</span> <span className="text-zinc-600 text-[9px] font-mono">(IST Frame)</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    min={getTodayDateString()}
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg p-2.5 pl-9 text-xs font-mono text-zinc-300 outline-none transition"
                  />
                  <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.5">
                  Drop-off / Handover Time Slot <span className="text-red-500">*</span> <span className="text-red-500 text-[10px] font-bold font-mono">IST</span>
                </label>
                <div className="relative">
                  <select
                    title="Select Time"
                    required
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 rounded-lg p-2.5 pl-9 text-xs font-mono text-zinc-300 outline-none transition"
                  >
                    <option value="">-- Choose Slot --</option>
                    <option value="09:00 AM - 11:00 AM IST">09:00 AM - 11:00 AM IST (Morning slot)</option>
                    <option value="11:00 AM - 01:00 PM IST">11:00 AM - 01:00 PM IST (Midday slot)</option>
                    <option value="01:00 PM - 03:00 PM IST">01:00 PM - 03:00 PM IST (Afternoon shift)</option>
                    <option value="03:00 PM - 05:00 PM IST">03:00 PM - 05:00 PM IST (Late slot)</option>
                    <option value="05:00 PM - 07:00 PM IST">05:00 PM - 07:00 PM IST (Evening check-in)</option>
                    <option value="07:00 PM - 09:00 PM IST">07:00 PM - 09:00 PM IST (Night slot)</option>
                    <option value="09:00 PM - 11:00 PM IST">09:00 PM - 11:00 PM IST (Late night slot)</option>
                  </select>
                  <Clock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Logistics drop picker */}
            <div>
              <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.5">
                Handover Mode <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Self Drop', 'Pickup & Drop', 'Doorstep'] as DeliveryOption[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDeliveryOption(opt)}
                    className={`py-2 text-[10px] font-mono font-bold uppercase rounded-lg border text-center transition ${
                      deliveryOption === opt
                        ? 'bg-red-950/20 border-red-600 text-red-400'
                        : 'bg-zinc-950 border-zinc-900 text-zinc-500 hover:text-zinc-350'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {deliveryOption !== 'Self Drop' && (
              <div>
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.5">
                  Complete Pick-up/Service Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <textarea
                    rows={2}
                    required
                    placeholder="Enter house no, street name, and pincode location..."
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg p-2.5 pl-9 text-xs font-mono text-zinc-200 placeholder-zinc-700 outline-none transition"
                  />
                  <MapPin className="w-4 h-4 absolute left-3 top-4 text-zinc-600" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-550 mb-1.5">
                Special mechanic instructions <span className="text-zinc-650">(Optional)</span>
              </label>
              <textarea
                rows={2}
                placeholder="List custom issues (e.g., chain rattling noise inside engine, oil leak on front forks)..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-850 focus:border-red-600 focus:ring-1 focus:ring-red-600 rounded-lg p-2.5 text-xs font-mono text-zinc-200 placeholder-zinc-700 outline-none transition"
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 justify-end pt-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 bg-zinc-900 hover:bg-zinc-805 text-zinc-400 hover:text-white border border-zinc-850 rounded-lg transition font-mono text-xs uppercase"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-lg border border-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] transition duration-300 flex items-center gap-1.5 cursor-pointer"
            >
              Confirm Appointment Order
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </form>

        {/* Right Col: Dyn Price Summary Card with Bike Image preview */}
        <div className="space-y-6">
          <div className="bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-xl overflow-hidden sticky top-8">
            <div className="p-4 bg-gradient-to-r from-red-950/40 to-zinc-900/40 border-b border-zinc-900">
              <h4 className="font-display font-black text-xs tracking-wider uppercase text-white flex items-center gap-2">
                <Calculator className="w-4 h-4 text-red-500" />
                Live Booking Appraisal
              </h4>
            </div>

            {/* Selected bike preview widget */}
            {resolvedBikeModelName && (
              <div className="relative aspect-video bg-black overflow-hidden border-b border-zinc-900">
                <img
                  src={bikePreviewImage}
                  alt={resolvedBikeModelName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent pointer-events-none" />
                <span className="absolute bottom-3 left-3 px-2 py-0.5 bg-red-600/90 border border-red-500 font-mono text-[9px] uppercase font-bold tracking-widest rounded">
                  {resolvedBikeModelName}
                </span>
                {bikeNumber && (
                  <span className="absolute bottom-3 right-3 px-1.5 py-0.5 bg-black/80 font-mono text-[9px] text-zinc-400 border border-zinc-800 rounded">
                    {bikeNumber}
                  </span>
                )}
              </div>
            )}

            <div className="p-5 space-y-4">
              
              {/* List of checked services inside the quote summary */}
              <div>
                <span className="text-[9px] font-mono font-bold text-zinc-550 block mb-2 uppercase tracking-wide">
                  Selected Workflows ({selectedServiceIds.length})
                </span>
                {selectedServiceIds.length === 0 ? (
                  <p className="text-zinc-650 text-xs italic">No services are selected yet.</p>
                ) : (
                  <div className="space-y-1.5 max-h-40 overflow-y-auto">
                    {selectedServiceIds.map((id) => {
                      const srv = services.find((s) => s.id === id);
                      if (!srv) return null;
                      return (
                        <div key={id} className="flex justify-between items-center bg-zinc-950/60 p-2 rounded border border-zinc-950 text-[11px]">
                          <span className="text-zinc-400 font-mono truncate max-w-[150px]">{srv.name}</span>
                          <span className="text-zinc-300 font-bold shrink-0">
                            {srv.isVarying ? 'Varying' : `₹${srv.priceStart}`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Handover summary */}
              <div className="pt-3 border-t border-zinc-900/50 flex justify-between items-center text-[11px] font-mono">
                <span className="text-zinc-650 uppercase">Logistics Pick-up</span>
                <span className="text-red-400 uppercase font-bold">{deliveryOption}</span>
              </div>

              <div className="p-3 bg-zinc-950 border border-zinc-900 rounded-lg space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-zinc-550 uppercase">Minimum Estimate:</span>
                  <span className="text-sm font-mono font-semibold text-zinc-200">₹{estimateMin.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-zinc-550 uppercase">Maximum Estimate:</span>
                  <span className="text-sm font-mono font-bold text-red-400">₹{estimateMax.toLocaleString('en-IN')}</span>
                </div>
                {hasVaryingPrice && (
                  <div className="mt-2 text-[9px] font-mono text-amber-500/90 leading-tight bg-amber-950/20 p-2 rounded border border-amber-900/30 flex gap-1 items-start">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Includes Used Bike Sale Marketplace / Custom services where cost may vary at checkout.</span>
                  </div>
                )}
              </div>

              <div className="text-[10px] text-zinc-550 leading-relaxed font-mono mt-1 text-center bg-zinc-950/40 p-2 rounded">
                🚀 ESTIMATE SUM EXCLUDES APPLICABLE SPARES OR TAXES CALCULATED AT DISPATCH.
              </div>

              {/* Direct Booking WhatsApp Escalation Trigger */}
              <div className="p-4 bg-green-950/20 border border-green-900/60 rounded-xl space-y-2">
                <span className="text-[10px] font-mono text-green-400 font-bold block uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                  Fast Check-In Available
                </span>
                <p className="text-[10.5px] leading-relaxed text-zinc-400">
                  Prefer directly assigning your bike to Indian Standard Time workshops via WhatsApp with our lead engineers?
                </p>
                <a
                  href={`https://wa.me/919739175695?text=Hello%20Bikerz%20Hub!%20I%20want%20to%20arrange%20a%20mechanic%20slot%20for%20my%20${encodeURIComponent(resolvedBikeModelName || 'motorcycle')}%20under%20Indian%20Standard%2520Time.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 bg-green-600 hover:bg-green-500 text-white font-mono text-[11px] font-bold uppercase rounded flex items-center justify-center gap-1.5 transition duration-300"
                >
                  Book Slot via WhatsApp
                </a>
              </div>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
