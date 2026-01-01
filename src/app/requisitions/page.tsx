'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowLeft, Mail, Banknote } from 'lucide-react';
import Link from 'next/link';

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="space-y-3">
        <h3 className="text-lg font-semibold text-primary border-b pb-2 mb-3">{title}</h3>
        <div className="text-gray-700 space-y-2">
            {children}
        </div>
    </div>
);

export default function RequisitionsPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">OPÉRATION BRUXELLES</CardTitle>
            <CardDescription className="text-lg font-semibold text-red-600">
              FACE AUX RÉQUISITIONS
            </CardDescription>
            <p className="text-sm text-gray-500 pt-2">Paris, le 1er janvier 2026</p>
          </CardHeader>
          <CardContent className="space-y-8">
            <ol className="list-decimal list-inside space-y-4">
                <li><strong className="font-semibold">Continuité des soins :</strong> ne pas laisser de patients hospitalisés sans continuité des soins.</li>
                <li><strong className="font-semibold">Ligne d’astreinte PDSES officielle et rémunérée par l’ARS :</strong> se déclarer en arrêt d’activité au directeur d’établissement dans un délai de 24h avant l'arrêt d'activité (il n’est pas nécessaire de se déclarer à l’ARS : c’est le directeur qui le fera).</li>
                <li><strong className="font-semibold">Réquisition préfectorale / ARS :</strong> elle doit se faire soit en mains propres par un représentant des forces de l’ordre ou un huissier, soit par mail.</li>
                <li><strong className="font-semibold">Message de réponse automatique (recommandé) à activer sur votre boîte mail :</strong>
                    <div className="p-3 bg-gray-100 rounded-md mt-2 italic">
                        « Je suis absent(e) du … au … Je ne pourrai pas prendre connaissance de mes mails. En cas d’urgence, veuillez faire le 15. »
                    </div>
                    <p className="text-sm text-red-600 font-medium mt-1">Attention : si vous ouvrez votre mail, vous devrez répondre à la réquisition.</p>
                </li>
                <li><strong className="font-semibold">Sont illégales :</strong>
                    <ul className="list-disc list-inside ml-4 mt-1">
                        <li>les réquisitions en masse délivrées au standard de la clinique puis distribuées par l’administration de l'établissement,</li>
                        <li>les réquisitions transmises par mail par l'intermédiaire de l’administration de l’établissement.</li>
                    </ul>
                </li>
                <li><strong className="font-semibold">Conditions de validité des réquisitions :</strong> elles doivent être individuelles, justifiées, avec précision de la durée et de la spécialité.</li>
                <li><strong className="font-semibold">En cas de difficultés, nous contacter :</strong> <a href="mailto:secretariataal@gmail.com" className="text-primary hover:underline">secretariataal@gmail.com</a>. Réponse dans les plus brefs délais.</li>
            </ol>

            <Alert variant="destructive">
                <AlertTitle>Conseil OPTAM-ACO</AlertTitle>
                <AlertDescription>
                <p>Nous vous incitons à quitter l’OPTAM ACO avant le début des négociations. Vous devez afficher votre nouveau choix de secteur et quelques exemples de tarif dans votre salle d’attente.</p>
                </AlertDescription>
            </Alert>
            
            <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                    <CardTitle className="text-blue-800 text-xl flex items-center gap-2"><Banknote /> Un même élan vers Bruxelles – aidons nos jeunes confrères à nous rejoindre</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <p>Nous avons proposé à la représentation des internes (ISNIHS), assistants spécialistes et CCA de rejoindre l’opération Bruxelles. Pour les aider concrètement et financièrement, LE BLOC, via l’UCDF, centralise les dons de soutien aux internes.</p>
                    <div className="text-sm space-y-1 p-3 bg-white rounded-md border">
                        <p className="font-semibold">Coordonnées bancaires pour les dons par virement :</p>
                        <p><strong className="font-medium">Titulaire</strong> : UCDF Internes/Assistants</p>
                        <p><strong className="font-medium">IBAN</strong> : FR83 3000 2004 2600 0044 5052 S49</p>
                        <p><strong className="font-medium">BIC</strong> : CRLYFRPP</p>
                        <p><strong className="font-medium">Objet</strong> : Don – Soutien internes Bruxelles</p>
                    </div>
                     <p className="pt-2">Vous pouvez également adresser un chèque à l'ordre de l'UCDF, en précisant « Soutien internes Bruxelles » au dos, à l'adresse suivante :<br /><strong className="font-semibold">LE BLOC – 6 rue Pétrarque – 31000 Toulouse</strong></p>
                </CardContent>
            </Card>

            <div className="space-y-2">
                <p>Nous restons disponibles pour répondre à toutes vos questions et demandes. Merci de votre mobilisation et de votre engagement.</p>
            </div>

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

            <div className="text-center pt-4">
                  <Button asChild>
                      <Link href="https://www.syndicat-aal.fr/3-adhesion-aal" target="_blank" rel="noopener noreferrer">
                          Adhérer, c'est agir. Rejoignez-nous pour 2026.
                      </Link>
                  </Button>
                  <p className="mt-2 font-bold">Le moment est décisif.</p>
            </div>

          </CardContent>
        </Card>
        <div className="text-center mt-8">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour à l'accueil
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
