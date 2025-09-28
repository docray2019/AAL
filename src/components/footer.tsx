import { Copyright } from 'lucide-react';
import Logo from '@/components/logo';

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <Logo />
          <p className="text-sm text-muted-foreground flex items-center">
            <Copyright className="h-4 w-4 mr-2" /> {new Date().getFullYear()} Syndicat AAL. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
