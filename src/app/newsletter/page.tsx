'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, FileText } from 'lucide-react';
import Link from 'next/link';

export default function NewsletterPage() {
  const newsletterUrl = "https://1drv.ms/f/c/ad59de0b8195f3c9/EnVeGd52kXdAi-RLry-dLecBvFWjd-6jPRgRmApb1SVZIA?e=otYn4U";

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Link>
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              Dernière Newsletter
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 flex flex-col items-center">
            <p className="text-center text-gray-700">
              Cliquez sur le bouton ci-dessous pour consulter la dernière newsletter.
            </p>
            <Button asChild>
              <Link href={newsletterUrl} target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2 h-4 w-4" />
                Ouvrir la Newsletter
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
