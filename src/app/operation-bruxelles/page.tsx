'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Landmark } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function OperationBruxellesPage() {
  const bruxellesLink = "https://aal-syngof-ucdf-lebloc-kosmotg.com/login";
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=75x75&data=${encodeURIComponent(bruxellesLink)}`;

  return (
    <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4">
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8">
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Link>
        </Button>
      </div>
      <Card className="w-full max-w-sm mx-auto shadow-none border-none bg-transparent">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-blue-600">Opération Bruxelles - Informations</CardTitle>
          <CardDescription>
            Utilisez ces informations pour vous connecter.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
            <div className="w-full max-w-xs mx-auto space-y-4 text-center">
              <div>
                <p className="text-lg font-semibold">Identifiant</p>
                <div className="bg-gray-100 text-black px-4 py-2 rounded-md border mt-1">
                  <p className="font-mono text-xl tracking-wider">LEBLOC</p>
                </div>
              </div>
               <div>
                 <p className="text-lg font-semibold">Mot de passe</p>
                <div className="bg-gray-100 text-black px-4 py-2 rounded-md border mt-1">
                  <p className="font-mono text-xl tracking-wider">Brux@2026</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-4 mt-8">
                <div className="flex flex-col items-center justify-start text-xs text-center gap-1">
                    <Link href={bruxellesLink} target="_blank" rel="noopener noreferrer">
                      <div className="p-1 bg-white rounded-md border">
                          <Image
                          src={qrCodeUrl}
                          alt="QR Code pour l'opération Bruxelles"
                          width={75}
                          height={75}
                          />
                      </div>
                    </Link>
                    <span className="text-xs mt-1">partager le lien</span>
                </div>
                <Button asChild variant="outline" className="bg-yellow-400 text-black hover:bg-yellow-300 mt-4">
                    <Link href={bruxellesLink} target="_blank" rel="noopener noreferrer">
                        Aller à Bruxelles
                        <Landmark className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </CardContent>
      </Card>
       <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8">
        <Button asChild>
          <Link href="/">
            Retour à l'accueil
          </Link>
        </Button>
      </div>
    </div>
  );
}
