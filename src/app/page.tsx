'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, User, Newspaper, MessageSquare, Shield } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="https://www.syndicat-aal.fr/aal.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />

      <header className="relative z-20 w-full p-4 flex justify-between items-start pr-8">
        <div className="flex-shrink-0">
          <div className="flex flex-col items-start gap-2">
            <Image
              src="/image/IAlogoAAL.png"
              alt="IA AAL Logo"
              width={100}
              height={100}
              priority
              className="h-auto w-auto object-contain opacity-75"
            />
            <Image
              src="/image/titreaal.png"
              alt="AAL Logo"
              width={100}
              height={100}
              priority
              className="h-auto w-auto object-contain opacity-75"
            />
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 text-white text-xs">
          <div className="p-1 bg-white rounded-md">
            <Image
              src="https://api.qrserver.com/v1/create-qr-code/?size=75x75&data=https://studio--studio-3906559617-d4278.us-central1.hosted.app/"
              alt="QR Code pour partager l'appli"
              width={75}
              height={75}
            />
          </div>
          <span>partager l'appli</span>
        </div>
      </header>

      <div className="relative z-20 flex flex-grow flex-col items-center justify-center text-center text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4">
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80">
              <Link href="https://www.syndicat-aal.fr/actualite" target="_blank" rel="noopener noreferrer">
                Actualités
                <Newspaper className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <div className="flex flex-col items-center gap-4">
              <Button variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80" disabled>
                  Groupes de discussion
                  <MessageSquare className="ml-2 h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      
       <div className="relative z-20 w-full px-8 pb-8 flex justify-between items-end">
          <div className="flex-1 flex justify-start">
            <Button asChild size="lg" variant="outline" className="bg-black/20 border-white text-white hover:bg-white/80">
              <Link href="https://www.syndicat-aal.fr/3-adhesion-aal" target="_blank" rel="noopener noreferrer">
                Adhésion
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          
          <div className="flex-1 flex justify-end">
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

       <footer className="relative z-20 w-full p-8 text-center text-white space-y-4">
         <h2 className="text-2xl font-bold">Contacter</h2>
         <div className="flex justify-center gap-4 mt-2">
             <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/60">
               <Link href="https://www.syndicat-aal.fr/content/4-a-propos-de-l-aal#:~:text=PRESIDENT" target="_blank" rel="noopener noreferrer">
                 Bureau AAL
                 <User className="ml-2 h-5 w-5" />
               </Link>
             </Button>
             <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/60">
                <Link href="https://www.syndicat-aal.fr/content/11-elus-aal" target="_blank" rel="noopener noreferrer">
                    Élus régionaux AAL
                    <Shield className="ml-2 h-5 w-5" />
                </Link>
             </Button>
         </div>
      </footer>
    </div>
  );
}
