'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="space-y-3">
        <h3 className="text-xl font-semibold text-primary">{title}</h3>
        <div className="text-gray-700 space-y-2 pl-4 border-l-2 border-primary/30">
            {children}
        </div>
    </div>
);

export default function AnalysePlfss2026Page() {
  const measures = [
    { article: "Art. 73", title: "Minoration des tarifs des établissements lorsque des honoraires libéraux sont facturés", scope: "SMR (ex-SSR) et psychiatrie — MCO exclu", impact: "Pression économique indirecte sur les praticiens libéraux exerçant en établissement ; précédent juridique dangereux." },
    { article: "Art. 54", title: "Parcours d’accompagnement préventif", scope: "Soins de ville (actes intégrés au parcours)", impact: "Atteinte directe à la liberté tarifaire." },
    { article: "Art. 77–78", title: "Révision de la nomenclature et fixation tarifaire unilatérale", scope: "Tous professionnels conventionnés", impact: "Affaiblissement du dialogue conventionnel ; risque de baisse tarifaire imposée." },
    { article: "Art. 61", title: "Encadrement des arrêts de travail", scope: "Prescripteurs libéraux", impact: "Contrôle accru de la pratique ; pression médico-administrative." },
    { article: "Art. 85", title: "Obligations DMP + sanctions financières", scope: "Tous professionnels de santé", impact: "Charge administrative supplémentaire + risque de pénalités financières." },
    { article: "Art. 60", title: "Contrats et structures incitatives", scope: "Jeunes installés, structures non programmées", impact: "Restriction de l’autonomie économique et organisationnelle." },
    { article: "Art. 76 — 26 bis", title: "Fin du remboursement des prescriptions des médecins non conventionnés (secteur 3)", scope: "Entrée en vigueur : 1er janvier 2027. Exceptions : prescriptions gratuites pour soi / proches", impact: "Pression majeure vers le conventionnement ; restriction d’accès aux soins hors convention ; risque de rupture de parcours pour certains patients." },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">PLFSS 2026 — Analyse des menaces pour l’exercice libéral (Syndicat AAL)</CardTitle>
            <CardDescription className="text-center">MAJ : 19/12/2025</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-gray-700">
              Ce document synthétise les principales dispositions du PLFSS 2026, adoptées à l’Assemblée nationale, ayant un impact direct ou indirect sur l’exercice des professionnels de santé libéraux.
            </p>

            <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-800">
                <p><strong className="font-bold">Le PLFSS 2026 marque un durcissement net de la régulation de l’exercice libéral.</strong></p>
            </div>
            
            <Section title="Encadrement des dépassements d'honoraires">
                <ul className="list-disc list-inside space-y-2">
                    <li>Certaines nouvelles prises en charge (notamment les parcours d’accompagnement préventif) excluent toute possibilité de dépassement.</li>
                    <li>Les établissements privés de SMR et de psychiatrie voient leurs tarifs nationaux minorés lorsque des honoraires libéraux sont facturés en leur sein — le MCO étant à ce stade exclu, mais un précédent préoccupant est créé.</li>
                </ul>
            </Section>

            <Section title="Pouvoirs renforcés de l'Assurance Maladie">
                <p>L’Assurance Maladie obtient des pouvoirs renforcés de fixation unilatérale des tarifs, notamment via :</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>la révision de la nomenclature,</li>
                    <li>la possibilité d’arrêter les tarifs par voie réglementaire en l’absence d’accord conventionnel.</li>
                </ul>
                <p>Cela affaiblit le cadre du dialogue conventionnel et expose les libéraux à des baisses tarifaires imposées.</p>
            </Section>

            <Section title="Verrouillage du système conventionnel">
                <p>Le texte pénalise l’exercice hors convention, en le rendant inopérant pour le patient (plus de remboursement). Le système est ainsi verrouillé dans la convention.</p>
            </Section>

            <Section title="Renforcement de la maîtrise médicalisée">
                <ul className="list-disc list-inside space-y-2">
                    <li>Plafonnement des durées d’arrêts de travail.</li>
                    <li>Obligation de justification médicale au-delà de seuils définis.</li>
                    <li>Montée en puissance du contrôle par les services médicaux.</li>
                </ul>
                <p>Parallèlement, l’usage du Dossier Médical Partagé (DMP) devient contraignant, avec sanctions financières en cas de non-respect des obligations de consultation ou d’alimentation.</p>
            </Section>

            <Section title="Contraintes contractuelles indirectes">
                 <p>Des mesures indirectes contractuelles ajoutent des contraintes :</p>
                <ul className="list-disc list-inside space-y-2">
                    <li>Certains dispositifs incitatifs conditionnent l’exercice à l’usage exclusif des tarifs opposables.</li>
                    <li>La participation obligatoire à la permanence des soins.</li>
                    <li>Le tiers payant intégral.</li>
                    <li>L’absence de dépassements pour intégrer certaines structures ou expérimentations.</li>
                </ul>
            </Section>
            
            <p className="font-semibold text-gray-800 pt-4">
              Pris dans leur ensemble, ces dispositifs traduisent une réduction progressive de l’autonomie tarifaire, organisationnelle et clinique des professionnels de santé libéraux, au profit d’un pilotage accru par l’Assurance Maladie, faisant peser un risque systémique sur le modèle de l’exercice libéral.
            </p>

            <div className="pt-6">
                <h3 className="text-xl font-bold text-center mb-4">Tableau récapitulatif des mesures</h3>
                 <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="font-bold">Article</TableHead>
                                <TableHead className="font-bold">Mesure</TableHead>
                                <TableHead className="font-bold">Champ</TableHead>
                                <TableHead className="font-bold">Impact</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {measures.map((measure, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">{measure.article}</TableCell>
                                    <TableCell>{measure.title}</TableCell>
                                    <TableCell>{measure.scope}</TableCell>
                                    <TableCell className="text-red-700">{measure.impact}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>

            <div className="p-4 bg-blue-50 border-l-4 border-blue-500 text-blue-800 mt-8">
                <p className="font-bold">Conclusion</p>
                <p>Le PLFSS 2026 marque une inflexion claire vers un pilotage renforcé de l’exercice libéral par l’Assurance Maladie, reposant sur la contrainte financière, réglementaire et numérique. Nous restons vigilants et mobilisés.</p>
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
