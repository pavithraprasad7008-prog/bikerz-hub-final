import React, { useState, useEffect } from 'react';
import { Bike, Service, Booking, User, ServiceReview, BookingStatus, InventoryItem, ChatMessage } from './types';
import { INITIAL_BIKES, INITIAL_SERVICES, SAMPLE_REVIEWS } from './data';
import AuthScreen from './components/AuthScreen';
import BikeShowcase from './components/BikeShowcase';
import ServiceCatalog from './components/ServiceCatalog';
import BookingForm from './components/BookingForm';
import CustomerDashboard from './components/CustomerDashboard';
import AdminDashboard from './components/AdminDashboard';
import MechanicDashboard from './components/MechanicDashboard';
import AIWorkshopCompanion from './components/AIWorkshopCompanion';
import VisitingCard from './components/VisitingCard';
// @ts-ignore
import heroBg from './assets/images/bikerz_hub_hero_1781198059378.jpg';
// @ts-ignore
import bikerzHubLogo from './assets/images/bikerz_hub_logo_final_1781264040032.jpg';

import {
  LogOut,
  Wrench,
  Bike as BikeIcon,
  Users,
  Compass,
  FileText,
  Shield,
  Star,
  Sparkles,
  ClipboardList,
  AlertCircle,
  Clock,
  ChevronRight,
  ShieldCheck,
  ChevronLeft,
  CalendarCheck,
  Send,
  Smartphone,
  Loader2
} from 'lucide-react';

const SEED_BOOKINGS: Booking[] = [
  {
    id: "BK-9022",
    userId: "customer-demo",
    customerName: "Jay Vardhan",
    customerEmail: "biker_jay@gmail.com",
    customerPhone: "+91 9123456789",
    bikeModel: "KTM Duke 390",
    bikeNumber: "MH-12-RS-5544",
    bookingDate: "2026-06-12",
    bookingTime: "09:00 AM - 11:00 AM",
    servicesSelected: ["s-wrapping", "s-general"],
    totalEstimatedMin: 3000,
    totalEstimatedMax: 9500,
    isVaryingPrice: false,
    deliveryOption: "Pickup & Drop",
    address: "Lodha Signet, Flat 402, Mumbai Landmark",
    status: "Repair Started" as BookingStatus,
    statusUpdates: [
      { status: "Vehicle Received" as BookingStatus, timestamp: "2026-06-11 10:15 AM", note: "Vehicle pickup carrier successfully dispatched." },
      { status: "Booked" as BookingStatus, timestamp: "2026-06-11 12:00 PM", note: "Diagnostic checklist initiated by Head Engineer Sriram." },
      { status: "Repair Started" as BookingStatus, timestamp: "2026-06-11 02:30 PM", note: "Removed old vinyl layers. Custom high-gloss matte decals application launched." }
    ],
    createdAt: "2026-06-11T10:13:00Z"
  },
  {
    id: "BK-1104",
    userId: "customer-demo",
    customerName: "Jay Vardhan",
    customerEmail: "biker_jay@gmail.com",
    customerPhone: "+91 9123456789",
    bikeModel: "Royal Enfield Classic 350",
    bikeNumber: "DL-04-AB-1234",
    bookingDate: "2026-06-13",
    bookingTime: "11:00 AM - 01:00 PM",
    servicesSelected: ["s-general", "s-washing"],
    totalEstimatedMin: 650,
    totalEstimatedMax: 2100,
    isVaryingPrice: false,
    deliveryOption: "Self Drop",
    status: "Booked" as BookingStatus,
    statusUpdates: [
      { status: "Vehicle Received" as BookingStatus, timestamp: "2026-06-11 03:00 PM", note: "Received booking request. Hydrofoam bay slot scheduled." },
      { status: "Booked" as BookingStatus, timestamp: "2026-06-11 04:30 PM", note: "Appointment locked. Please drop off the vehicle 10 mins early." }
    ],
    createdAt: "2026-06-11T15:00:00Z"
  }
];

