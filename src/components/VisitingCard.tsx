import React, { useState, useRef, useEffect } from 'react';
import { 
  Bike, ShieldCheck, Award, Phone, Mail, MapPin, RotateCcw, 
  Sparkles, Download, Printer, User, Compass, Check, Layers, CreditCard
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
// @ts-ignore
import bikerzHubLogo from '../assets/images/bikerz_hub_logo_final_1781264040032.jpg';

interface CardCustomizer {
  name: string;
  role: string;
  ride: string;
  phone: string;
  email: string;
  serial: string;
}

export default function VisitingCard() {
  const [customData, setCustomData] = useState<CardCustomizer>({
    name: 'Roshan',
    role: 'CEO & Master Builder',
    ride: 'Ducati Superleggera V4',
    phone: '+91 97391 75695',
    email: 'roshan@bikerzhub.com',
    serial: 'BH-5695-CL'
  });

  const [cardTheme, setCardTheme] = useState<'OBSIDIAN' | 'CRIMSON' | 'EMERALD' | 'PLATINUM'>('OBSIDIAN');
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt states
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [shineX, setShineX] = useState(50);
  const [shineY, setShineY] = useState(50);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-flip hint on load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFlipped(true);
      setTimeout(() => setIsFlipped(false), 1400);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate rotational percentages (-20 to 20 deg)
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    
    const degX = -((y - midY) / midY) * 15;
    const degY = ((x - midX) / midX) * 15;
    
    setRotateX(degX);
    setRotateY(degY);
    
    // Shine gradient position percentage
    const sXPct = (x / rect.width) * 100;
    const sYPct = (y / rect.height) * 100;
    setShineX(sXPct);
    setShineY(sYPct);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const generateRandomSerial = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setCustomData(p => ({ ...p, serial: `BH-${randomNum}-CL` }));
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const themeColors = {
      OBSIDIAN: { bg: '#0A0A0A', accent: '#D4AF37', border: '#D4AF37', text: '#FFFFFF', sub: '#A0A0A0' },
      CRIMSON: { bg: '#3C050B', accent: '#E5C158', border: '#E5C158', text: '#FFFFFF', sub: '#E0B5B9' },
      EMERALD: { bg: '#022115', accent: '#ECC373', border: '#ECC373', text: '#FFFFFF', sub: '#BCCFC7' },
      PLATINUM: { bg: '#101216', accent: '#E2E8F0', border: '#94A3B8', text: '#FFFFFF', sub: '#CBD5E1' }
    };

    const activeCol = themeColors[cardTheme];

    // Elegant full standalone HTML specifically structured for standard business card (3.5 x 2 inches) 300 DPI high resolution
    printWindow.document.write(`
      <html>
        <head>
          <title>Bikerz Hub Premium Card - Print Command</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700;900&family=Cormorant+Garamond:wght@400;600;700&display=swap');
            body { 
              background-color: #ffffff; 
              color: #000000; 
              font-family: 'Cormorant Garamond', serif; 
              margin: 0; 
              padding: 50px; 
              display: flex; 
              flex-direction: column; 
              align-items: center; 
              justify-content: center;
              min-height: 100vh;
            }
            .print-container {
              border: 1px dashed #cccccc;
              padding: 20px;
              background: #fafafa;
              border-radius: 8px;
              text-align: center;
              margin-bottom: 30px;
            }
            .card-wrapper {
              display: flex;
              gap: 40px;
              justify-content: center;
              flex-wrap: wrap;
            }
            .visiting-card-print {
              width: 3.5in;
              height: 2in;
              background-color: ${activeCol.bg};
              color: ${activeCol.text};
              border: 3px double ${activeCol.border};
              padding: 18px;
              position: relative;
              box-sizing: border-box;
              overflow: hidden;
              box-shadow: 0 4px 10px rgba(0,0,0,0.1);
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              page-break-inside: avoid;
            }
            .border-corner {
              position: absolute;
              width: 10px;
              height: 10px;
              border: 1.5px solid ${activeCol.accent};
              box-sizing: border-box;
            }
            .tl { top: 6px; left: 6px; border-right: none; border-bottom: none; }
            .tr { top: 6px; right: 6px; border-left: none; border-bottom: none; }
            .bl { bottom: 6px; left: 6px; border-right: none; border-top: none; }
            .br { bottom: 6px; right: 6px; border-left: none; border-top: none; }
            
            .serif-title {
              font-family: 'Cinzel', serif;
              font-size: 14pt;
              font-weight: 900;
              letter-spacing: 3px;
              text-align: center;
              margin: 5px 0 0 0;
              color: ${activeCol.accent};
            }
            .subtitle {
              font-family: 'Cinzel', serif;
              font-size: 5pt;
              letter-spacing: 2px;
              text-align: center;
              color: ${activeCol.sub};
              margin: 0 0 10px 0;
            }
            .card-content-front {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              flex-grow: 1;
            }
            .motto {
              font-family: 'Cormorant Garamond', serif;
              font-style: italic;
              font-size: 9pt;
              margin-top: 5px;
              color: ${activeCol.sub};
            }
            .card-footer {
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
              font-size: 5.5pt;
              font-family: 'Cinzel', serif;
              letter-spacing: 1.5px;
              color: ${activeCol.accent};
            }
            
            /* Back card styling */
            .card-back-main {
              display: flex;
              justify-content: space-between;
              height: 100%;
              flex-direction: column;
            }
            .pilot-section {
              text-align: left;
              margin-top: 10px;
            }
            .pilot-name {
              font-family: 'Cinzel', serif;
              font-size: 11pt;
              font-weight: 700;
              letter-spacing: 1px;
              color: ${activeCol.accent};
              margin: 0;
            }
            .pilot-role {
              font-size: 6pt;
              letter-spacing: 1.5px;
              text-transform: uppercase;
              color: ${activeCol.sub};
              margin: 0 0 4px 0;
            }
            .pilot-ride {
              font-size: 7.5pt;
              color: #f1f5f9;
              font-style: italic;
              margin: 4px 0 0 0;
            }
            .firm-info {
              text-align: right;
              font-size: 6pt;
              color: #cbd5e1;
              line-height: 1.4;
            }
            .stamp-decor {
              border: 1px solid ${activeCol.accent};
              display: inline-block;
              padding: 2px 5px;
              font-size: 4.5pt;
              letter-spacing: 1px;
              font-family: 'Cinzel', serif;
              color: ${activeCol.accent};
              opacity: 0.8;
            }
            .actions-section {
              margin-top: 30px;
              text-align: center;
            }
            .btn {
              padding: 10px 20px;
              background-color: #000;
              color: #fff;
              border: none;
              font-family: sans-serif;
              cursor: pointer;
              border-radius: 4px;
            }
            @media print {
              .no-print { display: none; }
              body { padding: 0; background: none; }
              .print-container { border: none; background: none; margin: 0; }
            }
          </style>
        </head>
        <body>
          <div class="print-container">
            <h3 class="no-print" style="margin-top: 0;">Bikerz Hub Premium Visiting Card</h3>
            <p class="no-print" style="font-size: 11pt; color: #666; max-width: 500px; margin: 0 auto 20px auto;">
              Ready for physical printing. Cut along dashed lines for absolute classic 3.5 in x 2.0 in credentials.
            </p>
            <div class="no-print" style="margin-bottom: 30px;">
              <button class="btn" onclick="window.print()">Deploy Printable Sheet</button>
            </div>
            
            <div class="card-wrapper">
              <!-- FRONT OF THE CARD -->
              <div class="visiting-card-print">
                <div class="border-corner tl"></div>
                <div class="border-corner tr"></div>
                <div class="border-corner bl"></div>
                <div class="border-corner br"></div>
                
                <div class="card-content-front" style="position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; flex-grow: 1;">
                  <!-- Subtle background bike print watermark -->
                  <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); opacity: 0.05; pointer-events: none; z-index: -1;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="${activeCol.accent}" stroke-width="0.8" style="width: 140px; height: 140px;">
                      <circle cx="5" cy="18" r="3" />
                      <circle cx="19" cy="18" r="3" />
                      <path d="M10 18 H14 L17 12 H10 L8 14 H5" />
                      <path d="M14 18 L12 11 L16 8" />
                      <path d="M19 15 L17 12 L15 13" />
                      <path d="M7.5 12 L9 9 H12" />
                    </svg>
                  </div>
                  <!-- High definition brand logo for clean prints -->
                  <div style="width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid ${activeCol.accent}; overflow: hidden; background: #000; padding: 1.5px; margin-bottom: 4px; display: inline-block;">
                    <img src="${bikerzHubLogo}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;" />
                  </div>
                  <h1 class="serif-title" style="margin-top: 2px;">BIKERZ HUB</h1>
                  <p class="subtitle">RACETRACK PERFORMANCE & TUNING</p>
                  <p class="motto">"Perfectio in Motu"</p>
                </div>
                
                <div class="card-footer">
                  <span>${customData.serial}</span>
                  <span>EST. 2026</span>
                </div>
              </div>

              <!-- BACK OF THE CARD -->
              <div class="visiting-card-print" style="position: relative; overflow: hidden;">
                <!-- Subtle background bike print watermark on back too -->
                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); opacity: 0.04; pointer-events: none; z-index: 0;">
                  <svg viewBox="0 0 24 24" fill="none" stroke="${activeCol.accent}" stroke-width="0.8" style="width: 140px; height: 140px;">
                    <circle cx="3.5" cy="15" r="2.5"></circle>
                    <circle cx="18.5" cy="15" r="2.5"></circle>
                    <path d="M12 15h3.5l2-3H13.5l-2.5-3H8.5L7 11.5H3.5"></path>
                    <path d="M12 15l-1.5-5.5L14 6"></path>
                    <path d="M17 12.5l-1.5-2.5-1.5 1"></path>
                    <path d="M6 10l1.5-2.5H10"></path>
                  </svg>
                </div>
                
                <div class="border-corner tl"></div>
                <div class="border-corner tr"></div>
                <div class="border-corner bl"></div>
                <div class="border-corner br"></div>
                
                <div class="card-back-main" style="position: relative; z-index: 1;">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-grow: 1;">
                    <div class="pilot-section">
                      <p class="pilot-name">${customData.name}</p>
                      <p class="pilot-role">${customData.role}</p>
                      <p class="pilot-ride">🛠️ Ride: ${customData.ride}</p>
                    </div>
                    
                    <div class="firm-info" style="margin-top: 10px;">
                      <div class="stamp-decor" style="margin-bottom: 5px;">LICENSED MEMBER</div>
                      <p style="margin: 0; font-weight: bold; color: ${activeCol.accent};">BIKERZ HUB CORE</p>
                      <p style="margin: 2px 0 0 0;">${customData.phone}</p>
                      <p style="margin: 2px 0 0 0;">${customData.email}</p>
                      <p style="margin: 2px 0 0 0; font-size: 5pt; text-transform: uppercase;">Bangalore</p>
                    </div>
                  </div>
                  
                  <div class="card-footer" style="margin-top: auto; border-t: 0.5px solid rgba(255,255,255,0.08); padding-top: 5px;">
                    <span>VERIFICATION STAMP: ACTIVE</span>
                    <span>CLASSIC HERITAGE ENCRYPT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const currentThemeStyles = {
    OBSIDIAN: {
      bg: 'bg-gradient-to-br from-[#0c0d10] via-[#050505] to-[#12141a]',
      border: 'border-double border-amber-500/50',
      accentText: 'text-amber-500',
      accentGaze: 'text-amber-400',
      subText: 'text-zinc-500',
      tagline: 'text-amber-100/70',
      corners: 'border-amber-500/40',
      shineColor: 'rgba(245, 158, 11, 0.12)',
      shadow: 'shadow-[0_0_40px_rgba(212,175,55,0.15)]',
    },
    CRIMSON: {
      bg: 'bg-gradient-to-br from-[#2a040b] via-[#120104] to-[#3b0811]',
      border: 'border-double border-yellow-500/40',
      accentText: 'text-amber-400',
      accentGaze: 'text-yellow-300',
      subText: 'text-rose-300/60',
      tagline: 'text-rose-100/80',
      corners: 'border-yellow-500/30',
      shineColor: 'rgba(234, 179, 8, 0.14)',
      shadow: 'shadow-[0_0_40px_rgba(244,63,94,0.18)]',
    },
    EMERALD: {
      bg: 'bg-gradient-to-br from-[#041c10] via-[#010905] to-[#0d2e1c]',
      border: 'border-double border-yellow-600/40',
      accentText: 'text-[#e5c158]',
      accentGaze: 'text-yellow-400',
      subText: 'text-emerald-300/50',
      tagline: 'text-emerald-100/70',
      corners: 'border-yellow-600/40',
      shineColor: 'rgba(229, 193, 88, 0.12)',
      shadow: 'shadow-[0_0_40px_rgba(16,185,129,0.15)]',
    },
    PLATINUM: {
      bg: 'bg-gradient-to-br from-[#1b1e24] via-[#0f1115] to-[#2d313c]',
      border: 'border-double border-zinc-400/40',
      accentText: 'text-zinc-200',
      accentGaze: 'text-white',
      subText: 'text-zinc-500',
      tagline: 'text-zinc-400/80',
      corners: 'border-zinc-400/40',
      shineColor: 'rgba(255, 255, 255, 0.08)',
      shadow: 'shadow-[0_0_40px_rgba(148,163,184,0.12)]',
    }
  };

  const activeTheme = currentThemeStyles[cardTheme];

  return (
    <div id="visiting-card-suite" className="w-full text-white min-h-[90vh]">
      
      {/* Decorative Golden Ambient Backlights */}
      <div className="absolute inset-x-0 top-0 h-64 bg-amber-500/5 blur-[120px] pointer-events-none rounded-full" />
      
      {/* Visual Header */}
      <div className="text-center mb-10 max-w-2xl mx-auto space-y-3">
        <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-500 font-mono text-[9px] uppercase tracking-widest font-black rounded-full inline-flex items-center gap-1.5 shadow-[0_0_10px_rgba(245,158,11,0.1)]">
          <Bike className="w-3.5 h-3.5 text-amber-500" />
          ROYAL & CLASSIC SPECIFICATIONS
        </span>
        <h2 className="font-royal text-3xl sm:text-4xl text-white font-bold uppercase tracking-wider">
          The Royal <span className="text-amber-500">Visiting Card</span>
        </h2>
        <p className="font-classic italic text-zinc-400 text-sm sm:text-base leading-relaxed">
          "For high-profile track builders, performance pilots, and elite speed riders. Craft, preview, customize, and print your heritage card."
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8 max-w-6xl mx-auto">
        
        {/* LEFT COLUMN: LIVE CARD CUSTOMIZER FORM */}
        <div className="lg:col-span-5 bg-zinc-950/40 backdrop-blur-md border border-zinc-904 p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="border-b border-zinc-900 pb-4">
            <h3 className="font-royal text-lg font-bold text-zinc-100 flex items-center gap-2">
              <Compass className="w-5 h-5 text-amber-500" />
              Engraving Studio
            </h3>
            <p className="font-mono text-[11px] text-zinc-550 mt-1 uppercase">Dynamic real-time brass customisation plate</p>
          </div>

          <div className="space-y-4 font-mono text-xs text-zinc-400">
            {/* Template selectors */}
            <div>
              <span className="text-[10px] text-zinc-500 uppercase tracking-wider block mb-2 font-bold flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-amber-500" /> Theme Material Selection
              </span>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { id: 'OBSIDIAN', label: 'Obsidian Gold', color: 'bg-[#0f1115] border-amber-500' },
                  { id: 'CRIMSON', label: 'Crimson Red', color: 'bg-[#3C050B] border-yellow-500' },
                  { id: 'EMERALD', label: 'Emerald Jade', color: 'bg-[#042012] border-yellow-600' },
                  { id: 'PLATINUM', label: 'Platinum Carbon', color: 'bg-zinc-800 border-zinc-400' }
                ].map((th) => (
                  <button
                    key={th.id}
                    onClick={() => setCardTheme(th.id as any)}
                    title={th.label}
                    className={`py-2 px-1 rounded-xl border text-[10px] block text-center transition cursor-pointer font-bold ${
                      cardTheme === th.id 
                        ? 'border-amber-500 bg-amber-500/20 text-white' 
                        : 'border-zinc-900 bg-zinc-950 hover:bg-zinc-900 text-zinc-500'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 rounded-full mx-auto mb-1 ${th.color} border`} />
                    <span className="block truncate text-[9px] uppercase font-mono">{th.id.substring(0, 5)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-900/60 my-4" />

            {/* Inputs */}
            <div>
              <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 font-bold">Pilot Name (Card Holder)</label>
              <input
                type="text"
                maxLength={25}
                value={customData.name}
                onChange={(e) => setCustomData(p => ({ ...p, name: e.target.value }))}
                className="w-full bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 focus:border-amber-500 rounded-xl py-2 px-3 text-zinc-200 outline-none"
                placeholder="e.g. Master Pilot"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 font-bold">Heritage Title / Designation</label>
              <input
                type="text"
                maxLength={30}
                value={customData.role}
                onChange={(e) => setCustomData(p => ({ ...p, role: e.target.value }))}
                className="w-full bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 focus:border-amber-500 rounded-xl py-2 px-3 text-zinc-200 outline-none"
                placeholder="e.g. Track Tuning Specialist"
              />
            </div>

            <div>
              <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 font-bold">Main Superbike Spec</label>
              <input
                type="text"
                maxLength={30}
                value={customData.ride}
                onChange={(e) => setCustomData(p => ({ ...p, ride: e.target.value }))}
                className="w-full bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 focus:border-amber-500 rounded-xl py-2 px-3 text-zinc-200 outline-none"
                placeholder="e.g. KTM RC 390 GP"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 font-bold">Concierge Line</label>
                <input
                  type="text"
                  maxLength={18}
                  value={customData.phone}
                  onChange={(e) => setCustomData(p => ({ ...p, phone: e.target.value }))}
                  className="w-full bg-zinc-900/50 border border-zinc-850 focus:border-amber-500 rounded-xl py-2 px-2.5 text-zinc-300 text-xs outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 font-bold">Encrypted Webmail</label>
                <input
                  type="email"
                  value={customData.email}
                  onChange={(e) => setCustomData(p => ({ ...p, email: e.target.value }))}
                  className="w-full bg-zinc-900/50 border border-zinc-850 focus:border-amber-500 rounded-xl py-2 px-2.5 text-zinc-300 text-xs outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 font-bold flex justify-between">
                <span>Unique Member Serial</span>
                <button 
                  onClick={generateRandomSerial} 
                  type="button" 
                  className="text-[9px] text-amber-500 hover:underline cursor-pointer font-bold lowercase flex items-center gap-0.5"
                >
                  <RotateCcw className="w-2.5 h-2.5" /> randomize
                </button>
              </label>
              <input
                type="text"
                maxLength={16}
                value={customData.serial}
                onChange={(e) => setCustomData(p => ({ ...p, serial: e.target.value }))}
                className="w-full bg-zinc-900/50 border border-zinc-850 focus:border-amber-500 rounded-xl py-2 px-3 text-zinc-300 outline-none"
              />
            </div>

            <div className="pt-4 flex gap-3">
              <button
                onClick={handlePrint}
                className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase rounded-xl tracking-wider shadow-[0_0_15px_rgba(245,158,11,0.25)] hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition duration-300 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Printer className="w-4 h-4" />
                DPI Print Shop
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 3D CARD CANVAS VIEWPORT */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center gap-8 py-4">
          
          {/* Flip helper indicator */}
          <div className="flex gap-4 items-center mb-1">
            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="px-4 py-2 bg-zinc-950/40 hover:bg-zinc-900 border border-zinc-900 hover:border-amber-500/40 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
              Flip Card to Reveal {isFlipped ? 'Emblem' : 'Data'}
            </button>
          </div>

          {/* Interactive Card Canvas */}
          <div className="perspective-1000 w-full max-w-[500px] h-[285px] relative group cursor-grab">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${isHovered ? 1.04 : 1})`,
                transition: isHovered ? 'none' : 'all 0.5s ease-out',
              }}
              className={`w-full h-full relative rounded-2xl p-6 ${activeTheme.bg} ${activeTheme.border} ${activeTheme.shadow} transition-all duration-300 relative overflow-hidden`}
            >
              
              {/* Dynamic Shining Foil Overlayer */}
              {isHovered && (
                <div
                  style={{
                    background: `radial-gradient(circle at ${shineX}% ${shineY}%, ${activeTheme.shineColor} 0%, transparent 60%)`,
                  }}
                  className="absolute inset-0 pointer-events-none z-10"
                />
              )}

              {/* Elegant large background bike print watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none z-0">
                <Bike className="w-48 h-48 text-white stroke-[0.75]" />
              </div>

              {/* Classical Corner Filigrees and Double Border Accents */}
              <div className="absolute top-1.5 bottom-1.5 left-1.5 right-1.5 border border-amber-500/10 pointer-events-none rounded-xl" />
              
              {/* Double border corners */}
              <div className={`absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 ${activeTheme.corners} pointer-events-none`} />
              <div className={`absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 ${activeTheme.corners} pointer-events-none`} />
              <div className={`absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 ${activeTheme.corners} pointer-events-none`} />
              <div className={`absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 ${activeTheme.corners} pointer-events-none`} />

              {/* Inside Corner Line decors */}
              <div className={`absolute top-[18px] left-[18px] w-2 h-2 border-t border-l ${activeTheme.corners} opacity-50 pointer-events-none`} />
              <div className={`absolute top-[18px] right-[18px] w-2 h-2 border-t border-r ${activeTheme.corners} opacity-50 pointer-events-none`} />
              <div className={`absolute bottom-[18px] left-[18px] w-2 h-2 border-b border-l ${activeTheme.corners} opacity-50 pointer-events-none`} />
              <div className={`absolute bottom-[18px] right-[18px] w-2 h-2 border-b border-r ${activeTheme.corners} opacity-50 pointer-events-none`} />

              {/* 3D Content Container */}
              <div style={{ transform: 'translateZ(60px)' }} className="h-full flex flex-col justify-between select-none p-1 pointer-events-none z-10 relative">
                
                {/* DOUBLE SIDED ANIME CHANNELS */}
                <AnimatePresence mode="wait">
                  {!isFlipped ? (
                    /* FRONT CARD VIEW */
                    <motion.div
                      key="front"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="flex-grow flex flex-col items-center justify-center text-center space-y-2 h-full py-4 text-glow-gold"
                    >
                      {/* Brand Logo & Bike Print combo - High clarity, completely clear */}
                      <div className="flex flex-col items-center justify-center mb-1">
                        <div className="w-16 h-16 rounded-full border-2 border-amber-500/40 shadow-[0_0_15px_rgba(245,158,11,0.25)] overflow-hidden bg-black/80 p-0.5 flex items-center justify-center">
                          <img 
                            src={bikerzHubLogo} 
                            alt="Bikerz Hub Logo" 
                            referrerPolicy="no-referrer"
                            className="w-full h-full rounded-full object-cover"
                          />
                        </div>
                        {/* A crisp, non-blurred companion Bike print icon */}
                        <div className="flex items-center gap-1 mt-1.5 bg-black/40 px-2 py-0.5 rounded-full border border-zinc-850/60">
                          <Bike className={`w-3.5 h-3.5 ${activeTheme.accentText} stroke-[1.5]`} />
                          <span className="text-[7px] font-mono tracking-widest text-zinc-350 uppercase">Rider Class</span>
                        </div>
                      </div>

                      <h1 className={`font-royal text-2xl sm:text-3xl font-black uppercase tracking-[0.25em] ${activeTheme.accentGaze} leading-none`}>
                        BIKERZ HUB
                      </h1>
                      
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-[0.5px] bg-amber-500/40" />
                        <p className={`font-royal font-bold text-[8px] sm:text-[9px] uppercase tracking-[0.2em] ${activeTheme.subText}`}>
                          Racetrack Performance
                        </p>
                        <span className="w-6 h-[0.5px] bg-amber-500/40" />
                      </div>

                      <p className={`font-classic italic text-xs capitalize ${activeTheme.tagline} mt-2`}>
                        "Perfection in Motion"
                      </p>

                    </motion.div>
                  ) : (
                    /* BACK CARD VIEW */
                    <motion.div
                      key="back"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex-grow flex flex-col justify-between h-full pt-2"
                    >
                      {/* Top section: Split layout */}
                      <div className="flex justify-between items-start gap-4 mx-0">
                        
                        {/* Pilot Information */}
                        <div className="space-y-1 text-left">
                          <span className="px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/30 text-amber-500 font-mono text-[7px] uppercase tracking-widest rounded inline-block font-bold">
                            PILOT CREDENTIALS
                          </span>
                          <h4 className={`font-royal text-base sm:text-lg font-bold leading-none mt-1 ${activeTheme.accentGaze} truncate max-w-[240px]`}>
                            {customData.name || 'Anonymous Rider'}
                          </h4>
                          <p className={`font-classic font-bold text-[10px] tracking-widest uppercase italic ${activeTheme.tagline}`}>
                            {customData.role || 'Elite Club Member'}
                          </p>
                          
                          {/* Superbike Specification Badge */}
                          <div className="flex items-center gap-1.5 mt-2.5 text-[10.5px] text-zinc-100 font-sans italic font-semibold">
                            <span className="text-amber-500">🛠️</span>
                            <span className="truncate max-w-[200px]">{customData.ride || 'Ducati V4'}</span>
                          </div>
                        </div>

                        {/* Company Logo Detail Panel */}
                        <div className="text-right space-y-1 pl-2 border-l border-zinc-900">
                          <span className="text-[10px] font-royal font-black text-amber-500 block">BIKERZ HUB CORE</span>
                          
                          <div className="font-mono text-[9px] text-zinc-400 space-y-0.5 leading-tight select-none">
                            <p className="flex items-center justify-end gap-1">
                              <Phone className="w-2 h-2 text-amber-500" />
                              <span>{customData.phone}</span>
                            </p>
                            <p className="flex items-center justify-end gap-1">
                              <Mail className="w-2 h-2 text-amber-500" />
                              <span className="truncate max-w-[150px]">{customData.email}</span>
                            </p>
                            <p className="text-[7.5px] text-zinc-500 uppercase tracking-wider block pt-1 font-bold">
                              BANGALORE ONLY
                            </p>
                          </div>
                        </div>

                      </div>

                      {/* Bottom row decor: Holo-seal, verification line or QR code representation */}
                      <div className="border-t border-zinc-900/60 pt-2 flex justify-between items-center text-[8px] font-mono text-zinc-550 select-none">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 border border-amber-500/30 rounded flex items-center justify-center text-[7px] font-bold text-amber-500 bg-amber-500/5">
                            CR
                          </div>
                          <span className="text-zinc-500">SEAL CODE: ACTIVE</span>
                        </div>
                        
                        <div className="text-right flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-500/80" />
                          <span className="text-zinc-400 font-bold">{customData.serial}</span>
                        </div>
                      </div>

                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Edge card bottom/top text line */}
              <div className="absolute bottom-1 right-3 text-[6px] font-mono text-zinc-650 tracking-widest uppercase select-none">
                Bikerz Hub Official Heritage Card
              </div>
              <div className="absolute top-1 left-3 text-[6px] font-mono text-zinc-650 tracking-widest uppercase select-none">
                Confidential • Licensed Access
              </div>

            </motion.div>
          </div>

          {/* Interactive Card Spec Metrics Display */}
          <div className="w-full max-w-sm bg-zinc-950 px-5 py-4 border border-zinc-900 rounded-2xl flex justify-around items-center text-center font-mono text-[10px] text-zinc-450">
            <div>
              <span className="text-zinc-650 block">CARD SIZE</span>
              <span className="font-bold text-white text-xs">Standard 3.5" x 2.0"</span>
            </div>
            <div className="h-6 w-px bg-zinc-850" />
            <div>
              <span className="text-zinc-650 block">RESOLUTION</span>
              <span className="font-bold text-white text-xs">300 DPI (Vector)</span>
            </div>
            <div className="h-6 w-px bg-zinc-850" />
            <div>
              <span className="text-zinc-650 block">LAMINATION</span>
              <span className="font-bold text-amber-500 text-xs">Soft Silk Velvet</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
