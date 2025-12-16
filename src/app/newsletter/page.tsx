'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ArrowLeft, Landmark, Linkedin, Phone, MapPin } from 'lucide-react';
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

            <div className="space-y-4">
                <h3 className="text-xl font-bold">Situation parlementaire</h3>
                <p>Le Sénat a rejeté l'ensemble du texte sans l'examiner en deuxième lecture. Le texte revient <strong className="font-bold">mardi 16 décembre à l'Assemblée nationale</strong> pour un vote définitif, et le gouvernement peut encore le modifier par amendement, à tout moment. <strong className="font-bold">Rien n'est donc réglé.</strong></p>
            </div>
            
            <div className="space-y-4">
                <h3 className="text-xl font-bold">Durcir la mobilisation</h3>
                <p><strong className="font-bold">C'est maintenant qu'il faut durcir la mobilisation.</strong></p>
                <p>La plateforme d'inscription à l'Opération Bruxelles est ouverte jusqu'au <strong className="font-bold">20 décembre</strong>. Passé ce délai, les inscriptions se feront au cas par cas, via les secrétariats.</p>
                <p>Les syndicats de médecins généralistes, de spécialistes et le syndicat des internes ont rejoint le mouvement. <strong className="font-bold">Des arrêts d'activité sont programmés entre le 5 et le 15 janvier.</strong></p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Protocole d'action</h3>
              <ul className="list-disc list-inside space-y-2 pl-4">
                  <li><strong className="font-bold">À partir du 5 janvier</strong> : préparation de l'exil par la diminution ou l'arrêt des activités selon les spécialités, afin que le vendredi 9 janvier au matin, nous n'ayons plus de patients hospitalisés, ce qui imposerait d'assurer la continuité des soins.</li>
                  <li><strong className="font-bold">À compter du vendredi 9 janvier</strong> : arrêt total des activités, urgences comprises, qui seront transférées à l'hôpital public.</li>
                  <li>Les modalités de réquisition ont été précisées lors de notre précédente newsletter, en cas de pression ou de difficulté, <strong className="font-bold">contactez-nous immédiatement</strong>.</li>
                  <li><strong className="font-bold">Départ de Paris pour Bruxelles le dimanche 11 janvier à midi</strong>, retour à Paris le mercredi 14 janvier en fin de journée.</li>
              </ul>
              <p>L'intersyndicale a décidé d'une <strong className="font-bold">manifestation nationale commune samedi 10 janvier 2026 à Paris</strong>. Nous y participerons pleinement.</p>
              <p><strong className="font-bold">Tous les blocs opératoires des cliniques sont concernés et impactés par ce mouvement.</strong></p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">L'union fait la force</h3>
              <p><strong className="font-bold">Plus nous serons nombreux, plus nous pèserons sur le gouvernement.</strong> Notre mobilisation est exemplaire : elle démontre la cohésion, la responsabilité et la détermination des acteurs du bloc opératoire à défendre leur exercice, leur reconnaissance et l'avenir de la médecine libérale.</p>
              <p><strong className="font-bold">Inscrivez-vous. Faites inscrire vos confrères.</strong></p>
              <p>Il est encore temps pour les plus hésitants de prendre conscience du danger et de la dimension historique du mouvement.</p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold">Objectifs</h3>
              <ol className="list-decimal list-inside space-y-1 pl-4">
                <li>Continuer à peser sur le PLFSS 2026</li>
                <li>Dans un deuxième temps, peser sur la négociation conventionnelle (les attaques contre le secteur 2 ne tarderont pas à revenir)</li>
              </ol>
            </div>

            <div className="space-y-4">
                <h3 className="text-xl font-bold">Prochaines communications</h3>
                <p>Nous vous tiendrons informés dès <strong className="font-bold">mardi 16 décembre au soir</strong> et tiendrons une <strong className="font-bold">conférence de presse le jeudi 18 décembre</strong>.</p>
            </div>

            <Alert variant="destructive">
              <AlertTitle>🔴 RAPPEL IMPORTANT</AlertTitle>
              <AlertDescription>
                <p className="font-bold">Seules les inscriptions réglées sont comptabilisées et valident votre participation.</p>
                <div className="my-2 p-3 bg-gray-100 dark:bg-gray-800 rounded-md text-center">
                    <p>LOGIN : <strong className="font-mono">LEBLOC</strong></p>
                    <p>MDP : <strong className="font-mono">BRUX@2026</strong></p>
                </div>
              </AlertDescription>
            </Alert>

            <div className="text-center pt-4">
                <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-300 text-lg px-8 py-6">
                    <Link href="/operation-bruxelles">
                        Je m'engage dès maintenant en cliquant ici
                        <Landmark className="ml-2 h-5 w-5" />
                    </Link>
                </Button>
            </div>

            <div className="space-y-4">
                <h3 className="text-xl font-bold">Information et échanges</h3>
                <p>Nous restons disponibles pour continuer d'expliquer la situation et les conséquences du PLFSS 2026 sur notre exercice dans le cadre de visioconférences avec les CME ou des représentants des blocs opératoires.</p>
                <p>Si vous souhaitez organiser un échange, nous sommes à votre disposition.</p>
                <p>N'hésitez pas à nous contacter.</p>
                <p>Merci de votre mobilisation et de votre engagement.</p>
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

            <Alert variant="destructive">
              <AlertTitle>⚠️ Conseil OPTAM-ACO</AlertTitle>
              <AlertDescription>
                <p className="font-bold">Même si vous avez signé l'avenant OPTAM-ACO, nous vous conseillons de le quitter !</p>
                <p>Nous contacter si besoin.</p>
              </AlertDescription>
            </Alert>

            <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                    <CardTitle className="text-blue-800 text-xl">Soutien aux jeunes confrères</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <p>Pour aider concrètement et financièrement les internes à rejoindre l'opération, <strong className="font-bold">LE BLOC, via l'UCDF, centralise les dons</strong>.</p>
                    <div className="text-sm space-y-1 p-3 bg-white rounded-md border">
                        <p className="font-semibold">Coordonnées bancaires pour les dons par virement :</p>
                        <p><strong className="font-medium">Titulaire</strong> : UCDF Internes/Assistants</p>
                        <p><strong className="font-medium">IBAN</strong> : FR83 3000 2004 2600 0044 5052 S49</p>
                        <p><strong className="font-medium">BIC</strong> : CRLYFRPP</p>
                        <p><strong className="font-medium">Objet</strong> : Don – Soutien internes Bruxelles</p>
                    </div>
                     <p className="pt-2">Vous pouvez également adresser un chèque à l'ordre de l'UCDF, en précisant « Soutien internes Bruxelles » au dos, à l'adresse suivante :</p>
                     <p className="font-semibold">LE BLOC – 6 rue Pétrarque – 31000 Toulouse</p>
                </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Modalités pratiques</h3>
              <p>L'organisation de l'opération BRUXELLES est lourde, exige des engagements financiers et un minimum de discipline.</p>
              <p>Vous recevrez une <strong className="font-bold">attestation fiscale</strong> pour ceux déjà inscrits, puis au fur et à mesure pour les prochains.</p>
              <p>Les <strong className="font-bold">informations pratiques</strong> (rendez-vous, départ, hôtel, programme…) vous seront transmises début décembre.</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Adhérer, c'est agir</h3>
              <p>La médecine libérale spécialisée traverse sans doute l'une des périodes les plus critiques de son histoire. <strong className="font-bold">Nos responsabilités, notre autonomie, et les fondements de notre exercice sont en jeu.</strong></p>
              <p>Dans ce contexte, <strong className="font-bold">l'engagement individuel et collectif ne peut plus attendre</strong>.</p>
              <p>Adhérer, c'est choisir de peser sur les décisions qui dessinent l'avenir de notre profession.</p>
              <div className="text-center pt-4">
                  <Button asChild>
                      <Link href="https://www.syndicat-aal.fr/3-adhesion-aal" target="_blank" rel="noopener noreferrer">
                          Rejoignez-nous ou renouvelez <br /> votre adhésion pour 2025
                      </Link>
                  </Button>
              </div>
              <p className="text-center font-bold">Le moment est décisif.</p>
            </div>

            <Alert variant="destructive">
              <AlertTitle>⚠️ Important</AlertTitle>
              <AlertDescription>
                <p><strong className="font-bold">Ne transférez pas cette newsletter</strong>, cela peut perturber la réception de nos envois futurs ! Le transfert peut entraîner votre désinscription ou empêcher la réception de nos prochains envois.</p>
                <p>Pour partager nos newsletters : invitez vos contacts à s'inscrire directement sur notre site web (conformément au RGPD).</p>
              </AlertDescription>
            </Alert>

            <div className="pt-6 text-center">
                <p className="font-semibold">Contact</p>
                <p>Membre fondateur du syndicat représentatif LE BLOC</p>
                <p>Union AAL-SYNGOF-UCDF</p>
                <div className="flex justify-center items-center gap-4 mt-2">
                    <Link href="tel:+33777729307" className="flex items-center gap-1 text-blue-600 hover:underline">
                        <Phone size={16} />
                        +33 (0)7 77 72 93 07
                    </Link>
                    <Link href="https://www.google.com/maps/search/?api=1&query=6+RUE+PÉTRARQUE,+31000+TOULOUSE" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                        <MapPin size={16} />
                        6 RUE PÉTRARQUE, 31000 TOULOUSE
                    </Link>
                </div>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
