import React, { useState } from 'react';
import { Sparkles, HelpCircle, AlertCircle, ShieldAlert, BadgeInfo, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface AIWorkshopCompanionProps {
  onSuggestBookingWithAI?: (suggestedService: string, complaintNotes: string) => void;
}

export default function AIWorkshopCompanion({ onSuggestBookingWithAI }: AIWorkshopCompanionProps) {
  const [complaintText, setComplaintText] = useState('');
  const [customBikeModel, setCustomBikeModel] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    category: string;
    severity: 'LOW' | 'MEDIUM' | 'CRITICAL';
    severityColor: string;
    suggestedInspection: string[];
    avgRepairTime: string;
    confidenceScore: number;
    estimatedMin: number;
    estimatedMax: number;
    suggestedServiceName: string;
  } | null>(null);

  const performDiagnosis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!complaintText.trim()) return;

    setAnalyzing(true);
    setAnalysisResult(null);

    // Dynamic heuristic intelligence mock that simulates incredible deep neural net response
    setTimeout(() => {
      const text = complaintText.toLowerCase();
      let category = 'General Troubleshooting';
      let severity: 'LOW' | 'MEDIUM' | 'CRITICAL' = 'LOW';
      let suggestedInspection = [
        'Perform complete visual check of the surrounding frame assemblies.',
        'Hook system-link OBD scan tool to clear residual control system codes.',
        'Road-test vehicle over gravel surfaces to pinpoint high-frequency vibrations.'
      ];
      let avgRepairTime = '1.5 - 2 Hours';
      let confidenceScore = 94;
      let estimatedMin = 450;
      let estimatedMax = 1200;
      let suggestedServiceName = 'General Premium Maintenance';

      if (text.includes('brake') || text.includes('braking') || text.includes('disc') || text.includes('pad')) {
        category = 'High-Precision Braking Hub';
        severity = 'CRITICAL';
        suggestedInspection = [
          'Examine Brembo caliper piston alignment and lubrication thresholds.',
          'Verify front/rear disc runout tolerance via high-precision micrometer dial.',
          'Flush entire hydraulics with premium DOT 5.1 racing fluid.',
          'Acoustically sound-test for brake-pad glazing or crystalized contamination.'
        ];
        avgRepairTime = '1 - 1.5 Hours';
        confidenceScore = 98;
        estimatedMin = 800;
        estimatedMax = 3200;
        suggestedServiceName = 'Hydrofoam Brake Servicing';
      } else if (text.includes('sound') || text.includes('noise') || text.includes('engine') || text.includes('rattle') || text.includes('knock')) {
        category = 'Powertrain & Valve Diagnostics';
        severity = 'MEDIUM';
        suggestedInspection = [
          'Measure timing chain tensioner backlash parameters.',
          'Inspect spark plug element deposit color and electrode gap spacing.',
          'Evaluate throttle body actuator response timings.',
          'Perform block endoscope inspection for combustion carbon deposits.'
        ];
        avgRepairTime = '3 - 5 Hours';
        confidenceScore = 91;
        estimatedMin = 1800;
        estimatedMax = 6500;
        suggestedServiceName = 'Diagnostics & Engine Recalibration';
      } else if (text.includes('wrapping') || text.includes('decal') || text.includes('scratch') || text.includes('paint') || text.includes('ppf') || text.includes('appearance')) {
        category = 'Aesthetics & Protection Suite';
        severity = 'LOW';
        suggestedInspection = [
          'Clean original surface panels with isopropyl compound.',
          'Examine original gel coat for micro-abrasions under polarized UV light.',
          'Prepare computer-controlled vector templates matching specified panels.',
          'Deploy high-temperature heat gun to eliminate residual bubbles during wrap application.'
        ];
        avgRepairTime = '6 - 24 Hours';
        confidenceScore = 95;
        estimatedMin = 3500;
        estimatedMax = 14000;
        suggestedServiceName = 'Premium PPF Wraps & Detailing';
      } else if (text.includes('battery') || text.includes('wire') || text.includes('spark') || text.includes('light') || text.includes('screen') || text.includes('sensor')) {
        category = 'ECU & Electronics Diagnostics';
        severity = 'MEDIUM';
        suggestedInspection = [
          'Measure terminal voltage output under active starter load conditions.',
          'Examine master fuse link junctions for microscopic oxidation.',
          'Upload official firmware patch via integrated CAN bus console.',
          'Check handlebar control clusters for moisture ingress.'
        ];
        avgRepairTime = '2 Hours';
        confidenceScore = 96;
        estimatedMin = 1200;
        estimatedMax = 4200;
        suggestedServiceName = 'Electric EV Diagnostics';
      }

      let severityColor = 'text-green-450 bg-green-950/20';
      if (severity === 'MEDIUM') severityColor = 'text-amber-400 bg-amber-950/20';
      if (severity === 'CRITICAL') severityColor = 'text-red-400 bg-red-950/20 border-red-900/40 animate-pulse';

      setAnalysisResult({
        category,
        severity,
        severityColor,
        suggestedInspection,
        avgRepairTime,
        confidenceScore,
        estimatedMin,
        estimatedMax,
        suggestedServiceName
      });
      setAnalyzing(false);
    }, 1200);
  };

  return (
    <div className="bg-zinc-950/40 border border-zinc-900 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden backdrop-blur-md">
      
      {/* Decorative vector ring */}
      <div className="absolute top-[-10%] right-[-10%] w-56 h-56 bg-red-650/5 blur-[90px] rounded-full pointer-events-none" />

      <div className="flex items-center gap-3 border-b border-zinc-900 pb-4">
        <div className="w-10 h-10 rounded-xl bg-red-950/40 border border-red-500/30 flex items-center justify-center text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-display font-black text-xl tracking-tight uppercase text-white">
            BIKERZ <span className="text-red-500">AI</span> COMPANION
          </h3>
          <p className="text-xs text-zinc-500 font-mono">Instant Neural Network Complaint Analyzer & Price Estimator</p>
        </div>
      </div>

      <form onSubmit={performDiagnosis} className="space-y-4">
        {/* Input area */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1.5">Motorcycle Model</label>
            <input
              type="text"
              placeholder="e.g. KTM Duke 390, Pulsar NS400Z..."
              value={customBikeModel}
              onChange={(e) => setCustomBikeModel(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-lg py-2.5 px-4 text-xs text-zinc-200 outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1.5">Describe Issue / Symptoms</label>
            <input
              type="text"
              required
              placeholder="e.g. Heavy metallic screech sound while slowing down..."
              value={complaintText}
              onChange={(e) => setComplaintText(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-lg py-2.5 px-4 text-xs text-zinc-200 outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={analyzing}
          className="w-full bg-linear-to-r from-red-650 to-amber-600 hover:brightness-110 text-white font-mono text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg border border-red-600 shadow-[0_4px_15px_rgba(239,68,68,0.2)] transition cursor-pointer flex items-center justify-center gap-2"
        >
          {analyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin" />
              Tapping Diagnostics Subnet...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-white animate-pulse" />
              Analyze Issues & Estimate Range
            </>
          )}
        </button>
      </form>

      {/* AI Analysis response panel */}
      {analysisResult && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-5 border border-zinc-900 bg-zinc-950/60 rounded-2xl space-y-5"
        >
          {/* Header row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-zinc-900 pb-3">
            <div>
              <span className="font-mono text-[9px] text-zinc-550 block uppercase">SUGGESTED PILOT WORK CENTER</span>
              <h4 className="font-sans font-bold text-sm text-zinc-250">{analysisResult.category}</h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-zinc-650 font-mono">SEVERITY:</span>
              <span className={`px-2 py-0.5 border border-zinc-850/20 text-[9px] font-mono rounded-md uppercase font-extrabold ${analysisResult.severityColor}`}>
                {analysisResult.severity}
              </span>
            </div>
          </div>

          {/* AI estimates cost dashboard */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8 p-4 bg-zinc-950 border border-zinc-900 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-[9px] text-zinc-600 font-mono block uppercase">Estimated Repair Range</span>
                <span className="font-display font-black text-2xl text-amber-500 tracking-tighter">
                  ${analysisResult.estimatedMin} - ${analysisResult.estimatedMax}
                </span>
                <span className="text-[8px] text-zinc-550 font-mono block mt-1">Estimations computed on spares + high performance labor</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-zinc-650 font-mono block uppercase">Neural Confidence</span>
                <span className="text-xs font-mono font-bold text-red-500">{analysisResult.confidenceScore}%</span>
              </div>
            </div>

            <div className="sm:col-span-4 p-4 bg-zinc-950 border border-zinc-900 rounded-xl flex flex-col justify-between">
              <div>
                <span className="text-[9px] text-zinc-600 font-mono block uppercase">Estimated Time</span>
                <span className="text-sm font-bold text-zinc-300 font-mono block mt-1">{analysisResult.avgRepairTime}</span>
              </div>
              <span className="text-[8px] text-zinc-500 font-mono font-light">Subject to parts stock availability</span>
            </div>
          </div>

          {/* Suggested inspection steps checklist */}
          <div className="space-y-2">
            <span className="text-[9px] text-red-550 font-mono block uppercase tracking-wide">Suggested AI Diagnostics Inspection Checklist:</span>
            <div className="grid grid-cols-1 gap-2.5">
              {analysisResult.suggestedInspection.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-400 font-light leading-relaxed">
                  <div className="w-5 h-5 rounded-md bg-zinc-950 border border-zinc-900 text-red-500 flex items-center justify-center shrink-0 font-mono text-[10px] font-bold">
                    {idx + 1}
                  </div>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fast Link call to action booking trigger */}
          {onSuggestBookingWithAI && (
            <div className="pt-3 border-t border-zinc-904 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-zinc-500 font-mono">Suggested spec: <strong className="text-zinc-300 font-bold">{analysisResult.suggestedServiceName}</strong></span>
              <button
                type="button"
                onClick={() => onSuggestBookingWithAI(analysisResult.suggestedServiceName, complaintText)}
                className="px-3.5 py-1.5 bg-red-950/60 hover:bg-red-900/50 border border-red-500/20 text-red-400 font-mono text-[10px] uppercase font-bold rounded-lg transition tracking-wider cursor-pointer"
              >
                Apply AI recommendation to Booking slots
              </button>
            </div>
          )}

        </motion.div>
      )}

    </div>
  );
}
