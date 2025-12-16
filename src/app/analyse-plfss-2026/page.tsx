'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AnalysePlfss2026Page() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">Analyse du PLFSS 2026</CardTitle>
            <CardDescription className="text-center">État des lieux après les mobilisations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="italic text-gray-600">
              "Chers amis, les actions des radiologues, des cardiologues, des internes, des médecins du 06 mobilisés par Jérôme Barrière, l’organisation impressionnante de l’UFML et de Jérôme Marty, ainsi que la menace de départ en Belgique portée par le Bloc (Philippe Cuq, Bertrand De Rochambeau, Loïc Kerdiles), et les réactions de tous les syndicats (FMF, CSMF, SML, MG) ont clairement produit leurs effets."
            </p>

            <div>
              <h3 className="text-xl font-semibold text-green-600 mb-2">Victoires : Les articles retirés</h3>
              <p>Face à la pression, les responsables politiques ont reculé sur plusieurs articles du PLFSS qui nous avaient profondément ulcérés :</p>
              <ul className="list-disc list-inside space-y-2 mt-2">
                <li>L’amendement de l’article 12, qui prévoyait de diminuer les avantages fiscaux des médecins de secteur 1 hors zones sous-denses, a été abandonné.</li>
                <li>L’article 22, qui envisageait de déduire des GHS les honoraires des professionnels libéraux — mesure totalement incompréhensible — a été supprimé.</li>
                <li>L’article 24, relatif aux revenus jugés excessifs et qui permettait au gouvernement de modifier les tarifs en cours d’année (comme cela a été fait pour les radiologues et les biologistes via l’article 41 du PLFSS 2025), a disparu.</li>
                <li>L’article 26, instaurant une taxe spéciale sur les dépassements d’honoraires, a lui aussi été supprimé.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-red-600 mb-2">Points de vigilance : Les dispositions problématiques restantes</h3>
              <ul className="list-disc list-inside space-y-2 mt-2">
                <li><strong>Article 19 (prévention ALD au tarif opposable) et article 21 ter (consultation longue de prise en charge de la ménopause au tarif opposable) :</strong> ces mesures imposent par la loi — et non par la convention — un tarif opposable sans négociation. Si la prévention des ALD, passe au tarif opposable, il est presque certain que, demain, le traitement des pathologies en ALD s’y retrouvera également contraint.</li>
                <li><strong>Article 21 bis sur le Réseau France Santé,</strong> ainsi que les dispositions de l’article 21 sur les structures spécialisées en soins immédiats non programmés et les points d’accueil, contournent l’organisation des soins et la permanence des soins d’une manière que beaucoup jugent inacceptable.</li>
                <li><strong>Article 21 (rémunération et tarification des soins réalisés par les internes en médecine générale chez les praticiens) :</strong> ce dispositif risque de créer des difficultés majeures pour les terrains de stage en médecine libérale.</li>
                <li><strong>Article 22 bis :</strong> gel des tarifs de la radiothérapie pour les praticiens hospitaliers en secteur libéral statutaire.</li>
                <li><strong>Article 22 ter :</strong> facturation aux praticiens hospitaliers des moyens humains mis à disposition, ce qui augmentera fortement les redevances pour nos confrères.</li>
                <li><strong>Article 26 bis :</strong> non-remboursement des prescriptions et des actes des médecins hors convention (sauf pour eux-mêmes et leur famille), mesure totalement inacceptable.</li>
                <li><strong>Articles 26 ter et 26 quater :</strong> ils doivent évoluer pour permettre l’inscription de nouveaux actes dans la nomenclature, il est impossible que la tarification soit fixée par le seul directeur général de l’UNCAM.</li>
                <li><strong>Article 28 :</strong> plafonnement des arrêts de travail, nouveau contournement des accords conventionnels.</li>
                <li><strong>Article 31 :</strong> sanctions disproportionnées en cas de non accès au DMP avec des amendes allant de 25 000 à 100 000 €, selon qu’il s’agisse d’un médecin ou d’un établissement.</li>
                <li>Il faut aussi obtenir une augmentation de l’ONDAM de ville à hauteur de l’ONDAM hospitalier qui a obtenu une majoration de 3,1% au lieu de 0,9% pour la ville.</li>
              </ul>
            </div>

            <div className="text-right italic pt-4">
              <p>Amitiés</p>
              <p>Didier Legeais</p>
              <p>Président du SNCUF</p>
            </div>

            <div className="text-center pt-6">
              <Button asChild variant="link">
                <Link href="https://www.senat.fr/enseance/textes/20251119.html" target="_blank" rel="noopener noreferrer">
                  Voir le texte adopté sur senat.fr
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        <div className="text-center mt-8">
          <Button asChild>
            <Link href="/ressources">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux ressources
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
