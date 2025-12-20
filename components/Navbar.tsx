
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onJoinClick?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onJoinClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'glass py-3 shadow-md' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-3 hover:rotate-0 transition-transform cursor-pointer">
            <span className="text-white font-black text-2xl">Y</span>
          </div>
          <span className={`text-2xl font-black tracking-tighter ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            YU<span className="text-emerald-500">PIKNIK</span>
          </span>
        </div>
        
        <div className={`hidden lg:flex gap-10 font-semibold text-sm uppercase tracking-widest ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}>
          <a href="#" className="hover:text-emerald-500 transition-colors">Destinasi</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Paket Trip</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Testimoni</a>
          <a href="#" className="hover:text-emerald-500 transition-colors">Kontak</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onJoinClick}
            className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest shadow-lg hover:shadow-emerald-500/40 active:scale-95 transition-all"
          >
            Join Trip
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
