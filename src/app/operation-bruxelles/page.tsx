'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function OperationBruxellesPage() {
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
      <Card className="w-full max-w-sm mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Opération Bruxelles</CardTitle>
          <CardDescription>
            Informations de connexion
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
            <div className="w-full space-y-4 text-center">
              <div className="bg-gray-200 text-black px-4 py-2 rounded-md text-lg">
                <p className="text-sm font-medium">Login</p>
              </div>
               <div className="bg-yellow-400 text-black px-4 py-2 rounded-md text-lg">
                <p className="font-bold text-xl tracking-wider">LEBLOC</p>
              </div>
               <div className="bg-gray-200 text-black px-4 py-2 rounded-md text-lg">
                <p className="text-sm font-medium">Mot de passe</p>
              </div>
              <div className="bg-yellow-400 text-black px-4 py-2 rounded-md text-lg">
                <p className="font-bold text-xl tracking-wider">Brux@2026</p>
              </div>
            </div>
             <Link href="https://aal-syngof-ucdf-lebloc-kosmotg.com/login" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 pt-4">
                <div className="p-2 bg-white rounded-lg border">
                  <Image
                    src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://aal-syngof-ucdf-lebloc-kosmotg.com/login"
                    alt="QR Code pour connexion"
                    width={150}
                    height={150}
                  />
                </div>
                <span className="text-sm text-gray-600">Scanner pour se connecter</span>
             </Link>
        </CardContent>
      </Card>
    </div>
  );
}
