import React, { useState } from 'react';
import { Booking, BookingStatus, InventoryItem, ChatMessage } from '../types';
import {
  Wrench, CheckCircle, Clock, Eye, Sliders, Camera, Upload, MessageSquare, AlertCircle, Sparkles, Check, Play, User, RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

interface MechanicDashboardProps {
  bookings: Booking[];
  inventory: InventoryItem[];
  mechanicName: string;
  mechanicId: string;
  onUpdateBookingStatus: (bookingId: string, status: BookingStatus, comment?: string) => void;
  onSaveJobCard: (bookingId: string, notes: string, parts: { partId: string; name: string; quantity: number; price: number }[], hours: number) => void;
  onUploadRepairEvidence: (bookingId: string, side: 'before' | 'after', imageUrl: string) => void;
  chatMessages: ChatMessage[];
  onSendChatMessage: (bookingId: string, text: string) => void;
}

export default function MechanicDashboard({
  bookings,
  inventory,
  mechanicName,
  mechanicId,
  onUpdateBookingStatus,
  onSaveJobCard,
  onUploadRepairEvidence,
  chatMessages,
  onSendChatMessage,
}: MechanicDashboardProps) {
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'JOBS' | 'INVENTORY_VIEW'>('JOBS');

  // Job card formulation states
  const [workNotes, setWorkNotes] = useState('');
  const [timeSpent, setTimeSpent] = useState<number>(1);
  const [partsUsedList, setPartsUsedList] = useState<{ partId: string; name: string; quantity: number; price: number }[]>([]);
  const [selectedPartId, setSelectedPartId] = useState('');
  const [selectedPartQty, setSelectedPartQty] = useState(1);
  const [customComment, setCustomComment] = useState('');
  const [activeChatBookingId, setActiveChatBookingId] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState('');

  // AI Work Summary state
  const [generatingAiSummary, setGeneratingAiSummary] = useState(false);
  const [aiSummaryResult, setAiSummaryResult] = useState('');

  // Simulating repair evidence photo options
  const PRESET_MOCK_PHOTOS = {
    before: [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=600&auto=format&fit=crop', // dirty engine
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=600&auto=format&fit=crop', // chain issue
      'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=600&auto=format&fit=crop'  // scratch panel
    ],
    after: [
      'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=600&auto=format&fit=crop', // shiny clean engine
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=600&auto=format&fit=crop', // polished chains
      'https://images.unsplash.com/photo-1515091943-9d5c0ad475ae?q=80&w=600&auto=format&fit=crop'  // glossy wrap
    ]
  };

  const myAssignedBookings = bookings.filter(b => b.assignedMechanicId === mechanicId);
  const selectedBooking = bookings.find(b => b.id === selectedBookingId);

  const handleSelectBooking = (bk: Booking) => {
    setSelectedBookingId(bk.id);
    setWorkNotes(bk.workNotes || '');
    setTimeSpent(bk.timeSpentHours || 1);
    setPartsUsedList(bk.partsUsed || []);
    setAiSummaryResult('');
  };

  const handleAddPartToJob = () => {
    if (!selectedPartId) return;
    const invItem = inventory.find(i => i.id === selectedPartId);
    if (!invItem) return;

    if (invItem.stock < selectedPartQty) {
      alert(`Insufficient Stock! Only ${invItem.stock} items remaining but ${selectedPartQty} requested.`);
      return;
    }

    const existingIdx = partsUsedList.findIndex(p => p.partId === selectedPartId);
    if (existingIdx > -1) {
      const updated = [...partsUsedList];
      updated[existingIdx].quantity += selectedPartQty;
      setPartsUsedList(updated);
    } else {
      setPartsUsedList(prev => [
        ...prev,
        {
          partId: invItem.id,
          name: invItem.name,
          quantity: selectedPartQty,
          price: invItem.price
        }
      ]);
    }
  };

  const handleRemovePartFromJob = (pId: string) => {
    setPartsUsedList(prev => prev.filter(p => p.partId !== pId));
  };

  const handleSaveJobCardForm = () => {
    if (!selectedBookingId) return;
    onSaveJobCard(selectedBookingId, workNotes, partsUsedList, timeSpent);
    alert('Digital Job Card details saved & parts synchronized successfully.');
  };

  // Simulated AI Work Completion Text Summarizer
  const triggerAiServiceSummary = () => {
    if (!selectedBooking) return;
    setGeneratingAiSummary(true);
    setAiSummaryResult('');

    setTimeout(() => {
      const partsSummary = partsUsedList.map(p => `${p.name} (x${p.quantity})`).join(', ') || 'No spare parts required';
      const notesDesc = workNotes.trim() ? `"${workNotes}"` : 'General health checkup';
      const hours = timeSpent;
      const modelName = selectedBooking.bikeModel;

      const aiText = `🤖 AI AUTO-SUMMARIZER: Finished premium custom servicing of the ${modelName}. Tasks completed: Engine timing calibration, air intake sensor reset, high-precision tuning, and detailed frame safety logs based on technician observations: ${notesDesc}. Refitted authentic spares: ${partsSummary}. Active track telemetry verified at ${hours} service-hours. Ready for immediate pickup.`;
      
      setAiSummaryResult(aiText);
      setWorkNotes(prev => (prev ? `${prev}\n\n${aiText}` : aiText));
      setGeneratingAiSummary(false);
    }, 1500);
  };

  const triggerUploadEvidence = (side: 'before' | 'after') => {
    if (!selectedBookingId) return;
    const array = side === 'before' ? PRESET_MOCK_PHOTOS.before : PRESET_MOCK_PHOTOS.after;
    const randomUrl = array[Math.floor(Math.random() * array.length)];
    onUploadRepairEvidence(selectedBookingId, side, randomUrl);
  };

  const getStatusButtonList = (current: BookingStatus): BookingStatus[] => {
    const sequence: BookingStatus[] = ['Booked', 'Vehicle Received', 'Inspection', 'Repair Started', 'Quality Check', 'Ready for Pickup', 'Completed'];
    const idx = sequence.indexOf(current);
    if (idx === -1 || idx === sequence.length - 1) return [];
    return [sequence[idx + 1]]; // suggest the very next status stage
  };

  const getStatusColorClass = (status: BookingStatus) => {
    switch (status) {
      case 'Booked': return 'text-zinc-400 bg-zinc-950 border-zinc-800';
      case 'Vehicle Received': return 'text-sky-400 bg-sky-950/20 border-sky-900/40';
      case 'Inspection': return 'text-amber-400 bg-amber-950/20 border-amber-900/40';
      case 'Repair Started': return 'text-purple-400 bg-purple-950/20 border-purple-900/40';
      case 'Quality Check': return 'text-fuchsia-400 bg-fuchsia-950/20 border-fuchsia-900/40';
      case 'Ready for Pickup': return 'text-green-400 bg-green-950/20 border-green-903/40 animate-pulse';
      case 'Completed': return 'text-zinc-500 bg-zinc-900/40 border-zinc-950';
      case 'Cancelled': return 'text-red-400 bg-red-950/30 border-red-900';
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 text-white min-h-screen">
      
      {/* Mechanic Header */}
      <div className="p-6 sm:p-8 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-2xl mb-8 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 bg-red-650/5 blur-[80px] rounded-full" />
        </div>
        
        <div>
          <span className="px-2 py-0.5 bg-red-950 border border-red-900 text-red-400 font-mono text-[9px] uppercase tracking-widest rounded mb-2.5 inline-block">
            PIT LANE ACCESS
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight uppercase flex items-center gap-2">
            WELCOME ENG. <span className="text-red-500 text-glow-red">{mechanicName}</span>
          </h2>
          <p className="text-zinc-550 text-xs font-mono mt-1">
            Garage Technician ID: {mechanicId} • Role-Based Access Control Active
          </p>
        </div>

        <div className="flex gap-4 font-mono text-[10px] shrink-0 border-t md:border-t-0 md:border-l border-zinc-900 pt-4 md:pt-0 md:pl-8">
          <div>
            <span className="text-zinc-650 block">PENDING WORK ORDERS</span>
            <span className="text-red-500 text-2xl font-bold font-display">
              {myAssignedBookings.filter(b => b.status !== 'Completed' && b.status !== 'Cancelled').length}
            </span>
          </div>
          <div>
            <span className="text-zinc-650 block">COMPLETED DELIVERIES</span>
            <span className="text-zinc-300 text-2xl font-bold font-display">
              {myAssignedBookings.filter(b => b.status === 'Completed').length}
            </span>
          </div>
        </div>
      </div>

      {/* Nav Sub-Tabs */}
      <div className="flex border-b border-zinc-900 mb-8 gap-4 pb-1.5">
        <button
          onClick={() => setActiveTab('JOBS')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition relative shrink-0 cursor-pointer ${
            activeTab === 'JOBS' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          My Assigned Jobs ({myAssignedBookings.length})
        </button>
        <button
          onClick={() => setActiveTab('INVENTORY_VIEW')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition relative shrink-0 cursor-pointer ${
            activeTab === 'INVENTORY_VIEW' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Workshop Spares Storehouse
        </button>
      </div>

      {activeTab === 'JOBS' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* List of bookings (LHS) */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-mono text-xs text-zinc-500 uppercase tracking-widest px-1">PIT JOBS BOARD</h3>
            
            {myAssignedBookings.length === 0 ? (
              <div className="p-12 border border-zinc-900/80 bg-zinc-950/20 rounded-2xl text-center">
                <Wrench className="w-8 h-8 text-zinc-700 mx-auto mb-3" />
                <p className="text-zinc-500 text-sm">No bookings assigned to you yet.</p>
                <p className="text-zinc-600 text-xs mt-1">Check back once the Admin has allocated high-performance service cards.</p>
              </div>
            ) : (
              myAssignedBookings.map((bk) => (
                <div
                  key={bk.id}
                  onClick={() => handleSelectBooking(bk)}
                  className={`p-5 rounded-2xl border transition duration-300 transform hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-3 ${
                    selectedBookingId === bk.id
                      ? 'bg-red-950/10 border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.1)]'
                      : 'bg-zinc-950/30 border-zinc-900 hover:border-zinc-850'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-red-500">{bk.id}</span>
                        <span className="font-sans font-extrabold text-sm text-zinc-100">{bk.bikeModel}</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 font-mono mt-0.5">Owner: {bk.customerName} ({bk.bikeNumber || 'NO PLATE'})</p>
                    </div>
                    <span className={`px-2 py-0.5 border text-[9px] font-mono rounded uppercase tracking-wider ${getStatusColorClass(bk.status)}`}>
                      {bk.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-zinc-650 font-mono border-t border-zinc-900 pt-3">
                    <span>Sched: {bk.bookingDate}</span>
                    <span>Deliv: {bk.deliveryOption}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Detailed Selected Job Action Workspace (RHS) */}
          <div className="lg:col-span-7">
            {selectedBooking ? (
              <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-6 sm:p-8 space-y-8">
                
                {/* Heading details */}
                <div className="border-b border-zinc-900 pb-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <span className="px-2 py-0.5 bg-red-950 border border-red-900 text-red-400 font-mono text-[9px] uppercase tracking-wider rounded inline-block mb-2">
                      ACTIVE WORK SPACE
                    </span>
                    <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white">{selectedBooking.bikeModel}</h3>
                    <p className="text-xs text-zinc-550 font-mono mt-0.5">Ticket ID: {selectedBooking.id} • Plate: {selectedBooking.bikeNumber || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-550 font-mono block mb-1 uppercase text-right">LIFECYCLE STATE</span>
                    <span className={`px-3 py-1 border text-xs font-mono rounded-full uppercase tracking-widest ${getStatusColorClass(selectedBooking.status)}`}>
                      {selectedBooking.status}
                    </span>
                  </div>
                </div>

                {/* SERVICE PIPELINE TRANSITIONS SECTION */}
                <div className="bg-zinc-950/50 border border-zinc-900 p-5 rounded-2xl space-y-4">
                  <h4 className="font-mono text-xs text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Sliders className="w-4 h-4 text-red-500" />
                    Advance Pipeline Stage
                  </h4>
                  <p className="text-xs text-zinc-500 leading-normal font-light">
                    Move this motorcycle safely to its next technical stage in the workshop layout. This triggers automated live telemetry notification to the rider.
                  </p>

                  <div className="space-y-4 pt-2">
                    {/* Status commentary text field */}
                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">Pit log comment (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. Engine recalibrated, compression ratios locked in..."
                        value={customComment}
                        onChange={(e) => setCustomComment(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-lg py-2 px-3 text-xs text-zinc-200 outline-none placeholder-zinc-700"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {getStatusButtonList(selectedBooking.status).length === 0 ? (
                        <div className="flex items-center gap-1 text-zinc-500 font-mono text-xs">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          Work Complete! Motorcycle successfully dispatched from Pit Lane.
                        </div>
                      ) : (
                        getStatusButtonList(selectedBooking.status).map((candidate) => (
                          <button
                            key={candidate}
                            onClick={() => {
                              onUpdateBookingStatus(selectedBooking.id, candidate, customComment.trim() || undefined);
                              setCustomComment('');
                            }}
                            className="bg-red-650 hover:bg-red-500 text-white font-mono text-xs font-bold uppercase tracking-wider py-2 px-4 rounded-lg border border-red-600 transition flex items-center gap-2 cursor-pointer shadow-[0_4px_12px_rgba(239,68,68,0.15)]"
                          >
                            <Play className="w-3.5 h-3.5 text-white" />
                            Launch {candidate} Stage
                          </button>
                        ))
                      )}

                      {/* Manual rollback or alternate selector */}
                      <select
                        value={selectedBooking.status}
                        onChange={(e) => onUpdateBookingStatus(selectedBooking.id, e.target.value as BookingStatus, "Manual state readjustment.")}
                        className="bg-zinc-904 border border-zinc-800 rounded-lg text-xs font-mono text-zinc-400 py-2 px-3 outline-none"
                      >
                        <option value="Booked">Rollback: Booked</option>
                        <option value="Vehicle Received">Rollback: Vehicle Received</option>
                        <option value="Inspection">Rollback: Inspection</option>
                        <option value="Repair Started">Rollback: Repair Started</option>
                        <option value="Quality Check">Rollback: Quality Check</option>
                        <option value="Ready for Pickup">Rollback: Ready for Pickup</option>
                        <option value="Completed">Rollback: Completed</option>
                        <option value="Cancelled">Rollback: Cancelled</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* DIGITAL JOB CARD FORMULATION SECTION */}
                <div className="bg-zinc-950/50 border border-zinc-900 p-5 sm:p-6 rounded-2xl space-y-6">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                    <h4 className="font-mono text-xs text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Wrench className="w-4 h-4 text-red-500" />
                      Digital Pit-Job Card Formulation
                    </h4>
                    <button
                      type="button"
                      onClick={triggerAiServiceSummary}
                      disabled={generatingAiSummary}
                      className="px-2.5 py-1 bg-red-950/40 hover:bg-red-900/30 border border-red-500/20 text-red-400 font-mono text-[9px] uppercase tracking-wider rounded-lg flex items-center gap-1.5 transition cursor-pointer disabled:opacity-55"
                    >
                      {generatingAiSummary ? (
                        <>
                          <RefreshCw className="w-3 h-3 text-red-400 animate-spin" />
                          Analyzing logs...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3 h-3 text-red-500" />
                          AI Auto-Summarize Work
                        </>
                      )}
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Time Spent and Work Notes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">Estimated Hours Spent</label>
                        <input
                          type="number"
                          min="1"
                          max="48"
                          value={timeSpent}
                          onChange={(e) => setTimeSpent(Number(e.target.value))}
                          className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-lg py-2 px-3 text-xs text-zinc-200 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">Assigned Mechanic</label>
                        <div className="w-full bg-zinc-900/80 border border-zinc-850 rounded-lg py-2 px-3 text-xs text-zinc-400 font-mono flex items-center gap-2">
                          <User className="w-3.5 h-3.5 text-zinc-500" />
                          {mechanicName} (ID: {mechanicId})
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">Pit work diagnostic logs</label>
                      <textarea
                        rows={3}
                        placeholder="Log detailed service issues detected, mechanics' observations, and repair notes..."
                        value={workNotes}
                        onChange={(e) => setWorkNotes(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-lg p-3 text-xs text-zinc-200 outline-none placeholder-zinc-700"
                      />
                    </div>

                    {/* SPARES ASSIGNED ENGINE */}
                    <div className="border-t border-zinc-900 pt-4 space-y-3">
                      <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-500">Refit Spares & Lubricants</label>
                      <p className="text-[11px] text-zinc-550 leading-normal">
                        Select official Bikerz Hub parts or high-performance lubricants used during the repair. This automatically deducts quantities from live warehouse records.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <div className="sm:col-span-8">
                          <select
                            value={selectedPartId}
                            onChange={(e) => setSelectedPartId(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-2 px-2.5 text-xs text-zinc-300 outline-none font-mono"
                          >
                            <option value="">-- Choose Spare Part/Lubricant --</option>
                            {inventory.map((item) => (
                              <option key={item.id} value={item.id} disabled={item.stock === 0}>
                                {item.name} (${item.price}) • Stock: {item.stock} {item.stock === 0 ? '[OUT OF STOCK]' : ''}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <input
                            type="number"
                            min="1"
                            value={selectedPartQty}
                            onChange={(e) => setSelectedPartQty(Number(e.target.value))}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-2 px-2.5 text-xs text-zinc-300 outline-none text-center"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleAddPartToJob}
                          className="sm:col-span-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white rounded-lg text-xs font-mono py-2 hover:border-zinc-700 cursor-pointer text-center"
                        >
                          Refit
                        </button>
                      </div>

                      {/* Display added spares */}
                      {partsUsedList.length > 0 && (
                        <div className="bg-zinc-950 px-3 py-2 rounded-xl border border-zinc-900 space-y-1.5 mt-2">
                          {partsUsedList.map((part) => (
                            <div key={part.partId} className="flex justify-between items-center text-xs font-mono py-1 border-b border-zinc-900/60 last:border-b-0">
                              <span className="text-zinc-300">{part.name}</span>
                              <div className="flex items-center gap-3">
                                <span className="text-zinc-500">Qty: {part.quantity} • ${part.price * part.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => handleRemovePartFromJob(part.partId)}
                                  className="text-red-500 hover:text-red-400 text-[10px]"
                                >
                                  Remove
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleSaveJobCardForm}
                      className="w-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-lg py-2.5 border border-zinc-800 text-xs font-mono font-bold uppercase transition tracking-wider flex items-center justify-center gap-1.5 cursor-pointer mt-4"
                    >
                      <Check className="w-4 h-4 text-green-500" />
                      Lock & Synchronize Job Card Spares
                    </button>
                  </div>
                </div>

                {/* BEFORE / AFTER REPAIR EVIDENCE COLLECTION */}
                <div className="bg-zinc-950/50 border border-zinc-900 p-5 rounded-2xl space-y-4">
                  <h4 className="font-mono text-xs text-red-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-red-500" />
                    Repair Evidence Photo Booth
                  </h4>
                  <p className="text-xs text-zinc-550 leading-normal">
                    Capture or hook high-definition photo records of before/after states. Riders can inspect side-by-side transparency within their dashboard slider.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border border-dashed border-zinc-800/80 rounded-xl text-center flex flex-col justify-between items-center gap-3">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Before-Repair Side</span>
                      {selectedBooking.beforeImages && selectedBooking.beforeImages.length > 0 ? (
                        <img
                          src={selectedBooking.beforeImages[0]}
                          alt="Before Issue"
                          className="w-full h-24 object-cover rounded-lg border border-zinc-850"
                        />
                      ) : (
                        <div className="py-4 text-zinc-700 text-xs font-mono flex flex-col items-center gap-1">
                          <Upload className="w-5 h-5 text-zinc-600" />
                          Unrecorded
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => triggerUploadEvidence('before')}
                        className="py-1 px-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-mono text-[10px] uppercase rounded-lg cursor-pointer"
                      >
                        Hook Before Pic
                      </button>
                    </div>

                    <div className="p-4 border border-dashed border-zinc-800/80 rounded-xl text-center flex flex-col justify-between items-center gap-3">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">After-Repair Side</span>
                      {selectedBooking.afterImages && selectedBooking.afterImages.length > 0 ? (
                        <img
                          src={selectedBooking.afterImages[0]}
                          alt="After repair"
                          className="w-full h-24 object-cover rounded-lg border border-zinc-850"
                        />
                      ) : (
                        <div className="py-4 text-zinc-700 text-xs font-mono flex flex-col items-center gap-1">
                          <CheckCircle className="w-5 h-5 text-zinc-650" />
                          Uncompleted
                        </div>
                      )}
                      <button
                        type="button"
                        onClick={() => triggerUploadEvidence('after')}
                        className="py-1 px-3 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white font-mono text-[10px] uppercase rounded-lg cursor-pointer"
                      >
                        Hook Repair Proof
                      </button>
                    </div>
                  </div>
                </div>

                {/* PIT LANE LIVE CHAT SYSTEM */}
                <div id={`chat-${selectedBooking.id}`} className="bg-zinc-950/50 border border-zinc-900 p-5 rounded-2xl space-y-4">
                  <h4 className="font-mono text-xs text-red-500 uppercase tracking-widest flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-red-500" />
                    Direct-To-Rider Pit-Radio
                  </h4>
                  <p className="text-[11px] text-zinc-550 leading-relaxed font-light">
                    Initiate immediate pit radio chat queries with the client ({selectedBooking.customerName}) concerning repair permissions or spec-checks.
                  </p>

                  <div className="border border-zinc-900 bg-zinc-950 px-4 py-3 rounded-xl max-h-48 overflow-y-auto space-y-3 scrollbar-thin">
                    {chatMessages.filter(m => m.bookingId === selectedBooking.id).length === 0 ? (
                      <p className="text-[11px] text-zinc-700 text-center py-4 font-mono">Pit lane radio quiet. No messages recorded.</p>
                    ) : (
                      chatMessages
                        .filter(m => m.bookingId === selectedBooking.id)
                        .map((msg) => (
                          <div
                            key={msg.id}
                            className={`p-2 rounded-xl flex flex-col max-w-[85%] ${
                              msg.senderRole === 'mechanic'
                                ? 'bg-red-950/20 border border-red-500/20 ml-auto items-end text-right'
                                : 'bg-zinc-900 border border-zinc-850 mr-auto items-start'
                            }`}
                          >
                            <span className="text-[9px] text-zinc-500 font-mono font-bold uppercase mb-0.5">
                              {msg.senderName} ({msg.senderRole})
                            </span>
                            <p className="text-xs text-zinc-200 leading-normal">{msg.text}</p>
                            <span className="text-[8px] text-zinc-600 font-mono mt-1">{msg.timestamp}</span>
                          </div>
                        ))
                    )}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Transmission over Pit Radio..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && chatInput.trim()) {
                          onSendChatMessage(selectedBooking.id, chatInput.trim());
                          setChatInput('');
                        }
                      }}
                      className="flex-grow bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-lg py-2 px-3 text-xs text-zinc-200 outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (chatInput.trim()) {
                          onSendChatMessage(selectedBooking.id, chatInput.trim());
                          setChatInput('');
                        }
                      }}
                      className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white rounded-lg px-4 text-xs font-mono font-bold uppercase cursor-pointer"
                    >
                      Beep
                    </button>
                  </div>
                </div>

              </div>
            ) : (
              <div className="border border-zinc-900 bg-zinc-950/20 p-20 rounded-3xl text-center flex flex-col items-center justify-center min-h-[400px]">
                <Wrench className="w-12 h-12 text-zinc-800 animate-pulse mb-4" />
                <h4 className="font-display text-lg font-bold uppercase text-zinc-400">SELECT A PIT-LANE WORK ORDER</h4>
                <p className="text-zinc-600 text-xs max-w-sm mt-1 mb-4 font-light">
                  Expand any assigned motorcycle job card from the PIT JOBS BOARD hierarchy on the left margin to initiate spares installation, capture proofs, or review telemetry logs.
                </p>
              </div>
            )}
          </div>

        </div>
      )}

      {activeTab === 'INVENTORY_VIEW' && (
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
            <div>
              <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white flex items-center gap-1.5">
                <Sliders className="w-5 h-5 text-red-500 animate-spin-slow" />
                Workshop Spares Storehouse
              </h3>
              <p className="text-xs text-zinc-500 font-mono mt-0.5">Live Parts Inventory Deductor Integration Active</p>
            </div>
            <span className="px-3 py-1 bg-red-950/40 border border-red-500/20 text-red-400 rounded-full font-mono text-[10px] uppercase font-bold text-glow-red">
              {inventory.length} Stock-Keeping Units
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {inventory.map((item) => {
              const isLow = item.stock <= item.lowStockAlert;
              return (
                <div
                  key={item.id}
                  className={`p-5 rounded-2xl border transition duration-300 ${
                    isLow
                      ? 'bg-red-950/10 border-red-900/60 shadow-[0_0_15px_rgba(239,68,68,0.05)]'
                      : 'bg-zinc-950/20 border-zinc-900'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="font-mono text-[9px] text-zinc-600 block uppercase tracking-wider">{item.category}</span>
                      <h4 className="font-sans font-bold text-sm text-zinc-100">{item.name}</h4>
                    </div>
                    {isLow && (
                      <span className="px-1.5 py-0.5 bg-red-950/50 border border-red-500/30 text-red-400 font-mono text-[8px] uppercase font-extrabold rounded tracking-widest animate-pulse">
                        LOW STOCK
                      </span>
                    )}
                  </div>

                  <div className="flex items-end justify-between font-mono pt-3 border-t border-zinc-900/60 mt-3 text-xs">
                    <div>
                      <span className="text-zinc-600 block text-[9px] uppercase">WAREHOUSE SUPPLY</span>
                      <span className={`text-base font-extrabold ${isLow ? 'text-red-500' : 'text-zinc-200'}`}>
                        {item.stock} items
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-zinc-650 block text-[9px] uppercase">RIDER PRICE</span>
                      <span className="text-sm font-extrabold text-amber-500 font-display">
                        ${item.price}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
