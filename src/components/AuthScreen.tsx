import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Mail, Lock, LogIn, UserCheck, Shield, ChevronRight, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
// @ts-ignore
import bikerzHubLogo from '../assets/images/bikerz_hub_logo_final_1781264040032.jpg';

interface AuthScreenProps {
  onLogin: (user: User) => void;
}

export default function AuthScreen({ onLogin }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('customer');
  const [error, setError] = useState('');

  const [showAdminPasscode, setShowAdminPasscode] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const handlePasscodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput === '5695') {
      setShowAdminPasscode(false);
      setPasscodeInput('');
      setPasscodeError('');
      if (pendingAction) {
        pendingAction();
      }
    } else {
      setPasscodeError('Access Denied. Invalid Admin Passcode.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!isLogin && !name) {
      setError('Please provide your name.');
      return;
    }

    const isAdmin = email.trim().toLowerCase().includes('admin') || role === 'admin';
    const isMechanic = email.trim().toLowerCase().includes('mechanic') || role === 'mechanic';

    const performLogin = () => {
      const mockUser: User = {
        id: Math.random().toString(36).substring(2, 9),
        email: email.trim().toLowerCase(),
        name: isLogin
          ? email.includes('admin')
            ? 'Lead Admin'
            : email.includes('mechanic')
            ? 'Mechanic Sainz'
            : email.split('@')[0]
          : name.trim(),
        phone: phone.trim() || undefined,
        role: isAdmin ? 'admin' : isMechanic ? 'mechanic' : 'customer',
        bikesOwned: isLogin ? [] : [{ model: 'Yamaha MT-15 V2', number: 'KA-03-HA-8877' }],
      };
      onLogin(mockUser);
    };

    if (isAdmin) {
      setPendingAction(() => performLogin);
      setShowAdminPasscode(true);
      setPasscodeInput('');
      setPasscodeError('');
    } else {
      performLogin();
    }
  };

  const handleDemoLogin = (selectedRole: UserRole) => {
    if (selectedRole === 'admin') {
      setPendingAction(() => () => {
        onLogin({
          id: 'admin-demo',
          email: 'roshan@bikerzhub.com',
          name: 'Roshan (CEO)',
          phone: '+91 97391 75695',
          role: 'admin',
        });
      });
      setShowAdminPasscode(true);
      setPasscodeInput('');
      setPasscodeError('');
    } else if (selectedRole === 'mechanic') {
      onLogin({
        id: 'mech-demo',
        email: 'mechanic@bikerzhub.com',
        name: 'Engineer Carlos Sainz',
        phone: '+91 9887766551',
        role: 'mechanic',
      });
    } else {
      onLogin({
        id: 'customer-demo',
        email: 'biker_jay@gmail.com',
        name: 'Jay Vardhan',
        phone: '+91 9123456789',
        role: 'customer',
        bikesOwned: [
          { model: 'KTM Duke 390', number: 'MH-12-RS-5544' },
          { model: 'Royal Enfield Classic 350', number: 'DL-04-AB-1234' },
        ],
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#060606] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/20 via-black to-black flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-650/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-red-650/5 blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-md bg-zinc-950/40 border border-zinc-904 shadow-[0_0_50px_rgba(244,63,94,0.12)] rounded-3xl overflow-hidden backdrop-blur-md relative">
        <div className="h-1.5 w-full bg-gradient-to-r from-red-650 via-red-900 to-red-650 shadow-[0_0_15px_rgba(244,63,94,0.5)]" />

        <div className="p-8">
          {/* Logo Title */}
          <div className="text-center mb-6 flex flex-col items-center">
            <img
              src={bikerzHubLogo}
              alt="Bikerz Hub Logo"
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-2xl object-cover shadow-[0_0_20px_rgba(239,68,68,0.3)] border border-red-500/40 mb-4"
            />
            <h1 className="font-display font-black text-3xl tracking-widest text-white relative inline-block">
              BIKERZ <span className="text-red-500 text-glow-red">HUB</span>
            </h1>
            <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mt-2 text-center">
              High-End Custom Garage & Racetrack Performance Pit
            </p>
          </div>

          {/* Quick Demo Access Badges */}
          <div className="mb-6 p-4 bg-zinc-950/40 border border-zinc-900 rounded-2xl space-y-3">
            <div className="text-xs text-zinc-400 font-mono uppercase tracking-wider text-center font-bold">
              ⚡ ROLES ACCESS CONTROL DEMO
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin('customer')}
                className="flex flex-col items-center justify-center p-2.5 bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-900 hover:border-red-600 rounded-xl group transition cursor-pointer"
              >
                <UserCheck className="w-4 h-4 text-zinc-400 group-hover:text-red-500 transition mb-1" />
                <span className="text-[10px] text-zinc-300 font-bold font-mono">Customer</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('mechanic')}
                className="flex flex-col items-center justify-center p-2.5 bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-900 hover:border-red-600 rounded-xl group transition cursor-pointer"
              >
                <Wrench className="w-4 h-4 text-zinc-400 group-hover:text-red-500 transition mb-1" />
                <span className="text-[10px] text-zinc-300 font-bold font-mono">Mechanic</span>
              </button>

              <button
                type="button"
                onClick={() => handleDemoLogin('admin')}
                className="flex flex-col items-center justify-center p-2.5 bg-zinc-900/40 hover:bg-zinc-800 border border-zinc-900 hover:border-red-600 rounded-xl group transition cursor-pointer"
              >
                <Shield className="w-4 h-4 text-zinc-400 group-hover:text-red-500 transition mb-1" />
                <span className="text-[10px] text-zinc-200 font-bold font-mono">Admin</span>
              </button>
            </div>
          </div>

          <div className="relative flex py-2 items-center mb-6">
            <div className="flex-grow border-t border-zinc-900"></div>
            <span className="flex-shrink mx-4 text-zinc-650 text-[10px] font-mono uppercase tracking-widest">
              or credentials
            </span>
            <div className="flex-grow border-t border-zinc-900"></div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-950/30 border border-red-900/50 text-red-100 text-xs rounded-xl text-center font-mono">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Anand Kumar"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-600 rounded-xl py-2 pl-10 pr-3 text-sm text-zinc-200 outline-none"
                    />
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                      <UserCheck className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-zinc-450 mb-1.5 font-bold">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. +91 9900088000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-xl py-2 pl-10 pr-3 text-sm text-zinc-200 outline-none"
                    />
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                      <span className="text-xs font-mono font-bold">+91</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Account Role
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setRole('customer')}
                      className={`py-2 text-[10px] font-mono font-bold uppercase tracking-wider rounded-xl border text-center transition cursor-pointer ${
                        role === 'customer'
                          ? 'bg-red-950/20 border-red-600 text-red-400'
                          : 'bg-zinc-900/50 border-zinc-800 text-zinc-500 hover:text-zinc-350'
                      }`}
                    >
                      Customer
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('mechanic')}
                      className={`py-2 text-[10px] font-mono font-bold uppercase tracking-wider rounded-xl border text-center transition cursor-pointer ${
                        role === 'mechanic'
                          ? 'bg-red-950/20 border-red-600 text-red-300'
                          : 'bg-zinc-900/50 border-zinc-800 text-zinc-550 hover:text-zinc-350'
                      }`}
                    >
                      Mechanic
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('admin')}
                      className={`py-2 text-[10px] font-mono font-bold uppercase tracking-wider rounded-xl border text-center transition cursor-pointer ${
                        role === 'admin'
                          ? 'bg-red-950/20 border-red-600 text-red-450'
                          : 'bg-zinc-900/50 border-zinc-800 text-zinc-500 hover:text-zinc-350'
                      }`}
                    >
                      Admin
                    </button>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="e.g. biker@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    const val = e.target.value.toLowerCase();
                    if (val.includes('admin')) {
                      setRole('admin');
                    } else if (val.includes('mechanic')) {
                      setRole('mechanic');
                    }
                  }}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-xl py-2.5 pl-10 pr-3 text-sm text-zinc-200 outline-none"
                  required
                />
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                  <Mail className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-650 rounded-xl py-2.5 pl-10 pr-3 text-sm text-zinc-200 outline-none"
                  required
                />
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                  <Lock className="w-4 h-4" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-red-650 hover:bg-red-550 text-white font-mono font-bold uppercase tracking-wider py-2.5 rounded-xl border border-red-500 hover:shadow-[0_0_15px_rgba(239,68,68,0.4)] transition cursor-pointer flex items-center justify-center gap-2 mt-2"
            >
              <LogIn className="w-4 h-4" />
              {isLogin ? 'INITIATE ENGINE' : 'REGISTER PROFILE'}
            </button>
          </form>

          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-xs font-mono text-zinc-500 hover:text-red-400 transition cursor-pointer"
            >
              {isLogin ? "Don't have an elite tuning account? Sign Up" : 'Already have a profile? Access Pit Command'}
            </button>
          </div>
        </div>
      </div>

      {/* ADMIN PASSCODE GATE DIALOG */}
      {showAdminPasscode && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-950 border border-zinc-902 p-6 sm:p-8 rounded-3xl w-full max-w-sm space-y-4">
            <div className="text-center">
              <Shield className="w-12 h-12 text-red-500 mx-auto mb-3" />
              <h3 className="font-display font-black text-lg uppercase text-white">RED LEVEL ENCRYPTION</h3>
              <p className="text-[10px] text-zinc-500 font-mono uppercase mt-1">Admin Passcode Is Obligatory</p>
            </div>

            <form onSubmit={handlePasscodeSubmit} className="space-y-4">
              <input
                type="password"
                required
                maxLength={4}
                placeholder="Enter 4-Digit Security Key"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-zinc-900 border border-zinc-800 text-center text-lg font-mono font-bold rounded-xl py-2.5 text-white tracking-widest outline-none"
              />

              {passcodeError && (
                <p className="text-xs text-red-500 font-mono text-center">{passcodeError}</p>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdminPasscode(false)}
                  className="flex-1 py-2 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-lg text-xs font-mono font-bold uppercase transition"
                >
                  Abstain
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-red-650 hover:bg-red-550 border border-red-500 text-white rounded-lg text-xs font-mono font-bold uppercase transition shadow-[0_0_12px_rgba(239,68,68,0.2)]"
                >
                  Verify Access
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
