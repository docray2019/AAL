'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Check, X } from 'lucide-react';
import Link from 'next/link';

const articles = [
    {
        title: "ARTICLE 21 – Réforme du stage d’internat en médecine générale + régulation des soins non programmés",
        extract: "Extraits : PLFSS 2026 _projet-loi",
        points: [
            {
                title: "Stage des internes de dernière année (DES médecine générale)",
                details: "L’article introduit un nouvel article L.162-5-11 du Code de la sécurité sociale :",
                items: [
                    "Les étudiants doivent appliquer les tarifs conventionnels sans dépassement.",
                    "Les patients sont dispensés d’avance de frais pour la part AMO.",
                    "Les honoraires ne sont pas versés aux internes en tiers payant : un circuit financier dérogatoire est créé.",
                    "La rémunération des internes est assurée par le CHU, déduction faite de ce qu’ils perçoivent des patients non remboursés.",
                    "C’est une réforme lourde du nouveau stage en autonomie supervisée, cœur du « dernier stage ambulatoire »."
                ]
            },
            {
                title: "Encadrement des soins non programmés",
                details: "Ajout dans l’article L.162-14-1 : possibilité de réserver certains actes aux structures SNSP (structures de soins non programmés). Objectif : éviter le dumping tarifaire et structurer l’offre."
            }
        ],
        analysis: {
            advantages: ["Structuration des soins non programmés, cohérence territoriale"],
            risks: ["Surcharge sur MG déjà installés", "Complexité du circuit de facturation", "Réforme très contestée par les internes"]
        }
    },
    {
        title: "ARTICLE 22 – Simplification et sécurisation de la facturation hospitalière",
        extract: "Extraits : PLFSS 2026 _projet-loi et PLFSS 2026 _projet-loi",
        points: [
            {
                title: "Transmission électronique obligatoire",
                details: "Nouvel article L.161-36 : Les hôpitaux doivent obligatoirement transmettre par voie électronique :",
                items: [
                    "documents nécessaires à la prise en charge AMO,",
                    "documents nécessaires au tiers payant AMC,",
                    "documents nécessaires pour déterminer la part complémentaire."
                ]
            },
            {
                title: "Suppression d’avis obligatoires",
                details: "Dans plusieurs articles (L.162-22-18 et L.162-23), les avis des fédérations hospitalières sont supprimés → accélération des décisions tarifaires."
            },
            {
                title: "Sécurisation du financement",
                details: "Le texte modifie de nombreux articles pour :",
                items: [
                    "simplifier la facturation,",
                    "réduire les tensions de trésorerie,",
                    "sécuriser la facturation dans les groupements (GCS)."
                ]
            }
        ],
        analysis: {
            advantages: ["Simplification (factures, recouvrement, relation AMC)", "Réduction des impayés"],
            risks: ["Intégration technique lourde (logiciels hospitaliers, flux AMC)", "Possibilité de réduire la marge de négociation des hôpitaux"]
        }
    },
    {
        title: "ARTICLE 24 – Baisse unilatérale des tarifs par l’UNCAM en cas de “rentabilité excessive”",
        extract: "Extraits : PLFSS 2026 _projet-loi et PLFSS 2026 _projet-loi",
        points: [
            {
                title: "Principe : baisse des tarifs si rentabilité excessive",
                details: "Les ministres de la Santé et de la Sécurité sociale peuvent demander à l’UNCAM :",
                items: [
                    "d’engager des négociations pour baisser un tarif (acte, secteur, matériel).",
                    "Si échec → baisse unilatérale par le DG de l’UNCAM."
                ]
            },
            {
                title: "Évaluation de la rentabilité",
                details: "Le texte prévoit une analyse économique, basée sur :",
                items: [
                    "données comptables,",
                    "études de coûts,",
                    "statistiques sectorielles.",
                    "En cas de refus de transmettre ses données → sanction financière jusqu’à 1 % des honoraires."
                ]
            },
            {
                title: "Secteurs ciblés",
                details: "Mention explicite : radiothérapie (rentabilité jugée abusive)."
            }
        ],
        analysis: {
            advantages: ["Outil puissant contre les « rentes » (texte gouvernemental)"],
            risks: ["Rupture potentielle du dialogue conventionnel", "Danger pour les activités où les coûts réels sont mal documentés", "Risque de nivellement par le bas, avec démotivation des spécialistes"]
        }
    },
    {
        title: "ARTICLE 26 – Surcotisation des activités non conventionnées + réforme du titre IV du Livre VI",
        extract: "Extraits : PLFSS 2026 _projet-loi et PLFSS 2026 _projet-loi",
        points: [
            {
                title: "Objectif politique affiché : pénaliser les dépassements d’honoraires",
                details: "Le texte modifie la structure du chapitre 6 du Livre VI du CSS, avec un message clair :",
                items: [
                    "renforcer l’incitation à exercer en secteur conventionné (secteur 1 ou 2 OPTAM),",
                    "surcotisation des revenus non conventionnés.",
                    "C’est une réécriture complète de L.646-1 et suivants."
                ]
            },
            {
                title: "Réforme des cotisations “maternité – décès”",
                details: "Le taux actuel de 3,25 % est remplacé par un taux fixé par décret. → donc hausse possible sans retour devant le Parlement."
            },
            {
                title: "Réorganisation des prestations vieillesse",
                details: "Le chapitre sur les “prestations complémentaires de vieillesse” est renuméroté intégralement (L.645-* → L.646-*)."
            }
        ],
        analysis: {
            advantages: ["Cible clairement les médecins secteur 2 « à dépassements élevés »", "Liberté gouvernementale accrue pour augmenter les surcotisations"],
            risks: ["Pression financière forte sur les S2 hors OPTAM", "Risque de décrochage de l’exercice libéral et bascule vers le non-conventionnement", "Aucune mesure pour rendre le secteur 1 attractif"]
        }
    }
];

export default function PiegesPlfss2026Page() {
    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-6">
                    <Button asChild variant="outline">
                        <Link href="/ressources">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Retour aux ressources
                        </Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold text-center text-destructive">
                            Les pièges du PLFSS 2026
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-8">
                        {articles.map((article, index) => (
                            <div key={index} className="space-y-4 p-4 rounded-lg border bg-card shadow-sm">
                                <h2 className="text-xl font-bold text-primary">{article.title}</h2>
                                <CardDescription>{article.extract}</CardDescription>
                                {article.points.map((point, pointIndex) => (
                                    <div key={pointIndex} className="pl-4">
                                        <h3 className="text-lg font-semibold">{point.title}</h3>
                                        {point.details && <p className="text-muted-foreground italic text-sm">{point.details}</p>}
                                        {point.items && (
                                            <ul className="list-disc list-inside space-y-1 mt-2">
                                                {point.items.map((item, itemIndex) => (
                                                    <li key={itemIndex} className="text-gray-700">{item}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                ))}
                                <div className="mt-4 p-3 bg-gray-50 rounded-md">
                                    <h4 className="font-semibold text-lg mb-2">🔍 Analyse :</h4>
                                    <div className="space-y-2">
                                        {article.analysis.advantages.map((adv, i) => (
                                            <div key={i} className="flex items-start">
                                                <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                                <p className="text-green-700">{adv}</p>
                                            </div>
                                        ))}
                                        {article.analysis.risks.map((risk, i) => (
                                            <div key={i} className="flex items-start">
                                                <X className="h-5 w-5 text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                                                <p className="text-red-700">{risk}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                 <div className="mt-8 text-center">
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
