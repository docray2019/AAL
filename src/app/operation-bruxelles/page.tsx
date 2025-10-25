'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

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
      <Card className="w-full max-w-sm mx-auto shadow-none border-none bg-transparent">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-blue-600">Opération Bruxelles - Informations</CardTitle>
          <CardDescription>
            Utilisez ces informations pour vous connecter.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
            <div className="w-full max-w-xs mx-auto space-y-4 text-center">
              <p className="text-lg font-semibold">Identifiant</p>
              <div className="bg-gray-100 text-black px-4 py-2 rounded-md border">
                <p className="font-mono text-xl tracking-wider">LEBLOC</p>
              </div>
               <p className="text-lg font-semibold pt-4">Mot de passe</p>
              <div className="bg-gray-100 text-black px-4 py-2 rounded-md border">
                <p className="font-mono text-xl tracking-wider">Brux@2026</p>
              </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
