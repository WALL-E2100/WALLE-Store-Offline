"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import GameIdChecker from "@/components/game-id-checker";
import CustomerOrderForm from "@/components/customer-order-form";
import TopupSelector from "@/components/topup-selector";
import ModelViewer from "@/components/model-viewer";
import { Instagram, Facebook, Mail, ShieldCheck, Zap } from "lucide-react";
import { useState } from "react";

type VerifiedUser = {
  userId: string;
  serverId: string;
  username: string;
  region: string;
} | null;

export default function Page() {
  const [selectedTopup, setSelectedTopup] = useState<{
    name: string;
    price: string;
    diamonds: number;
  } | null>(null);
  const [verifiedUser, setVerifiedUser] = useState<VerifiedUser>(null);

  return (
    <main className="min-h-dvh bg-slate-950 text-slate-50 selection:bg-indigo-500/30">
      {/* Premium Header */}
      <header className="sticky top-0 z-50 w-full border-b border-indigo-500/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 md:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-500/20">
                <Zap className="h-6 w-6 fill-current" />
              </div>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight bg-gradient-to-r from-white via-indigo-200 to-fuchsia-200 bg-clip-text text-transparent">
                WALLE STORE
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-green-400 hover:text-green-300 hover:bg-green-500/10"
                asChild
              >
                <a
                  href="https://wa.me/+919175339978"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Contact on WhatsApp"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 md:w-6 md:h-6"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-fuchsia-400 hover:text-fuchsia-300 hover:bg-fuchsia-500/10"
                asChild
              >
                <a
                  href="https://www.instagram.com/walle.offical"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Follow on Instagram"
                >
                  <Instagram className="w-5 h-5 md:w-6 md:h-6" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-blue-500 hover:text-blue-400 hover:bg-blue-500/10"
                asChild
              >
                <a
                  href="https://www.facebook.com/share/19zaNYhGkX/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Follow on Facebook"
                >
                  <Facebook className="w-5 h-5 md:w-6 md:h-6" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10"
                asChild
              >
                <a
                  href="mailto:wallerecharge@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Email us"
                >
                  <Mail className="w-5 h-5 md:w-6 md:h-6" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero / 3D section */}
      <section className="relative overflow-hidden pt-8 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
                <ShieldCheck className="w-4 h-4" /> Trusted Gaming Store
              </div>
              <h2 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
                Level Up Your <span className="text-indigo-500">Gameplay</span> With Instant Diamonds
              </h2>
              <p className="text-lg text-slate-400 max-w-md">
                Fast, secure, and reliable diamond top-ups for all your favorite games. Verified by 10k+ gamers.
              </p>
            </div>
            {/* The 3D model box - size preserved */}
            <div className="relative h-96 w-full max-w-[500px] mx-auto overflow-hidden">
              <ModelViewer
                modelPath="/guinevere-lotus-lobby.glb"
                modelName="gusion"
                heroName="Guinevere - Lotus Lobby"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Flow Section */}
      <div className="mx-auto max-w-5xl px-4 py-12 space-y-16">
        
        {/* Step 1: Verification */}
        <section id="verification" className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 font-bold">
              1
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Verify Your Identity</h2>
          </div>
          <Card className="border-indigo-500/10 bg-slate-900/40 backdrop-blur-md shadow-2xl shadow-indigo-500/5 overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-transparent" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-indigo-400">
                <ShieldCheck className="w-5 h-5" />
                Game ID Checker
              </CardTitle>
            </CardHeader>
            <CardContent>
              <GameIdChecker onVerified={(user) => setVerifiedUser(user)} />
            </CardContent>
          </Card>
        </section>

        {/* Step 2: Package Selection */}
        <section id="packages" className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-400 font-bold">
              2
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Choose Your Package</h2>
          </div>
          <div className="p-1 rounded-2xl bg-gradient-to-br from-indigo-500/5 via-transparent to-fuchsia-500/5">
            <TopupSelector
              selectedTopup={selectedTopup}
              onSelect={setSelectedTopup}
            />
          </div>
        </section>

        {/* Step 3: Checkout */}
        <section id="checkout" className="space-y-8 pt-8">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-bold">
              3
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Complete Your Purchase</h2>
          </div>
          <Card className="border-slate-800 bg-slate-900/60 backdrop-blur-lg shadow-2xl">
            <CardHeader className="border-b border-slate-800">
              <CardTitle className="text-white flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Secure Checkout
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-8">
              <CustomerOrderForm
                selectedTopup={selectedTopup}
                verifiedUser={verifiedUser}
              />
            </CardContent>
          </Card>
        </section>
      </div>

      <footer className="border-t border-slate-900 bg-slate-950 mt-20">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl font-bold text-white">WALLE STORE</h3>
              <p className="text-sm text-slate-500 max-w-xs">
                Premium gaming top-ups since 2024. Your trusted partner for in-game currency.
              </p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-4">
              <div className="flex items-center gap-6">
                <a
                  href="https://wa.me/+919175339978"
                  className="text-slate-500 hover:text-green-500 transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href="https://www.instagram.com/walle.offical"
                  className="text-slate-500 hover:text-fuchsia-500 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/share/19zaNYhGkX/?mibextid=wwXIfr"
                  className="text-slate-500 hover:text-blue-500 transition-colors"
                >
                  Facebook
                </a>
                <a
                  href="mailto:wallerecharge@gmail.com"
                  className="text-slate-500 hover:text-indigo-500 transition-colors"
                >
                  Email
                </a>
              </div>
              <p className="text-sm text-slate-600">
                © {new Date().getFullYear()} WALLE Store • All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
