'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, FileText, Landmark } from 'lucide-react';
import Link from 'next/link';

export default function PlfssSenatPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-none border-none bg-transparent">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center text-blue-600">
              PLFSS 2026 - Sénat
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <Button asChild className="w-full justify-center py-4 text-base bg-blue-500 hover:bg-blue-600">
              <Link href="/plfss-2026-senat/resume">
                <FileText className="mr-2 h-5 w-5" />
                Résumé en 20 points (CAS*)
              </Link>
            </Button>
             <Button asChild className="w-full justify-center py-4 text-base bg-blue-500 hover:bg-blue-600">
              <Link href="https://www.senat.fr/enseance/textes/20251119.html" target="_blank" rel="noopener noreferrer">
                <Landmark className="mr-2 h-5 w-5" />
                1ère lecture en séance publique
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground pt-2">
              *CAS: Commission des Affaires Sociales
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8">
        <Button asChild>
          <Link href="/ressources">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux ressources
          </Link>
        </Button>
      </div>
    </div>
  );
}
