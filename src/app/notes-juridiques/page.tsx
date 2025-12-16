'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Scale, Shield } from 'lucide-react';
import Link from 'next/link';

export default function NotesJuridiquesPage() {
  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour à l'accueil
            </Link>
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              Notes juridiques et stratégiques
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
            <Button asChild className="w-full sm:w-auto" size="lg">
              <Link href="/notes-strategiques">
                <Shield className="mr-2 h-5 w-5" />
                Note stratégique
              </Link>
            </Button>
            <Button asChild className="w-full sm:w-auto" size="lg">
              <Link href="/notes-juridiques-detail">
                <Scale className="mr-2 h-5 w-5" />
                Note juridique
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
