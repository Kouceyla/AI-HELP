"use client";

import Link from 'next/link';
import { useState } from 'react';
import { signIn } from 'next-auth/react'; // Client NextAuth
import { useRouter } from 'next/navigation';
import { Mail, Lock, Loader2, Chrome } from 'lucide-react';
import { Card } from '@/components/ui/Card';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Connexion via NextAuth
    const result = await signIn('credentials', {
      redirect: false,
      email: form.email,
      password: form.password,
    });

    if (result?.error) {
      alert("Identifiants invalides (Essayez admin@aihelp.com / admin123)");
      setLoading(false);
    } else {
      router.push('/'); // Redirection Dashboard après succès
    }
  };

  return (
    <>
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Bon retour 👋</h2>
        <p className="text-gray-500">Entrez vos coordonnées pour accéder à votre espace.</p>
      </div>

      <div className="grid gap-6">
        {/* Formulaire Email/Pass */}
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium" htmlFor="email">Email professionnel</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  placeholder="nom@entreprise.com"
                  className="w-full pl-10 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={form.email}
                  onChange={(e) => setForm({...form, email: e.target.value})}
                  required
                />
              </div>
            </div>
            
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium" htmlFor="password">Mot de passe</label>
                <Link href="#" className="text-sm font-medium text-blue-600 hover:underline">
                  Oublié ?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  className="w-full pl-10 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  value={form.password}
                  onChange={(e) => setForm({...form, password: e.target.value})}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0057FF] text-white font-bold py-2.5 rounded-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="animate-spin w-4 h-4" />}
              Se connecter
            </button>
          </div>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-gray-50 lg:bg-white px-2 text-gray-500">Ou continuer avec</span></div>
        </div>

        {/* Bouton SSO Google */}
        <button 
          onClick={() => signIn('google')}
          className="w-full bg-white border border-gray-200 text-gray-900 font-medium py-2.5 rounded-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-3"
        >
          {/* Icône Google simplifiée (tu peux mettre un SVG plus complet) */}
          <Chrome className="w-5 h-5 text-gray-900" /> 
          Google Workspace
        </button>

        <p className="px-8 text-center text-sm text-gray-500">
          Pas encore de compte ?{' '}
          <Link href="/signup" className="underline underline-offset-4 hover:text-blue-600 font-semibold">
            Créer un compte
          </Link>
        </p>
      </div>
    </>
  );
}