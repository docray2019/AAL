'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Share, PlusSquare, MoreVertical, Star } from 'lucide-react';
import Link from 'next/link';

export default function InstallerPage() {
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
        <Card className="max-w-3xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              Installation de l'application sur votre écran d'accueil
            </CardTitle>
            <CardDescription className="text-center text-gray-600">
              Suivez ces étapes simples pour un accès rapide.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-12">
            
            {/* Instructions pour iOS */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-center">Pour iOS (iPhone/iPad)</h3>
              <ol className="list-decimal list-inside space-y-4 text-gray-700">
                <li>
                  Ouvrez l'application dans <strong>Safari</strong>.
                </li>
                <li>
                  Appuyez sur l'icône de partage en bas de l'écran. 
                  <div className="my-2 flex justify-center">
                    <div className="p-2 border rounded-md inline-block bg-gray-100">
                      <Share className="h-6 w-6 text-blue-500" />
                    </div>
                  </div>
                </li>
                <li>
                  Faites défiler vers le bas et sélectionnez <strong>"Sur l'écran d'accueil"</strong>.
                  <div className="my-2 flex justify-center">
                     <div className="p-2 border rounded-md inline-flex items-center gap-2 bg-gray-100">
                      <PlusSquare className="h-6 w-6 text-gray-700" />
                      <span>Sur l'écran d'accueil</span>
                    </div>
                  </div>
                </li>
                <li>
                  Appuyez sur <strong>"Ajouter"</strong> en haut à droite pour confirmer. L'icône de l'application apparaîtra sur votre écran d'accueil.
                </li>
              </ol>
            </div>

            {/* Instructions pour Android */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-center">Pour Android (Chrome)</h3>
              <ol className="list-decimal list-inside space-y-4 text-gray-700">
                <li>
                  Ouvrez l'application dans <strong>Google Chrome</strong>.
                </li>
                <li>
                  Appuyez sur le menu (les trois points verticaux) en haut à droite.
                  <div className="my-2 flex justify-center">
                    <div className="p-2 border rounded-md inline-block bg-gray-100">
                      <MoreVertical className="h-6 w-6 text-gray-700" />
                    </div>
                  </div>
                </li>
                <li>
                  Sélectionnez <strong>"Installer l'application"</strong> ou <strong>"Ajouter à l'écran d'accueil"</strong>.
                   <div className="my-2 flex justify-center">
                     <div className="p-2 border rounded-md inline-flex items-center gap-2 bg-gray-100">
                      <Star className="h-6 w-6 text-gray-700" />
                      <span>Installer l'application</span>
                    </div>
                  </div>
                </li>
                <li>
                  Confirmez l'ajout. L'icône apparaîtra sur votre écran d'accueil ou dans votre liste d'applications.
                </li>
              </ol>
            </div>
            
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
