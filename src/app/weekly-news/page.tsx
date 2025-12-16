'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function WeeklyNewsPage() {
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
            <CardTitle className="text-2xl font-bold text-center">News de la semaine</CardTitle>
            <CardDescription className="text-center pt-2">
              Synthèse des questions sur la PDSES (Opération Bruxelles) & vote solennel du PLFSS, adopté le 16/12/2025
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-primary">Résultats du vote solennel du PLFSS 2026</h3>
              <div className="my-4">
                <Image
                  src="/image/plfss_vote.png"
                  alt="Résultats du vote du PLFSS 2026"
                  width={700}
                  height={450}
                  className="rounded-lg shadow-md mx-auto"
                />
              </div>
              <div className="text-center">
                <Button asChild>
                  <Link href="/pieges-plfss-2026">
                    Voir l'analyse du PLFSS 2026
                    <ArrowLeft className="ml-2 h-4 w-4 transform rotate-180" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="text-xl font-semibold text-primary">Procédure pour se retirer de la PDSES</h3>
              <p className="font-semibold">Question : Quelle est la procédure exacte pour les praticiens engagés en PDSES (Permanence Des Soins en Établissements de Santé) par convention avec l'ARS ? Faut-il un délai de prévenance, une lettre recommandée, prévenir l'ARS, le CDOM, la direction de l'établissement ?</p>
              <div className="p-4 bg-gray-100 rounded-lg">
                <p className="font-bold">Réponse (validation par nos services juridiques) :</p>
                <ul className="list-disc list-inside space-y-2 mt-2 text-gray-700">
                  <li>Il n'y a pas de délai légal de prévenance.</li>
                  <li>La seule démarche indispensable est de se déclarer en arrêt auprès de la direction de son établissement.</li>
                  <li>Légalement, c'est ensuite la direction de l'établissement qui doit signaler à l'ARS son incapacité à assurer la PDSES.</li>
                  <li>Cette déclaration de l'établissement déclenche la possibilité d'une réquisition par le préfet.</li>
                  <li><span className="bg-yellow-300 px-1 rounded">Il n'est pas nécessaire d'écrire personnellement à l'ARS ou au CDOM.</span></li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
        <div className="text-center py-8">
            <Button asChild>
                <Link href="/">
                    Retour à l'accueil
                </Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
