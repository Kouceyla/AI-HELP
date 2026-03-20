"use client";

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        // Succès -> On redirige vers le login
        router.push('/login?success=AccountCreated');
      } else {
        const data = await res.json();
        setError(data.message || "Une erreur est survenue.");
      }
    } catch (err) {
      setError("Erreur de connexion au serveur.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Commencer l'essai 🚀</h2>
        <p className="text-gray-500">Créez votre compte pour explorer tous les modules IA.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 mt-6">
        
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg">
            {error}
          </div>
        )}

        <div className="grid gap-2">
          <label className="text-sm font-medium">Nom complet</label>
          <div className="relative">
            <User className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input 
              type="text" 
              required
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
              placeholder="John Doe" 
              className="w-full pl-10 px-3 py-2 border rounded-lg focus:ring-blue-500 outline-none" 
            />
          </div>
        </div>

        <div className="grid gap-2">
          <label className="text-sm font-medium">Email professionnel</label>
          <div className="relative">
            <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input 
              type="email" 
              required
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              placeholder="nom@entreprise.com" 
              className="w-full pl-10 px-3 py-2 border rounded-lg focus:ring-blue-500 outline-none" 
            />
          </div>
        </div>
        
        <div className="grid gap-2">
          <label className="text-sm font-medium">Mot de passe</label>
          <div className="relative">
            <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input 
              type="password" 
              required
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              className="w-full pl-10 px-3 py-2 border rounded-lg focus:ring-blue-500 outline-none" 
            />
          </div>
          <p className="text-xs text-gray-500">Au moins 8 caractères.</p>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-[#0057FF] text-white font-bold py-2.5 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
        >
          {loading ? <Loader2 className="animate-spin" /> : <>Créer mon compte <ArrowRight size={18} /></>}
        </button>
      </form>

      <p className="px-8 text-center text-sm text-gray-500 mt-6">
        Déjà un compte ?{' '}
        <Link href="/login" className="underline underline-offset-4 hover:text-blue-600 font-semibold">
          Se connecter
        </Link>
      </p>
    </>
  );
}