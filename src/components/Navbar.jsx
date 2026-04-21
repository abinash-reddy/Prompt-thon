import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Utensils, LayoutDashboard, House, UserCircle } from 'lucide-react';

const NAV = [
  { name: 'Home', path: '/', icon: House },
  { name: 'Recommend', path: '/recommend', icon: Utensils },
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
];

const Navbar = ({ profile, user }) => {
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-50 glass">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-md shadow-emerald-300 group-hover:scale-105 transition-transform">
            <Utensils size={18} strokeWidth={2.5} />
          </div>
          <span className="font-outfit font-black text-xl tracking-tight text-slate-900">
            Crave<span className="text-emerald-500">Telangana</span>
          </span>
        </Link>

        {/* Links — show only when profile exists */}
        {profile && (
          <div className="hidden md:flex items-center gap-1">
            {NAV.map(({ name, path, icon: Icon }) => {
              const active = pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    active
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={16} strokeWidth={active ? 2.5 : 2} />
                  {name}
                </Link>
              );
            })}
          </div>
        )}

        {/* User area */}
        <div className="flex items-center gap-3">
          {profile ? (
            <Link
              to="/dashboard"
              className="flex items-center gap-2.5 px-3 py-1.5 bg-white border border-slate-200 rounded-xl hover:border-emerald-300 transition-all shadow-sm"
            >
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-slate-100">
                {user?.photoURL
                  ? <img src={user.photoURL} alt={profile.name} className="w-full h-full object-cover" />
                  : <UserCircle size={32} className="text-slate-300" />
                }
              </div>
              <div>
                <p className="text-xs font-black text-slate-800 leading-none truncate max-w-[80px]">{profile.name}</p>
                <p className="text-[10px] font-black text-emerald-500 uppercase tracking-tighter">Verified</p>
              </div>
            </Link>
          ) : (
            <Link to="/onboarding" className="btn-primary py-2.5 px-6 text-sm font-black">
              Get Started
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
