
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TripCard from './components/TripCard';
import AIChat from './components/AIChat';
import Admin from './components/Admin';
import Login from './components/Login';
import TripDetailModal from './components/TripDetailModal';
import { Trip, SiteConfig, Category, Testimonial, GalleryImage } from './types';
import { storageService } from './services/storageService';

const App: React.FC = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [config, setConfig] = useState<SiteConfig>(storageService.getConfig());
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  
  useEffect(() => {
    setTrips(storageService.getTrips());
    setConfig(storageService.getConfig());
    setTestimonials(storageService.getTestimonials());
    setGallery(storageService.getGallery());
  }, [isAdminMode]);

  const filteredTrips = trips.filter(trip => {
    const matchesCategory = activeCategory === 'All' || trip.category === activeCategory;
    const matchesSearch = trip.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          trip.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdminMode(false);
  };

  const scrollToTrips = () => {
    document.getElementById('trips-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isAdminMode) {
    if (!isLoggedIn) {
      return <Login onLogin={() => setIsLoggedIn(true)} onCancel={() => setIsAdminMode(false)} />;
    }
    return <Admin onExit={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-emerald-500/30 selection:text-emerald-900">
      <Navbar onJoinClick={scrollToTrips} />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={config.heroImage} className="w-full h-full object-cover scale-105" alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-slate-900/10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-10 animate-in slide-in-from-left-4 duration-500">
              <span className="w-16 h-0.5 bg-emerald-500"></span>
              <span className="text-emerald-400 text-sm font-black uppercase tracking-[0.4em]">Premium Open Trips</span>
            </div>
            <h1 className="text-7xl md:text-[9rem] font-black text-white mb-10 leading-[0.85] tracking-tighter animate-in slide-in-from-left-6 duration-700 whitespace-pre-line uppercase">
              {config.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-white/70 mb-14 max-w-xl leading-relaxed font-medium animate-in slide-in-from-left-8 duration-1000">
              {config.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button 
                onClick={scrollToTrips}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-12 py-6 rounded-[2rem] font-black text-xl transition-all shadow-2xl active:scale-95"
              >
                Cari Destinasi
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How to Join Section */}
      <section className="py-40 container mx-auto px-6">
        <div className="text-center mb-24">
           <h3 className="text-emerald-600 font-black text-xs uppercase tracking-[0.5em] mb-4">Langkah Mudah</h3>
           <h2 className="text-5xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter">CARA <span className="italic text-emerald-500">BERGABUNG.</span></h2>
        </div>
        <div className="grid md:grid-cols-4 gap-12">
          {[
            { step: '01', title: 'PILIH TRIP', desc: 'Cari destinasi impianmu dari daftar paket pilihan kami.' },
            { step: '02', title: 'KONSULTASI', desc: 'Chat admin via WhatsApp untuk tanya detail & ketersediaan.' },
            { step: '03', title: 'PEMBAYARAN', desc: 'Lakukan pembayaran aman via transfer untuk amankan seat.' },
            { step: '04', title: 'GO PIKNIK!', desc: 'Dapatkan invoice & siap berangkat bersenang-senang!' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:-translate-y-2 transition-transform">
               <span className="text-5xl font-black text-emerald-100 mb-6 block leading-none">{item.step}</span>
               <h4 className="text-xl font-black text-slate-900 mb-4 tracking-tighter uppercase">{item.title}</h4>
               <p className="text-slate-400 font-medium text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Content Section */}
      <main id="trips-section" className="container mx-auto px-6 py-40">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <div className="max-w-2xl">
            <h2 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-tight uppercase">
              DESTINASI <span className="text-emerald-500 italic">PILIHAN.</span>
            </h2>
            <div className="relative max-w-md">
               <input 
                type="text"
                placeholder="Cari kota atau destinasi..."
                className="w-full bg-white border-2 border-slate-100 p-5 rounded-2xl outline-none focus:border-emerald-500 font-bold transition-all pl-14 shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
               />
               <svg className="w-6 h-6 absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            {['All', ...Object.values(Category)].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-10 py-4 rounded-2xl font-black transition-all text-xs uppercase tracking-[0.2em] border-2 ${activeCategory === cat ? 'bg-emerald-600 text-white border-emerald-600 shadow-xl' : 'bg-white text-slate-400 border-slate-100 hover:text-emerald-500'}`}
              >
                {cat === 'All' ? 'Semua' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {filteredTrips.map((trip) => (
            <div key={trip.id} onClick={() => setSelectedTrip(trip)} className="cursor-pointer">
              <TripCard trip={trip} />
            </div>
          ))}
        </div>
      </main>

      {/* Gallery Section */}
      <section className="bg-slate-900 py-40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
             <h3 className="text-emerald-500 font-black text-xs uppercase tracking-[0.5em] mb-4">Visual Journey</h3>
             <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">MOMEN <span className="italic text-emerald-500">TERBAIK.</span></h2>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-4 gap-8 space-y-8">
            {gallery.map((img) => (
              <div key={img.id} className="relative group overflow-hidden rounded-[2.5rem] break-inside-avoid">
                <img src={img.url} alt={img.caption} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000" />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                  <span className="text-white font-black text-xs uppercase tracking-widest">{img.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-40">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
             <h3 className="text-emerald-600 font-black text-xs uppercase tracking-[0.5em] mb-4">Testimoni</h3>
             <h2 className="text-5xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter">APA KATA <span className="italic text-emerald-500">MEREKA?</span></h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-slate-50 relative">
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center text-white text-4xl font-black shadow-lg">“</div>
                <p className="text-slate-500 font-medium text-lg leading-relaxed mb-10 italic">"{t.content}"</p>
                <div className="flex items-center gap-5">
                  <img src={t.avatar} className="w-14 h-14 rounded-full object-cover shadow-md" alt={t.name} />
                  <div>
                    <h4 className="font-black text-slate-900">{t.name}</h4>
                    <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-32 pb-12">
        <div className="container mx-auto px-6">
           <div className="flex flex-col md:flex-row justify-between items-center gap-12 border-b border-white/5 pb-20 mb-20">
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-black tracking-tighter uppercase mb-2">YU<span className="text-emerald-500">PIKNIK</span></h2>
                <p className="text-slate-500 font-medium">Sahabat perjalanan terbaik untuk jiwa yang petualang.</p>
              </div>
              <div className="flex gap-8">
                 <button onClick={() => setIsAdminMode(true)} className="text-emerald-500 font-black text-xs uppercase tracking-widest hover:text-white transition-all">Admin Access</button>
              </div>
           </div>
           <p className="text-center text-slate-700 font-black text-[10px] uppercase tracking-[0.5em]">© 2024 YUPIKNIK TRAVEL INDONESIA</p>
        </div>
      </footer>

      {selectedTrip && (
        <TripDetailModal 
          trip={selectedTrip} 
          config={config} 
          onClose={() => setSelectedTrip(null)} 
        />
      )}
      <AIChat />
    </div>
  );
};

export default App;
