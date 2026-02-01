"use client";
<<<<<<< HEAD

import React from "react"

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
=======
import React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
>>>>>>> c418e50 (Site web Fleuriste)
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
<<<<<<< HEAD
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Flower2, Loader2, Mail, Lock, AlertCircle } from "lucide-react";

export default function LoginPage() {
=======
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Flower2, Loader2, User, Lock, AlertCircle, Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
>>>>>>> c418e50 (Site web Fleuriste)
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
<<<<<<< HEAD
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if already authenticated
  if (isAuthenticated) {
    router.push("/admin");
    return null;
  }
=======
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Pré-remplir les champs si info en localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const saved = localStorage.getItem("admin_login_remember");
    if (saved) {
      try {
        const { email, password } = JSON.parse(saved);
        setEmail(email || "");
        setPassword(password || "");
        setRememberMe(true);
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/admin");
    }
  }, [isAuthenticated, router]);
>>>>>>> c418e50 (Site web Fleuriste)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

<<<<<<< HEAD
    const success = await login(email, password);
=======
    if (typeof window !== "undefined") {
      if (rememberMe) {
        localStorage.setItem("admin_login_remember", JSON.stringify({ email, password }));
      } else {
        localStorage.removeItem("admin_login_remember");
      }
    }

    const success = await login(email, password, rememberMe);
>>>>>>> c418e50 (Site web Fleuriste)

    if (success) {
      router.push("/admin");
    } else {
      setError("Email ou mot de passe incorrect");
      setIsLoading(false);
    }
  };

<<<<<<< HEAD
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/10 via-secondary to-accent/10 p-4">
      <Card className="w-full max-w-md border-0 shadow-xl">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary">
            <Flower2 className="h-8 w-8 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="font-serif text-2xl">
              Elmalhi Fleurs
            </CardTitle>
            <CardDescription>
              Connectez-vous à l&apos;espace administration
            </CardDescription>
          </div>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@fleuriste.com"
                  className="pl-10"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="pl-10"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
              <p className="font-medium">Identifiants de démo:</p>
              <p>Email: admin@fleuriste.com</p>
              <p>Mot de passe: admin123</p>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connexion...
                </>
              ) : (
                "Se Connecter"
              )}
            </Button>
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Retour au site
            </Link>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
=======
  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-linear-to-b from-purple-50 to-white">
      {/* Background Image Section */}
      <div className="relative h-48 w-full overflow-hidden sm:h-56 md:h-64">
        <Image
          src="/images/login-bg.jpg"
          alt="Rose background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-purple-50/90" />
      </div>

      {/* Form Section */}
      <div className="relative -mt-14 flex flex-1 flex-col items-center px-6 pb-8 sm:-mt-16">
        {/* Logo Circle */}
        <div className="relative z-10 mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-lime-50 via-amber-50 to-lime-100 overflow-hidden shadow-xl ring-4 ring-white sm:h-28 sm:w-28">
          <img
            src="/images/logo.jpg"
            alt="Logo Elmalhi Fleurs"
            className="w-full h-full object-cover"
            draggable="false"
          />
        </div>

        {/* Title */}
        <h1 className="text-center font-serif text-2xl font-bold text-gray-800 sm:text-3xl">
          Elmalhi Fleurs Admin
        </h1>
        <p className="mt-2 text-center text-sm text-purple-400 sm:text-base">
          Connectez-vous pour accéder à l&apos;administration
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 w-full max-w-sm space-y-4 sm:mt-8 sm:space-y-5">
          {error && (
            <Alert variant="destructive" className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-gray-700">
              Nom d&apos;utilisateur ou Email
            </Label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-12 rounded-2xl border-gray-200 bg-gray-50/80 pl-12 text-base placeholder:text-gray-400 focus:border-purple-300 focus:ring-purple-200 sm:h-14"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-gray-700">
              Mot de passe
            </Label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="h-12 rounded-2xl border-gray-200 bg-gray-50/80 pl-12 pr-12 text-base placeholder:text-gray-400 focus:border-purple-300 focus:ring-purple-200 sm:h-14"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-600"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked === true)}
              className="border-gray-300 data-[state=checked]:border-purple-500 data-[state=checked]:bg-purple-500"
            />
            <Label htmlFor="remember" className="cursor-pointer text-sm text-gray-500">
              Se souvenir de moi
            </Label>
          </div>

          <Button
            type="submit"
            className="h-12 w-full rounded-2xl bg-gradient-to-r from-[#BCA7E6] via-[#A989DB] to-[#8F6FD1] text-base font-semibold text-white shadow-lg shadow-purple-200/60 transition-all hover:from-[#A989DB] hover:via-[#8F6FD1] hover:to-[#7B5BC9] hover:shadow-xl focus-visible:ring-2 focus-visible:ring-purple-300 sm:h-14"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Connexion...
              </>
            ) : (
              "Login"
            )}
          </Button>

          {/* Demo credentials */}
          <div className="rounded-2xl bg-purple-50 p-3 text-center text-sm text-gray-600 sm:p-4">
            <p className="font-medium">Identifiants de demo:</p>
            <p className="text-purple-600">admin@fleuriste.com / admin123</p>
          </div>
        </form>

        {/* Back to site link */}
        <Link
          href="/"
          className="mt-5 flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-purple-600 sm:mt-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au site
        </Link>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-gray-400 sm:mt-8 sm:text-sm">
          &copy; 2026 Elmalhi Fleurs. Tous droits reserves.
        </p>
      </div>
    </div>
  );
}
>>>>>>> c418e50 (Site web Fleuriste)
