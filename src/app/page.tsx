import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Users, Info, Mail } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="https://www.syndicat-aal.fr/aal.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-10" />
      <div className="relative z-20">
        {/* Hero Section */}
        <section className="h-screen flex items-center justify-center text-center text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 drop-shadow-lg">
              Syndicat AAL
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 drop-shadow-md">
              Votre partenaire pour la défense et la promotion de vos droits professionnels.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg">
                <Link href="/adhesion">
                  Adhésion
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/presentation">
                  Présentation
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Nos Engagements</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Le Syndicat AAL s'engage à vous représenter et à défendre vos intérêts avec détermination et expertise.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 border rounded-lg hover:shadow-lg transition-shadow bg-card">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mx-auto mb-4">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Représentation Collective</h3>
                <p className="text-muted-foreground">
                  Nous portons votre voix auprès des instances décisionnelles pour améliorer vos conditions de travail.
                </p>
              </div>
              <div className="text-center p-6 border rounded-lg hover:shadow-lg transition-shadow bg-card">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mx-auto mb-4">
                  <Info className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Conseil et Assistance</h3>
                <p className="text-muted-foreground">
                  Nos experts vous accompagnent et vous conseillent sur toutes les questions juridiques et professionnelles.
                </p>
              </div>
              <div className="text-center p-6 border rounded-lg hover:shadow-lg transition-shadow bg-card">
                <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mx-auto mb-4">
                  <Mail className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Communication et Information</h3>
                <p className="text-muted-foreground">
                  Restez informé des dernières actualités et évolutions de votre secteur grâce à nos canaux de communication.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
