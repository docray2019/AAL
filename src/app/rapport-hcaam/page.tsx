'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function RapportHcaamPage() {
  const points = [
    {
      title: "Les dépassements d’honoraires augmentent structurellement",
      items: [
        "Les dépassements atteignent 4,5 milliards d’euros en 2024, après une hausse accélérée depuis 2021.",
        "Cette dérive n’est plus conjoncturelle mais inscrite dans la structure même du système.",
        "Elle repose sur une dynamique propre : installation en secteur 2, tarification non révisée, comportements économiques.",
        "Cette progression alimente le renoncement aux soins et la défiance des patients.",
        "Elle met en péril l’équilibre du système conventionnel fondé sur le secteur 1."
      ]
    },
    {
      title: "Explosion des installations en secteur 2",
      items: [
        "Les jeunes spécialistes s’installent désormais à 75 % directement en secteur 2.",
        "Certaines spécialités dépassent 85 à 90 % (chirurgie, anesthésie, gynéco-obstétrique, ophtalmologie).",
        "Ce mouvement entraîne une raréfaction de l’offre à tarifs opposables.",
        "Le secteur 1 perd en attractivité du fait de tarifs insuffisamment revalorisés.",
        "À court terme, cela conduit à une quasi-disparition possible du secteur 1 pour les spécialistes."
      ]
    },
    {
      title: "Les actes techniques concentrent plus de 70 % des dépassements",
      items: [
        "Les dépassements touchent notamment les actes opératoires, les gestes techniques spécialisés et l’imagerie.",
        "Les actes cliniques (consultations) représentent une part bien plus faible.",
        "Cette concentration traduit l’écart croissant entre la valeur réelle des actes et leur tarification CCAM obsolète.",
        "Elle est particulièrement marquée chez les chirurgiens, anesthésistes, gynécologues et radiologues.",
        "Le problème est donc directement lié à la non-révision des tarifs techniques depuis 2005."
      ]
    },
    {
      title: "Les dépassements modifient le volume d’activité médicale",
      items: [
        "Lorsque les dépassements augmentent, les médecins ont tendance à réduire leur activité.",
        "Cela crée un cercle vicieux : temps médical disponible diminué, délais qui s’allongent, accès dégradé.",
        "Le revenu souhaité est atteint avec moins d’actes, ce qui réduit mécaniquement l’offre.",
        "Le phénomène est particulièrement visible dans les spécialités techniques.",
        "Cette logique économique contredit l’objectif d’améliorer l’accès aux soins."
      ]
    },
    {
      title: "Inégalités majeures au sein d’une même spécialité",
      items: [
        "Les taux de dépassement varient de 8 % à plus de 180 % chez les chirurgiens selon les déciles.",
        "Cette disparité se retrouve dans toutes les spécialités à dépassements élevés.",
        "Elle entraîne des écarts de revenus considérables, jusqu’à des rapports de 1 à 6.",
        "Ces inégalités ne reposent pas sur la qualité ni l’expertise, mais sur le marché local.",
        "Elles interrogent la cohérence du modèle libéral conventionné."
      ]
    },
    {
      title: "Forte hétérogénéité territoriale",
      items: [
        "Les dépassements varient fortement selon les régions et même d’un bassin de vie à l’autre.",
        "Ils sont plus élevés dans les zones urbaines attractives et les zones sous-dotées.",
        "Les patients n’ont pas le même accès à des tarifs opposables selon leur lieu de résidence.",
        "Cela renforce les inégalités sociales et territoriales de santé.",
        "Le rapport insiste sur l’urgence de corriger ces fractures géographiques."
      ]
    },
    {
      title: "Inefficacité des sanctions et du principe de “tact et mesure”",
      items: [
        "Le “tact et mesure” est flou, mal appliqué et rarement sanctionné.",
        "Les CPAM n’utilisent quasiment jamais les possibilités de pénalités financières.",
        "Les procédures disciplinaires ordinales restent symboliques et très rares.",
        "Le dispositif n’a donc aucune efficacité réelle face aux dépassements excessifs.",
        "Le rapport demande une restructuration complète du contrôle."
      ]
    },
    {
      title: "L’OPTAM n’arrive plus à contenir la hausse",
      items: [
        "Bien qu’utile, l’OPTAM montre un essoufflement net : progression trop lente, impact insuffisant.",
        "Son principe de « partage de gains » a dérivé en mécanisme de revalorisation tarifaire.",
        "Le plafond de 100 % de dépassement reste trop haut pour limiter la croissance.",
        "Une partie des spécialités l’utilisent surtout comme optimisation économique.",
        "Le rapport propose une refonte totale pour restaurer son efficacité."
      ]
    },
    {
      title: "Urgence absolue : révision de la CCAM (bloquée depuis 2005)",
      items: [
        "La CCAM n’a pas été mise à jour depuis 20 ans, ce qui crée un décalage massif entre travail réel et tarification.",
        "Les nouveaux actes ne sont pas intégrés, les anciens ne sont pas réévalués.",
        "Cela explique en grande partie la multiplication des dépassements d’honoraires.",
        "Le Haut Conseil des nomenclatures ne finira sa révision qu’en 2027.",
        "Le rapport demande sa traduction rapide en tarifs opposables, y compris par voie réglementaire."
      ]
    },
    {
      title: "Proposition phare : plafonner les dépassements",
      items: [
        "Le rapport rejette à la fois l’inaction et la suppression totale des dépassements.",
        "Il recommande un plafonnement national, assorti de règles simples et lisibles.",
        "Objectif : rendre les dépassements compatibles avec l’accès aux soins.",
        "Le plafond serait modulé selon les spécialités et les régions.",
        "Le plafonnement serait couplé à des sanctions automatiques en cas de dépassement."
      ]
    },
    {
      title: "Réformer profondément l’OPTAM",
      items: [
        "La réforme prévoit d’en faire un contrat renouvelable tous les 5 ans.",
        "Un non-renouvellement entraînerait une bascule automatique en secteur 1.",
        "Le montant de la prime serait indexé sur le taux réel de dépassements.",
        "“1 € d’OPTAM = 1 € de dépassement supprimé” deviendrait la règle.",
        "L’adhésion à l’OPTAM serait obligatoire pour toute nouvelle installation en secteur 2."
      ]
    },
    {
      title: "Exiger des contreparties aux médecins de secteur 2",
      items: [
        "Les médecins du secteur 2 bénéficient d’une liberté tarifaire, mais sans obligations associées.",
        "Le rapport propose d’introduire des contreparties : qualité, participation à la PDS, consultations avancées.",
        "Des indicateurs qualité seraient développés pour chaque spécialité.",
        "Les engagements seraient contrôlés et conditionneraient le maintien du secteur 2.",
        "C’est une transformation structurelle de la philosophie du secteur 2."
      ]
    },
    {
      title: "Encadrer strictement les dépassements sur certaines pathologies",
      items: [
        "Forfaitisation des dépassements lors d’épisodes de soins répétés (ex : cancer).",
        "Interdiction totale des dépassements pour les actes de prévention listés par la HAS.",
        "Suppression des dépassements pour les actes les plus importants dans les 4 spécialités principales.",
        "Objectif : protéger les patients dans les situations médicales les plus sensibles.",
        "C’est l’un des volets les plus concrets du rapport."
      ]
    },
    {
      title: "Mise en place d’un contrôle annuel systématique",
      items: [
        "Chaque médecin du secteur 2 serait contrôlé chaque année sur son niveau de dépassements.",
        "Ces contrôles deviendraient connus, visibles et opposables.",
        "Des sanctions financières seraient appliquées immédiatement en cas de dépassement excessif.",
        "Le dispositif serait piloté par les CPAM avec un cadre harmonisé nationalement.",
        "L’objectif est de rompre avec 30 ans d’absence de régulation."
      ]
    },
    {
      title: "Mieux protéger les patients (C2S + complémentaires)",
      items: [
        "Le rapport propose d’élargir l’accès à la complémentaire santé solidaire (C2S).",
        "Un mécanisme d’attribution automatique limiterait le non-recours massif.",
        "Les complémentaires seraient obligées de proposer deux contrats : un sans prise en charge des dépassements, un avec prise en charge totale.",
        "Ces mesures visent à réduire le reste à charge et les renoncements aux soins."
      ]
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button asChild variant="outline">
            <Link href="/ressources">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Link>
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center text-primary">
              Rapport parlementaire sur les dépassements d'honoraires
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {points.map((section, index) => (
              <div key={index} className="space-y-2 p-4 rounded-lg border bg-card shadow-sm">
                <h3 className="text-lg font-semibold text-secondary-foreground flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                  {section.title}
                </h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground pl-5">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
          <CardFooter className="flex flex-col items-center justify-center pt-6 gap-4">
             <Button asChild variant="link" className="text-center">
              <Link href="https://www.assemblee-nationale.fr/dyn/16/rapports/cs-droit-ass-mal/l16b2511_rapport-fond" target="_blank" rel="noopener noreferrer">
                Consulter les rapports <br /> sur le site de l'Assemblée nationale
              </Link>
            </Button>
            <Button asChild>
              <Link href="/solutions-hcaam">
                Solutions envisagées par le HCAAM
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
