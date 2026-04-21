import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Utensils, Zap, ShieldCheck, TrendingUp, ArrowRight, Star, CheckCircle2 } from 'lucide-react';
import { loginWithGoogle } from '../services/authService';

/* Stable Unsplash IDs that load reliably */
const HERO_URL =
  'https://images.unsplash.com/photo-1589187771213-3dec07b676a6?auto=format&fit=crop&w=1920&q=80';
const FOOD_URL =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80';

const Landing = ({ user }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      navigate('/recommend');
    } catch (err) {
      console.error('Login failed', err);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { title: 'Smart Swaps', desc: 'AI replaces heavy street food with light authentic alternatives like Jonna Rotte or Pachi Pulusu.', icon: ShieldCheck, bg: 'bg-emerald-50', color: 'text-emerald-600', badge: 'PRO', badgeCls: 'badge-green' },
    { title: 'Map Integration', desc: "Locate the nearest 'Millet Hub' or organic tiffin center instantly with Google Maps markers.", icon: Zap, bg: 'bg-indigo-50', color: 'text-indigo-600', badge: 'LIVE', badgeCls: 'badge-indigo' },
    { title: 'Habit Tracking', desc: 'Visualize your health journey with beautiful interactive dashboards and daily insights.', icon: TrendingUp, bg: 'bg-orange-50', color: 'text-orange-600', badge: 'NEW', badgeCls: 'badge-orange' },
  ];

  return (
    <div className="flex flex-col gap-24 pb-24">

      {/* ── Hero ─────────────────────────────────── */}
      <section className="relative min-h-[680px] flex items-center justify-center overflow-hidden rounded-3xl shadow-2xl shadow-slate-300/40">
        {/* Background image */}
        <img
          src={HERO_URL}
          alt="Hyderabadi Biryani"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark gradient overlay — strong enough for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl space-y-8">
          <motion.span
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white text-xs font-black tracking-widest uppercase"
          >
            <Star size={13} className="text-amber-400 fill-amber-400" />
            #1 AI Food Assistant in Telangana
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-7xl md:text-8xl font-black text-white leading-[1.05] tracking-tighter"
          >
            Eat <span className="text-emerald-400">Authentic.</span>
            <br />
            Grow <span className="text-gradient brightness-150">Smarter.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-200 max-w-xl mx-auto leading-relaxed"
          >
            The AI-powered food decision engine built for Telangana's students &amp; professionals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 pt-4"
          >
            {user ? (
              <Link to="/recommend" className="btn-primary text-lg px-12 py-5">
                <Utensils size={22} /> Get Today's Plate <ArrowRight size={20} />
              </Link>
            ) : (
              <>
                <button
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="flex items-center gap-3 px-10 py-5 bg-white rounded-2xl font-black text-slate-900 hover:bg-slate-50 transition-all shadow-2xl hover:scale-[1.02] active:scale-95 disabled:opacity-60"
                >
                  {loading
                    ? <div className="w-5 h-5 border-2 border-slate-400 border-t-slate-900 rounded-full animate-spin" />
                    : <img src="https://www.google.com/favicon.ico" alt="G" className="w-5 h-5" />
                  }
                  Sign in with Google
                </button>
                <Link
                  to="/onboarding"
                  className="flex items-center gap-2 px-10 py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-2xl hover:bg-white/20 transition-all"
                >
                  Start Manually <ArrowRight size={20} />
                </Link>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────── */}
      <section className="container mx-auto px-4 space-y-16">
        <div className="text-center space-y-3">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900">Why CraveTelangana?</h2>
          <p className="text-slate-500 max-w-md mx-auto">Local intelligence meets modern nutrition science.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={i} whileHover={{ y: -8 }} className="card-premium p-8 flex flex-col gap-6">
              <div className="flex items-start justify-between">
                <div className={`w-14 h-14 ${f.bg} ${f.color} rounded-2xl flex items-center justify-center`}>
                  <f.icon size={28} />
                </div>
                <span className={`badge ${f.badgeCls}`}>{f.badge}</span>
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-800 mb-2">{f.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Showcase ─────────────────────────────── */}
      <section className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-8 -left-8 w-40 h-40 bg-emerald-100 rounded-full blur-3xl opacity-50 -z-10" />
          <img
            src={FOOD_URL}
            className="rounded-3xl shadow-2xl border-8 border-white object-cover aspect-[4/3] hover:scale-[1.02] transition-transform duration-700"
            alt="Healthy Telangana Thali"
            loading="lazy"
          />
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
            Redefining <br />
            <span className="text-emerald-500">Local Nutrition.</span>
          </h2>
          <div className="space-y-5">
            {[
              'Context-aware AI that understands local cravings.',
              "Direct integration with Hyderabad's healthiest spots.",
              'No rigid dieting — just smarter daily decisions.',
            ].map((t, i) => (
              <div key={i} className="flex gap-3 items-center">
                <CheckCircle2 size={20} className="text-emerald-500 shrink-0" strokeWidth={2.5} />
                <p className="text-slate-700 font-medium">{t}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-10 pt-2">
            <div>
              <p className="text-3xl font-black text-emerald-500">2.4k+</p>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Active Users</p>
            </div>
            <div>
              <p className="text-3xl font-black text-indigo-500">98%</p>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Accuracy Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
