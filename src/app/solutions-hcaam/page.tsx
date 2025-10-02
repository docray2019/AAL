'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function SolutionsHcaamPage() {
  const data = {
    title: "Pistes d'action pour les pouvoirs publics selon le rapport HCAAM",
    sections: [
      {
        category: 'Axes prioritaires suggérés par le diagnostic',
        subsections: [
          {
            title: 'Renforcer la régulation du secteur 2',
            items: [
              "Restreindre l'accès au secteur 2 : Revenir sur les élargissements successifs qui ont rendu la majorité des spécialistes éligibles",
              "Rendre l'Optam plus contraignant : Transformer ce dispositif facultatif en obligation, ou sanctionner effectivement le non-respect des engagements",
              "Limiter ou encadrer les dépassements : Fixer des plafonds ou des taux maximaux de dépassement",
            ],
          },
          {
            title: 'Améliorer la couverture des patients',
            items: [
              "Renforcer l'effectivité de la C2S : Lutter contre le non-recours (44% actuellement) par des campagnes d'information et l'attribution automatique",
              "Contrôler les refus de soins : Sanctionner les médecins qui facturent illégalement des dépassements aux bénéficiaires de la C2S",
              "Harmoniser les garanties complémentaires : Réduire les écarts entre contrats individuels (faibles garanties) et collectifs",
            ],
          },
          {
            title: 'Réguler les tarifs opposables',
            items: [
              "Revaloriser les tarifs de certaines spécialités : Corriger les inadéquations tarifaires qui poussent certains médecins vers le secteur 2 (psychiatrie, pédiatrie, dermatologie)",
              "Finaliser la refonte de la CCAM : Assurer une hiérarchisation des actes cohérente avec l'effort médical et le coût réel",
              "Différencier les tarifs selon les territoires : Tenir compte des différences de charges (loyers, salaires)",
            ],
          },
          {
            title: "Améliorer la répartition territoriale",
            items: [
                "Créer des incitations à l'installation en zones sous-dotées : Aides financières, meilleures conditions d'exercice",
                "Développer l'offre publique et à tarif opposable : Centres de santé, consultations hospitalières",
                "Conditionner l'accès au secteur 2 à une activité minimale en zone sous-dotée ou en secteur 1",
            ]
          },
          {
            title: "Renforcer la transparence et l'information",
            items: [
                "Rendre les tarifs obligatoirement affichables et comparables en ligne",
                "Simplifier le système : Réduire la complexité (Optam/non-Optam, multiples bases de remboursement)",
                "Informer les patients sur leurs droits et les alternatives à tarif opposable"
            ]
          },
          {
            title: "Mesures spécifiques par type d'acte",
            items: [
                "Garantir des tarifs opposables pour les actes essentiels : Dépistages (coloscopie, mammographie), chirurgies du cancer",
                "Interdire les dépassements pour certains actes jugés prioritaires de santé publique"
            ]
          }
        ],
      },
      {
        category: 'Les limites des dispositifs actuels',
        items: [
          "L'Optam, bien que suivi par 53% des éligibles, n'empêche pas 40% des adhérents de ne pas respecter leurs engagements",
          "Son coût pour l'assurance maladie est élevé (certaines études l'estiment à 5€ pour 1€ de dépassement évité)",
          "Les médecins pratiquant les dépassements les plus élevés n'y adhèrent généralement pas",
        ],
      },
      {
        category: "L'urgence d'agir",
        items: [
            "Le rapport conclut sur un risque systémique majeur : avec 74% des nouveaux spécialistes installés en secteur 2, le phénomène va s'amplifier. Les pouvoirs publics sont appelés à agir rapidement avant que la situation ne devienne irréversible et que le secteur 2 ne devienne définitivement la norme, remettant en cause les principes fondateurs de la sécurité sociale.",
            "La suite des travaux du HCAAM devrait préciser quelles combinaisons de mesures seraient les plus efficaces et acceptables politiquement."
        ]
      },
    ],
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button asChild variant="outline">
            <Link href="/rapport-hcaam">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Link>
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              {data.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {data.sections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h3 className="text-xl font-semibold">{section.category}</h3>
                {section.subsections ? (
                  section.subsections.map((subsection, subIndex) => (
                    <div key={subIndex} className="space-y-2 pl-4">
                      <h4 className="text-lg font-semibold">{subsection.title}</h4>
                      <ul className="list-disc list-inside space-y-1 text-gray-700">
                        {subsection.items.map((item, itemIndex) => (
                          <li key={itemIndex}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))
                ) : (
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {section.items?.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
