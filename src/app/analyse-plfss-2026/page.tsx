'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function AnalysePlfss2026Page() {
  const measures = [
    { article: "Art. 73", title: "Minoration des tarifs des établissements lorsque des honoraires libéraux sont facturés", scope: "SMR (ex-SSR) et psychiatrie — MCO exclu", impact: "Pression économique indirecte sur les praticiens libéraux exerçant en établissement ; précédent juridique dangereux." },
    { article: "Art. 54", title: "Parcours d’accompagnement préventif (interdiction des dépassements)", scope: "Soins de ville (actes intégrés au parcours)", impact: "Atteinte directe à la liberté tarifaire." },
    { article: "Art. 77–78", title: "Révision de la nomenclature et fixation tarifaire unilatérale", scope: "Tous professionnels conventionnés", impact: "Affaiblissement du dialogue conventionnel ; risque de baisse tarifaire imposée." },
    { article: "Art. 61", title: "Encadrement des arrêts de travail (plafonnement, justification)", scope: "Prescripteurs libéraux", impact: "Contrôle accru de la pratique ; pression médico-administrative." },
    { article: "Art. 85", title: "Obligations DMP + sanctions financières", scope: "Tous professionnels de santé", impact: "Charge administrative supplémentaire + risque de pénalités financières." },
    { article: "Art. 60", title: "Contrats et structures incitatives (obligations tarifaires et organisationnelles)", scope: "Jeunes installés, structures non programmées", impact: "Restriction de l’autonomie économique et organisationnelle." },
    { article: "Art. 76 — 26 bis", title: "Fin du remboursement des prescriptions des médecins non conventionnés (secteur 3)", scope: "Entrée en vigueur : 1er janvier 2027. Exceptions : prescriptions gratuites pour soi / proches", impact: "Pression majeure vers le conventionnement ; restriction d’accès aux soins hors convention ; risque de rupture de parcours pour certains patients." },
  ];

  const summaryPoints = [
      "1. Interdiction des dépassements pour les nouveaux parcours de prévention.",
      "2. Baisse des tarifs des cliniques (SMR/Psy) si des honoraires libéraux y sont facturés.",
      "3. Pouvoir de l'Assurance Maladie de fixer unilatéralement les tarifs sans accord conventionnel.",
      "4. Fin du remboursement des actes et prescriptions pour les patients consultant en secteur 3.",
      "5. Plafonnement et contrôle renforcé des arrêts de travail.",
      "6. Sanctions financières pour non-respect des obligations liées au DMP.",
      "7. Contrats incitatifs conditionnant l'exercice aux tarifs opposables et au tiers payant intégral.",
      "8. Restriction de l’autonomie pour les jeunes installés via des contrats incitatifs.",
      "9. Affaiblissement général du paritarisme et du dialogue conventionnel.",
      "10. Risque systémique sur l'autonomie clinique, tarifaire et organisationnelle de l'exercice libéral."
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">PLFSS 2026 — Analyse des menaces pour l’exercice libéral (Syndicat AAL)</CardTitle>
            <CardDescription className="text-center">MAJ : 19/12/2025</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-800">
            <p>Ce document synthétise les principales dispositions du PLFSS 2026, adoptées à l’Assemblée nationale, ayant un impact direct ou indirect sur l’exercice des professionnels de santé libéraux.</p>

            <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-800">
                <p><strong className="font-bold">Le PLFSS 2026 marque un durcissement net de la régulation de l’exercice libéral.</strong></p>
            </div>
            
            <Card className="bg-amber-50 border-amber-300 shadow-none">
              <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                  <AlertTriangle className="w-8 h-8 text-amber-600" />
                  <CardTitle className="text-xl text-amber-800">Les 10 menaces clés en résumé</CardTitle>
              </CardHeader>
              <CardContent>
                  <ul className="space-y-2 text-sm text-amber-900">
                      {summaryPoints.map((point, index) => (
                          <li key={index} className="flex items-start">
                              <span className="mr-2 font-medium">{point.split('.')[0]}.</span>
                              <span className="flex-1">{point.substring(point.indexOf('.') + 1).trim()}</span>
                          </li>
                      ))}
                  </ul>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <p>Il encadre plus strictement les dépassements d’honoraires :</p>
              <ul className="list-disc list-inside space-y-1 pl-4">
                <li>certaines nouvelles prises en charge (notamment les parcours d’accompagnement préventif) excluent toute possibilité de dépassement ;</li>
                <li>les établissements privés de SMR et de psychiatrie voient leurs tarifs nationaux minorés lorsque des honoraires libéraux sont facturés en leur sein — le MCO étant à ce stade exclu, mais un précédent préoccupant est créé.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <p>L’Assurance Maladie obtient des pouvoirs renforcés de fixation unilatérale des tarifs, notamment via :</p>
               <ul className="list-disc list-inside space-y-1 pl-4">
                <li>la révision de la nomenclature,</li>
                <li>la possibilité d’arrêter les tarifs par voie réglementaire en l’absence d’accord conventionnel.</li>
              </ul>
              <p>Cela affaiblit le cadre du dialogue conventionnel et expose les libéraux à des baisses tarifaires imposées.</p>
            </div>

            <p>Le texte pénalise l’exercice hors convention, en le rendant inopérant pour le patient (plus de remboursement). Le système est ainsi verrouillé dans la convention.</p>

            <div className="space-y-4">
               <p>Le texte renforce les dispositifs de maîtrise médicalisée :</p>
               <ul className="list-disc list-inside space-y-1 pl-4">
                  <li>plafonnement des durées d’arrêts de travail,</li>
                  <li>obligation de justification médicale au-delà de seuils définis,</li>
                  <li>montée en puissance du contrôle par les services médicaux.</li>
               </ul>
                <p>Parallèlement, l’usage du Dossier Médical Partagé (DMP) devient contraignant, avec sanctions financières en cas de non-respect des obligations de consultation ou d’alimentation.</p>
            </div>
           
            <div className="space-y-4">
                 <p>Des mesures indirectes contractuelles ajoutent des contraintes :</p>
                <ul className="list-disc list-inside space-y-1 pl-4">
                    <li>certains dispositifs incitatifs conditionnent l’exercice à l’usage exclusif des tarifs opposables,</li>
                    <li>la participation obligatoire à la permanence des soins,</li>
                    <li>le tiers payant intégral,</li>
                    <li>l’absence de dépassements pour intégrer certaines structures ou expérimentations.</li>
                </ul>
            </div>
            
            <p className="font-semibold pt-4">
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
