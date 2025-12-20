
import React from 'react';
import { Trip } from '../types';
import { storageService } from '../services/storageService';

interface TripCardProps {
  trip: Trip;
}

const TripCard: React.FC<TripCardProps> = ({ trip }) => {
  const config = storageService.getConfig();
  const waNumber = config.waNumber;
  const waMessage = encodeURIComponent(`Halo YUPIKNIK! Saya tertarik untuk memesan paket Open Trip: ${trip.title} (${trip.location}) pada tanggal ${trip.date}. Mohon info detailnya.`);
  const waLink = `https://wa.me/${waNumber}?text=${waMessage}`;

  return (
    <div className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 border border-slate-100 flex flex-col h-full relative">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={trip.image} 
          alt={trip.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <div className="absolute top-5 left-5 flex flex-col gap-2">
          <span className="bg-emerald-500/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-widest shadow-lg">
            {trip.category}
          </span>
        </div>
        
        <div className="absolute top-5 right-5">
          <div className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-xl">
            <svg className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-xs font-bold text-slate-800">{trip.rating || 5.0}</span>
          </div>
        </div>
      </div>
      
      <div className="p-7 flex flex-col flex-grow bg-white">
        <div className="flex items-center gap-1.5 text-emerald-600 text-[11px] font-bold uppercase tracking-wider mb-2">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          {trip.location}
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors leading-tight uppercase">
          {trip.title}
        </h3>
        <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed font-medium">
          {trip.description}
        </p>
        
        <div className="mt-auto pt-6 border-t border-slate-50 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1">Mulai dari</p>
              <div className="flex items-baseline gap-1">
                <span className="text-emerald-600 font-black text-xl">
                  Rp {trip.price.toLocaleString('id-ID')}
                </span>
                <span className="text-slate-400 text-[10px] font-bold uppercase">/pax</span>
              </div>
            </div>
            <div className="text-right">
              <span className="block text-slate-900 font-bold text-xs">{trip.duration}</span>
              <span className="block text-slate-400 text-[10px]">{trip.date}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-2xl text-xs font-bold transition-all active:scale-95 border border-slate-200">
              Detail Trip
            </button>
            <a 
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/20 active:scale-95"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Pesan Sekarang
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripCard;
