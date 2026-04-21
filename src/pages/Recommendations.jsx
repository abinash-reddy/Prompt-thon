import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Clock, Flame, Cake, Leaf, Zap, MapPin, CheckCircle2, ShieldCheck, Map as MapIcon, Info, Sparkles } from 'lucide-react';
import { getFoodRecommendation } from '../services/aiService';
import { db, auth } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import MapService from '../services/mapService.jsx';

const CRAVINGS = [
  { id: 'spicy', label: 'Spicy / Masala', icon: Flame, bg: 'bg-orange-50', color: 'text-orange-600' },
  { id: 'sweet', label: 'Sweet / Dessert', icon: Cake, bg: 'bg-pink-50', color: 'text-pink-600' },
  { id: 'light', label: 'Light / Healthy', icon: Leaf, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  { id: 'heavy', label: 'Heavy / Filling', icon: Zap, bg: 'bg-indigo-50', color: 'text-indigo-600' },
];

const TIMES = [
  { id: 'morning', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'evening', label: 'Snacks' },
  { id: 'night', label: 'Dinner' },
];

const SelectBtn = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-300 ${
      active
        ? 'border-emerald-500 bg-emerald-50 shadow-md shadow-emerald-100'
        : 'border-slate-100 bg-white hover:border-slate-200'
    }`}
  >
    {children}
    {active && <CheckCircle2 size={18} className="text-emerald-500 ml-auto shrink-0" strokeWidth={2.5} />}
  </button>
);

const Recommendations = ({ profile }) => {
  const [craving, setCraving] = useState('');
  const [time, setTime] = useState('');
  const [rec, setRec] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const fetchRec = async () => {
    if (!craving || !time) return;
    setLoading(true); setRec(null); setSaved(false); setShowMap(false);
    const result = await getFoodRecommendation(profile.preference, craving, time);
    setRec(result);
    setLoading(false);
  };

  const markEaten = async () => {
    if (!rec || saved) return;
    try {
      await addDoc(collection(db, 'user_logs'), {
        userId: auth.currentUser?.uid || 'anon',
        userName: profile.name,
        food: rec.dishName,
        healthySwap: rec.healthyAlternative,
        craving, time,
        timestamp: serverTimestamp(),
      });
    } catch { /* still mark saved locally */ }
    setSaved(true);
  };

  return (
    <div className="max-w-6xl mx-auto py-16 px-4 space-y-20">

      {/* Header */}
      <header className="text-center space-y-4">
        <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto border border-emerald-200">
          <Sparkles size={30} />
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-slate-900">What's on your mind?</h2>
        <p className="text-slate-500 text-lg">"Tell me your craving — I'll tell you how to keep it healthy."</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-14">

        {/* ── Selection Column ── */}
        <div className="space-y-12">

          {/* Craving */}
          <section className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-orange-500 text-white rounded-xl flex items-center justify-center font-black text-sm">1</span>
              <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">The Craving</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {CRAVINGS.map((c) => (
                <SelectBtn key={c.id} active={craving === c.id} onClick={() => setCraving(c.id)}>
                  <div className={`p-3 rounded-xl ${c.bg} ${c.color}`}><c.icon size={22} /></div>
                  <span className={`font-bold text-sm ${craving === c.id ? 'text-slate-900' : 'text-slate-500'}`}>{c.label}</span>
                </SelectBtn>
              ))}
            </div>
          </section>

          {/* Time */}
          <section className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-indigo-500 text-white rounded-xl flex items-center justify-center font-black text-sm">2</span>
              <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tight">The Moment</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {TIMES.map((t) => (
                <SelectBtn key={t.id} active={time === t.id} onClick={() => setTime(t.id)}>
                  <div className={`p-3 rounded-xl ${time === t.id ? 'bg-emerald-500 text-white' : 'bg-slate-50 text-slate-400'}`}><Clock size={22} /></div>
                  <span className={`font-bold text-sm ${time === t.id ? 'text-slate-900' : 'text-slate-500'}`}>{t.label}</span>
                </SelectBtn>
              ))}
            </div>
          </section>

          <button
            onClick={fetchRec}
            disabled={!craving || !time || loading}
            className="btn-primary w-full py-6 text-xl"
          >
            {loading
              ? <div className="w-7 h-7 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              : <><Zap size={26} /> Get My Recommendation</>
            }
          </button>
        </div>

        {/* ── Result Column ── */}
        <div>
          <AnimatePresence mode="wait">
            {!rec && !loading && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full min-h-[500px] border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-6 text-center p-12"
              >
                <Utensils size={64} className="text-slate-200" />
                <p className="text-slate-400 font-bold text-lg">Your recommendation will appear here.</p>
                <p className="text-slate-300 text-sm">Select a craving and time slot, then click the button.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full min-h-[500px] bg-emerald-50 rounded-3xl flex flex-col items-center justify-center gap-6"
              >
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin" />
                  <Utensils size={32} className="absolute inset-0 m-auto text-emerald-500" />
                </div>
                <p className="text-emerald-700 font-black text-xl">Kitchen is busy...</p>
                <p className="text-emerald-500 text-sm">Mixing AI with local spices.</p>
              </motion.div>
            )}

            {rec && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Card */}
                <div className="card-premium p-0 overflow-hidden">
                  {/* Image */}
                  <div className="relative h-72">
                    <img
                      src={rec.imageUrl}
                      alt={rec.dishName}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-6">
                      <span className="badge badge-green mb-2 inline-block">AI Pick</span>
                      <h3 className="text-4xl font-black text-white">{rec.dishName}</h3>
                    </div>
                    <span className="absolute top-4 right-4 badge badge-indigo">{rec.category}</span>
                  </div>

                  {/* Body */}
                  <div className="p-8 space-y-6">
                    <p className="text-slate-500 italic">"{rec.description}"</p>

                    {/* Healthy Swap */}
                    <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100 space-y-3">
                      <div className="flex items-center gap-2 text-emerald-600">
                        <ShieldCheck size={20} strokeWidth={2.5} />
                        <span className="font-black uppercase text-sm tracking-wide">Healthy Swap</span>
                      </div>
                      <p className="font-black text-slate-900 text-xl">{rec.healthyAlternative}</p>
                      <p className="text-slate-500 text-sm">{rec.alternativeBenefits}</p>
                    </div>

                    {/* Fun Fact */}
                    {rec.funFact && (
                      <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                        <Info size={20} className="text-orange-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Local Secret</p>
                          <p className="text-slate-600 text-sm">{rec.funFact}</p>
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-100">
                      <button
                        onClick={markEaten}
                        disabled={saved}
                        className={`flex items-center gap-2 px-7 py-4 rounded-2xl font-black transition-all ${
                          saved
                            ? 'bg-slate-100 text-slate-400'
                            : 'btn-primary'
                        }`}
                      >
                        {saved ? <><CheckCircle2 size={20} /> Logged!</> : <><Zap size={20} /> Mark as Eaten</>}
                      </button>

                      {!showMap && (
                        <button
                          onClick={() => setShowMap(true)}
                          className="flex items-center gap-2 px-7 py-4 bg-white border-2 border-slate-200 rounded-2xl font-black text-slate-700 hover:border-emerald-400 hover:text-emerald-600 transition-all"
                        >
                          <MapIcon size={20} /> Find Nearby
                        </button>
                      )}
                      
                      <div className="flex items-center gap-1.5 ml-auto text-xs text-slate-400">
                        <MapPin size={14} /> Locally Verified
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map */}
                {showMap && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card-premium p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-black text-slate-800 text-xl">Nearby Healthy Spots</h4>
                        <p className="text-slate-400 text-sm">For {rec.healthyAlternative}</p>
                      </div>
                      <button onClick={() => setShowMap(false)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">✕</button>
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-slate-100">
                      <MapService />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
