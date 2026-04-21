import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Leaf, Beef, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { loginWithGoogle } from '../services/authService';

const Onboarding = ({ setProfile, user }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: user?.displayName || '', preference: 'Veg' });
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const { profile } = await loginWithGoogle();
      setProfile(profile);
      navigate('/recommend');
    } catch (err) {
      console.error('Login failed', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    localStorage.setItem('crave_profile', JSON.stringify(formData));
    setProfile(formData);
    navigate('/recommend');
  };

  const prefs = [
    { id: 'Veg', label: 'Pure Vegetarian', sub: 'Millets, greens & traditional meals', icon: Leaf, active: 'text-emerald-600 bg-emerald-50 border-emerald-400' },
    { id: 'Non-Veg', label: 'Non-Vegetarian', sub: 'Authentic Hyderabadi classics', icon: Beef, active: 'text-orange-600 bg-orange-50 border-orange-400' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-20 px-4 space-y-16">

      {/* Header */}
      <header className="text-center space-y-4">
        <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-md">
          <User size={32} />
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-slate-900">Your Journey Starts Here.</h2>
        <p className="text-slate-500 max-w-md mx-auto">Tell us about you so our AI can serve the best Telangana food choices.</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-12 items-start">

        {/* Auth + Name Form */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="card-premium p-10 space-y-8">
          <div>
            <h3 className="text-2xl font-black text-slate-900">Create Profile</h3>
            <p className="text-slate-500 text-sm mt-1">Your data is private and never shared.</p>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-4 py-4 px-6 bg-white border-2 border-slate-200 rounded-2xl font-black text-slate-800 hover:bg-slate-50 hover:border-slate-300 transition-all disabled:opacity-60 active:scale-95"
          >
            {loading
              ? <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-800 rounded-full animate-spin" />
              : <img src="https://www.google.com/favicon.ico" alt="G" className="w-5 h-5" />
            }
            Continue with Google
          </button>

          <div className="relative flex items-center gap-4">
            <div className="flex-1 border-t border-slate-100" />
            <span className="text-[11px] font-black text-slate-300 uppercase tracking-widest">or manual</span>
            <div className="flex-1 border-t border-slate-100" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Display Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Abinash Reddy"
                className="input-field"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <button type="submit" className="btn-primary w-full py-5 text-lg">
              Complete Setup <ArrowRight size={20} />
            </button>
          </form>
        </motion.div>

        {/* Diet Preference */}
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-8">
          <div>
            <h3 className="text-2xl font-black text-slate-900">Choose Preference</h3>
            <p className="text-slate-500 text-sm mt-1">Improves AI recommendation accuracy.</p>
          </div>

          <div className="flex flex-col gap-5">
            {prefs.map((p) => {
              const isActive = formData.preference === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setFormData({ ...formData, preference: p.id })}
                  className={`flex items-center gap-6 p-7 rounded-2xl border-2 transition-all duration-300 text-left ${
                    isActive ? p.active + ' shadow-lg' : 'border-slate-100 bg-white hover:border-slate-200'
                  }`}
                >
                  <div className={`p-4 rounded-xl ${isActive ? 'bg-white shadow' : 'bg-slate-50'}`}>
                    <p.icon size={32} className={isActive ? 'text-current' : 'text-slate-400'} />
                  </div>
                  <div className="flex-1">
                    <p className="font-black text-slate-900 text-lg">{p.label}</p>
                    <p className="text-slate-500 text-sm">{p.sub}</p>
                  </div>
                  {isActive && <CheckCircle2 size={22} strokeWidth={2.5} className="shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
            <ShieldCheck size={24} className="text-emerald-500 shrink-0 mt-0.5" />
            <p className="text-sm text-slate-600">Your preferences are used solely to personalise your food recommendations. We respect your privacy.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Onboarding;
