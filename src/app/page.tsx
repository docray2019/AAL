'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, User, Newspaper, MessageSquare, Shield, Star, Download, FileText } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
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
        
  <nav className="flex items-center justify-between h-20">
    <Link href="https://www.syndicat-aal.fr/3-adhesion-aal" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center h-20 w-20">
      <Image
        src="/image/IAlogoAAL.png"
        alt="IA AAL Logo"
        width={80}
        height={80}
        priority
        className="object-contain opacity-75"
      />
    </Link>
    <div className="flex flex-col items-center justify-start text-white text-xs text-center gap-1 h-20 w-20">
      <div className="p-1 bg-white rounded-md">
        <Image
          src="https://api.qrserver.com/v1/create-qr-code/?size=75x75&data=https://studio--studio-3906559617-d4278.us-central1.hosted.app/"
          alt="QR Code pour partager l'appli"
          width={75}
          height={75}
        />
      </div>
      <span className="text-xs">partager l'appli</span>
    </div>
  </nav>
</header>

      <div className="relative z-20 flex flex-grow flex-col items-center justify-center text-center text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4">
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80 h-8 px-3 text-xs">
              <Link href="https://www.syndicat-aal.fr/actualite" target="_blank" rel="noopener noreferrer">
                Actualités
                <Newspaper className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80 h-8 px-3 text-xs animate-blink">
              <Link href="/rapport-hcaam">
                Résumé: Rapport HCAAM
                <FileText className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <div className="flex flex-col items-center gap-4">
              <Button variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80 h-8 px-3 text-xs" disabled>
                  Groupes de discussion
                  <MessageSquare className="ml-2 h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      
       <div className="relative z-20 w-full px-8 pb-8 flex justify-between items-end">
          <div className="flex-1 flex justify-start items-end gap-2">
            
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80 h-9 px-6 text-sm">
              <Link href="https://www.syndicat-aal.fr/3-adhesion-aal" target="_blank" rel="noopener noreferrer">
                Adhésion
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          <div className="flex-1 flex justify-end items-end gap-2">
             <div className="flex flex-col items-center gap-1 text-xs origin-bottom-right transform scale-75">
                <span className="bg-yellow-400 text-black px-2 py-1 rounded">Login : LEBLOC</span>
                <span className="bg-yellow-400 text-black px-2 py-1 rounded">MDP : Brux@2026</span>
                <Link href="https://aal-syngof-ucdf-lebloc-kosmotg.com/login" target="_blank" rel="noopener noreferrer">
                  <div className="p-1 bg-white rounded-md mt-1">
                      <Image
                        src="https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=https://aal-syngof-ucdf-lebloc-kosmotg.com/login"
                        alt="QR Code pour connexion"
                        width={50}
                        height={50}
                      />
                  </div>
                </Link>
                <span className="bg-yellow-400 text-black px-2 py-1 rounded">Operation Bruxelles</span>
             </div>
             
          </div>
       </div>

      <div className="relative z-20 w-full px-8 pb-4 flex justify-between items-center">
        <Button variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80" style={{ width: '30px', height: '20px', padding: '0.5rem', fontSize: '0.6rem' }}>
          Avis
        </Button>
        <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80" style={{ width: '45px', height: '20px', padding: '0.5rem', fontSize: '0.6rem' }}>
          <Link href="/installer">
            Installer
          </Link>
        </Button>
      </div>

       <footer className="relative z-20 w-full p-8 text-center text-white space-y-4 mb-[-20px]">
         <h2 className="text-2xl font-bold">Contacter</h2>
         <div className="flex justify-center gap-4 mt-2">
             <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/60 h-8 px-3 text-xs">
               <Link href="https://www.syndicat-aal.fr/content/4-a-propos-de-l-aal#:~:text=PRESIDENT" target="_blank" rel="noopener noreferrer">
                 Bureau AAL
                 <User className="ml-2 h-4 w-4" />
               </Link>
             </Button>
             <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/60 h-8 px-3 text-xs">
                <Link href="https://www.syndicat-aal.fr/content/4-a-propos-de-l-aal#:~:text=ELUS%20AAL%20EN%20RÉGION" target="_blank" rel="noopener noreferrer">
                    Élus régionaux AAL
                    <Shield className="ml-2 h-4 w-4" />
                </Link>
             </Button>
         </div>
      </footer>
    </div>
  );
}
