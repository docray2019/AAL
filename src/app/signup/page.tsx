'use client';
import { useState } from 'react';
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';

export default function SignupPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [installationYear, setInstallationYear] = useState<number | ''>('');
  const [practiceLocation, setPracticeLocation] = useState('');
  const [practiceSector, setPracticeSector] = useState('');
  const [healthcareNetwork, setHealthcareNetwork] = useState('');
  const [otherHealthcareNetwork, setOtherHealthcareNetwork] = useState('');
  const [onCallDuty, setOnCallDuty] = useState(false);
  const [upatouDuty, setUpatouDuty] = useState(false);
  const [reaDuty, setReaDuty] = useState(false);
  const [retirementAge, setRetirementAge] = useState<number | ''>('');
  const [aalMember, setAalMember] = useState(false);
  const [otherSyndicate, setOtherSyndicate] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    try {
      if (!auth || !firestore) {
        throw new Error("Les services Firebase ne sont pas disponibles.");
      }
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userProfile = {
        id: user.uid,
        firstName,
        lastName,
        birthDate,
        installationYear,
        practiceLocation,
        practiceSector,
        healthcareNetwork,
        otherHealthcareNetwork: healthcareNetwork === 'Autre' ? otherHealthcareNetwork : '',
        onCallDuty,
        upatouDuty,
        reaDuty,
        retirementAge,
        aalMember,
        otherSyndicate: aalMember ? '' : otherSyndicate,
      };

      await setDoc(doc(firestore, 'users', user.uid), userProfile);

      router.push('/');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 py-12 px-4">
      <div className="mb-8">
        <Image
          src="/image/IAlogoAAL.png"
          alt="IA AAL Logo"
          width={80}
          height={80}
          priority
          className="object-contain"
        />
      </div>
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Inscription</CardTitle>
          <CardDescription>Créez votre compte pour accéder à l'application AAL Info.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSignup}>
          <CardContent className="space-y-4">
            <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-3 rounded-md" role="alert">
              <p className="font-bold">Information</p>
              <p className="text-sm">Le compte pour cette application est différent de celui du site web du syndicat AAL.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom</Label>
                <Input id="firstName" required value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom</Label>
                <Input id="lastName" required value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </div>
            </div>
             <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2 relative">
                  <Label htmlFor="password">Mot de passe</Label>
                  <Input id="password" type={showPassword ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-8 text-gray-500">
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                 <div className="space-y-2 relative">
                  <Label htmlFor="confirmPassword">Confirmez le mot de passe</Label>
                  <Input id="confirmPassword" type={showPassword ? 'text' : 'password'} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                   <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-8 text-gray-500">
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="birthDate">Date de naissance</Label>
              <Input id="birthDate" type="date" required value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label htmlFor="installationYear">Année d'installation</Label>
                <Input id="installationYear" type="number" required value={installationYear} onChange={(e) => setInstallationYear(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="practiceLocation">Lieu d'exercice</Label>
                <Input id="practiceLocation" required value={practiceLocation} onChange={(e) => setPracticeLocation(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
                <Label>Secteur d'exercice</Label>
                <Select required onValueChange={setPracticeSector} value={practiceSector}>
                    <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un secteur" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="S1">S1</SelectItem>
                        <SelectItem value="S2 pur">S2 pur</SelectItem>
                        <SelectItem value="S2 OPTAM">S2 OPTAM</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label>Réseau de soins</Label>
                <Select onValueChange={setHealthcareNetwork} value={healthcareNetwork}>
                    <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez un réseau" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Ramsay">Ramsay</SelectItem>
                        <SelectItem value="Elsan">Elsan</SelectItem>
                        <SelectItem value="Vivalto">Vivalto</SelectItem>
                        <SelectItem value="Autre">Autre</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            {healthcareNetwork === 'Autre' && (
                <div className="space-y-2">
                    <Label htmlFor="otherHealthcareNetwork">Autre réseau de soins</Label>
                    <Input id="otherHealthcareNetwork" value={otherHealthcareNetwork} onChange={(e) => setOtherHealthcareNetwork(e.target.value)} />
                </div>
            )}

            <div className="space-y-3 pt-2">
              <Label>Gardes et astreintes</Label>
              <div className="flex items-center justify-between rounded-md border p-3">
                  <Label htmlFor="onCallDuty">Prise d'astreinte</Label>
                  <Switch id="onCallDuty" checked={onCallDuty} onCheckedChange={setOnCallDuty} />
              </div>
              <div className="flex items-center justify-between rounded-md border p-3">
                  <Label htmlFor="upatouDuty">Prise de garde (UPATOU)</Label>
                  <Switch id="upatouDuty" checked={upatouDuty} onCheckedChange={setUpatouDuty} />
              </div>
              <div className="flex items-center justify-between rounded-md border p-3">
                  <Label htmlFor="reaDuty">Garde de Réa</Label>
                  <Switch id="reaDuty" checked={reaDuty} onCheckedChange={setReaDuty} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="retirementAge">Âge prévu de départ à la retraite</Label>
              <Input id="retirementAge" type="number" required value={retirementAge} onChange={(e) => setRetirementAge(Number(e.target.value))} />
            </div>

            <div className="space-y-2 pt-2">
              <Label>Adhérent au syndicat AAL</Label>
                <RadioGroup onValueChange={(value) => setAalMember(value === 'true')} className="flex gap-4 pt-2">
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="true" id="aal-yes" />
                        <Label htmlFor="aal-yes">Oui</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <RadioGroupItem value="false" id="aal-no" />
                        <Label htmlFor="aal-no">Non</Label>
                    </div>
                </RadioGroup>
            </div>
            
            {!aalMember && (
                <div className="space-y-2">
                    <Label htmlFor="otherSyndicate">Si non, autre Syndicat</Label>
                    <Input id="otherSyndicate" value={otherSyndicate} onChange={(e) => setOtherSyndicate(e.target.value)} />
                </div>
            )}

            {error && <p className="text-red-500 text-sm">{error}</p>}
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" type="submit">S'inscrire</Button>
             <p className="text-sm text-center">
              Vous avez déjà un compte ?{' '}
              <Link href="/login" className="underline">
                Connectez-vous
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
