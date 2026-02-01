"use client";

import React from "react"
<<<<<<< HEAD

import { useState } from "react";
=======
import { useState, useRef, useEffect } from "react";
>>>>>>> c418e50 (Site web Fleuriste)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Loader2,
  CheckCircle,
<<<<<<< HEAD
=======
  Navigation,
  ExternalLink,
  Maximize2,
  Car,
  Map as MapIcon,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Facebook,
  Instagram,
  Twitter,
>>>>>>> c418e50 (Site web Fleuriste)
} from "lucide-react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
<<<<<<< HEAD
=======
  const [isMapFullscreen, setIsMapFullscreen] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
>>>>>>> c418e50 (Site web Fleuriste)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

<<<<<<< HEAD
=======
  // Gestion de la vidéo
  useEffect(() => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.play().catch(console.error);
      } else {
        videoRef.current.pause();
      }
    }
  }, [isVideoPlaying]);

  const handleVideoToggle = () => {
    setIsVideoPlaying(!isVideoPlaying);
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isVideoMuted;
      setIsVideoMuted(!isVideoMuted);
    }
  };

>>>>>>> c418e50 (Site web Fleuriste)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

<<<<<<< HEAD
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSuccess(true);
    setIsSubmitting(false);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
=======
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setIsSuccess(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      console.error("❌ Error sending message:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
>>>>>>> c418e50 (Site web Fleuriste)
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

<<<<<<< HEAD
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 via-secondary to-accent/10 py-16">
        <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">
            Contactez-Nous
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Une question, un projet ou simplement envie de dire bonjour? Nous
            sommes là pour vous répondre.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Informations
              </h2>
              <p className="mt-2 text-muted-foreground">
                N&apos;hésitez pas à nous contacter par téléphone ou à nous
                rendre visite dans notre boutique.
=======
  const handleOpenMaps = () => {
    window.open("https://maps.app.goo.gl/E1TAvcLs73moeZtWA", "_blank");
  };

  const handleGetDirections = () => {
    window.open("https://www.google.com/maps/dir/?api=1&destination=123+Avenue+Mohammed+V+Casablanca+Maroc", "_blank");
  };

  const handleToggleFullscreen = () => {
    setIsMapFullscreen(!isMapFullscreen);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header avec vidéo en arrière-plan */}
      <div className="relative h-[45vh] min-h-[360px] overflow-hidden">
        {/* Vidéo de fond */}
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            autoPlay
            muted={isVideoMuted}
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            poster="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1920"
          >
            <source
              src="/video/contact.mp4"
              type="video/mp4"
            />
            <source
              src=""
              type="video/contact.mp4"
            />
            Votre navigateur ne supporte pas la lecture de vidéos.
          </video>
          
          {/* Overlay sombre pour meilleure lisibilité */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/30" />
        </div>

        
        {/* Contenu superposé */}
        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto max-w-6xl px-4 text-center lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="text-sm font-semibold text-white">Contact Us</span>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Contactez-Nous
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-white/90 md:text-lg">
              Une question, un projet ou simplement envie de dire bonjour ?
              Nous sommes là pour vous répondre rapidement.
            </p>
            
            
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-3xl font-bold text-gray-900">
                Get In Touch
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                N&apos;hésitez pas à nous contacter par téléphone ou à nous rendre
                visite dans notre boutique. Nous répondons sous 24h.
>>>>>>> c418e50 (Site web Fleuriste)
              </p>
            </div>

            <div className="space-y-4">
<<<<<<< HEAD
              <Card className="border-0 shadow-sm">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Adresse</h3>
                    <p className="text-sm text-muted-foreground">
                      123 Avenue Mohammed V
                      <br />
                      Casablanca, Maroc
=======
              <Card className="border border-gray-100 bg-white shadow-sm rounded-2xl">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-50 to-purple-50">
                    <Phone className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Téléphone</h3>
                    <p className="text-sm text-muted-foreground">+212 5XX-XXXXXX</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-100 bg-white shadow-sm rounded-2xl">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-50 to-purple-50">
                    <Mail className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <p className="text-sm text-muted-foreground">contact@elmalhifleurs.ma</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-gray-100 bg-white shadow-sm rounded-2xl">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-50 to-purple-50">
                    <MapPin className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Adresse</h3>
                    <p className="text-sm text-muted-foreground">
                      123 Avenue Mohammed V, Casablanca
>>>>>>> c418e50 (Site web Fleuriste)
                    </p>
                  </div>
                </CardContent>
              </Card>

<<<<<<< HEAD
              <Card className="border-0 shadow-sm">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Téléphone</h3>
                    <p className="text-sm text-muted-foreground">
                      +212 5XX-XXXXXX
=======
              <Card className="border border-gray-100 bg-white shadow-sm rounded-2xl">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-50 to-purple-50">
                    <Clock className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Horaires</h3>
                    <p className="text-sm text-muted-foreground">
                      Lun - Sam: 9h - 19h · Dimanche: Fermé
>>>>>>> c418e50 (Site web Fleuriste)
                    </p>
                  </div>
                </CardContent>
              </Card>
<<<<<<< HEAD

              <Card className="border-0 shadow-sm">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email</h3>
                    <p className="text-sm text-muted-foreground">
                      contact@elmalhifleurs.ma
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Horaires</h3>
                    <p className="text-sm text-muted-foreground">
                      Lun - Sam: 9h - 19h
                      <br />
                      Dimanche: Fermé
                    </p>
                  </div>
                </CardContent>
              </Card>
=======
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-700">Social Media</h4>
              <div className="mt-3 flex items-center gap-3">
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                  <Instagram className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                  <Twitter className="h-4 w-4" />
                </Button>
              </div>
>>>>>>> c418e50 (Site web Fleuriste)
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
<<<<<<< HEAD
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="font-serif text-2xl">
                  Envoyez-nous un Message
                </CardTitle>
                <CardDescription>
=======
            <Card className="border border-gray-100 bg-white shadow-xl rounded-3xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-slate-50 via-slate-50 to-slate-100">
                <CardTitle className="font-serif text-3xl">
                  Envoyez-nous un message
                </CardTitle>
                <CardDescription className="text-base">
>>>>>>> c418e50 (Site web Fleuriste)
                  Remplissez le formulaire ci-dessous et nous vous répondrons
                  dans les plus brefs délais.
                </CardDescription>
              </CardHeader>
<<<<<<< HEAD
              <CardContent>
                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">
                      Message Envoyé!
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Merci pour votre message. Nous vous répondrons bientôt.
                    </p>
                    <Button
                      className="mt-4"
=======
              <CardContent className="pt-8">
                {isSuccess ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
                      <CheckCircle className="h-10 w-10 text-green-600" />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold text-foreground">
                      Message Envoyé avec Succès!
                    </h3>
                    <p className="mt-3 text-lg text-muted-foreground">
                      Merci pour votre message. Nous vous répondrons dans les 24h.
                    </p>
                    <Button
                      className="mt-8 px-8"
>>>>>>> c418e50 (Site web Fleuriste)
                      onClick={() => setIsSuccess(false)}
                    >
                      Envoyer un autre message
                    </Button>
                  </div>
                ) : (
<<<<<<< HEAD
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nom complet *</Label>
=======
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-3">
                        <Label htmlFor="name" className="text-base">
                          Nom complet *
                        </Label>
>>>>>>> c418e50 (Site web Fleuriste)
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Votre nom"
                          required
<<<<<<< HEAD
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
=======
                          className="h-12 rounded-2xl border-gray-200/80 bg-white/90 focus:border-purple-300 focus:ring-purple-200"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="email" className="text-base">
                          Email *
                        </Label>
>>>>>>> c418e50 (Site web Fleuriste)
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="votre@email.com"
                          required
<<<<<<< HEAD
=======
                          className="h-12 rounded-2xl border-gray-200/80 bg-white/90 focus:border-purple-300 focus:ring-purple-200"
>>>>>>> c418e50 (Site web Fleuriste)
                        />
                      </div>
                    </div>

<<<<<<< HEAD
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Téléphone</Label>
=======
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-3">
                        <Label htmlFor="phone" className="text-base">
                          Téléphone
                        </Label>
>>>>>>> c418e50 (Site web Fleuriste)
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="06XXXXXXXX"
<<<<<<< HEAD
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Sujet *</Label>
=======
                          className="h-12 rounded-2xl border-gray-200/80 bg-white/90 focus:border-purple-300 focus:ring-purple-200"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="subject" className="text-base">
                          Sujet *
                        </Label>
>>>>>>> c418e50 (Site web Fleuriste)
                        <Select
                          value={formData.subject}
                          onValueChange={(value) =>
                            setFormData((prev) => ({ ...prev, subject: value }))
                          }
                          required
                        >
<<<<<<< HEAD
                          <SelectTrigger>
=======
                          <SelectTrigger className="h-12 rounded-2xl border-gray-200/80 bg-white/90 focus:ring-purple-200">
>>>>>>> c418e50 (Site web Fleuriste)
                            <SelectValue placeholder="Choisir un sujet" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">
                              Question générale
                            </SelectItem>
                            <SelectItem value="commande">
                              Question sur une commande
                            </SelectItem>
                            <SelectItem value="devis">
                              Demande de devis
                            </SelectItem>
                            <SelectItem value="mariage">
                              Mariage / Événement
                            </SelectItem>
                            <SelectItem value="partenariat">
                              Partenariat
                            </SelectItem>
                            <SelectItem value="autre">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

<<<<<<< HEAD
                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
=======
                    <div className="space-y-3">
                      <Label htmlFor="message" className="text-base">
                        Message *
                      </Label>
>>>>>>> c418e50 (Site web Fleuriste)
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
<<<<<<< HEAD
                        placeholder="Décrivez votre demande..."
                        rows={5}
                        required
=======
                        placeholder="Décrivez votre demande en détail..."
                        rows={6}
                        required
                        className="resize-none rounded-2xl border-gray-200/80 bg-white/90 focus:border-purple-300 focus:ring-purple-200"
>>>>>>> c418e50 (Site web Fleuriste)
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
<<<<<<< HEAD
                      className="w-full gap-2"
=======
                      className="w-full gap-3 py-6 text-base font-semibold bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:opacity-95 shadow-lg shadow-purple-200/60"
>>>>>>> c418e50 (Site web Fleuriste)
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
<<<<<<< HEAD
                          <Loader2 className="h-4 w-4 animate-spin" />
=======
                          <Loader2 className="h-5 w-5 animate-spin" />
>>>>>>> c418e50 (Site web Fleuriste)
                          Envoi en cours...
                        </>
                      ) : (
                        <>
<<<<<<< HEAD
                          <Send className="h-4 w-4" />
=======
                          <Send className="h-5 w-5" />
>>>>>>> c418e50 (Site web Fleuriste)
                          Envoyer le Message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
<<<<<<< HEAD
    </div>
  );
}
=======

      {/* Map Section */}
      <div className="mx-auto max-w-6xl px-4 pb-16 lg:px-8">
        <Card className="border border-gray-100 bg-white shadow-lg overflow-hidden rounded-2xl">
          <CardHeader className="bg-slate-50">
            <CardTitle className="text-xl">Notre localisation</CardTitle>
            <CardDescription>Casablanca, Maroc</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className={`relative ${isMapFullscreen ? "aspect-[16/9]" : "aspect-[16/7]"} bg-muted/10`}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.988461120313!2d-7.614847684797984!3d33.57339428073731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM0JzI0LjIiTiA3wrAzNicyOC4xIlc!5e0!3m2!1sfr!2sma!4v1631723456789!5m2!1sfr!2sma"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation El Malhi Fleurs"
                className="absolute inset-0"
              />
              <div className="absolute top-3 right-3">
                <Button variant="secondary" size="sm" onClick={handleToggleFullscreen}>
                  <Maximize2 className="h-4 w-4 mr-2" />
                  Plein écran
                </Button>
              </div>
            </div>
            <div className="p-4 flex flex-wrap gap-3">
              <Button variant="outline" className="gap-2" onClick={handleOpenMaps}>
                <ExternalLink className="h-4 w-4" />
                Ouvrir Maps
              </Button>
              <Button variant="outline" className="gap-2" onClick={handleGetDirections}>
                <Car className="h-4 w-4" />
                Itinéraire
              </Button>
              <Button className="gap-2" onClick={handleGetDirections}>
                <Navigation className="h-4 w-4" />
                Y aller
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
>>>>>>> c418e50 (Site web Fleuriste)
