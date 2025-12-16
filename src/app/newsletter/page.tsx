'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowLeft, Landmark, Hand, AlertTriangle, Users, Banknote, Linkedin } from 'lucide-react';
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
        <Card className="max-w-4xl mx-auto">
          <CardHeader className="text-center space-y-2">
            <Image
              src="/image/IAlogoAAL.png"
              alt="Logo AAL"
              width={60}
              height={60}
              className="mx-auto"
            />
            <CardTitle className="text-3xl font-extrabold text-blue-800">OPÉRATION BRUXELLES</CardTitle>
            <p className="text-sm text-gray-500">Paris, le 13 décembre 2025</p>
            <CardDescription className="text-xl font-bold text-red-600 pt-4">
              MOBILISATION GÉNÉRALE, RIEN N'EST JOUÉ !
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 text-gray-800">
            
            <p className="font-semibold">Chère consœur, cher confrère,</p>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Une mobilisation historique</h3>
              <p><strong className="font-bold">Notre mobilisation est historique</strong> : nous sommes aujourd'hui <strong className="font-bold">2 000 inscrits à l'Opération Bruxelles</strong>. Cette mobilisation massive a indiscutablement permis le retrait de plusieurs articles toxiques du PLFSS 2026. C'est la preuve que le rapport de force fonctionne.</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Le danger persiste</h3>
              <p>Mais <strong className="font-bold">le danger est toujours là</strong>. Le texte <strong className="font-bold">comporte encore des attaques majeures contre l'exercice libéral</strong>, parmi lesquelles :</p>
              <ul className="list-disc list-inside space-y-2 pl-4">
                <li>l'imposition d'un <strong className="font-bold">tarif opposable sans complément d'honoraires</strong>, pour un certain nombre de pathologies, pour l'instant dans le cadre de la prévention, mais demain dans le cadre du traitement des pathologies en ALD.</li>
                <li>la <strong className="font-bold">suppression à terme du secteur 3</strong>, le non-remboursement des prescriptions, des prothèses, des frais d'hospitalisation et des actes techniques, rendant immédiatement cet exercice impossible.</li>
                <li>des <strong className="font-bold">sanctions financières inacceptables et punitives</strong> en cas de non-accès au DMP, pouvant atteindre <strong className="font-bold">25 000 € pour les médecins</strong> et <strong className="font-bold">100 000 € pour les établissements</strong>.</li>
                <li>les <strong className="font-bold">articles 26 ter et quater</strong> donnent à la CNAM le pouvoir de modifier unilatéralement nos tarifs. C'est la fin du paritarisme et une menace directe pour la chirurgie, l'anesthésie et l'obstétrique libérales.</li>
              </ul>
            </div>
            
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>🔴 RAPPEL IMPORTANT</AlertTitle>
              <AlertDescription>
                <p className="font-bold">Seules les inscriptions réglées sont comptabilisées et valident votre participation.</p>
                <div className="my-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-md text-center">
                    <p>LOGIN : <strong className="font-mono">LEBLOC</strong></p>
                    <p>MDP : <strong className="font-mono">BRUX@2026</strong></p>
                </div>
              </AlertDescription>
            </Alert>
            
            <div className="space-y-4">
                <h3 className="text-xl font-bold">Durcir la mobilisation</h3>
                <p><strong className="font-bold">C'est maintenant qu'il faut durcir la mobilisation.</strong></p>
                <p>La plateforme d'inscription à l'Opération Bruxelles est ouverte jusqu'au <strong className="font-bold">20 décembre</strong>. Passé ce délai, les inscriptions se feront au cas par cas, via les secrétariats.</p>
                <p>Les syndicats de médecins généralistes, de spécialistes et le syndicat des internes ont rejoint le mouvement. <strong className="font-bold">Des arrêts d'activité sont programmés entre le 5 et le 15 janvier.</strong></p>
            </div>
            
            <div className="text-center pt-4">
                <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-300 text-lg px-8 py-6">
                    <Link href="/operation-bruxelles">
                        Je m'engage dès maintenant !
                        <Landmark className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Objectifs</h3>
              <p>Notre mobilisation a pour objectif de :</p>
              <ol className="list-decimal list-inside space-y-1 pl-4">
                <li>Continuer à peser sur le PLFSS 2026</li>
                <li>Dans un deuxième temps, peser sur la négociation conventionnelle (les attaques contre le secteur 2 ne tarderont pas à revenir)</li>
              </ol>
            </div>

            <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                    <CardTitle className="text-blue-800 text-xl">Soutien aux jeunes confrères</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <p>Pour aider concrètement et financièrement les internes à rejoindre l'opération, **LE BLOC, via l'UCDF, centralise les dons**.</p>
                    <div className="text-sm space-y-1 p-3 bg-white rounded-md border">
                        <p className="font-semibold">Coordonnées bancaires pour les dons par virement :</p>
                        <p><strong className="font-medium">Titulaire</strong> : UCDF Internes/Assistants</p>
                        <p><strong className="font-medium">IBAN</strong> : FR83 3000 2004 2600 0044 5052 S49</p>
                        <p><strong className="font-medium">BIC</strong> : CRLYFRPP</p>
                        <p><strong className="font-medium">Objet</strong> : Don – Soutien internes Bruxelles</p>
                    </div>
                </CardContent>
            </Card>

            <div className="text-center pt-6 space-y-2">
                <p className="font-semibold">Bien confraternellement,</p>
                <div className="mt-2 space-y-1 text-sm">
                    <p className="font-bold">Le Bureau de l'AAL :</p>
                    <p>Loïc KERDILES, Président</p>
                    <p>Philippe CADI, Vice-Président</p>
                    <p>Sylvie FILLEY BERNARD, Secrétaire Général</p>
                    <p>Jérôme BILLOT, Trésorier</p>
                </div>
            </div>
            
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
