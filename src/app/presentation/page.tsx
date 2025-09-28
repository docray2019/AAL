import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import {PlaceHolderImages} from '@/lib/placeholder-images';

export default function PresentationPage() {
  const image1 = PlaceHolderImages.find(p => p.id === "presentation-1");
  const image2 = PlaceHolderImages.find(p => p.id === "presentation-2");

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Qui sommes-nous ?
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-muted-foreground">
            Le Syndicat AAL est une organisation dédiée à la défense des droits et des intérêts de ses membres.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-4">Notre Mission</h2>
            <p className="text-muted-foreground text-lg mb-6">
              Notre mission principale est d'assurer une représentation forte et efficace pour nos adhérents. Nous nous efforçons d'améliorer constamment les conditions de travail, de garantir la sécurité de l'emploi et de promouvoir une juste rémunération pour tous.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                <span><span className="font-semibold">Négocier</span> des conventions collectives avantageuses.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                <span><span className="font-semibold">Offrir un soutien</span> juridique et un conseil personnalisé.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-6 w-6 text-primary mr-3 mt-1 flex-shrink-0" />
                <span><span className="font-semibold">Agir</span> pour la santé et la sécurité au travail.</span>
              </li>
            </ul>
          </div>
          {image1 && (
            <div className="rounded-lg overflow-hidden shadow-xl">
              <Image
                src={image1.imageUrl}
                alt={image1.description}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                data-ai-hint={image1.imageHint}
              />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {image2 && (
             <div className="rounded-lg overflow-hidden shadow-xl lg:order-last">
              <Image
                src={image2.imageUrl}
                alt={image2.description}
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                data-ai-hint={image2.imageHint}
              />
            </div>
          )}
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-4">Nos Valeurs</h2>
            <p className="text-muted-foreground text-lg mb-6">
              Solidarité, équité et transparence sont les piliers de notre action. Nous croyons en la force du collectif pour faire avancer les droits de chacun.
            </p>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Solidarité</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Nous sommes unis et soutenons chaque membre face aux difficultés professionnelles.</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Équité</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Nous luttons pour un traitement juste et égal pour tous, sans discrimination.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
