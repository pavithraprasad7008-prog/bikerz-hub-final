import React, { useState } from 'react';
import { Booking, Service, BikeBrand, ServiceReview, BookingStatus, ChatMessage } from '../types';
import {
  FileText, Clock, Settings, HelpCircle, CheckCircle2, ChevronRight, AlertCircle, Plus,
  Sparkles, Star, Trash2, Calendar, MapPin, ClipboardList, Send, Camera, MessageSquare, Download, Printer
} from 'lucide-react';
import { motion } from 'motion/react';
import ImageSliderCompare from './ImageSliderCompare';

interface CustomerDashboardProps {
  bookings: Booking[];
  services: Service[];
  customerEmail: string;
  onCancelBooking: (bookingId: string) => void;
  onSubmitReview: (review: Omit<ServiceReview, 'id' | 'date'>) => void;
  chatMessages: ChatMessage[];
  onSendChatMessage: (bookingId: string, text: string) => void;
  onUploadIssueImage: (bookingId: string, imageUrl: string) => void;
}

export default function CustomerDashboard({
  bookings,
  services,
  customerEmail,
  onCancelBooking,
  onSubmitReview,
  chatMessages,
  onSendChatMessage,
  onUploadIssueImage,
}: CustomerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'TRACKING' | 'HISTORY' | 'REGISTER'>('TRACKING');
  const [userBikes, setUserBikes] = useState<{ brand: BikeBrand; model: string; plate: string }[]>([
    { brand: 'Yamaha', model: 'MT-15 V2', plate: 'KA-03-HA-8877' },
  ]);
  const [newBrand, setNewBrand] = useState<BikeBrand>('KTM');
  const [newModel, setNewModel] = useState('');
  const [newPlate, setNewPlate] = useState('');
  const [showAddBike, setShowAddBike] = useState(false);

  // Review state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewServiceId, setReviewServiceId] = useState('');
  const [showReviewForm, setShowReviewForm] = useState<string | null>(null); // bookingId

  // Live Pit chat input
  const [liveChatInput, setLiveChatInput] = useState<Record<string, string>>({});

  const myBookings = bookings.filter((b) => b.customerEmail.toLowerCase() === customerEmail.toLowerCase());
  const activeBookings = myBookings.filter((b) => b.status !== 'Completed' && b.status !== 'Cancelled');
  const pastBookings = myBookings.filter((b) => b.status === 'Completed' || b.status === 'Cancelled');

  const handleRegisterBike = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModel.trim() || !newPlate.trim()) return;
    setUserBikes((prev) => [
      ...prev,
      { brand: newBrand, model: newModel.trim(), plate: newPlate.trim().toUpperCase() },
    ]);
    setNewModel('');
    setNewPlate('');
    setShowAddBike(false);
  };

  const handleDeleteBike = (index: number) => {
    setUserBikes((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSendReview = (booking: Booking, serviceName: string) => {
    if (!comment.trim()) return;
    onSubmitReview({
      customerName: booking.customerName,
      rating,
      comment: comment.trim(),
      serviceSelected: serviceName,
    });
    setComment('');
    setRating(5);
    setShowReviewForm(null);
    alert('Thank you! Your high-performance workshop review has been logged.');
  };

  const getStatusColor = (status: BookingStatus) => {
    switch (status) {
      case 'Booked':
        return 'bg-blue-600/10 border-blue-600/40 text-blue-400';
      case 'Vehicle Received':
        return 'bg-sky-600/10 border-sky-600/40 text-sky-400';
      case 'Inspection':
        return 'bg-amber-600/10 border-amber-600/40 text-amber-500';
      case 'Repair Started':
        return 'bg-purple-600/10 border-purple-600/40 text-purple-400';
      case 'Quality Check':
        return 'bg-fuchsia-600/10 border-fuchsia-600/40 text-fuchsia-400';
      case 'Ready for Pickup':
        return 'bg-green-600/10 border-green-600 text-green-400 animate-pulse';
      case 'Completed':
        return 'bg-zinc-800/10 border-zinc-800 text-zinc-400';
      case 'Cancelled':
        return 'bg-red-650/10 border-red-950 text-red-500';
    }
  };

  // Modern visual progress pipeline definitions
  const statusSteps: BookingStatus[] = [
    'Booked',
    'Vehicle Received',
    'Inspection',
    'Repair Started',
    'Quality Check',
    'Ready for Pickup',
    'Completed'
  ];

  const getStepIndex = (status: BookingStatus): number => {
    const idx = statusSteps.indexOf(status);
    if (idx === -1) return 0;
    return idx;
  };

  const triggerMockUpload = (bookingId: string) => {
    const mockIssuePics = [
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=600&auto=format&fit=crop', // Spark plugs
      'https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=600&auto=format&fit=crop', // Engine issues
      'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=600&auto=format&fit=crop'  // Decals/scratches
    ];
    const item = mockIssuePics[Math.floor(Math.random() * mockIssuePics.length)];
    onUploadIssueImage(bookingId, item);
  };

  const handlePrintCertificate = (bk: Booking) => {
    const partsSum = bk.partsUsed?.reduce((sum, p) => sum + (p.price * p.quantity), 0) || 0;
    const labor = bk.timeSpentHours ? bk.timeSpentHours * 75 : 120;
    const taxVal = Math.round((partsSum + labor) * 0.18);
    const totalCost = partsSum + labor + taxVal;

    const receiptWin = window.open('', '_blank');
    if (!receiptWin) {
      alert('Pop-up blocked! Please allow popups to download repair slip.');
      return;
    }

    receiptWin.document.write(`
      <html>
        <head>
          <title>${bk.id} - Premium Receipt</title>
          <style>
            body { font-family: 'Courier New', Courier, monospace; color: #111; padding: 40px; }
            .header { text-align: center; border-bottom: 2px dashed #000; padding-bottom: 20px; }
            h1 { margin: 0; font-size: 24px; letter-spacing: 2px; }
            .details { margin: 20px 0; font-size: 13px; line-height: 1.6; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; }
            th, td { padding: 8px; text-align: left; font-size: 12px; }
            th { border-bottom: 1px solid #000; }
            .total-row { border-top: 2px dashed #000; font-weight: bold; }
            .disclaimer { margin-top: 40px; font-size: 11px; text-align: center; color: #666; }
          </style>
        </head>
        <body onload="window.print()">
          <div class="header">
            <h1>BIKERZ HUB</h1>
            <p>High-End Custom Garage & Racetrack Performance Pit</p>
            <p>ID: ${bk.id} • Issued at Chennai, IST</p>
          </div>
          <div class="details">
            <strong>CLIENT:</strong> ${bk.customerName}<br>
            <strong>EMAIL:</strong> ${bk.customerEmail}<br>
            <strong>MOTORCYCLE:</strong> ${bk.bikeModel} (${bk.bikeNumber || 'N/A'})<br>
            <strong>DATE:</strong> ${bk.bookingDate}<br>
            <strong>STATUS:</strong> ${bk.status} (CLOSED SERVICE TICKET)
          </div>
          <table>
            <thead>
              <tr>
                <th>DESCRIPTION</th>
                <th>QTY</th>
                <th>RATE</th>
                <th>AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Premium Dyno-Tuning & Diagnostic Labor (${bk.timeSpentHours || 2} Hrs)</td>
                <td>1</td>
                <td>$75.00</td>
                <td>$${labor}.00</td>
              </tr>
              ${bk.partsUsed?.map(p => `
                <tr>
                  <td>Spare Refit: ${p.name}</td>
                  <td>${p.quantity}</td>
                  <td>$${p.price}.00</td>
                  <td>$${p.price * p.quantity}.00</td>
                </tr>
              `).join('') || '<tr><td colspan="4">No spares fitted. Only pure calibration task.</td></tr>'}
              <tr class="total-row">
                <td colspan="3">SUBTOTAL</td>
                <td>$${partsSum + labor}.00</td>
              </tr>
              <tr>
                <td colspan="3">EST. GST / TELEMETRY TAX (18%)</td>
                <td>$${taxVal}.00</td>
              </tr>
              <tr style="font-size: 16px; font-weight: 1000; border-top: 2px solid #000;">
                <td colspan="3">GRAND TOTAL RECEIVED</td>
                <td>$${totalCost}.00</td>
              </tr>
            </tbody>
          </table>
          <p class="disclaimer">
            This represents an authentic digital job receipt. Serviced with premium Motul Synthetics & Brembo Hardware.
            <br>Chennai - India's Sportscar Masterworks. Telemetry registered.
          </p>
        </body>
      </html>
    `);
    receiptWin.document.close();
  };

  const triggerDownloadReport = () => {
    const logData = {
      client: customerEmail,
      cycles: myBookings.map(b => ({
        ticketId: b.id,
        vehicleName: b.bikeModel,
        date: b.bookingDate,
        currentState: b.status,
        refitSpares: b.partsUsed?.map(p => p.name) || [],
        notes: b.workNotes || 'Standard maintenance log'
      }))
    };
    const blob = new Blob([JSON.stringify(logData, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `bikerz_hub_history_${customerEmail.split('@')[0]}.json`;
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 text-white min-h-screen">

      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-2xl mb-8 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bottom-[-10%] right-[-10%] w-72 h-72 bg-red-650/5 blur-[80px] rounded-full" />
        </div>

        <div>
          <span className="px-2 py-0.5 bg-red-950 border border-red-900 text-red-400 font-mono text-[9px] uppercase tracking-widest rounded mb-2.5 inline-block">
            MEMBER DASHBOARD
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight uppercase">
            WELCOME BACK, <span className="text-red-500 text-glow-red">{myBookings[0]?.customerName || 'BIKER'}</span>
          </h2>
          <p className="text-zinc-500 text-xs font-mono mt-1">
            Registered: {customerEmail} • Premium Garage VIP Class Accents
          </p>
        </div>

        {/* Short info widgets */}
        <div className="flex gap-4 sm:gap-6 font-mono text-[10px] shrink-0 border-t md:border-t-0 md:border-l border-zinc-900 pt-4 md:pt-0 md:pl-8">
          <div>
            <span className="text-zinc-600 block">TOTAL BOOKINGS</span>
            <span className="text-zinc-200 text-base font-bold font-display">{myBookings.length}</span>
          </div>
          <div>
            <span className="text-zinc-650 block">ACTIVE WORK ORDERS</span>
            <span className="text-red-500 text-base font-bold font-display">{activeBookings.length}</span>
          </div>
          <div>
            <span className="text-zinc-650 block">REGISTERED FLEET</span>
            <span className="text-zinc-300 text-base font-bold font-display">{userBikes.length}</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-zinc-900 mb-8 gap-4 overflow-x-auto pb-1.5 scrollbar-none">
        <button
          onClick={() => setActiveTab('TRACKING')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition relative shrink-0 cursor-pointer ${
            activeTab === 'TRACKING' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Track Repair Progress ({activeBookings.length})
        </button>
        <button
          onClick={() => setActiveTab('HISTORY')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition relative shrink-0 cursor-pointer ${
            activeTab === 'HISTORY' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Work History & Receipt ({pastBookings.length})
        </button>
        <button
          onClick={() => setActiveTab('REGISTER')}
          className={`py-3 px-1 font-mono text-xs uppercase font-extrabold tracking-wider transition relative shrink-0 cursor-pointer ${
            activeTab === 'REGISTER' ? 'text-red-500 border-b-2 border-red-500' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          My Registered Fleet ({userBikes.length})
        </button>
      </div>

      {/* Content Sections */}

      {/* 1. TRACK WORK ORDER */}
      {activeTab === 'TRACKING' && (
        <div className="space-y-8">
          {activeBookings.length === 0 ? (
            <div className="p-16 border border-zinc-900 bg-zinc-955/40 rounded-2xl text-center">
              <ClipboardList className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
              <p className="text-zinc-400 font-mono text-xs uppercase tracking-wider">No Active Repair Tickets</p>
              <p className="text-zinc-600 text-[11px] mt-1 mb-5">Would you like to reserve an elite garage slot right now?</p>
              <span className="text-[10px] text-zinc-700 font-mono italic">Browse the services catalog above to get started!</span>
            </div>
          ) : (
            activeBookings.map((bk) => {
              const currentStepIdx = getStepIndex(bk.status);
              const uniqueUpdates = new Set(bk.statusUpdates.map(u => u.status));
              uniqueUpdates.add(bk.status);
              const reachedStages = statusSteps.filter(s => uniqueUpdates.has(s)).length;
              const completionPercentage = bk.status === 'Cancelled' ? 0 : Math.min(100, Math.round((reachedStages / statusSteps.length) * 100));

              return (
                <div key={bk.id} className="p-6 sm:p-8 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-2xl space-y-8">

                  {/* Booking identification header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-zinc-900/60 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 border font-mono text-[9px] uppercase font-bold rounded ${getStatusColor(bk.status)}`}>
                          {bk.status}
                        </span>
                        <span className="text-zinc-500 font-mono text-[10px]">TICKET: {bk.id}</span>
                        {bk.assignedMechanicName && (
                          <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-[9px] uppercase rounded">
                            Pit Eng: {bk.assignedMechanicName}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-black text-xl tracking-tight uppercase text-zinc-100 mt-1">
                        {bk.bikeModel}
                      </h3>
                      {bk.bikeNumber && (
                        <p className="text-[10px] font-mono text-zinc-500 mt-0.5">REG NO: {bk.bikeNumber}</p>
                      )}
                    </div>

                    <div className="text-right sm:text-right flex sm:flex-col items-baseline sm:items-end justify-between sm:justify-start gap-4">
                      <div>
                        <span className="text-[9px] text-zinc-650 font-mono block">ESTIMATED PRICE</span>
                        <span className="text-sm font-mono font-bold text-red-400">
                          ${bk.totalEstimatedMin} - ${bk.totalEstimatedMax}
                        </span>
                      </div>

                      {/* Cancel Booking only if not yet in-service info */}
                      {(bk.status === 'Booked') && (
                        <button
                          onClick={() => onCancelBooking(bk.id)}
                          className="px-2.5 py-1 text-[10px] font-mono text-red-400 hover:text-white border border-red-900/40 hover:bg-red-650 rounded hover:border-red-500 transition cursor-pointer"
                        >
                          Cancel Appointment
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Progress bar metrics */}
                  <div className="bg-zinc-900/30 border border-zinc-900 p-4 rounded-xl space-y-2.5">
                    <div className="flex justify-between items-center sm:items-start">
                      <div>
                        <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider block">
                          SERVICE COMPLETION STATUS
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                          </span>
                          <span className="text-xs font-mono font-medium text-zinc-300">
                            {bk.statusUpdates.length} lifecycle milestones logged
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-display font-black text-2xl tracking-tighter text-red-500 text-glow-red block leading-none">
                          {completionPercentage}%
                        </span>
                        <span className="text-[9px] text-zinc-500 font-mono uppercase">EST. WORK COMPLETE</span>
                      </div>
                    </div>

                    <div className="h-2 w-full bg-zinc-950 border border-zinc-900 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${completionPercentage}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-red-650 via-red-500 to-amber-500 rounded-full relative"
                      />
                    </div>
                  </div>

                  {/* 7-step detailed status tracker */}
                  <div>
                    <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider block mb-3">Live Pit Lane State Tracker</span>
                    <div className="relative pt-2 pb-6">
                      <div className="absolute top-[21px] left-3 right-3 h-0.5 bg-zinc-900">
                        <div
                          className="h-full bg-gradient-to-r from-red-600 to-red-500 shadow-[0_0_8px_#ef4444] transition-all duration-500"
                          style={{
                            width: `${(currentStepIdx / (statusSteps.length - 1)) * 100}%`,
                          }}
                        />
                      </div>

                      <div className="relative flex justify-between gap-1 overflow-x-auto pb-2">
                        {statusSteps.map((step, idx) => {
                          const isCompleted = idx < currentStepIdx;
                          const isActive = idx === currentStepIdx;
                          return (
                            <div key={step} className="flex flex-col items-center shrink-0 min-w-[70px]">
                              <div className={`w-7 h-7 rounded-full border flex items-center justify-center text-[10px] font-mono font-bold transition-all duration-300 ${
                                isCompleted
                                  ? 'bg-red-650 border-red-500 text-white shadow-[0_0_10px_rgba(239,68,68,0.4)]'
                                  : isActive
                                  ? 'bg-black border-red-500 text-red-500 font-black shadow-[0_0_12px_#ef4444] animate-pulse'
                                  : 'bg-zinc-950 border-zinc-850 text-zinc-650'
                              }`}>
                                {idx + 1}
                              </div>
                              <span className={`text-[8px] font-mono uppercase tracking-wider mt-2.5 text-center transition ${
                                isActive ? 'text-red-400 font-extrabold' : isCompleted ? 'text-zinc-300' : 'text-zinc-650'
                              }`}>
                                {step}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* BEFORE & AFTER COMPARE VIEW PANEL */}
                  {bk.beforeImages && bk.beforeImages.length > 0 && bk.afterImages && bk.afterImages.length > 0 ? (
                    <div className="p-5 bg-zinc-950/60 border border-zinc-900 rounded-2xl space-y-4">
                      <h4 className="font-mono text-xs uppercase tracking-widest text-red-400 font-bold flex items-center gap-1">
                        <Camera className="w-4 h-4 text-red-500" />
                        Live Repair Transparency Booth
                      </h4>
                      <p className="text-xs text-zinc-500 leading-normal font-light">
                        Use our dual slider to compare the initial diagnosed issue versus the finished racing setup applied by our lead Pit Engineer.
                      </p>
                      <ImageSliderCompare beforeImg={bk.beforeImages[0]} afterImg={bk.afterImages[0]} />
                    </div>
                  ) : bk.beforeImages && bk.beforeImages.length > 0 ? (
                    <div className="p-4 bg-zinc-950/40 border border-zinc-900 rounded-2xl space-y-3">
                      <span className="text-[10px] font-mono text-zinc-550 block uppercase">Diagnostics Image Recorded</span>
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <img src={bk.beforeImages[0]} alt="issue profile" className="w-32 h-20 object-cover rounded-lg border border-zinc-900" />
                        <p className="text-xs text-zinc-500 leading-relaxed max-w-md font-light">
                          Our mechanics captured this issue frame during your inspection. Active work is being undertaken to restore this to racing-gloss standard.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-5 bg-zinc-950/30 border border-dashed border-zinc-850 rounded-2xl text-center space-y-3.5">
                      <p className="text-zinc-500 font-mono text-[10px] uppercase">HAVE A PHOTO REPRESENTING YOUR ISSUE?</p>
                      <button
                        type="button"
                        onClick={() => triggerMockUpload(bk.id)}
                        className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-mono text-[10px] uppercase rounded-lg transition cursor-pointer"
                      >
                        Hook Issue/Reference Picture
                      </button>
                    </div>
                  )}

                  {/* ACTIVE CHAT/PIT RADIO INTERACTIVE TAB */}
                  <div className="p-5 bg-zinc-950/50 border border-zinc-904 rounded-2xl space-y-4">
                    <h4 className="font-mono text-xs text-red-500 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                      <MessageSquare className="w-4 h-4 text-red-500" />
                      Live Pit Lane Communication Radio
                    </h4>
                    <p className="text-[11px] text-zinc-550 leading-relaxed font-light">
                      Chat directly with our Chennai Pit Garage regarding extra spares, tuning updates, or customization queries.
                    </p>

                    <div className="border border-zinc-900 bg-zinc-950/80 px-4 py-3 rounded-xl max-h-40 overflow-y-auto space-y-3 scrollbar-thin">
                      {chatMessages.filter(m => m.bookingId === bk.id).length === 0 ? (
                        <p className="text-[11px] text-zinc-700 text-center py-4 font-mono">Pit radio quiet. Start communication below.</p>
                      ) : (
                        chatMessages
                          .filter(m => m.bookingId === bk.id)
                          .map((msg) => (
                            <div
                              key={msg.id}
                              className={`p-2.5 rounded-xl flex flex-col max-w-[80%] ${
                                msg.senderRole === 'customer'
                                  ? 'bg-red-950/20 border border-red-500/20 ml-auto items-end text-right'
                                  : 'bg-zinc-900 border border-zinc-850 mr-auto items-start'
                              }`}
                            >
                              <span className="text-[8px] text-zinc-650 font-mono font-bold uppercase mb-0.5">{msg.senderName} ({msg.senderRole})</span>
                              <p className="text-xs text-zinc-300 leading-normal">{msg.text}</p>
                              <span className="text-[8px] text-zinc-650 font-mono mt-1">{msg.timestamp}</span>
                            </div>
                          ))
                      )}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Over to Pit Lane..."
                        value={liveChatInput[bk.id] || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setLiveChatInput(prev => ({ ...prev, [bk.id]: val }));
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && (liveChatInput[bk.id] || '').trim()) {
                            onSendChatMessage(bk.id, liveChatInput[bk.id].trim());
                            setLiveChatInput(prev => ({ ...prev, [bk.id]: '' }));
                          }
                        }}
                        className="flex-grow bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-lg py-2 px-3 text-xs text-zinc-200 outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const text = (liveChatInput[bk.id] || '').trim();
                          if (text) {
                            onSendChatMessage(bk.id, text);
                            setLiveChatInput(prev => ({ ...prev, [bk.id]: '' }));
                          }
                        }}
                        className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 rounded-lg px-4 text-xs font-mono font-bold uppercase cursor-pointer"
                      >
                        Transmit
                      </button>
                    </div>
                  </div>

                  {/* Timeline Logs and Commentary */}
                  {bk.statusUpdates.length > 0 && (
                    <div className="p-4 bg-zinc-950/80 border border-zinc-900 rounded-xl space-y-3">
                      <span className="text-zinc-600 font-mono text-[9px] block uppercase tracking-wider">Pit-Lane Milestone Logs</span>
                      <div className="space-y-2.5">
                        {bk.statusUpdates.map((upd, keyidx) => (
                          <div key={keyidx} className="flex gap-2 text-[10px] font-mono leading-relaxed">
                            <span className="text-red-500 shrink-0">↳</span>
                            <div>
                              <span className="text-zinc-600 mr-2">{upd.timestamp}</span>
                              <span className="text-zinc-300 font-bold mr-2 px-1 bg-zinc-900 border border-zinc-850 text-[8px] rounded">{upd.status}:</span>
                              <span className="text-zinc-300">{upd.note || 'Status updated by garage.'}</span>
                              {upd.updatedBy && <span className="text-zinc-600 ml-1">({upd.updatedBy})</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-3 border-t border-zinc-900/60 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[10px]">
                    <span className="text-zinc-600">Secure digital job card linked successfully. Chennai Racetrack Diagnostics active.</span>
                    <a
                      href={`https://wa.me/919739175695?text=Hello%20Bikerz%20Hub,%20I'm%20inquiring%20about%20my%20active%20repair%20Ticket%20${bk.id}%20for%20my%20${encodeURIComponent(bk.bikeModel)}.%20Current%20State%20is%20${bk.status}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-green-950/30 border border-green-900/50 hover:border-green-500 rounded text-green-400 font-bold transition flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-ping" />
                      Direct WhatsApp Escalation
                    </a>
                  </div>

                </div>
              );
            })
          )}
        </div>
      )}

      {/* 2. COMPLETED APPOINTMENT HISTORY */}
      {activeTab === 'HISTORY' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-zinc-950/20 border border-zinc-900 rounded-xl p-4">
            <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">Historical Repair Dossier</span>
            <button
              onClick={triggerDownloadReport}
              className="px-3 py-1.5 bg-red-950/40 hover:bg-red-900/40 border border-red-500/20 text-red-400 rounded-lg font-mono text-[10px] uppercase font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download History Dossier (.JSON)
            </button>
          </div>

          {pastBookings.length === 0 ? (
            <div className="p-16 border border-zinc-900 bg-zinc-952/40 rounded-2xl text-center">
              <ClipboardList className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
              <p className="text-zinc-400 font-mono text-xs uppercase tracking-wider">No historical archives</p>
              <p className="text-zinc-600 text-[11px] mt-1">Once you complete services at Bikerz Hub, receipts and reviews will load here.</p>
            </div>
          ) : (
            pastBookings.map((bk) => (
              <div key={bk.id} className="p-5 sm:p-6 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-900/40 pb-3">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-mono">
                      <span className={`px-1.5 py-0.5 rounded font-bold uppercase ${
                        bk.status === 'Completed' ? 'bg-green-950 text-green-400 border border-green-900' : 'bg-red-950/20 text-red-500 border border-red-950'
                      }`}>
                        {bk.status}
                      </span>
                      <span className="text-zinc-500">ID: {bk.id}</span>
                      <span className="text-zinc-550">• DATE: {bk.bookingDate}</span>
                    </div>
                    <h4 className="font-display font-black text-lg uppercase text-zinc-100 mt-1">{bk.bikeModel}</h4>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right sm:text-right">
                      <span className="text-[9px] text-zinc-550 font-mono block">FINAL SLIP VALUE</span>
                      <span className="text-sm font-mono font-bold text-amber-500">
                        ${bk.totalEstimatedMax}
                      </span>
                    </div>
                    {bk.status === 'Completed' && (
                      <button
                        type="button"
                        onClick={() => handlePrintCertificate(bk)}
                        className="p-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-zinc-400 hover:text-white cursor-pointer"
                        title="Download/Print Receipt Slip"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {bk.workNotes && (
                  <div className="p-3 bg-zinc-900/30 rounded border border-zinc-900 text-zinc-400 text-xs font-mono leading-relaxed">
                    <span className="text-[9px] text-zinc-550 uppercase block mb-1">Diagnostic Closeout Report</span>
                    {bk.workNotes}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs pt-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] text-zinc-550 font-mono uppercase tracking-wider mr-1">Fitted Spares:</span>
                    {bk.partsUsed && bk.partsUsed.length > 0 ? (
                      bk.partsUsed.map((p, idx) => (
                        <span key={idx} className="bg-zinc-900 border border-zinc-850 text-zinc-400 px-2 py-0.5 rounded text-[10px] font-mono">
                          {p.name} (x{p.quantity})
                        </span>
                      ))
                    ) : (
                      <span className="text-zinc-600 font-mono text-[10px]">Pure digital performance recalibration labor.</span>
                    )}
                  </div>
                </div>

                {/* Submit review action for completed bookings */}
                {bk.status === 'Completed' && (
                  <div className="pt-2 border-t border-zinc-905">
                    {bk.review ? (
                      <div className="p-3 bg-red-950/5 border border-red-900/20 rounded-xl space-y-1">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: bk.review.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-red-500 text-red-500" />
                          ))}
                        </div>
                        <p className="text-xs text-zinc-400 font-light italic">"{bk.review.comment}"</p>
                      </div>
                    ) : showReviewForm !== bk.id ? (
                      <button
                        onClick={() => {
                          setShowReviewForm(bk.id);
                          const firstSrvId = bk.servicesSelected[0];
                          const matchedName = services.find(s => s.id === firstSrvId)?.name || 'General Servicing';
                          setReviewServiceId(matchedName);
                        }}
                        className="text-xs font-mono text-red-400 hover:text-white flex items-center gap-1 cursor-pointer transition"
                      >
                        <Star className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                        Write Customer Feedback Review
                      </button>
                    ) : (
                      <div className="p-4 bg-zinc-905 border border-zinc-850 rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-red-400">
                            RATE BIKERZ HUB WORKMANSHIP
                          </span>
                          <button
                            onClick={() => setShowReviewForm(null)}
                            className="text-zinc-500 hover:text-white text-xs font-mono"
                          >
                            Close
                          </button>
                        </div>

                        {/* Stars Input selection layout */}
                        <div>
                          <label className="text-[10px] uppercase font-mono text-zinc-500 block mb-1">Star Assessment:</label>
                          <div className="flex gap-1.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => setRating(s)}
                                className="focus:outline-none cursor-pointer"
                              >
                                <Star className={`w-5 h-5 transition ${rating >= s ? 'fill-red-500 text-red-500' : 'text-zinc-700'}`} />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-mono text-zinc-500 block mb-1">Select Service Evaluated:</label>
                          <select
                            title="Select Service"
                            value={reviewServiceId}
                            onChange={(e) => setReviewServiceId(e.target.value)}
                            className="bg-zinc-950 border border-zinc-850 text-xs text-zinc-300 font-mono outline-none rounded p-1.5 w-full max-w-xs"
                          >
                            {bk.servicesSelected.map((sid) => {
                              const name = services.find(s => s.id === sid)?.name || sid;
                              return <option key={sid} value={name}>{name}</option>;
                            })}
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-mono text-zinc-500 block mb-1">Feedback Comments:</label>
                          <textarea
                            rows={2}
                            placeholder="Share your driving feel/engine smoothness experience..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-850 outline-none p-2 rounded text-xs text-zinc-200 placeholder-zinc-700 font-mono"
                          />
                        </div>

                        <div className="flex justify-end pt-1">
                          <button
                            onClick={() => handleSendReview(bk, reviewServiceId)}
                            className="px-3.5 py-1.5 bg-red-650 hover:bg-red-500 text-white font-mono text-[10px] uppercase font-bold rounded-lg border border-red-500 transition flex items-center gap-1 cursor-pointer"
                          >
                            <Send className="w-3 h-3" />
                            Submit Review
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              </div>
            ))
          )}
        </div>
      )}

      {/* 3. REGISTER MOTORCYCLE LIST */}
      {activeTab === 'REGISTER' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Add bike controls */}
          <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-5 h-fit">
            <h3 className="font-display font-black text-sm tracking-wider uppercase text-red-400 mb-4 flex items-center gap-2">
              <Plus className="w-4 h-4 text-red-500" />
              Register Bike
            </h3>

            <form onSubmit={handleRegisterBike} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 font-bold">Select brand</label>
                <select
                  title="Select Brand"
                  value={newBrand}
                  onChange={(e) => setNewBrand(e.target.value as BikeBrand)}
                  className="w-full bg-zinc-90a border border-zinc-850 rounded p-2 text-xs font-mono text-zinc-350 outline-none"
                >
                  {(['KTM', 'Royal Enfield', 'Yamaha', 'Honda', 'Bajaj', 'TVS', 'Suzuki', 'Kawasaki', 'Ducati', 'BMW Motorrad', 'Harley Davidson', 'Electric EV'] as BikeBrand[]).map((brand) => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-500 mb-1.5 font-bold">Model Name</label>
                <input
                  type="text"
                  placeholder="e.g. Pulsar NS 200"
                  required
                  value={newModel}
                  onChange={(e) => setNewModel(e.target.value)}
                  className="w-full bg-zinc-90a border border-zinc-850 focus:border-red-600 rounded p-2 text-xs font-mono text-zinc-200 outline-none placeholder-zinc-700"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-zinc-550 mb-1.5 font-bold">Plate / Reg Number</label>
                <input
                  type="text"
                  placeholder="e.g. MH-12-FG-3321"
                  required
                  value={newPlate}
                  onChange={(e) => setNewPlate(e.target.value)}
                  className="w-full bg-zinc-90a border border-zinc-850 focus:border-red-600 rounded p-2 text-xs font-mono text-zinc-200 uppercase outline-none placeholder-zinc-700"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-red-600 hover:bg-red-500 font-mono text-xs font-bold uppercase rounded text-white border border-red-500 transition cursor-pointer"
              >
                Save to Profile
              </button>
            </form>
          </div>

          {/* Registered list of bikes */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-display font-black text-sm tracking-wider uppercase text-zinc-400 mb-2">My Active Garage Fleet</h3>
            {userBikes.length === 0 ? (
              <p className="text-zinc-650 text-xs italic">You have no registered vehicles inside your dashboard profile.</p>
            ) : (
              userBikes.map((bk, i) => (
                <div key={i} className="p-4 bg-zinc-950 border border-zinc-900 hover:border-zinc-800 rounded-xl flex items-center justify-between transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-950/20 border border-red-900/30 flex items-center justify-center font-display font-bold text-red-500 text-sm">
                      M
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase text-zinc-200">{bk.brand} {bk.model}</h4>
                      <p className="text-[10px] font-mono text-zinc-600 mt-0.5">REG NO: {bk.plate}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteBike(i)}
                    className="p-1.5 text-zinc-600 hover:text-red-400 bg-zinc-905 rounded border border-zinc-900 hover:border-red-900/30 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

        </div>
      )}

    </div>
  );
}
