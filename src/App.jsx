import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Onboarding from './pages/Onboarding';
import Recommendations from './pages/Recommendations';
import Dashboard from './pages/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      
      // Sync profile from localStorage or Firebase
      const savedProfile = localStorage.getItem('crave_profile');
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      } else if (firebaseUser) {
        // Basic profile if nothing saved
        const defaultProfile = { name: firebaseUser.displayName, preference: 'Veg' };
        setProfile(defaultProfile);
        localStorage.setItem('crave_profile', JSON.stringify(defaultProfile));
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-telangana-green"></div>
          <p className="text-slate-400 font-medium text-sm animate-pulse">Entering the kitchen...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col font-inter">
        <Navbar profile={profile} user={user} />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Landing profile={profile} user={user} />} />
            <Route 
              path="/onboarding" 
              element={<Onboarding setProfile={setProfile} user={user} />} 
            />
            <Route 
              path="/recommend" 
              element={(user && profile) ? <Recommendations profile={profile} /> : <Navigate to="/onboarding" />} 
            />
            <Route 
              path="/dashboard" 
              element={(user && profile) ? <Dashboard profile={profile} /> : <Navigate to="/onboarding" />} 
            />
          </Routes>
        </main>
        <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-100 mt-12 bg-white">
          <div className="flex justify-center gap-4 mb-4 grayscale opacity-50">
            <span className="font-bold">Crave<span className="text-telangana-orange">Telangana</span></span>
          </div>
          © 2026 CraveTelangana • Smart Food Decisions for a Healthier You
        </footer>
      </div>
    </Router>
  );
}

export default App;
