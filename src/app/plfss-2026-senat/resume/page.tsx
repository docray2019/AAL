'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="space-y-2">
        <h3 className="text-lg font-semibold text-primary">{title}</h3>
        <div className="text-gray-800 dark:text-gray-200">{children}</div>
    </div>
);

export default function PlfssResumePage() {
  const points = [
      {
          title: "A. Des mesures de rendement au détriment de l’accès aux soins",
          content: (
              <>
                  <p>Le texte accumule des mesures de rendement sans vision d’ensemble, au détriment de l’accès aux soins et des professionnels.</p>
                  <ul className="list-disc space-y-2 pl-5 mt-2">
                      <li><strong>Extension des franchises et participations forfaitaires :</strong> elles deviennent un outil de collecte financière, non de responsabilisation.</li>
                      <li><strong>Risque pour les patients en ALD :</strong> le doublement prévu des franchises ferait peser jusqu’à 100 € de reste à charge annuel supplémentaire.</li>
                      <li>La commission demande la <strong>suppression de l’article 18</strong> pour préserver l’accessibilité financière aux soins.</li>
                      <li><strong>Article 28 :</strong> opposition à la limitation des durées d’arrêts de travail, jugée arbitraire et entraînant une surcharge injustifiée de consultations.</li>
                      <li><strong>ALD non exonérante (article 29) :</strong> dispositif inefficace, dont la suppression n’est acceptable qu’avec un accompagnement solide pour le retour à l’emploi.</li>
                      <li><strong>Article 34 :</strong> inquiétude sur les modifications de l’accès précoce aux médicaments, dispositif pourtant crucial pour les innovations (notamment en cancérologie).</li>
                      <li><strong>Article 35 :</strong> rejet du référencement sélectif de médicaments, risquant de fragiliser l’industrie et d’aggraver les pénuries.</li>
                  </ul>
              </>
          )
      },
      {
          title: "B. Dispositifs jugés inadaptés pour les territoires",
          content: (
               <ul className="list-disc space-y-2 pl-5 mt-2">
                  <li><strong>Article 21 :</strong> difficultés sur la réforme des docteurs juniors, inquiétudes des étudiants et manque de préparation.</li>
                  <li>Opposition à la création d’un nouveau contrat territorial de médecins, jugé inutile ; préférence pour une modulation de rémunération en zones sous-denses.</li>
                  <li>Préférence pour des antennes pharmaceutiques plutôt que pour de nouvelles officines dans les zones isolées.</li>
                  <li>Encadrement des structures de soins non programmés : la commission veut repartir du compromis trouvé l’an dernier.</li>
                  <li><strong>Article 21 bis :</strong> opposition aux “maisons France Santé”, jugées comme un simple affichage politique sans impact réel.</li>
                  <li>Suppression de la labellisation France Santé et des nouvelles CPTS (“Communautés France Santé”).</li>
                  <li>Pérennisation du dispositif Osys, permettant aux pharmaciens de prendre en charge certaines situations cliniques.</li>
              </ul>
          )
      },
      {
          title: "C. Mesures sanctionnant les professionnels",
          content: (
              <ul className="list-disc space-y-2 pl-5 mt-2">
                  <li><strong>Articles 24 et 24 bis :</strong> rejet du pouvoir unilatéral de baisse des tarifs par l’Uncam ou le Gouvernement.</li>
                  <li><strong>Article 26 :</strong> rejet de la taxation des dépassements, jugée injuste et inefficace ; de même pour l’article 26 bis.</li>
                  <li><strong>Article 31 :</strong> rejet des sanctions pour non-consultation du DMP, au profit d’un système incitatif.</li>
                  <li><strong>Article 18 (collecte des franchises par les soignants) :</strong> opposition ferme, car cela enlèverait du temps médical et créerait des tensions.</li>
              </ul>
          )
      },
      {
          title: "D. Mesures positives mais limitées",
          content: (
              <>
                  <p>Quelques mesures soutenues :</p>
                   <ul className="list-disc space-y-2 pl-5 mt-2">
                      <li>parcours de prévention (avec vigilance) ;</li>
                      <li>obligations vaccinales ciblées ;</li>
                      <li>expérimentation haltes soins addictions ;</li>
                      <li>consultation ménopause ;</li>
                      <li>incitations financières pour la qualité des soins (article 27) ;</li>
                      <li>tiers-payant contre biosimilaires (article 33) ;</li>
                      <li>aides à la décision médicale (article 30) ;</li>
                      <li>don de masques avant péremption (article 32) ;</li>
                      <li>suppression en 2027 du contrat de début d’exercice ARS ;</li>
                      <li>élargissement des compétences en appareillage ;</li>
                      <li>évolutions techniques sur remboursement et facturation ; pour page resumé 20 points</li>
                  </ul>
              </>
          )
      }
  ];

  return (
    <div className="relative flex min-h-screen flex-col items-center bg-gray-100 p-4 dark:bg-gray-900 py-12">
      <Image
        src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Background"
        fill
        className="object-cover -z-10"
        data-ai-hint="medical doctor"
      />
      <div className="absolute inset-0 bg-black/70 -z-10" />

      <Card className="w-full max-w-4xl bg-white/90 backdrop-blur-sm dark:bg-black/80">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center text-primary">
            Résumé en 20 points du texte après passage à la CAS*
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {points.map((section, index) => (
            <Section key={index} title={section.title}>
              {section.content}
            </Section>
          ))}
           <div className="pt-4 text-sm text-muted-foreground text-center italic">
                *CAS: Commission des Affaires Sociales
            </div>
        </CardContent>
      </Card>
      <div className="mt-8 text-center">
        <Button asChild>
          <Link href="/plfss-2026-senat">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour
          </Link>
        </Button>
      </div>
    </div>
  );
}
