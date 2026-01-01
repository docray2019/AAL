'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, User, Newspaper, MessageSquare, Shield, Star, Download, FileText, Landmark, LogOut, Users, MapPin, Library, Sparkles, Scale, AlertTriangle } from 'lucide-react';
import Image from 'next/image';
import { useUser, useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { signOut } from 'firebase/auth';

export default function Home() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/login');
    }
  };

  if (isUserLoading || !user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col">
      <Image
        src="/image/aalfondecran3.png"
        alt="Fond d'écran AAL"
        fill
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        priority
        sizes="100vw"
      />
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

      <header className="relative z-20 w-full p-4">
        
  <nav className="flex items-start justify-between">
    <div className="flex flex-col items-center">
      <Link href="https://www.syndicat-aal.fr/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center h-16 w-16">
        <Image
          src="/image/IAlogoAAL.png"
          alt="IA AAL Logo"
          width={64}
          height={64}
          priority
          className="object-contain opacity-75"
        />
      </Link>
      <div className="mt-4">
          <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80 h-7 px-3 text-xs">
            <Link href="https://www.syndicat-aal.fr/3-adhesion-aal" target="_blank" rel="noopener noreferrer">
              Adhésion
              <ArrowRight className="ml-2 h-3 w-3" />
            </Link>
          </Button>
      </div>
    </div>
    <div className="flex items-start gap-4">
        <div className="flex flex-col items-center gap-2">
            <Button asChild variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <Link href="/profile">
                    <User />
                </Link>
            </Button>
            <button onClick={handleLogout} className="text-white">
                <LogOut size={20} />
            </button>
        </div>

        <div className="flex flex-col items-center justify-start text-white text-xs text-center gap-1">
          <div className="p-1 bg-white rounded-md h-16 w-16 flex items-center justify-center">
            <Image
              src="https://api.qrserver.com/v1/create-qr-code/?size=64x64&data=https://studio--studio-3906559617-d4278.us-central1.hosted.app/"
              alt="QR Code pour partager l'appli"
              width={64}
              height={64}
            />
          </div>
          <span className="text-xs mt-1">partager l'appli</span>
        </div>
    </div>
  </nav>
</header>

      <div className="relative z-20 flex flex-grow flex-col items-center justify-center text-center text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4">
            <Button asChild variant="outline" className="bg-yellow-400 text-black hover:bg-yellow-300 mb-4 h-auto min-h-12 px-6 text-sm whitespace-normal text-center leading-tight w-60">
               <Link href="/operation-bruxelles">
                 Opération Bruxelles
                 <Landmark className="ml-2 h-4 w-4" />
               </Link>
             </Button>
            <Button asChild variant="destructive" className="bg-red-600/80 hover:bg-red-500/80 text-white animate-blink mb-4 h-auto min-h-12 px-6 text-sm whitespace-normal text-center leading-tight w-60">
              <Link href="/requisitions">
                Nous contacter
                <AlertTriangle className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-black/10 border-white text-white hover:bg-white/80 h-auto min-h-12 px-6 text-xs whitespace-normal text-center leading-tight w-60">
              <Link href="/weekly-news">
                News de la semaine
                <Sparkles className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-black/10 border-white text-white hover:bg-white/80 h-auto min-h-12 px-6 text-xs whitespace-normal text-center leading-tight w-60">
              <Link href="/newsletter">
                Dernière Newsletter
                <Newspaper className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-black/10 border-white text-white hover:bg-white/80 h-auto min-h-12 px-6 text-xs whitespace-normal text-center leading-tight w-60">
              <Link href="/ressources">
                Ressources
                <Library className="ml-2 h-4 w-4" />
              </Link>
            </Button>
             <Button asChild variant="outline" className="bg-black/10 border-white text-white hover:bg-white/80 h-auto min-h-12 px-6 text-xs whitespace-normal text-center leading-tight w-60">
              <Link href="/notes-juridiques">
                Notes juridiques<br />et stratégiques
                <Scale className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <div className="flex flex-col items-center gap-4">
               <Button asChild variant="outline" className="bg-black/10 border-white text-white hover:bg-white/80 h-auto min-h-12 px-6 text-xs whitespace-normal text-center leading-tight w-60">
                <Link href="https://chat.whatsapp.com/DJrKO6K461H2OzPF4QK8Gh?mode=wwt" target="_blank" rel="noopener noreferrer">
                  Groupe WhatsApp
                  <MessageSquare className="ml-2 h-3 w-3" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
      
       <div className="relative z-20 w-full px-8 pb-8 flex justify-between items-end">
          <div className="flex-1 flex justify-start items-end gap-2">
            
          </div>
          
          <div className="flex-1 flex justify-end items-end gap-2">
          </div>
       </div>

      <div className="relative z-20 w-full px-8 pb-4 flex justify-between items-center">
        <Button variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80" style={{ width: '30px', height: '20px', padding: '0.5rem', fontSize: '0.6rem' }}>
          Avis
        </Button>
        <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80" style={{ height: '20px', padding: '0.5rem', fontSize: '0.6rem' }}>
          <Link href="/installer">
            Installation
          </Link>
        </Button>
      </div>

       <footer className="relative z-20 w-full p-8 text-center text-white space-y-4">
         <h2 className="text-2xl font-bold">Nous contacter</h2>
         <div className="flex flex-wrap justify-center gap-4 mt-2">
             <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/60 h-8 px-3 text-xs">
               <Link href="https://www.syndicat-aal.fr/content/4-a-propos-de-l-aal#:~:text=Lo%C3%AFc%20Kerdiles" target="_blank" rel="noopener noreferrer">
                 Bureau AAL
                 <Users className="ml-2 h-4 w-4" />
               </Link>
             </Button>
             <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/60 h-8 px-3 text-xs">
               <Link href="https://www.syndicat-aal.fr/content/4-a-propos-de-l-aal#:~:text=ELUS%20AAL%20dEN%20dREGION" target="_blank" rel="noopener noreferrer">
                 Élus Régionaux
                 <MapPin className="ml-2 h-4 w-4" />
               </Link>
             </Button>
         </div>
      </footer>
    </div>
  );
}
