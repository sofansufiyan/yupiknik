
import React from 'react';
import { Trip, SiteConfig } from '../types';

interface TripDetailModalProps {
  trip: Trip;
  config: SiteConfig;
  onClose: () => void;
}

const TripDetailModal: React.FC<TripDetailModalProps> = ({ trip, config, onClose }) => {
  const waMessage = encodeURIComponent(`Halo YUPIKNIK! Saya ingin tanya lebih detail tentang trip ${trip.title}.`);
  const waLink = `https://wa.me/${config.waNumber}?text=${waMessage}`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-5xl bg-white rounded-[3rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-500 h-[90vh] flex flex-col md:flex-row">
        
        {/* Left: Image & Quick Info */}
        <div className="md:w-1/2 h-64 md:h-full relative">
          <img src={trip.image} className="w-full h-full object-cover" alt={trip.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
          <button onClick={onClose} className="absolute top-6 left-6 bg-white/20 hover:bg-white/40 backdrop-blur-xl text-white p-3 rounded-2xl transition-all">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          
          <div className="absolute bottom-10 left-10 right-10">
            <span className="bg-emerald-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">{trip.category}</span>
            <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">{trip.title}</h2>
            <div className="flex items-center gap-4 text-white/80 font-bold text-sm">
              <span className="flex items-center gap-1.5"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>{trip.location}</span>
              <span className="flex items-center gap-1.5"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" /></svg>{trip.duration}</span>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
          <div className="mb-10">
            <h3 className="text-[10px] font-black uppercase text-emerald-600 tracking-[0.3em] mb-4">Tentang Perjalanan</h3>
            <p className="text-slate-500 leading-relaxed font-medium">{trip.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-10">
            <div>
              <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-4">Mulai Perjalanan</h3>
              <p className="text-slate-900 font-black text-lg">{trip.date}</p>
            </div>
            <div>
              <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-4">Investasi Liburan</h3>
              <p className="text-emerald-600 font-black text-2xl">Rp {trip.price.toLocaleString('id-ID')}</p>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-6">Fasilitas Termasuk</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {['Transportasi AC', 'Hotel / Resort', 'Makan 3x Sehari', 'Tiket Masuk Wisata', 'Tour Guide Lokal', 'Dokumentasi Pro'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-slate-700 font-bold text-sm bg-slate-50 p-3 rounded-xl">
                  <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <a href={waLink} target="_blank" className="flex-grow bg-emerald-600 text-white text-center py-5 rounded-2xl font-black text-xl shadow-xl shadow-emerald-600/20 active:scale-95 transition-all">
              Pesan Sekarang
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetailModal;
