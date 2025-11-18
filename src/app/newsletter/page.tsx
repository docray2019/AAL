'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function NewsletterPage() {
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
          <CardHeader className="text-center space-y-4">
            <Image
              src="/image/IAlogoAAL.png"
              alt="Logo AAL"
              width={80}
              height={80}
              className="mx-auto"
            />
            <CardTitle className="text-2xl font-bold text-blue-600">
              MOBILISATION GÉNÉRALE : TOUS À BRUXELLES !
            </CardTitle>
            <p className="text-lg font-semibold">Notre mobilisation s'accentue et grandit: il faut continuer à s'inscrire !</p>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-800">
            <p className="font-semibold">Chère consœur, cher confrère,</p>
            
            <p>Cette newsletter s’adresse plus particulièrement aux milliers de confrères anesthésistes-réanimateurs, chirurgiens et gynécologues-obstétriciens qui ne sont pas encore inscrits à l’opération Bruxelles.</p>
            
            <p>Nous avions annoncé dès le mois de juillet cette opération, compte tenu des risques législatifs sur l’exercice libéral, en particulier sur le secteur 2.</p>
            
            <p>Les attaques sont multiples, venant de tous les bords politiques, guidées le plus souvent par une méconnaissance totale de l’exercice libéral, mais aussi par une idéologie destructrice. Le texte du PLFSS 2026 va être examiné au Sénat entre le 19 et le 25 novembre. Nous continuerons durant cette nouvelle étape à expliquer nos problématiques et à combattre tous les articles toxiques.</p>
            
            <p>Mais nous ne connaîtrons le texte final qu’en décembre, après une commission mixte paritaire qui sera probablement non conclusive.</p>
            
            <p className="font-bold">Nous devons peser sur le gouvernement par le nombre d’inscrits à l'opération Bruxelles : la période stratégique est la fin du mois de novembre.</p>
            
            <p>L’opération Bruxelles est désormais clairement identifiée par la majorité d’entre vous, et le rythme quotidien des inscriptions traduit une mobilisation croissante. Nous devons accélérer cet élan : plus tôt nous serons nombreux, plus notre action pèsera sur le gouvernement.</p>

            <div className="text-center space-y-2 text-red-600 font-semibold">
                <p>Les inscriptions restent ouvertes :</p>
                <p>N’attendez pas négligemment pour vous inscrire : ce serait une erreur !</p>
                <p>N’attendez pas que votre associé ou votre confrère le fasse : ce serait une erreur !</p>
                <p>Ne vous persuadez pas que rien ne se passera : ce serait une faute !</p>
            </div>
            
            <p>Au mois de janvier 2026 auront lieu probablement des négociations conventionnelles avec la CNAM. Nous pourrons alors peser sur ces négociations.</p>
            
            <p>Les perturbations dans les blocs opératoires vont commencer à partir du 5 janvier. Nous vous donnerons précisément toutes les modalités pratiques (PDSES, réquisitions, continuité des soins...).</p>
            
            <p>Plus nous serons nombreux, plus le mouvement sera massif, plus nous aurons de chances de gagner et de défendre avec détermination et responsabilité nos professions libérales, ainsi que l’accès de tous les patients à des soins de qualité sur tout le territoire.</p>
            
            <p className="text-center font-bold">N'hésitez plus, inscrivez-vous à l'opération BRUXELLES, c'est le témoignage de votre engagement.</p>

            <div className="text-center pt-4">
                <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-300">
                    <Link href="/operation-bruxelles">
                        Je m'engage dès maintenant en cliquant ici.
                    </Link>
                </Button>
            </div>
            
            <div className="pt-6 text-center">
                <p>Merci de votre mobilisation et de votre engagement.</p>
                <p className="font-semibold">Bien confraternellement,</p>
                <div className="mt-4 space-y-1">
                    <p className="font-bold">Le Bureau de l'AAL.</p>
                    <p>Loïc KERDILES, Président,</p>
                    <p>Philippe CADI, Vice-Président,</p>
                    <p>Sylvie FILLEY BERNARD, Secrétaire Général,</p>
                    <p>Jérôme BILLOT, Trésorier</p>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
