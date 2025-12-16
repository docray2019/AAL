'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="space-y-3">
        <h3 className="text-lg font-semibold text-primary border-b pb-2 mb-3">{title}</h3>
        <div className="text-gray-700 space-y-2">
            {children}
        </div>
    </div>
);


export default function NotesJuridiquesDetailPage() {
  return (
    <div className="bg-gray-50 min-h-screen p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button asChild variant="outline">
            <Link href="/notes-juridiques">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Link>
          </Button>
        </div>
        <Card>
          <CardHeader className="text-center">
             <Image
                src="/image/IAlogoAAL.png"
                alt="Logo AAL"
                width={64}
                height={64}
                className="mx-auto mb-4"
            />
            <CardTitle className="text-2xl font-bold">
              NOTE JURIDIQUE AUX ADHÉRENTS DE L'AAL
            </CardTitle>
            <CardDescription>
              Droit de grève des médecins libéraux et PDSES
            </CardDescription>
             <p className="text-sm text-gray-500 pt-2">Date : 09/12/2025</p>
          </CardHeader>
          <CardContent className="space-y-8">
            
            <p className="text-sm text-center font-semibold">Auteur : Maître Margo BOISSON, Avocate au Barreau de Paris, pour l'AAL</p>

            <Section title="1. Le droit de grève des médecins libéraux : un droit reconnu et peu encadré">
                <p>Contrairement aux praticiens hospitaliers et salariés, les <strong className="font-bold">médecins libéraux</strong> n'entrent pas dans le régime classique du droit de grève.</p>
                <p>La grève consiste simplement pour un médecin libéral en une <strong className="font-bold">cessation volontaire et collective d'activité</strong> et <strong className="font-bold">aucun préavis de grève n'est légalement requis</strong>.</p>
            </Section>

            <Section title="2. Obligation d'information des patients et continuité des soins">
                <p>Même en cas de grève, les médecins doivent assurer la continuité des soins.</p>
                <p>Le médecin peut cesser son activité, mais <strong className="font-bold">doit anticiper et s'assurer que l'arrêt brutal de celle-ci n'expose pas un patient à un risque injustifié</strong>.</p>
                <p>Il est donc conseillé aux médecins libéraux d'informer au préalable les patients susceptibles de les joindre pendant la période de grève (affichage sur la porte du cabinet, message sur le répondeur, etc.) et de préciser les coordonnées des structures d'urgence.</p>
            </Section>

            <Section title="3. PDSA et PDSES : obligations particulières">
                <p>Concernant la <strong className="font-bold">PDSA</strong> assurée par les médecins spécialisés en médecine générale, il leur appartient d'informer l'ARS et leur Ordre qu'ils renoncent à leur tour de garde déjà programmé.</p>
                <p>En revanche, concernant la <strong className="font-bold">PDSES</strong>, c'est à l'ARS de s'assurer auprès des établissements de santé que les lignes de permanence seront assurées.</p>
                <p><strong className="font-bold">Ce n'est donc pas aux médecins libéraux de procéder à un signalement quelconque.</strong></p>
                <p>Le fait pour un établissement de ne pas assurer les lignes de PDSES rémunérées (dont les <strong className="font-bold">maternités</strong>) non assurées constitue <strong className="font-bold">une carence susceptible d'entraîner une réquisition préfectorale des médecins</strong>.</p>
            </Section>

            <Section title="4. Les réquisitions préfectorales">
                <p>L'article L.2215-1, 4° du Code général des collectivités territoriales (CGCT) permet au Préfet de requérir personne jusqu'à ce que l'atteinte à l'ordre public ait pris fin ou que les conditions de son maintien soient assurées. L'arrêté doit être précisément <strong className="font-bold">motivé</strong> et justifier d'une <strong className="font-bold">situation d'urgence</strong>.</p>
                <p>En vertu d'une jurisprudence constante du Conseil d'État, la réquisition doit intervenir <strong className="font-bold">en dernier recours</strong>.</p>
                <p>Il appartient ainsi au préfet, sur la base des informations réaccueillies par les ARS auprès des établissements de santé, de mettre en œuvre ces mesures au regard des <strong className="font-bold">impératifs de santé publique</strong> : la réquisition doit avoir pour objectif de garantir <strong className="font-bold">un service minimum et non un service complet</strong>.</p>
                
                <h4 className="font-semibold pt-2">Pour s'assurer que la réquisition était le dernier recours possible, 3 circonstances doivent être réunies :</h4>
                <ul className="list-disc list-outside ml-5 space-y-1">
                    <li>L'existence d'un <strong className="font-bold">risque grave pour la santé publique</strong> ;</li>
                    <li>L'impossibilité pour l'administration de faire face à ce risque en utilisant <strong className="font-bold">d'autres moyens</strong> ;</li>
                    <li>L'existence d'une <strong className="font-bold">situation d'urgence</strong>.</li>
                </ul>

                <h4 className="font-semibold pt-2">La réquisition est nécessairement écrite puisqu'elle doit être motivée, et elle doit obligatoirement comporter :</h4>
                 <ul className="list-disc list-outside ml-5 space-y-1">
                    <li>L'identité et qualité de l'autorité requérante.</li>
                    <li>La base légale (en l'occurrence l'article L.2215-1 du CGCT).</li>
                    <li>L'identité du médecin requis.</li>
                    <li>La nature et la durée de la mission.</li>
                    <li>Les date, lieu et signature correspondant.</li>
                </ul>

                <p><strong className="font-bold">Attention</strong> : Être informé par téléphone ne suffit pas, et <strong className="font-bold">seule une notification écrite de l'arrêté complet (même par mail) rend la réquisition légale et opposable</strong>.</p>
                <p>Le médecin peut être dispensé seulement en cas de <strong className="font-bold">force majeure</strong> (maladie, impossibilité réelle…) et <strong className="font-bold">incompétence technique totale</strong> pour la mission.</p>
                <p>Dès lors que la réquisition respecte les conditions mentionnées ci-dessus, le <strong className="font-bold">refus d'exécuter les mesures prescrites par l'autorité requérante constitue un délit</strong> qui est puni de six mois d'emprisonnement et de 10 000 euros d'amende (article L2215-1 du CGCT), outre une amende de 3 750 euros pour le cas particulier des médecins (article L4163-7 du CSP).</p>
                <p>Si l'arrêté préfectoral est illégal, il peut être contesté sous forme de <strong className="font-bold">référé-liberté</strong> devant le Tribunal administratif (articles L. 521-2 et suivants du Code de justice administrative). Ce recours permet d'obtenir une décision en 48 heures, ce qui le rend particulièrement adapté aux situations urgentes comme les réquisitions de grévistes à moins que la période réquisitionnée intervienne avant…</p>
            </Section>

            <Section title="5. Conseils pratiques">
                <p>Il est conseillé de <strong className="font-bold">s'organiser en amont</strong> en cas de mouvement de grève : un planning avec le minimum d'intervenants est toujours plus facile à supporter qu'une réquisition de dernière minute.</p>
                <p>Concernant les lignes de PDSES, même si aucune loi ne prévoit de signalement obligatoire vis-à-vis des autorités publiques, il est conseillé de prévenir <strong className="font-bold">a minima l'établissement</strong> pour qu'en cas d'interrogation de l'ARS le service minimum soit assuré dans l'intérêt des patients.</p>
            </Section>
            
            <Alert variant="destructive" className="mt-8">
              <AlertTitle className="text-lg font-bold">⚠️ LE PLUS IMPORTANT À RETENIR</AlertTitle>
              <AlertDescription className="text-base">
                <p className="font-semibold">La réquisition répond à des conditions très strictes et seul un écrit compte.</p>
                <p className="font-semibold">Un appel de l'ARS ou des services de police ne suffit pas.</p>
              </AlertDescription>
            </Alert>

            <div className="text-center pt-6 space-y-2">
                <h4 className="font-semibold">Contact pour aide juridique</h4>
                <p>Pour obtenir l'aide de l'AAL au cas par cas, vous pouvez écrire à l'adresse suivante :</p>
                <p className="font-bold text-primary">secretariataal@gmail.com</p>
            </div>

            <div className="text-right italic pt-8 text-sm text-gray-600 space-y-1">
                <p><strong className="font-bold">Syndicat des Anesthésistes Libéraux (AAL)</strong></p>
                <p>Note juridique rédigée par Maître Margo BOISSON</p>
                <p>Avocate au Barreau de Paris</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
