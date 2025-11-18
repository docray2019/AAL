'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';

export default function PlfssSenatPage() {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-none border-none bg-transparent">
          <CardHeader>
            <Link href="https://www.senat.fr/enseance/textes/20251119.html" target="_blank" rel="noopener noreferrer">
                <CardTitle className="text-3xl font-bold text-center text-blue-600 hover:underline">
                PLFSS 2026 - Sénat
                <br />
                <span className="text-2xl">1ère lecture séance publique 19-25/11</span>
                </CardTitle>
            </Link>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <Button asChild className="w-full justify-center py-6 text-base bg-blue-500 hover:bg-blue-600">
              <Link href="/plfss-2026-senat/resume">
                <FileText className="mr-2 h-5 w-5" />
                Résumé en 20 points<br></br> des conclusions de la CAS*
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
