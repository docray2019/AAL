'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, FileText, AlertTriangle, Landmark } from 'lucide-react';
import Link from 'next/link';

export default function RessourcesPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-none border-none bg-transparent">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center text-blue-600">
              Ressources
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild variant="destructive" className="w-full justify-center py-4 text-base">
              <Link href="/pieges-plfss-2026">
                <AlertTriangle className="mr-2 h-5 w-5" />
                Pièges du PLFSS 2026
              </Link>
            </Button>
            <Button asChild className="w-full justify-center py-4 text-base bg-blue-500 hover:bg-blue-600">
              <Link href="https://www.senat.fr/enseance/textes/20251119.html" target="_blank" rel="noopener noreferrer">
                <Landmark className="mr-2 h-5 w-5" />
                1ère lecture en séance publique
              </Link>
            </Button>
            <Button asChild className="w-full justify-center py-4 text-base bg-blue-500 hover:bg-blue-600">
              <Link href="/rapport-hcaam">
                <FileText className="mr-2 h-5 w-5" />
                Rapport HCAAM
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8">
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour à l'accueil
          </Link>
        </Button>
      </div>
    </div>
  );
}
