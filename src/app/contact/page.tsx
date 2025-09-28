'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Mail, Phone, MapPin } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  email: z.string().email("L'adresse e-mail n'est pas valide."),
  subject: z.string().min(3, "Le sujet doit contenir au moins 3 caractères."),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères."),
});

export default function ContactPage() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            email: '',
            subject: '',
            message: '',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
        toast({
          title: "Message envoyé",
          description: "Merci de nous avoir contactés. Nous vous répondrons dès que possible.",
        });
        form.reset();
    }

    return (
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
                    Contactez-nous
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-xl text-muted-foreground">
                    Une question ? Une suggestion ? N'hésitez pas à nous joindre.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-8">
                    <h2 className="text-3xl font-bold tracking-tight">Nos Coordonnées</h2>
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                                <MapPin className="h-6 w-6" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium">Adresse</h3>
                            <p className="text-muted-foreground">123 Rue du Syndicat<br />75000 Paris, France</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                             <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                                <Phone className="h-6 w-6" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium">Téléphone</h3>
                            <p className="text-muted-foreground">+33 1 23 45 67 89</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                             <div className="flex items-center justify-center h-12 w-12 rounded-md bg-primary text-primary-foreground">
                                <Mail className="h-6 w-6" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-medium">Email</h3>
                            <p className="text-muted-foreground">contact@syndicat-aal.fr</p>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div>
                     <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-8 border rounded-lg shadow-sm bg-card">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nom complet</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Votre nom complet" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Adresse e-mail</FormLabel>
                                        <FormControl>
                                            <Input type="email" placeholder="votre.email@exemple.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="subject"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Sujet</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Sujet de votre message" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Message</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="Votre message..." rows={5} {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full">Envoyer le message</Button>
                        </form>
                    </Form>
                </div>
            </div>
        </div>
    );
}
