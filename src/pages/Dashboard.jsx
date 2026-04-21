import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, Utensils, ShieldCheck, Calendar, ArrowUpRight, LogOut, UserCircle, ChevronRight, Activity } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { logout as firebaseLogout } from '../services/authService';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ profile }) => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  /* Guard: no crash if profile missing */
  if (!profile) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin" />
    </div>
  );

  const stats = {
    total: logs.length,
    spicy: logs.filter(l => l.craving === 'spicy').length,
    latest: logs[0]?.food || '—',
  };

  useEffect(() => {
    (async () => {
      try {
        const q = query(collection(db, 'user_logs'), orderBy('timestamp', 'desc'), limit(10));
        const snap = await getDocs(q);
        setLogs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch { setLogs([]); }
      finally { setLoading(false); }
    })();
  }, []);

  const CARDS = [
    { label: 'Total Logs', value: stats.total, icon: Calendar, bg: 'bg-emerald-50', color: 'text-emerald-600', trend: '+12% this month' },
    { label: 'Top Craving', value: stats.spicy > 0 ? 'Spicy 🌶️' : '—', icon: TrendingUp, bg: 'bg-orange-50', color: 'text-orange-600', trend: 'Based on history' },
    { label: 'Latest Plate', value: stats.latest, icon: Utensils, bg: 'bg-indigo-50', color: 'text-indigo-600', trend: 'Most recent choice' },
  ];

  return (
    <div className="max-w-6xl mx-auto py-16 px-4 space-y-16">

      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-white border-4 border-slate-100 shadow-lg flex items-center justify-center overflow-hidden">
              {auth.currentUser?.photoURL
                ? <img src={auth.currentUser.photoURL} alt={profile.name} className="w-full h-full object-cover" />
                : <UserCircle size={48} className="text-slate-300" />
              }
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center shadow">
              <Activity size={14} className="text-white" strokeWidth={2.5} />
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">Namaste, {profile.name.split(' ')[0]}!</h2>
            <div className="flex items-center gap-3 mt-1">
              <span className="badge badge-green">Verified User</span>
              <span className={`badge ${profile.preference === 'Veg' ? 'badge-green' : 'badge-orange'}`}>{profile.preference}</span>
            </div>
          </div>
        </div>

        <button
          onClick={async () => { await firebaseLogout(); navigate('/'); }}
          className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-200 text-slate-500 rounded-2xl font-bold hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-all"
        >
          <LogOut size={18} /> Sign Out
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-3 gap-6">
        {CARDS.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="card-premium p-8 space-y-6"
          >
            <div className="flex items-start justify-between">
              <div className={`w-12 h-12 ${c.bg} ${c.color} rounded-2xl flex items-center justify-center`}>
                <c.icon size={24} />
              </div>
              <ArrowUpRight size={18} className="text-slate-300" />
            </div>
            <div>
              <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">{c.label}</p>
              <p className="text-3xl font-black text-slate-900 truncate">{c.value}</p>
            </div>
            <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">{c.trend}</p>
          </motion.div>
        ))}
      </div>

      {/* History */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
            <Clock size={24} className="text-slate-400" /> Food Journey
          </h3>
        </div>

        {loading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="h-24 bg-white rounded-2xl border border-slate-100 animate-pulse" />
          ))
        ) : logs.length === 0 ? (
          <div className="py-20 text-center space-y-6 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <Utensils size={64} className="mx-auto text-slate-200" />
            <p className="text-2xl font-black text-slate-400">No meals logged yet.</p>
            <button onClick={() => navigate('/recommend')} className="btn-primary px-10 py-4 text-lg">
              Get First Recommendation
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {logs.map((log) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-slate-100 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/5 transition-all group"
              >
                <div className="w-12 h-12 bg-slate-50 text-slate-300 group-hover:bg-emerald-50 group-hover:text-emerald-500 rounded-xl flex items-center justify-center transition-all shrink-0">
                  <Utensils size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h4 className="font-black text-slate-800 text-lg truncate">{log.food}</h4>
                    <span className="badge badge-indigo">{log.craving}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    <p className="text-sm text-slate-500 truncate">Swap: <span className="font-bold text-slate-700">{log.healthySwap}</span></p>
                  </div>
                </div>
                <div className="text-right shrink-0 hidden sm:block">
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{log.time}</p>
                  <p className="text-sm font-bold text-slate-600 mt-0.5">
                    {log.timestamp?.toDate ? log.timestamp.toDate().toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : 'Today'}
                  </p>
                </div>
                <ChevronRight size={18} className="text-slate-200 group-hover:text-emerald-500 transition-all shrink-0" />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
