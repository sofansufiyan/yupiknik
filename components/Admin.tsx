
import React, { useState, useEffect } from 'react';
import { Trip, SiteConfig, Category, Testimonial, GalleryImage } from '../types';
import { storageService } from '../services/storageService';

const Admin: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [config, setConfig] = useState<SiteConfig>(storageService.getConfig());
  
  const [editingTrip, setEditingTrip] = useState<Partial<Trip> | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newGalleryCaption, setNewGalleryCaption] = useState('');
  
  const [activeTab, setActiveTab] = useState<'trips' | 'testimonials' | 'gallery' | 'settings'>('trips');

  // Password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  useEffect(() => {
    setTrips(storageService.getTrips());
    setTestimonials(storageService.getTestimonials());
    setGallery(storageService.getGallery());
  }, []);

  // Trip Handlers
  const handleSaveTrip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTrip) return;
    const updated = editingTrip.id 
      ? trips.map(t => t.id === editingTrip.id ? (editingTrip as Trip) : t)
      : [...trips, { ...editingTrip, id: Date.now().toString(), rating: 5.0, date: editingTrip.date || 'Soon' } as Trip];
    setTrips(updated);
    storageService.saveTrips(updated);
    setEditingTrip(null);
  };

  const handleDeleteTrip = (id: string) => {
    if (confirm('Hapus trip ini?')) {
      const updated = trips.filter(t => t.id !== id);
      setTrips(updated);
      storageService.saveTrips(updated);
    }
  };

  // Testimonial Handlers
  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial) return;
    const updated = editingTestimonial.id
      ? testimonials.map(t => t.id === editingTestimonial.id ? (editingTestimonial as Testimonial) : t)
      : [...testimonials, { ...editingTestimonial, id: Date.now().toString() } as Testimonial];
    setTestimonials(updated);
    storageService.saveTestimonials(updated);
    setEditingTestimonial(null);
  };

  const handleDeleteTestimonial = (id: string) => {
    const updated = testimonials.filter(t => t.id !== id);
    setTestimonials(updated);
    storageService.saveTestimonials(updated);
  };

  // Gallery Handlers
  const handleAddGallery = (e: React.FormEvent) => {
    e.preventDefault();
    const newImg = { id: Date.now().toString(), url: newGalleryUrl, caption: newGalleryCaption };
    const updated = [...gallery, newImg];
    setGallery(updated);
    storageService.saveGallery(updated);
    setNewGalleryUrl('');
    setNewGalleryCaption('');
  };

  const handleDeleteGallery = (id: string) => {
    const updated = gallery.filter(g => g.id !== id);
    setGallery(updated);
    storageService.saveGallery(updated);
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    storageService.saveConfig(config);
    alert('Pengaturan visual berhasil disimpan!');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    const storedPassword = storageService.getAdminPassword();

    if (currentPassword !== storedPassword) {
      setPasswordStatus({ type: 'error', message: 'Password saat ini salah.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'error', message: 'Konfirmasi password tidak cocok.' });
      return;
    }

    if (newPassword.length < 4) {
      setPasswordStatus({ type: 'error', message: 'Password minimal 4 karakter.' });
      return;
    }

    storageService.saveAdminPassword(newPassword);
    setPasswordStatus({ type: 'success', message: 'Password berhasil diperbarui!' });
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">YU<span className="text-emerald-600">PIKNIK</span> CONTROL</h1>
            <p className="text-slate-400 font-bold text-xs tracking-widest uppercase">Pusat Manajemen Konten Travel</p>
          </div>
          <button onClick={onExit} className="bg-slate-900 hover:bg-red-600 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">Logout Admin</button>
        </header>

        <div className="flex flex-wrap p-1.5 bg-slate-200/50 rounded-2xl w-fit mb-12 gap-1 overflow-x-auto">
          {['trips', 'testimonials', 'gallery', 'settings'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* TRIPS TAB */}
        {activeTab === 'trips' && (
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 bg-white p-8 rounded-[3rem] shadow-xl h-fit border border-slate-100">
              <h2 className="text-xl font-black mb-8 uppercase text-slate-900">{editingTrip?.id ? 'Edit Destinasi' : 'Tambah Destinasi'}</h2>
              <form onSubmit={handleSaveTrip} className="space-y-4">
                <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Judul Trip" value={editingTrip?.title || ''} onChange={e => setEditingTrip({...editingTrip, title: e.target.value})} required />
                <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Lokasi (e.g. Bali)" value={editingTrip?.location || ''} onChange={e => setEditingTrip({...editingTrip, location: e.target.value})} required />
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Harga" value={editingTrip?.price || ''} onChange={e => setEditingTrip({...editingTrip, price: Number(e.target.value)})} required />
                  <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Durasi (e.g. 3D2N)" value={editingTrip?.duration || ''} onChange={e => setEditingTrip({...editingTrip, duration: e.target.value})} />
                </div>
                <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Image URL" value={editingTrip?.image || ''} onChange={e => setEditingTrip({...editingTrip, image: e.target.value})} required />
                <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Tanggal (e.g. 12-14 Des)" value={editingTrip?.date || ''} onChange={e => setEditingTrip({...editingTrip, date: e.target.value})} />
                <select className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" value={editingTrip?.category || Category.BEACH} onChange={e => setEditingTrip({...editingTrip, category: e.target.value as any})}>
                   {Object.values(Category).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <textarea className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm h-32" placeholder="Deskripsi Singkat" value={editingTrip?.description || ''} onChange={e => setEditingTrip({...editingTrip, description: e.target.value})} />
                <div className="flex gap-2">
                  <button type="submit" className="flex-grow bg-emerald-600 text-white p-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg shadow-emerald-500/20">Simpan Trip</button>
                  {editingTrip && <button type="button" onClick={() => setEditingTrip(null)} className="bg-slate-100 text-slate-500 px-6 rounded-2xl font-bold">Batal</button>}
                </div>
              </form>
            </div>
            <div className="lg:col-span-8 space-y-4">
               {trips.map(t => (
                 <div key={t.id} className="bg-white p-5 rounded-3xl flex items-center justify-between shadow-sm border border-slate-100 group">
                   <div className="flex items-center gap-6">
                      <img src={t.image} className="w-20 h-20 rounded-2xl object-cover shadow-inner" />
                      <div>
                        <h4 className="font-black uppercase text-slate-800 tracking-tighter text-lg">{t.title}</h4>
                        <p className="text-emerald-600 font-black text-xs">Rp {t.price.toLocaleString('id-ID')}</p>
                      </div>
                   </div>
                   <div className="flex gap-3">
                      <button onClick={() => setEditingTrip(t)} className="bg-slate-50 hover:bg-emerald-50 text-emerald-600 px-5 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all">Edit</button>
                      <button onClick={() => handleDeleteTrip(t.id)} className="bg-slate-50 hover:bg-red-50 text-red-500 px-5 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all">Hapus</button>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {activeTab === 'testimonials' && (
          <div className="grid lg:grid-cols-12 gap-10">
             <div className="lg:col-span-4 bg-white p-8 rounded-[3rem] shadow-xl h-fit border border-slate-100">
                <h2 className="text-xl font-black mb-8 uppercase">Kelola Testimoni</h2>
                <form onSubmit={handleSaveTestimonial} className="space-y-4">
                  <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Nama Traveler" value={editingTestimonial?.name || ''} onChange={e => setEditingTestimonial({...editingTestimonial, name: e.target.value})} required />
                  <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Role/Pekerjaan" value={editingTestimonial?.role || ''} onChange={e => setEditingTestimonial({...editingTestimonial, role: e.target.value})} />
                  <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Avatar URL" value={editingTestimonial?.avatar || ''} onChange={e => setEditingTestimonial({...editingTestimonial, avatar: e.target.value})} />
                  <textarea className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm h-32" placeholder="Isi Testimoni" value={editingTestimonial?.content || ''} onChange={e => setEditingTestimonial({...editingTestimonial, content: e.target.value})} required />
                  <button type="submit" className="w-full bg-emerald-600 text-white p-5 rounded-2xl font-black uppercase text-xs">Simpan Testimoni</button>
                </form>
             </div>
             <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
                {testimonials.map(t => (
                  <div key={t.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <img src={t.avatar} className="w-12 h-12 rounded-full object-cover" />
                        <div>
                          <h4 className="font-black text-slate-800">{t.name}</h4>
                          <p className="text-slate-400 text-[10px] font-bold uppercase">{t.role}</p>
                        </div>
                      </div>
                      <p className="text-slate-500 text-sm font-medium italic mb-6">"{t.content}"</p>
                    </div>
                    <div className="flex gap-2">
                       <button onClick={() => setEditingTestimonial(t)} className="flex-grow bg-slate-50 text-emerald-600 py-3 rounded-xl font-black text-[10px] uppercase">Edit</button>
                       <button onClick={() => handleDeleteTestimonial(t.id)} className="flex-grow bg-slate-50 text-red-500 py-3 rounded-xl font-black text-[10px] uppercase">Hapus</button>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === 'gallery' && (
          <div className="space-y-10">
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 max-w-2xl mx-auto">
              <h2 className="text-xl font-black mb-8 uppercase text-center">Tambah Foto Galeri</h2>
              <form onSubmit={handleAddGallery} className="space-y-4">
                <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="URL Foto (Unsplash/Direct)" value={newGalleryUrl} onChange={e => setNewGalleryUrl(e.target.value)} required />
                <input className="w-full p-4 bg-slate-50 rounded-2xl outline-none font-bold text-sm" placeholder="Caption Singkat" value={newGalleryCaption} onChange={e => setNewGalleryCaption(e.target.value)} />
                <button type="submit" className="w-full bg-emerald-600 text-white p-5 rounded-2xl font-black uppercase text-xs">Tambahkan ke Galeri</button>
              </form>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
               {gallery.map(g => (
                 <div key={g.id} className="relative group aspect-square rounded-[2rem] overflow-hidden shadow-lg">
                    <img src={g.url} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center p-4">
                      <p className="text-white text-[10px] font-black uppercase text-center mb-4">{g.caption}</p>
                      <button onClick={() => handleDeleteGallery(g.id)} className="bg-red-500 text-white px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest">Hapus</button>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-slate-100">
              <h2 className="text-2xl font-black mb-10 uppercase tracking-tighter text-center">Identitas & Branding</h2>
              <form onSubmit={handleSaveConfig} className="space-y-8">
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-[0.2em] ml-2">Main Headline</label>
                  <input className="w-full p-5 bg-slate-50 rounded-3xl font-black text-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all" value={config.heroTitle} onChange={e => setConfig({...config, heroTitle: e.target.value})} />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-[0.2em] ml-2">Hero Description</label>
                  <textarea className="w-full p-5 bg-slate-50 rounded-3xl h-36 font-medium outline-none focus:ring-2 focus:ring-emerald-500 transition-all" value={config.heroSubtitle} onChange={e => setConfig({...config, heroSubtitle: e.target.value})} />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-[0.2em] ml-2">Hero Image URL</label>
                  <input className="w-full p-5 bg-slate-50 rounded-3xl font-medium outline-none focus:ring-2 focus:ring-emerald-500 transition-all" value={config.heroImage} onChange={e => setConfig({...config, heroImage: e.target.value})} />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-[0.2em] ml-2">WhatsApp Admin (Format: 62812...)</label>
                  <input className="w-full p-5 bg-slate-50 rounded-3xl font-black text-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all" value={config.waNumber} onChange={e => setConfig({...config, waNumber: e.target.value})} />
                </div>
                <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-3xl font-black text-lg shadow-2xl active:scale-95 transition-all">Simpan Konfigurasi</button>
              </form>
            </div>

            <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-slate-100 h-fit">
              <h2 className="text-2xl font-black mb-10 uppercase tracking-tighter text-center">Keamanan Akun</h2>
              <form onSubmit={handleChangePassword} className="space-y-6">
                {passwordStatus && (
                  <div className={`p-4 rounded-2xl text-xs font-bold text-center border ${passwordStatus.type === 'success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                    {passwordStatus.message}
                  </div>
                )}
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-[0.2em] ml-2">Password Saat Ini</label>
                  <input 
                    type="password"
                    className="w-full p-5 bg-slate-50 rounded-3xl font-medium outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    value={currentPassword}
                    onChange={e => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-[0.2em] ml-2">Password Baru</label>
                  <input 
                    type="password"
                    className="w-full p-5 bg-slate-50 rounded-3xl font-medium outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-[0.2em] ml-2">Konfirmasi Password Baru</label>
                  <input 
                    type="password"
                    className="w-full p-5 bg-slate-50 rounded-3xl font-medium outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                  />
                </div>
                <button type="submit" className="w-full bg-emerald-600 text-white py-6 rounded-3xl font-black text-lg shadow-xl shadow-emerald-500/20 active:scale-95 transition-all">Ganti Password</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
