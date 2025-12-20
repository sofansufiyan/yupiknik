
import React, { useState } from 'react';
import { storageService } from '../services/storageService';

interface LoginProps {
  onLogin: () => void;
  onCancel: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const storedPassword = storageService.getAdminPassword();
    
    // Simple mock authentication using dynamic password
    if (username === 'admin' && password === storedPassword) {
      onLogin();
    } else {
      setError('Username atau password salah.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-xl"></div>
      
      <div className="relative w-full max-w-md bg-white rounded-[3rem] p-10 shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg transform -rotate-6">
            <span className="text-white font-black text-3xl">Y</span>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Admin Login</h2>
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-2">Akses Terbatas YUPIKNIK</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold text-center border border-red-100">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest ml-1">Username</label>
            <input 
              type="text"
              className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 font-bold transition-all outline-none"
              placeholder="admin"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest ml-1">Password</label>
            <input 
              type="password"
              className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 font-bold transition-all outline-none"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <button 
              type="submit" 
              className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-emerald-600/20 hover:bg-emerald-500 transition-all active:scale-95"
            >
              Masuk Sekarang
            </button>
            <button 
              type="button" 
              onClick={onCancel}
              className="w-full bg-slate-100 text-slate-500 py-4 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-all active:scale-95"
            >
              Batal
            </button>
          </div>
        </form>

        <p className="text-center text-slate-300 text-[9px] font-bold uppercase tracking-[0.3em] mt-10">
          © 2024 YUPIKNIK SECURE ACCESS
        </p>
      </div>
    </div>
  );
};

export default Login;
