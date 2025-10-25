'use client';
import { useState, useEffect } from 'react';
import { useUser, useFirestore, useAuth, useMemoFirebase } from '@/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { reauthenticateWithCredential, EmailAuthProvider, updatePassword, sendPasswordResetEmail } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    birthDate: '',
    installationYear: '' as number | '',
    practiceLocation: '',
    practiceSector: '',
    healthcareNetwork: '',
    otherHealthcareNetwork: '',
    onCallDuty: false,
    upatouDuty: false,
    reaDuty: false,
    retirementAge: '' as number | '',
    aalMember: false,
    otherSyndicate: '',
  });

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const userDocRef = useMemoFirebase(() => {
      if (!firestore || !user) return null;
      return doc(firestore, 'users', user.uid);
  }, [firestore, user]);


  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    const fetchUserData = async () => {
        if (userDocRef) {
            try {
              const docSnap = await getDoc(userDocRef);
              if (docSnap.exists()) {
                const data = docSnap.data();
                setFormData({
                  firstName: data.firstName || '',
                  lastName: data.lastName || '',
                  birthDate: data.birthDate || '',
                  installationYear: data.installationYear || '',
                  practiceLocation: data.practiceLocation || '',
                  practiceSector: data.practiceSector || '',
                  healthcareNetwork: data.healthcareNetwork || '',
                  otherHealthcareNetwork: data.otherHealthcareNetwork || '',
                  onCallDuty: data.onCallDuty || false,
                  upatouDuty: data.upatouDuty || false,
                  reaDuty: data.reaDuty || false,
                  retirementAge: data.retirementAge || '',
                  aalMember: data.aalMember || false,
                  otherSyndicate: data.otherSyndicate || '',
                });
              }
            } catch (e: any) {
               setError(e.message);
               toast({ variant: 'destructive', title: 'Erreur', description: e.message });
            }
        }
    };
    fetchUserData();
  }, [userDocRef, toast]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [id]: type === 'checkbox' ? checked : value }));
  };

  const handleSwitchChange = (id: keyof typeof formData, checked: boolean) => {
    setFormData(prev => ({ ...prev, [id]: checked }));
  };

  const handleSelectChange = (id: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };
  
  const handleRadioChange = (value: string) => {
    const isAalMember = value === 'true';
    setFormData(prev => ({ 
        ...prev, 
        aalMember: isAalMember,
        otherSyndicate: isAalMember ? '' : prev.otherSyndicate
    }));
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user || !firestore || !userDocRef) return;

    const dataToUpdate = {
      ...formData,
      installationYear: Number(formData.installationYear) || 0,
      retirementAge: Number(formData.retirementAge) || 0,
      otherHealthcareNetwork: formData.healthcareNetwork === 'Autre' ? formData.otherHealthcareNetwork : '',
    };
    
    updateDocumentNonBlocking(userDocRef, dataToUpdate);
    toast({ title: 'Profil mis à jour', description: 'Vos informations ont été enregistrées.' });
    setIsEditing(false);
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!user || !auth || !currentPassword || !newPassword) {
      setError("Veuillez remplir tous les champs de mot de passe.");
      return;
    }

    try {
      if (!user.email) {
        setError("Impossible de trouver l'email de l'utilisateur.");
        return;
      }
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      // Re-authenticate before changing the password
      await reauthenticateWithCredential(user, credential);
      // If re-authentication is successful, update the password
      await updatePassword(user, newPassword);
      
      toast({ title: 'Mot de passe modifié', description: 'Votre mot de passe a été mis à jour avec succès.' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err: any) {
      let errorMessage = "Une erreur est survenue.";
      if (err.code === 'auth/wrong-password') {
        errorMessage = "Le mot de passe actuel est incorrect.";
      } else if (err.code === 'auth/weak-password') {
        errorMessage = "Le nouveau mot de passe est trop faible. Il doit contenir au moins 6 caractères.";
      } else {
        errorMessage = err.message;
      }
      setError(errorMessage);
      toast({ variant: 'destructive', title: 'Erreur de mot de passe', description: errorMessage });
    }
  };
  
  const handlePasswordReset = async () => {
    if(!auth || !user?.email) return;
    try {
      await sendPasswordResetEmail(auth, user.email);
      toast({
        title: "E-mail de réinitialisation envoyé",
        description: "Vérifiez votre boîte de réception pour réinitialiser votre mot de passe.",
      });
    } catch (error: any) {
       toast({
        variant: "destructive",
        title: "Erreur",
        description: error.message,
      });
    }
  }

  if (isUserLoading || !user) {
    return <div className="flex justify-center items-center min-h-screen">Chargement...</div>;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 py-12 px-4">
       <div className="absolute top-4 left-4">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour à l'accueil
            </Link>
          </Button>
        </div>
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Mon Profil</CardTitle>
          <CardDescription>Gérez vos informations personnelles et votre mot de passe.</CardDescription>
        </CardHeader>
        
        <form onSubmit={handleUpdateProfile}>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom</Label>
                <Input id="firstName" value={formData.firstName} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom</Label>
                <Input id="lastName" value={formData.lastName} onChange={handleChange} disabled={!isEditing} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="birthDate">Date de naissance</Label>
              <Input id="birthDate" type="date" value={formData.birthDate} onChange={handleChange} disabled={!isEditing} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label htmlFor="installationYear">Année d'installation</Label>
                <Input id="installationYear" type="number" value={formData.installationYear} onChange={handleChange} disabled={!isEditing} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="practiceLocation">Lieu d'exercice</Label>
                <Input id="practiceLocation" value={formData.practiceLocation} onChange={handleChange} disabled={!isEditing} />
              </div>
            </div>
            <div className="space-y-2">
                <Label>Secteur d'exercice</Label>
                <Select value={formData.practiceSector} onValueChange={(value) => handleSelectChange('practiceSector', value)} disabled={!isEditing}>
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
                <Select value={formData.healthcareNetwork} onValueChange={(value) => handleSelectChange('healthcareNetwork', value)} disabled={!isEditing}>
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
            {formData.healthcareNetwork === 'Autre' && (
                <div className="space-y-2">
                    <Label htmlFor="otherHealthcareNetwork">Autre réseau de soins</Label>
                    <Input id="otherHealthcareNetwork" value={formData.otherHealthcareNetwork} onChange={handleChange} disabled={!isEditing} />
                </div>
            )}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                  <Label>Prise d'astreinte</Label>
                  <Switch checked={formData.onCallDuty} onCheckedChange={(c) => handleSwitchChange('onCallDuty', c)} disabled={!isEditing} />
              </div>
              <div className="flex items-center justify-between">
                  <Label>Prise de garde (UPATOU)</Label>
                  <Switch checked={formData.upatouDuty} onCheckedChange={(c) => handleSwitchChange('upatouDuty', c)} disabled={!isEditing} />
              </div>
              <div className="flex items-center justify-between">
                  <Label>Garde de Réa</Label>
                  <Switch checked={formData.reaDuty} onCheckedChange={(c) => handleSwitchChange('reaDuty', c)} disabled={!isEditing} />
              </div>
            </div>
             <div className="space-y-2">
              <Label htmlFor="retirementAge">Âge prévu de départ à la retraite</Label>
              <Input id="retirementAge" type="number" value={formData.retirementAge} onChange={handleChange} disabled={!isEditing} />
            </div>
            <div className="space-y-2">
              <Label>Adhérent au syndicat AAL</Label>
                <RadioGroup value={String(formData.aalMember)} onValueChange={handleRadioChange} className="flex gap-4" disabled={!isEditing}>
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
            {!formData.aalMember && (
                <div className="space-y-2">
                    <Label htmlFor="otherSyndicate">Autre Syndicat</Label>
                    <Input id="otherSyndicate" value={formData.otherSyndicate} onChange={handleChange} disabled={!isEditing} />
                </div>
            )}

            {error && <p className="text-red-500 text-sm">{error}</p>}
          </CardContent>
          <CardFooter>
            {isEditing ? (
              <Button className="w-full" type="submit">Enregistrer les modifications</Button>
            ) : (
              <Button className="w-full" type="button" onClick={() => setIsEditing(true)}>Modifier le profil</Button>
            )}
          </CardFooter>
        </form>

        <CardHeader>
          <CardTitle>Changer le mot de passe</CardTitle>
        </CardHeader>
        <form onSubmit={handlePasswordChange} className="p-6 pt-0">
          <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Mot de passe actuel</Label>
                <Input id="currentPassword" type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword">Nouveau mot de passe</Label>
                <Input id="newPassword" type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} />
              </div>
               {error && <p className="text-red-500 text-sm">{error}</p>}
               <Button variant="link" onClick={handlePasswordReset} className="p-0 h-auto text-sm">Mot de passe oublié ?</Button>
          </CardContent>
          <CardFooter>
              <Button className="w-full" type="submit">Changer le mot de passe</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

    