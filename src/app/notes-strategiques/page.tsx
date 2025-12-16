'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="space-y-2">
        <h3 className="text-lg font-semibold text-primary">{title}</h3>
        <div className="text-gray-700 pl-4 border-l-2 border-primary/50 space-y-2">
            {children}
        </div>
    </div>
);

export default function NotesStrategiquesPage() {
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
              NOTE STRATÉGIQUE AAL
            </CardTitle>
            <CardDescription>
              Mode d'emploi à l'intention des adhérents
            </CardDescription>
            <p className="text-sm text-gray-500 pt-2">Date : 09/12/2025</p>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="text-center">
              <p className="font-semibold">Sujet : Grève des anesthésistes libéraux, continuité des soins, PDSES et responsabilité juridique</p>
              <p className="text-xs italic text-gray-500">(Document interne – version synthétique)</p>
            </div>
            
            <Section title="1. Le droit de grève des anesthésistes libéraux : un droit plein et entier">
                <ul className="list-disc list-outside ml-5 space-y-1">
                    <li>Les médecins anesthésistes libéraux disposent d'un droit de grève non encadré par un régime spécifique.</li>
                    <li>Aucune obligation légale de préavis.</li>
                    <li>La cessation collective d'activité est licite.</li>
                </ul>
            </Section>

            <Section title="2. Continuité des soins : obligation respectée si une solution alternative existe">
                 <ul className="list-disc list-outside ml-5 space-y-1">
                    <li>La continuité des soins ne signifie pas la présence du médecin gréviste, mais la garantie qu'aucun patient ne soit exposé à un risque injustifié.</li>
                    <li>Informer les patients, anticiper et orienter vers d'autres structures assure cette continuité.</li>
                    <li>Orienter les urgences vers un autre établissement constitue pleinement une continuité des soins.</li>
                </ul>
            </Section>

            <Section title="3. Responsabilité PDSES et rôle de l'établissement">
                 <ul className="list-disc list-outside ml-5 space-y-1">
                    <li>Dans le cadre du contrat tripartite de PDSES, les médecins libéraux s'engagent collectivement à participer à l'organisation de la permanence.</li>
                    <li>L'absence d'un praticien — qu'elle résulte de congés, d'un arrêt d'activité ou d'un mouvement de grève — ne constitue pas une faute individuelle, lorsque cette absence est régulière ou licite.</li>
                    <li>La responsabilité d'assurer la ligne ne repose pas sur un médecin isolé : si aucun praticien ne peut assurer la permanence, la carence est nécessairement collective.</li>
                    <li>Dans une telle situation, il appartient à l'établissement d'informer officiellement l'ARS de l'impossibilité temporaire d'assurer la ligne, afin que l'administration puisse organiser une solution.</li>
                    <li>Ce n'est donc pas la responsabilité unique de l'établissement d'assurer la PDSES, mais c'est bien à lui qu'incombe l'obligation réglementaire et procédurale d'alerter l'ARS.</li>
                    <li>L'AAL recommande, lorsque cela est possible, la mise en place d'un service minimum volontaire, afin de limiter les risques de carence et sécuriser la prise en charge des patients.</li>
                </ul>
            </Section>
            
            <Section title="4. Réquisitions : cadre strict">
                <p>La réquisition n'est possible qu'en dernier recours et si trois conditions sont réunies :</p>
                <ul className="list-disc list-outside ml-5 space-y-1">
                    <li>Risque grave pour la santé publique.</li>
                    <li>Aucun autre moyen disponible.</li>
                    <li>Urgence avérée.</li>
                </ul>
                <p className="pt-2">La réquisition doit être écrite, motivée et limitée au service minimum.</p>
            </Section>

            <Section title="5. Position stratégique de l'AAL">
                 <ul className="list-disc list-outside ml-5 space-y-1">
                    <li>Rappeler le cadre légal aux autorités.</li>
                    <li>Encourager la préparation de plans de redirection des urgences.</li>
                    <li>Réaffirmer le droit de grève et la nécessité d'un cadre conventionnel juste.</li>
                </ul>
            </Section>
            
            <Section title="6. Messages clés aux autorités">
                 <ul className="list-disc list-outside ml-5 space-y-1">
                    <li>La continuité des soins peut être assurée dans un autre établissement.</li>
                    <li>La PDSES relève de l'établissement et de l'ARS.</li>
                    <li>Toute réquisition doit être écrite et strictement motivée.</li>
                </ul>
            </Section>
            
            <Section title="7. Conclusion stratégique">
                 <ul className="list-disc list-outside ml-5 space-y-1">
                    <li>Les anesthésistes peuvent exercer leur droit de grève sans responsabilité personnelle, s'ils organisent une alternative pour les patients.</li>
                    <li>La redirection des urgences constitue une continuité des soins conforme au droit.</li>
                    <li>La réquisition ne peut être utilisée qu'en dernier recours.</li>
                </ul>
            </Section>
            
            <div className="text-right italic pt-4">
                <p>Syndicat des Anesthésistes Libéraux (AAL)</p>
            </div>
            
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
