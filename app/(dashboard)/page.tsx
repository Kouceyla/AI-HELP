import Link from "next/link";
import { 
  Languages, 
  Mic, 
  FileSearch, 
  FileText, 
  ArrowRight,
  Zap
} from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";

export default function DashboardPage() {
  const modules = [
    { 
      name: "Translation", 
      icon: Languages, 
      desc: "Traduisez vos documents instantanément dans +50 langues.",
      href: "/translation",
      color: "text-blue-600 bg-blue-50"
    },
    { 
      name: "Transcription", 
      icon: Mic, 
      desc: "Convertissez vos réunions audio en texte structuré.", 
      href: "/transcription",
      color: "text-green-600 bg-green-50"
    },
    { 
      name: "CV Parsing", 
      icon: FileSearch, 
      desc: "Analysez et triez des centaines de CV automatiquement.", 
      href: "/cv-parser",
      color: "text-purple-600 bg-purple-50"
    },
    { 
      name: "Smart Summary", 
      icon: FileText, 
      desc: "Obtenez l'essentiel de vos rapports PDF en 1 clic.", 
      href: "/summary",
      color: "text-orange-600 bg-orange-50"
    },
  ];

  return (
    <div className="space-y-8">
      {/* 1. Header Section */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h2>
          <p className="text-gray-500 mt-2">Bienvenue sur AI Help. Quel outil souhaitez-vous utiliser ?</p>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-gray-500 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
          <Zap size={16} className="text-yellow-500 fill-yellow-500" />
          <span>Credits restants: 450</span>
        </div>
      </div>

      {/* 2. Modules Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {modules.map((module) => (
          <Link key={module.name} href={module.href}>
            <Card hoverEffect className="h-full">
              <CardHeader>
                <div className={`w-12 h-12 ${module.color} rounded-lg flex items-center justify-center mb-2`}>
                  <module.icon size={24} />
                </div>
                <h3 className="font-bold text-lg">{module.name}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 mb-4">{module.desc}</p>
                <div className="flex items-center text-sm font-medium text-blue-600 group">
                  Ouvrir
                  <ArrowRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* 3. Recent Activity Section (Example) */}
      <div className="mt-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Activité Récente</h3>
        <Card>
           <div className="p-0 divide-y divide-gray-100">
             {[1, 2, 3].map((i) => (
               <div key={i} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                 <div className="flex items-center gap-4">
                   <div className="bg-blue-100 p-2 rounded-md"><FileText size={18} className="text-blue-600"/></div>
                   <div>
                     <p className="font-medium text-sm text-gray-900">Rapport_Financier_2024.pdf</p>
                     <p className="text-xs text-gray-500">Traduction • Il y a 2 heures</p>
                   </div>
                 </div>
                 <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">Terminé</span>
               </div>
             ))}
           </div>
        </Card>
      </div>
    </div>
  );
}