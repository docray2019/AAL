'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, User, Newspaper, MessageSquare, Star } from 'lucide-react';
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

      <header className="relative z-20 w-full p-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-start gap-2">
            <Image
              src="/image/IAlogoAAL.png"
              alt="IA AAL Logo"
              width={25}
              height={25}
              priority
              className="h-auto w-auto object-contain opacity-75"
            />
            <Image
              src="/image/titreaal.png"
              alt="AAL Logo"
              width={125}
              height={25}
              priority
              className="h-auto w-auto object-contain opacity-75"
            />
          </div>
        </div>
        <Button asChild size="lg" variant="outline" className="bg-black/20 border-white text-white hover:bg-white/20">
          <Link href="https://www.syndicat-aal.fr/3-adhesion-aal" target="_blank" rel="noopener noreferrer">
            Adhésion
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </header>

      <div className="relative z-20 flex flex-grow flex-col items-center justify-center text-center text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/20">
              <Link href="https://www.syndicat-aal.fr/content/4-a-propos-de-l-aal#:~:text=PRESIDENT" target="_blank" rel="noopener noreferrer">
                Contacter le bureau
                <User className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/20">
              <Link href="https://www.syndicat-aal.fr/content/4-a-propos-de-l-aal#:~:text=ELUS%20AAL%20EN%20R%C3%89GION" target="_blank" rel="noopener noreferrer">
                Contacter vos élus AAL
                <User className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/20">
              <Link href="https://www.syndicat-aal.fr/actualite" target="_blank" rel="noopener noreferrer">
                Actualités
                <Newspaper className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/20">
              <Link href="#" target="_blank" rel="noopener noreferrer">
                Groupes de discussion
                <MessageSquare className="ml-2 h-5 w-5" />
              </Link>
            </Button>
             <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/20">
              <Link href="https://syndicatavenirspe.fr/" target="_blank" rel="noopener noreferrer">
                AVENIR-Spé
                <Star className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
       <footer className="relative z-20 w-full p-8 text-center text-white space-y-4">
        <h2 className="text-2xl font-bold">Contact</h2>
        <div className="flex justify-center gap-4">
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/20">
              <Link href="https://www.syndicat-aal.fr/content/4-a-propos-de-l-aal#:~:text=PRESIDENT" target="_blank" rel="noopener noreferrer">
                Bureau
                <User className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="bg-black/20 border-white text-white hover:bg-white/20">
              <Link href="https://www.syndicat-aal.fr/content/4-a-propos-de-l-aal#:~:text=ELUS%20AAL%20EN%20R%C3%89GION" target="_blank" rel="noopener noreferrer">
                Élus AAL
                <User className="ml-2 h-5 w-5" />
              </Link>
            </Button>
        </div>
      </footer>
    </div>
  );
}