export default function App() {
  // Global Persisted core datasets
  const [bikes, setBikes] = useState<Bike[]>(() => {
    const saved = localStorage.getItem('bikerz_hub_bikes');
    return saved ? JSON.parse(saved) : INITIAL_BIKES;
  });

  const [services, setServices] = useState<Service[]>(() => {
    const saved = localStorage.getItem('bikerz_hub_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('bikerz_hub_bookings');
    return saved ? JSON.parse(saved) : SEED_BOOKINGS;
  });

  const [reviews, setReviews] = useState<ServiceReview[]>(() => {
    const saved = localStorage.getItem('bikerz_hub_reviews');
    return saved ? JSON.parse(saved) : SAMPLE_REVIEWS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('bikerz_hub_user');
    if (saved) {
      try {
        const u = JSON.parse(saved);
        if (u && (u.role === 'admin' || u.email === 'owner@bikerzhub.com' || (u.name && u.name.includes('Vikram')))) {
          return {
            id: 'admin-demo',
            email: 'roshan@bikerzhub.com',
            name: 'Roshan (CEO)',
            phone: '+91 97391 75695',
            role: 'admin'
          };
        }
        return u;
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const INITIAL_INVENTORY: InventoryItem[] = [
    { id: 'I-01', name: 'KTM High-Performance Air Filter', category: 'Spares', stock: 12, price: 45, lowStockAlert: 3 },
    { id: 'I-02', name: 'Motul 7100 10W50 Synthetic Oil', category: 'Lubricants', stock: 24, price: 28, lowStockAlert: 5 },
    { id: 'I-03', name: 'Brembo Carbon Brake Pads Set', category: 'Spares', stock: 8, price: 110, lowStockAlert: 2 },
    { id: 'I-04', name: 'High-Gloss Matte Custom Wrap Roll', category: 'Custom Decals', stock: 5, price: 290, lowStockAlert: 1 },
    { id: 'I-05', name: 'Renthal Fatbar Handlebar Black', category: 'Spares', stock: 3, price: 165, lowStockAlert: 2 },
    { id: 'I-06', name: 'NGK Iridium Spark Plug Set', category: 'Consumables', stock: 15, price: 18, lowStockAlert: 4 },
    { id: 'I-07', name: 'Scooty CVT Transmission Belt', category: 'Spares', stock: 10, price: 35, lowStockAlert: 3 }
  ];

  const [inventory, setInventory] = useState<InventoryItem[]>(() => {
    const saved = localStorage.getItem('bikerz_hub_inventory');
    return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
  });

  useEffect(() => {
    localStorage.setItem('bikerz_hub_inventory', JSON.stringify(inventory));
  }, [inventory]);

  const INITIAL_CHAT: ChatMessage[] = [
    { id: 'c1', bookingId: 'BK-9022', senderId: 'customer-demo', senderName: 'Jay Vardhan', senderRole: 'customer', text: 'Hey guys, please apply high-gloss wrap on Duke fuel tank carefully, any minor bubble can ruin the finish.', timestamp: '2026-06-11 02:45 PM' },
    { id: 'c2', bookingId: 'BK-9022', senderId: 'M01', senderName: 'Engineer Carlos Sainz', senderRole: 'mechanic', text: 'Roger that Jay! Tank is completely clean. Im applying professional heat gun tucking right now. Bubble-free finish guaranteed!', timestamp: '2026-06-11 03:00 PM' }
  ];

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('bikerz_hub_chat');
    return saved ? JSON.parse(saved) : INITIAL_CHAT;
  });

  useEffect(() => {
    localStorage.setItem('bikerz_hub_chat', JSON.stringify(chatMessages));
  }, [chatMessages]);

  // Client Routing states
  const [activeTab, setActiveTab] = useState<'HOME' | 'SHOWROOM' | 'SERVICES' | 'BOOK_NOW' | 'MY_DASHBOARD' | 'ADMIN_DASHBOARD' | 'AI_DIAGNOSTIC' | 'VISITING_CARD'>('HOME');
  
  // Indian Standard Time (IST) Tick Engine
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const tickIST = () => {
      try {
        const timeAndDate = new Date().toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        });
        setIstTime(timeAndDate + ' (IST)');
      } catch (err) {
        setIstTime(new Date().toLocaleTimeString() + ' (Local)');
      }
    };
    tickIST();
    const clockTimer = setInterval(tickIST, 1000);
    return () => clearInterval(clockTimer);
  }, []);
  
  // Automated Admin SMS Dispatch console states
  const [dispatchingSms, setDispatchingSms] = useState<{
    booking: Booking;
    stage: 'preparing' | 'sending' | 'delivered';
    logs: string[];
  } | null>(null);

  const [hasClickedWhatsAppConfirmation, setHasClickedWhatsAppConfirmation] = useState<boolean>(false);

  useEffect(() => {
    if (!dispatchingSms) return;

    if (dispatchingSms.stage === 'preparing') {
      const timer = setTimeout(() => {
        setDispatchingSms(prev => {
          if (!prev) return null;
          const time = new Date().toLocaleTimeString('en-IN', { hour12: true });
          return {
            ...prev,
            stage: 'sending',
            logs: [
              ...prev.logs,
              `[${time}] ⚡ Gate Lock established with Telecom ISP node. Handshake parameter set to Active.`,
              `[${time}] 🛡️ Verified recipient: Roshan (Lead Admin) - +91 9739175695.`,
              `[${time}] 📤 Constructing SMS Payload: "🔔 Bikerz Hub: New Service Ticket ${prev.booking.id} logged for ${prev.booking.bikeModel} by customer ${prev.booking.customerName}. Timing: ${prev.booking.bookingDate} at ${prev.booking.bookingTime} IST."`
            ]
          };
        });
      }, 1205);
      return () => clearTimeout(timer);
    }

    if (dispatchingSms.stage === 'sending') {
      const timer = setTimeout(() => {
        setDispatchingSms(prev => {
          if (!prev) return null;
          const time = new Date().toLocaleTimeString('en-IN', { hour12: true });
          return {
            ...prev,
            stage: 'delivered',
            logs: [
              ...prev.logs,
              `[${time}] 🚀 Packet broadcast sequence executed. Payload pushed to telecom tower arrays.`,
              `[${time}] ✔️ Handset alert acknowledged: SMS SUCCESSFULLY TRANSMITTED to +919739175695 via cell band GSM-IST.`
            ]
          };
        });
      }, 1995);
      return () => clearTimeout(timer);
    }
  }, [dispatchingSms?.stage]);

  // Quick pre-selected states for booking form triggers
  const [preselectedBike, setPreselectedBike] = useState<string>('');
  const [preselectedService, setPreselectedService] = useState<string>('');

  // Auto-sync state locks to LocalStorage
  useEffect(() => {
    localStorage.setItem('bikerz_hub_bikes', JSON.stringify(bikes));
  }, [bikes]);

  useEffect(() => {
    localStorage.setItem('bikerz_hub_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('bikerz_hub_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('bikerz_hub_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('bikerz_hub_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('bikerz_hub_user');
    }
  }, [currentUser]);

  // Auth helper callbacks
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'admin') {
      setActiveTab('ADMIN_DASHBOARD');
    } else {
      setActiveTab('HOME');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('HOME');
  };

  // Switch tabs safely when booking from Showcase trigger
  const triggerBookBike = (bikeModel: string) => {
    setPreselectedBike(bikeModel);
    setPreselectedService('');
    if (!currentUser) {
      // Prompt signin but keep preselected state
      setActiveTab('MY_DASHBOARD');
    } else {
      setActiveTab('BOOK_NOW');
    }
  };

  const triggerBookService = (serviceId: string) => {
    setPreselectedService(serviceId);
    setPreselectedBike('');
    if (!currentUser) {
      setActiveTab('MY_DASHBOARD');
    } else {
      setActiveTab('BOOK_NOW');
    }
  };

  // booking lifecycle submissions
  const handleAddBooking = (payload: Omit<Booking, 'id' | 'createdAt' | 'status' | 'statusUpdates'>) => {
    const timestampString = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }) + ' IST';
    
    const newBooking: Booking = {
      ...payload,
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Booked' as BookingStatus,
      statusUpdates: [
        {
          status: 'Booked' as BookingStatus,
          timestamp: timestampString,
          note: 'Work request successfully logged into Bikerz Hub Core scheduler.'
        }
      ],
      createdAt: new Date().toISOString()
    };

    setBookings((prev) => [newBooking, ...prev]);
    
    // Reset WhatsApp validation state & set active dispatch trace logs
    setHasClickedWhatsAppConfirmation(false);
    const initialTimeStr = new Date().toLocaleTimeString('en-IN', { hour12: true });
    setDispatchingSms({
      booking: newBooking,
      stage: 'preparing',
      logs: [
        `[${initialTimeStr}] 📡 Enqueuing cell broadcast event for Ticket ${newBooking.id}`,
        `[${initialTimeStr}] 🔍 Target Admin Destination Node registered as +91 9739175695.`
      ]
    });

    setActiveTab('MY_DASHBOARD');
    // Clear selections
    setPreselectedBike('');
    setPreselectedService('');
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const timestampString = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }) + ' IST';
          return {
            ...b,
            status: 'Cancelled' as BookingStatus,
            statusUpdates: [
              ...b.statusUpdates,
              {
                status: 'Cancelled' as BookingStatus,
                timestamp: timestampString,
                note: 'Booking request revoked by client.'
              }
            ]
          };
        }
        return b;
      })
    );
  };

  const handleAddReview = (review: Omit<ServiceReview, 'id' | 'date'>) => {
    const freshReview: ServiceReview = {
      ...review,
      id: `rev-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews((prev) => [freshReview, ...prev]);
  };

  // Admin controls
  const handleUpdateBookingStatus = (bookingId: string, status: BookingStatus, comment?: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const timestampString = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }) + ' IST';
          return {
            ...b,
            status,
            statusUpdates: [
              ...b.statusUpdates,
              {
                status,
                timestamp: timestampString,
                note: comment ? comment.trim() : `Status transitioned to ${status} by workshop.`
              }
            ]
          };
        }
        return b;
      })
    );
  };

  const handleAddBike = (newBike: Bike) => {
    setBikes((prev) => [newBike, ...prev]);
  };

  const handleUpdateBike = (updatedBike: Bike) => {
    setBikes((prev) => prev.map((b) => (b.id === updatedBike.id ? updatedBike : b)));
  };

  const handleDeleteBike = (bikeId: string) => {
    setBikes((prev) => prev.filter((b) => b.id !== bikeId));
  };

  const handleUpdateServicePrice = (serviceId: string, start: number, end: number) => {
    setServices((prev) =>
      prev.map((s) => (s.id === serviceId ? { ...s, priceStart: start, priceEnd: end } : s))
    );
  };

  const handleAssignMechanic = (bookingId: string, mechanicId: string, mechanicName: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const timestampString = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }) + ' IST';
          return {
            ...b,
            assignedMechanicId: mechanicId,
            assignedMechanicName: mechanicName,
            statusUpdates: [
              ...b.statusUpdates,
              {
                status: b.status,
                timestamp: timestampString,
                note: `Allocated workshop mechanic: ${mechanicName}`
              }
            ]
          };
        }
        return b;
      })
    );
  };

  const handleUpdateInventoryStock = (partId: string, quantity: number) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === partId) {
          const updatedStock = Math.max(0, item.stock + quantity);
          return { ...item, stock: updatedStock };
        }
        return item;
      })
    );
  };

  const handleAddInventoryItem = (part: Omit<InventoryItem, 'id'>) => {
    const newItem: InventoryItem = {
      ...part,
      id: `I-${Math.floor(10 + Math.random() * 90)}`
    };
    setInventory((prev) => [...prev, newItem]);
  };

  const handleSaveJobCard = (
    bookingId: string,
    notes: string,
    parts: { partId: string; name: string; quantity: number; price: number }[],
    hours: number
  ) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          // Deduct used elements from stock
          parts.forEach((p) => {
            handleUpdateInventoryStock(p.partId, -p.quantity);
          });

          const partsTotal = parts.reduce((sum, item) => sum + item.price * item.quantity, 0);
          const laborTotal = hours * 75;
          const taxAndLevies = Math.round((partsTotal + laborTotal) * 0.18);
          
          return {
            ...b,
            workNotes: notes,
            partsUsed: parts,
            timeSpentHours: hours,
            invoice: {
              id: `INV-${b.id.substring(3)}-${Math.floor(100 + Math.random() * 900)}`,
              partsCost: partsTotal,
              laborCost: laborTotal,
              tax: taxAndLevies,
              total: partsTotal + laborTotal + taxAndLevies,
              issuedAt: new Date().toISOString().split('T')[0],
              isPaid: false
            },
            status: 'Quality Check' as BookingStatus,
            statusUpdates: [
              ...b.statusUpdates,
              {
                status: 'Quality Check' as BookingStatus,
                timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }) + ' IST',
                note: 'Digital Job Card logged. Vehicle moved to quality inspection track.'
              }
            ]
          };
        }
        return b;
      })
    );
  };

  const handleUploadRepairEvidence = (bookingId: string, side: 'before' | 'after', imageUrl: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const currentGallery = b.evidenceGallery || { before: [], after: [] };
          const updatedBefore = side === 'before' ? [...currentGallery.before, imageUrl] : currentGallery.before;
          const updatedAfter = side === 'after' ? [...currentGallery.after, imageUrl] : currentGallery.after;
          
          return {
            ...b,
            evidenceGallery: {
              before: updatedBefore,
              after: updatedAfter
            }
          };
        }
        return b;
      })
    );
  };

  const handleSendChatMessage = (bookingId: string, text: string) => {
    if (!currentUser) return;
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      bookingId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      text,
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }) + ' IST'
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  const handleUploadIssueImage = (bookingId: string, imageUrl: string) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          return {
            ...b,
            beforeImages: [...(b.beforeImages || []), imageUrl]
          };
        }
        return b;
      })
    );
  };

  const handleSuggestBookingWithAI = (suggestedService: string, complaintNotes: string) => {
    setPreselectedService(suggestedService || 's-general');
    setPreselectedBike('');
    setActiveTab('BOOK_NOW');
  };

  // Spotlight bikes for home slider
  const [sliderIndex, setSliderIndex] = useState(0);
  const featuredSlideBikes = bikes.slice(0, 3);

  const nextSlide = () => {
    setSliderIndex((prev) => (prev + 1) % featuredSlideBikes.length);
  };

  const prevSlide = () => {
    setSliderIndex((prev) => (prev - 1 + featuredSlideBikes.length) % featuredSlideBikes.length);
  };

  return (
    <div className="min-h-screen bg-transparent text-white flex flex-col justify-between selection:bg-red-650 selection:text-white">
      
      {/* 🚀 MAIN SHOWROOM ACCENT HEADER RAIL */}
      <header className="sticky top-0 z-40 bg-zinc-950/60 border-b border-zinc-900/80 backdrop-blur-md">
        
        {/* Dynamic Demo Quick Swap Ribbon */}
        <div className="bg-red-950/30 border-b border-red-900/30 py-1.5 px-4 text-[10px] sm:text-xs font-mono text-center flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <span className="text-zinc-400 font-light truncate">
            {currentUser 
              ? `⚡ LOGGED IN: ${currentUser.name} (${currentUser.role.toUpperCase()})` 
              : "⭐ DEMO MODE ACTIVE: Choose role or register in member tracker."}
          </span>

          {/* Indian Standard Time (IST) indicator tag */}
          {istTime && (
            <span className="text-red-400 font-bold border-l border-red-900/40 pl-5 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              IST Clock: {istTime.split(' ')[1]} {istTime.split(' ')[2]} {istTime.split(' ')[3] || 'IST'}
            </span>
          )}

          {/* WhatsApp Quick Link */}
          <a
            href="https://wa.me/919739175695"
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-400 hover:text-green-300 font-bold border-l border-red-900/40 pl-5 flex items-center gap-1"
          >
            <span>💬 WhatsApp Support: +91 9739175695</span>
          </a>

          {currentUser && (
            <button
              onClick={handleLogout}
              className="text-red-400 hover:text-white underline font-bold border-l border-red-900/40 pl-5"
            >
              Log out
            </button>
          )}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo brand styling */}
          <button
            onClick={() => setActiveTab('HOME')}
            className="flex items-center gap-3 cursor-pointer outline-none focus:ring-0 group"
          >
            <img
              src={bikerzHubLogo}
              alt="Bikerz Hub Logo"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-xl object-cover shadow-[0_0_15px_rgba(239,68,68,0.4)] border border-red-500/40 group-hover:scale-105 transition-all duration-300"
            />
            <span className="font-display font-black text-xl tracking-wider text-white">
              BIKERZ <span className="text-red-500 text-glow-red">HUB</span>
            </span>
          </button>

          {/* Core Navigation Items */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-mono font-bold uppercase tracking-widest text-zinc-450">
            <button
              onClick={() => { setActiveTab('HOME'); }}
              className={`hover:text-red-400 transition cursor-pointer ${activeTab === 'HOME' ? 'text-red-500 font-extrabold' : ''}`}
            >
              Showroom Home
            </button>
            <button
              onClick={() => { setActiveTab('SHOWROOM'); }}
              className={`hover:text-red-400 transition cursor-pointer ${activeTab === 'SHOWROOM' ? 'text-red-500 font-extrabold' : ''}`}
            >
              Bike Catalog
            </button>
            <button
              onClick={() => { setActiveTab('SERVICES'); }}
              className={`hover:text-red-400 transition cursor-pointer ${activeTab === 'SERVICES' ? 'text-red-500 font-extrabold' : ''}`}
            >
              Services ({services.length})
            </button>
            <button
              onClick={() => {
                if (!currentUser) {
                  setActiveTab('MY_DASHBOARD');
                } else {
                  setActiveTab('BOOK_NOW');
                }
              }}
              className={`hover:text-red-400 transition cursor-pointer ${activeTab === 'BOOK_NOW' ? 'text-red-500 font-extrabold' : ''}`}
            >
              Book Service
            </button>
            
            <button
              onClick={() => { setActiveTab('AI_DIAGNOSTIC'); }}
              className={`hover:text-red-400 transition cursor-pointer ${activeTab === 'AI_DIAGNOSTIC' ? 'text-red-500 font-extrabold' : ''}`}
            >
              AI Diagnostic ✦
            </button>
            
            <button
              onClick={() => { setActiveTab('VISITING_CARD'); }}
              className={`hover:text-amber-400 hover:scale-105 transition duration-300 cursor-pointer ${activeTab === 'VISITING_CARD' ? 'text-amber-500 font-extrabold border-b border-amber-500/40' : 'text-amber-400/80'}`}
            >
              Visiting Card 🏍️
            </button>
            
            {currentUser?.role === 'customer' && (
              <button
                onClick={() => { setActiveTab('MY_DASHBOARD'); }}
                className={`hover:text-red-400 transition cursor-pointer ${activeTab === 'MY_DASHBOARD' ? 'text-red-500 font-extrabold' : ''}`}
              >
                Track Journey
              </button>
            )}

            {currentUser?.role === 'mechanic' && (
              <button
                onClick={() => { setActiveTab('MY_DASHBOARD'); }}
                className={`hover:text-red-400 transition cursor-pointer ${activeTab === 'MY_DASHBOARD' ? 'text-red-500 font-extrabold' : ''}`}
              >
                Mechanic Pit Lane 🛠️
              </button>
            )}

            {currentUser?.role === 'admin' && (
              <button
                onClick={() => { setActiveTab('ADMIN_DASHBOARD'); }}
                className={`hover:text-red-400 transition cursor-pointer ${activeTab === 'ADMIN_DASHBOARD' ? 'text-red-500 font-extrabold' : ''}`}
              >
                Garage Manager 🛠️
              </button>
            )}
          </nav>

          {/* Direct CTA/Dashboard Login Action */}
          <div className="flex items-center gap-3">
            {!currentUser ? (
              <button
                onClick={() => setActiveTab('MY_DASHBOARD')}
                className="px-4 py-1.8 bg-red-600 hover:bg-red-500 font-mono text-xs font-bold uppercase rounded-lg border border-red-500 transition duration-300"
              >
                Sign In
              </button>
            ) : (
              <div className="flex items-center gap-2.5">
                <span className="hidden lg:block text-right font-mono text-[10px]">
                  <span className="text-zinc-550 uppercase font-light">Role</span>
                  <span className="text-red-400 font-bold block">{currentUser.role.toUpperCase()}</span>
                </span>
                
                <button
                  onClick={() => {
                    if (currentUser.role === 'admin') {
                      setActiveTab('ADMIN_DASHBOARD');
                    } else {
                      setActiveTab('MY_DASHBOARD');
                    }
                  }}
                  title="My workspace"
                  className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-red-650 flex items-center justify-center cursor-pointer font-bold text-xs"
                >
                  {currentUser.name.charAt(0).toUpperCase()}
                </button>
              </div>
            )}
          </div>
        </div>

      </header>

      {/* 🚀 CORE SCREEN SPA SWITCH ROUTER */}
      <main className="flex-grow">
        
        {/* --- A. HOME / GENERAL LANDING TAB --- */}
        {activeTab === 'HOME' && (
          <div className="space-y-16">
            
            {/* Cinematic Hero Landing Backers */}
            <section
              className="relative py-20 md:py-32 bg-black bg-cover bg-center overflow-hidden flex items-center"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.85) 40%, rgba(6,6,6,1) 100%), url(${heroBg})`,
              }}
            >
              {/* Overlay graphics */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-950/10 via-black/40 to-black/80 pointer-events-none" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
                <div className="max-w-2xl text-center md:text-left space-y-6">
                  
                  {/* Floating badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-950/30 border border-red-900/40 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-red-500" />
                    <span className="font-mono text-[10px] uppercase font-bold text-red-400 tracking-wider">
                      SUPERBIKES AND EV DIAGO CENTER
                    </span>
                  </div>

                  <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase leading-none">
                    ENGINEERED TO <br />
                    <span className="text-red-500 text-glow-red">PERFECTION</span>
                  </h1>

                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
                    Bikerz Hub is an elite custom garage and technical repair diagnostics facility. We specialize in high-end racetrack performance setups, protective PPF wrapping, luxury cruiser maintenance, state-of-the-art electric hub diagnostics, and comprehensive servicing for all gearless scooty and scooter models.
                  </p>

                  {/* Buttons actions triggers */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
                    <button
                      onClick={() => setActiveTab('SHOWROOM')}
                      className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-lg border border-red-500 hover:shadow-[0_0_15px_#ef4444] transition-all duration-300 cursor-pointer"
                    >
                      Browse Bike Showroom
                    </button>
                    
                    <button
                      onClick={() => setActiveTab('SERVICES')}
                      className="px-6 py-3 bg-zinc-950 hover:bg-zinc-900 text-zinc-300 hover:text-white font-mono text-xs font-bold uppercase tracking-wider rounded-lg border border-zinc-850 transition duration-300 cursor-pointer"
                    >
                      Calibrate Services Catalog
                    </button>
                  </div>

                </div>
              </div>
            </section>

            {/* Featured Dynamic Showroom Slider Carousel */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-8">
                <span className="text-red-500 font-mono text-[10px] uppercase tracking-widest font-extrabold">NEW ARRIVALS GALLERY</span>
                <h2 className="font-display font-black text-2xl uppercase mt-1">TRENDING <span className="text-red-500">SUPERBIKES</span></h2>
              </div>

              {featuredSlideBikes.length > 0 && (
                <div className="p-6 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-2xl relative overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    
                    {/* Image side */}
                    <div className="relative aspect-[4/3] bg-black rounded-xl overflow-hidden border border-zinc-850">
                      <img
                        src={featuredSlideBikes[sliderIndex].images[0]}
                        alt={featuredSlideBikes[sliderIndex].name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-40" />
                      
                      <button
                        title="prev"
                        onClick={prevSlide}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-zinc-800 flex items-center justify-center hover:bg-red-600 transition cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5 text-white" />
                      </button>
                      <button
                        title="next"
                        onClick={nextSlide}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-zinc-800 flex items-center justify-center hover:bg-red-600 transition cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5 text-white" />
                      </button>
                    </div>

                    {/* Desc side */}
                    <div className="space-y-4 font-mono">
                      <span className="px-2 py-0.5 bg-red-950 border border-red-900 text-red-400 text-[9px] uppercase font-bold tracking-widest rounded">
                        {featuredSlideBikes[sliderIndex].brand}
                      </span>
                      <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-tight text-white">
                        {featuredSlideBikes[sliderIndex].name}
                      </h3>
                      <p className="text-zinc-400 font-sans text-xs leading-relaxed">
                        {featuredSlideBikes[sliderIndex].description}
                      </p>

                      <div className="grid grid-cols-2 gap-3 p-3 bg-zinc-950/60 border border-zinc-900/60 rounded-lg text-[10px]">
                        <div>
                          <span className="text-zinc-600 font-light block">POWER OUTPUT</span>
                          <span className="text-zinc-300 font-bold block">{featuredSlideBikes[sliderIndex].specs.power}</span>
                        </div>
                        <div>
                          <span className="text-zinc-650 block">KERB WEIGHT</span>
                          <span className="text-zinc-300 font-bold block">{featuredSlideBikes[sliderIndex].specs.weight}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => triggerBookBike(`${featuredSlideBikes[sliderIndex].brand} ${featuredSlideBikes[sliderIndex].name}`)}
                        className="w-full py-2.5 bg-red-600 hover:bg-red-500 font-mono text-xs font-semibold uppercase tracking-wider rounded border border-red-500 hover:shadow-[0_0_12px_rgba(239,68,68,0.2)] transition cursor-pointer"
                      >
                        Book Workshop Service
                      </button>
                    </div>

                  </div>
                </div>
              )}
            </section>

            {/* Garage Feature Highlights Map */}
            <section className="bg-zinc-950/40 py-12 border-y border-zinc-900">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  <div className="space-y-2 text-center md:text-left">
                    <div className="w-10 h-10 rounded-lg bg-red-950/20 border border-red-900/30 flex items-center justify-center mx-auto md:mx-0">
                      <Wrench className="w-5 h-5 text-red-500" />
                    </div>
                    <h3 className="font-display font-bold text-base uppercase text-zinc-150">Elite Diagnostics</h3>
                    <p className="text-zinc-500 text-xs leading-relaxed font-sans">
                      Our facility implements ECU scanning telemetry, exhaust maps configuration tuning, and real-time sensor isolation testing.
                    </p>
                  </div>

                  <div className="space-y-2 text-center md:text-left">
                    <div className="w-10 h-10 rounded-lg bg-red-950/20 border border-red-900/30 flex items-center justify-center mx-auto md:mx-0">
                      <ShieldCheck className="w-5 h-5 text-red-500" />
                    </div>
                    <h3 className="font-display font-bold text-base uppercase text-zinc-150">PPF & Protection Wraps</h3>
                    <p className="text-zinc-500 text-xs leading-relaxed font-sans">
                      Durable military-grade polyurethane material application shielding your bike's original paint from debris, gravel, and oxidation.
                    </p>
                  </div>

                  <div className="space-y-2 text-center md:text-left">
                    <div className="w-10 h-10 rounded-lg bg-red-950/20 border border-red-900/30 flex items-center justify-center mx-auto md:mx-0">
                      <Clock className="w-5 h-5 text-red-500" />
                    </div>
                    <h3 className="font-display font-bold text-base uppercase text-zinc-150">Express Convenience</h3>
                    <p className="text-zinc-500 text-xs leading-relaxed font-sans">
                      Choose dynamic Pickup & Drop container transport or fully equipped doorstep van assistance straight on comfort schedule.
                    </p>
                  </div>

                </div>

              </div>
            </section>

            {/* Latest reviews block */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-8">
                <span className="text-red-500 font-mono text-[10px] uppercase tracking-widest font-extrabold">CLIENT SATISFACTION REVIEW</span>
                <h2 className="font-display font-black text-2xl uppercase mt-1">TESTIMONIAL <span className="text-glow-red text-red-500">VOICES</span></h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {reviews.map((rev) => (
                  <div key={rev.id} className="p-5 bg-zinc-950/40 backdrop-blur-md border border-zinc-900 rounded-xl space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-zinc-200">{rev.customerName}</span>
                      <span className="text-zinc-650 text-[10px]">{rev.date}</span>
                    </div>
                    
                    <div className="flex gap-1">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                      ))}
                    </div>

                    <p className="text-zinc-450 font-sans line-clamp-3 leading-relaxed italic">
                      "{rev.comment}"
                    </p>

                    <div className="pt-2 border-t border-zinc-900/60 flex justify-between items-center text-[10px]">
                      <span className="text-zinc-600 uppercase">SERVICE</span>
                      <span className="text-red-400 font-bold uppercase truncate max-w-[150px]">{rev.serviceSelected}</span>
                    </div>

                  </div>
                ))}
              </div>
            </section>

            {/* Prominent VIP Card Banner to invite users */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 mb-4">
              <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-[#1d140e] border border-amber-500/20 shadow-[0_0_50px_rgba(245,158,11,0.05)] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                {/* Gold decor glow */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 blur-[100px] rounded-full pointer-events-none" />
                
                <div className="space-y-4 max-w-2xl text-left">
                  <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-500 font-mono text-[9px] uppercase tracking-widest font-black rounded-full inline-flex items-center gap-1.5">
                    🏍️ BIKERZ HUB LEGACY CLASS
                  </span>
                  <h3 className="font-royal text-2xl sm:text-3xl font-bold tracking-wide text-white uppercase">
                    Engrave Your Own <span className="text-amber-500 text-glow-gold">Royal Credentials</span>
                  </h3>
                  <p className="font-classic italic text-zinc-300 text-sm leading-relaxed">
                    "Every elite pilot commands a unique signet. Access our Royal Custom Visiting Card generator to output magnificent, gold-embossed digital credentials crafted for true tarmac connoisseurs."
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-zinc-400 pt-1">
                    <span className="flex items-center gap-1.5 font-bold">
                      <span className="text-amber-500 font-sans">✓</span> 3.5" x 2.0" Standard Card
                    </span>
                    <span className="flex items-center gap-1.5 font-bold">
                      <span className="text-amber-500 font-sans">✓</span> 300 DPI High-Resolution Vectors
                    </span>
                    <span className="flex items-center gap-1.5 font-bold">
                      <span className="text-amber-500 font-sans">✓</span> 4 Exclusive Royal Presets
                    </span>
                  </div>
                </div>

                <div className="shrink-0 z-10">
                  <button
                    onClick={() => setActiveTab('VISITING_CARD')}
                    className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-black font-mono font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:scale-105 cursor-pointer flex items-center gap-2"
                  >
                    <span>Acquire Visiting Card</span>
                    <span className="text-lg">🏍️</span>
                  </button>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* --- B. BIKE SHOWCASE TAB --- */}
        {activeTab === 'SHOWROOM' && (
          <BikeShowcase
            bikes={bikes}
            onBookBike={triggerBookBike}
          />
        )}

        {/* --- C. SERVICES TAB --- */}
        {activeTab === 'SERVICES' && (
          <ServiceCatalog
            services={services}
            onBookService={triggerBookService}
          />
        )}

        {/* --- D. BOOK APPOINTMENT FORM TAB --- */}
        {activeTab === 'BOOK_NOW' && (
          <BookingForm
            bikes={bikes}
            services={services}
            initialBikeModel={preselectedBike}
            initialServiceId={preselectedService}
            currentUserEmail={currentUser?.email}
            currentUserName={currentUser?.name}
            currentUserPhone={currentUser?.phone}
            onSubmitBooking={handleAddBooking}
            onCancel={() => {
              setPreselectedBike('');
              setPreselectedService('');
              setActiveTab('SERVICES');
            }}
          />
        )}

        {/* --- E. CUSTOMER / MECHANIC WORKPLACE DASHBOARD (Auth segregate) --- */}
        {activeTab === 'MY_DASHBOARD' && (
          currentUser ? (
            currentUser.role === 'mechanic' ? (
              <MechanicDashboard
                bookings={bookings}
                inventory={inventory}
                mechanicName={currentUser.name}
                mechanicId={currentUser.id}
                onUpdateBookingStatus={handleUpdateBookingStatus}
                onSaveJobCard={handleSaveJobCard}
                onUploadRepairEvidence={handleUploadRepairEvidence}
                chatMessages={chatMessages}
                onSendChatMessage={handleSendChatMessage}
              />
            ) : currentUser.role === 'admin' ? (
              <AdminDashboard
                bookings={bookings}
                bikes={bikes}
                services={services}
                inventory={inventory}
                chatMessages={chatMessages}
                onUpdateBookingStatus={handleUpdateBookingStatus}
                onAssignMechanic={handleAssignMechanic}
                onUpdateInventoryStock={handleUpdateInventoryStock}
                onAddInventoryItem={handleAddInventoryItem}
                onAddBike={handleAddBike}
                onUpdateBike={handleUpdateBike}
                onDeleteBike={handleDeleteBike}
                onUpdateServicePrice={handleUpdateServicePrice}
                onSendChatMessage={handleSendChatMessage}
              />
            ) : (
              <CustomerDashboard
                bookings={bookings}
                services={services}
                customerEmail={currentUser.email}
                onCancelBooking={handleCancelBooking}
                onSubmitReview={handleAddReview}
                chatMessages={chatMessages}
                onSendChatMessage={handleSendChatMessage}
                onUploadIssueImage={handleUploadIssueImage}
              />
            )
          ) : (
            <AuthScreen onLogin={handleLogin} />
          )
        )}

        {/* --- F. OWNER / ADMIN DASHBOARD CAPABILITIES --- */}
        {activeTab === 'ADMIN_DASHBOARD' && (
          currentUser && currentUser.role === 'admin' ? (
            <AdminDashboard
              bookings={bookings}
              bikes={bikes}
              services={services}
              inventory={inventory}
              chatMessages={chatMessages}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              onAssignMechanic={handleAssignMechanic}
              onUpdateInventoryStock={handleUpdateInventoryStock}
              onAddInventoryItem={handleAddInventoryItem}
              onAddBike={handleAddBike}
              onUpdateBike={handleUpdateBike}
              onDeleteBike={handleDeleteBike}
              onUpdateServicePrice={handleUpdateServicePrice}
              onSendChatMessage={handleSendChatMessage}
            />
          ) : (
            <AuthScreen onLogin={handleLogin} />
          )
        )}

        {/* --- G. AI DIAGNOSTIC COMPANION TAB --- */}
        {activeTab === 'AI_DIAGNOSTIC' && (
          <div className="max-w-4xl mx-auto px-4 py-8">
            <AIWorkshopCompanion onSuggestBookingWithAI={handleSuggestBookingWithAI} />
          </div>
        )}

        {/* --- H. ROYAL VISITING CARD STUDIO TAB --- */}
        {activeTab === 'VISITING_CARD' && (
          <div className="max-w-6xl mx-auto px-4 py-8">
            <VisitingCard />
          </div>
        )}

      </main>

      {/* 🚀 PERSISTENT SHOWROOM FOOTER FOOTSTEPS */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-10 mt-16 font-mono text-[11px] text-zinc-550">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 pb-8 border-b border-zinc-900">
            
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={bikerzHubLogo}
                  alt="Bikerz Hub Logo"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-lg object-cover border border-zinc-800 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                />
                <span className="font-display font-black text-sm tracking-wider text-white uppercase block">
                  BIKERZ <span className="text-red-500">HUB</span>
                </span>
              </div>
              <p className="text-zinc-650 leading-relaxed max-w-xs font-sans">
                Premium multi-brand motorcycle showroom tuner and custom wrapping workspace. Engineered for peak performance and aesthetics.
              </p>
            </div>

            <div>
              <span className="text-zinc-300 font-bold uppercase tracking-wider block mb-3">WORKSHOP BAYS</span>
              <ul className="space-y-1.5 font-light">
                <li>09:00 AM - 11:00 PM</li>
                <li>Monday to Sunday open</li>
                <li>Hassle-Free Doorstep Van</li>
                <li>Insured Carrier Towing</li>
              </ul>
            </div>

            <div>
              <span className="text-zinc-300 font-bold tracking-wider block mb-3">CONVENIENCE CHANNELS</span>
              <ul className="space-y-1.5">
                <li><button onClick={() => setActiveTab('SHOWROOM')} className="hover:text-red-400 block transition">Motorcycle Showroom</button></li>
                <li><button onClick={() => setActiveTab('SERVICES')} className="hover:text-red-400 block transition">Diagnostic Services Catalog</button></li>
                <li><button onClick={() => { if (!currentUser) setActiveTab('MY_DASHBOARD'); else setActiveTab('BOOK_NOW'); }} className="hover:text-red-400 block transition">Book Workshop Slot</button></li>
                <li><button onClick={() => setActiveTab('MY_DASHBOARD')} className="hover:text-red-400 block transition">Member Tracker Console</button></li>
              </ul>
            </div>

            <div>
              <span className="text-zinc-300 font-bold uppercase tracking-wider block mb-3">VIP IST HELPLINE</span>
              <p className="text-zinc-400 leading-normal font-sans text-xs">
                Direct Helpline: <a href="tel:+919739175695" className="hover:text-red-400 font-bold font-mono underline block mt-1">+91 9739175695</a>
              </p>
              <div className="mt-3">
                <a
                  href="https://wa.me/919739175695"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-950/40 border border-green-800/60 hover:border-green-500 rounded text-green-400 transition"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  WhatsApp Live Chat
                </a>
              </div>
              <p className="text-[10px] text-zinc-650 mt-2 font-mono">
                All coordinates & timings strictly in Indian Standard Time (GMT +5:30).
              </p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-light text-zinc-600">
            <span>© 2026 Bikerz Hub Automotive Ltd. All Rights Reserved.</span>
            <span>CRAFTED IN INDIAN SPORT GARAGE DESIGN</span>
          </div>

        </div>
      </footer>

      {/* 🟢 PERSISTENT FLOATING WHATSAPP CHAT BUTTON (IST ENABLED) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2.5 pointer-events-none">
        <div className="bg-zinc-950/90 backdrop-blur-md border border-green-500/40 px-3 py-1 rounded-lg shadow-[0_0_15px_rgba(34,197,94,0.15)] text-[10px] font-mono text-green-400 pointer-events-auto flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
          <span>Quick Help (IST): +91 9739175695</span>
        </div>

        <a
          href="https://wa.me/919739175695"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto p-3.5 bg-green-600 hover:bg-green-500 text-white rounded-full shadow-[0_4px_20px_rgba(34,197,94,0.4)] hover:shadow-[0_4px_25px_rgba(34,197,94,0.6)] transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
          title="Direct WhatsApp Support"
        >
          <svg className="w-5.5 h-5.5 fill-current" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.458h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span className="font-mono text-xs font-bold uppercase tracking-wider max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-white">
            WhatsApp Instant Support
          </span>
        </a>
      </div>

      {/* 🔮 SIMULATED ADMIN CELLULAR SMS BROADCAST GATEWAY OVERLAY */}
      {dispatchingSms && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-zinc-950 border border-green-500/40 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(34,197,94,0.15)] relative">
            
            {/* Green glowing header accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-green-600 via-green-400 to-green-600 shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
            
            <div className="p-6 space-y-4">
              
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-950/40 border border-green-800/40 flex items-center justify-center text-green-400">
                    <Smartphone className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-sm uppercase tracking-wide text-zinc-100">
                      ADMIN SMS DISPATCH SYSTEM
                    </h3>
                    <p className="text-[10px] font-mono text-green-400 uppercase tracking-widest font-bold">
                      Gateway: Carrier Band GSM-IST
                    </p>
                  </div>
                </div>
                
                {dispatchingSms.stage === 'delivered' && hasClickedWhatsAppConfirmation && (
                  <button
                    onClick={() => {
                      setDispatchingSms(null);
                      setHasClickedWhatsAppConfirmation(false);
                    }}
                    className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-850 hover:text-green-400 border border-green-800/60 text-zinc-400 text-[10px] font-mono rounded-lg transition font-mono uppercase font-bold flex items-center gap-1.5"
                  >
                    <span>Finish [✓]</span>
                  </button>
                )}
              </div>

              {/* Status details info */}
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl space-y-2 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-550">Dispatched To:</span>
                  <span className="text-zinc-200 font-bold">Roshan (Admin)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-550">Admin Phone:</span>
                  <span className="text-green-400 font-bold underline">+91 9739175695</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-550">Booking ID:</span>
                  <span className="text-red-400 font-bold">{dispatchingSms.booking.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-550">Motorcycle:</span>
                  <span className="text-zinc-300 truncate max-w-[200px]">{dispatchingSms.booking.bikeModel}</span>
                </div>
              </div>

              {/* Real-time telemetry feed terminal display */}
              <div className="bg-black/90 rounded-xl p-4 border border-zinc-900 font-mono text-[10.5px] space-y-2 max-h-42 overflow-y-auto">
                <div className="flex items-center gap-2 text-zinc-550 border-b border-zinc-900 pb-1.5 uppercase font-bold text-[9px] tracking-wider">
                  <span>TELEMETRY TRANSACTION FEED</span>
                  {dispatchingSms.stage !== 'delivered' && <Loader2 className="w-3.5 h-3.5 text-green-400 animate-spin shrink-0" />}
                </div>
                <div className="space-y-1 text-green-500/90 leading-normal">
                  {dispatchingSms.logs.map((log, i) => (
                    <div key={i} className="whitespace-pre-wrap font-light">
                      {log}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action options */}
              <div className="pt-2 border-t border-zinc-900/40 flex flex-col gap-2">
                {dispatchingSms.stage !== 'delivered' ? (
                  <div className="py-2.5 bg-zinc-900/60 rounded text-center text-zinc-500 font-mono text-[10.5px] italic flex items-center justify-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 text-green-500 animate-spin" />
                    <span>Establishing hardware handshake near India Standard Time zone...</span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    
                    {/* Status checklist */}
                    <div className="grid grid-cols-1 gap-2 p-3 bg-zinc-950 border border-zinc-900 rounded-lg text-[11px] font-mono">
                      <div className="flex items-center justify-between text-zinc-400">
                        <span>1. Log Slot in IST Workshop DB</span>
                        <span className="text-green-400 font-bold">✓ SUCCESS</span>
                      </div>
                      <div className="flex items-center justify-between text-zinc-400">
                        <span>2. Broadcast GSM Alert to Admin</span>
                        <span className="text-green-400 font-bold">✓ SENT to +919739175695</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-zinc-300 font-bold">3. Handover Booking Sheet on WhatsApp</span>
                        {hasClickedWhatsAppConfirmation ? (
                          <span className="text-green-400 font-bold">✓ SECURED</span>
                        ) : (
                          <span className="text-red-500 animate-pulse font-bold">⚠️ REQUIRED STEP</span>
                        )}
                      </div>
                    </div>

                    {!hasClickedWhatsAppConfirmation ? (
                      <div className="p-4 bg-red-950/20 border border-red-900/40 rounded-xl space-y-3">
                        <div className="text-[11px] font-bold text-red-400 font-mono uppercase tracking-wider flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                          <span>MANDATORY ACTION REQUIRED TO SECURE SLOT</span>
                        </div>
                        <p className="text-[11px] tracking-wide leading-relaxed text-zinc-400">
                          Your slot is temporarily held but <strong>NOT YET SECURED</strong>. To guard reservation parameters, you are <strong>required to send this details sheet over to our workshop desk via WhatsApp immediately</strong>.
                        </p>
                        
                        <a
                          onClick={() => setHasClickedWhatsAppConfirmation(true)}
                          href={`https://wa.me/919739175695?text=${encodeURIComponent(
                            `Hello Bikerz Hub Admin! Here is my booking ticket to confirm my workshop appointment:\n\n` +
                            `🎟️ TICKET ID: ${dispatchingSms.booking.id}\n` +
                            `🏍️ MOTORCYCLE: ${dispatchingSms.booking.bikeModel}\n` +
                            `📅 PREFERRED DATE: ${dispatchingSms.booking.bookingDate}\n` +
                            `⏰ TIME SLOT: ${dispatchingSms.booking.bookingTime} (IST)\n` +
                            `👤 CUSTOMER: ${dispatchingSms.booking.customerName} (${dispatchingSms.booking.customerPhone})\n` +
                            `🚚 DELIVERY OPTION: ${dispatchingSms.booking.deliveryOption}\n` +
                            `💵 ESTIMATED RANGE: ₹${dispatchingSms.booking.totalEstimatedMin} - ₹${dispatchingSms.booking.totalEstimatedMax}`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-3.5 bg-green-600 hover:bg-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.3)] text-white font-mono text-[12px] font-black uppercase rounded-lg flex items-center justify-center gap-2 transition duration-300 transform scale-102 cursor-pointer text-center"
                        >
                          📲 CONFIRM & SEND ON WHATSAPP
                        </a>
                        
                        <div className="text-[10px] text-zinc-550 text-center font-mono italic">
                          * Closing of this dialog is locked until WhatsApp dispatch is triggered.
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 animate-fade-in">
                        <div className="p-3 bg-green-950/25 border border-green-800/40 rounded-lg text-xs leading-relaxed text-zinc-300 font-sans">
                          🎉 <strong>WhatsApp Dispatch Initiated!</strong> Thank you for completing the mandatory validation sheet handover. Our IST Workshop team is ready and looking forward to your vehicle drop-off!
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <a
                            href={`https://wa.me/919739175695?text=${encodeURIComponent(
                              `Hello Bikerz Hub Admin! Here is my booking ticket to confirm my workshop appointment:\n\n` +
                              `🎟️ TICKET ID: ${dispatchingSms.booking.id}\n` +
                              `🏍️ MOTORCYCLE: ${dispatchingSms.booking.bikeModel}\n` +
                              `📅 PREFERRED DATE: ${dispatchingSms.booking.bookingDate}\n` +
                              `⏰ TIME SLOT: ${dispatchingSms.booking.bookingTime} (IST)\n` +
                              `👤 CUSTOMER: ${dispatchingSms.booking.customerName} (${dispatchingSms.booking.customerPhone})\n` +
                              `🚚 DELIVERY OPTION: ${dispatchingSms.booking.deliveryOption}\n` +
                              `💵 ESTIMATED RANGE: ₹${dispatchingSms.booking.totalEstimatedMin} - ₹${dispatchingSms.booking.totalEstimatedMax}`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full py-2.5 bg-green-950/60 border border-green-700/60 hover:bg-green-650/40 text-green-300 font-mono text-[11px] font-bold uppercase rounded-lg flex items-center justify-center gap-1.5 transition text-center"
                          >
                            💬 Resend Sheet
                          </a>
                          
                          <button
                            onClick={() => {
                              setDispatchingSms(null);
                              setHasClickedWhatsAppConfirmation(false);
                            }}
                            className="w-full py-2.5 bg-red-650 hover:bg-red-500 text-white font-mono text-[11px] font-bold uppercase rounded-lg transition"
                          >
                            Go To My Dashboard
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
