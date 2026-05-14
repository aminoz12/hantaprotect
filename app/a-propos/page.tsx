import type { Metadata } from 'next';
import Image from 'next/image';
import { ShieldCheck, Heart, Award } from 'lucide-react';
import TrustBadges from '@/components/TrustBadges';

export const metadata: Metadata = {
  title: "À Propos | HantaShield",
  description: "Découvrez HantaShield, votre allié pour une protection respiratoire haut de gamme. Notre engagement : votre sécurité sans compromis.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-primary/5 py-20 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight sm:text-5xl">
          Votre Sécurité, Notre Mission
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
          Chez HantaShield, nous concevons la protection comme un bouclier actif. Nos masques de haute précision garantissent la santé de tous, en milieu médical comme au quotidien.
        </p>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">L'Engagement HantaShield</h2>
            <div className="prose prose-blue prose-lg text-gray-500">
              <p>
                Né d'une volonté d'offrir une défense respiratoire de niveau expert, HantaShield s'impose comme la référence en matière de protection certifiée et de transparence totale.
              </p>
              <p>
                HantaShield est spécialisé dans la distribution de masques chirurgicaux Type IIR et FFP2 à haute performance. Chaque produit de notre gamme HantaShield est conçu pour offrir une barrière maximale, conforme aux normes européennes EN 14683 et EN 149. Grâce à notre logistique basée en France, nous assurons une disponibilité immédiate et une expédition sous 24h pour protéger ceux qui comptent le plus.
              </p>
            </div>
          </div>
          <div className="mt-10 lg:mt-0 relative h-96 rounded-2xl overflow-hidden shadow-xl">
            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
               <span className="text-gray-400 font-medium">Image: Équipe ou Laboratoire</span>
            </div>
            {/* Fallback for when we add real image */}
            {/* <Image src="/about-us.jpg" alt="Équipe HantaShield" fill className="object-cover" /> */}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Nos Valeurs</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Qualité Intransigeante</h3>
              <p className="text-gray-500">
                Tous nos produits sont testés et certifiés CE, garantissant un niveau de filtration optimal pour votre sécurité.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Confort Avant Tout</h3>
              <p className="text-gray-500">
                Un masque n'est efficace que s'il est bien porté. Nous privilégions des matériaux doux et hypoallergéniques.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Service Client Dévoué</h3>
              <p className="text-gray-500">
                Basée en France, notre équipe est à votre écoute pour répondre à vos questions et expédier vos commandes en un temps record.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TrustBadges />
    </div>
  );
}
