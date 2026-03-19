"use client";

import type React from "react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Search, User, Globe, Server, Info } from "lucide-react";

type CheckerResult = Record<string, any> | null;

interface GameIdCheckerProps {
  onVerified: (user: {
    userId: string;
    serverId: string;
    username: string;
    region: string;
  }) => void;
}

export default function GameIdChecker({ onVerified }: GameIdCheckerProps) {
  const { toast } = useToast();
  const [game] = useState("mobile-legends");
  const [userId, setUserId] = useState("");
  const [serverId, setServerId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CheckerResult>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!userId || !serverId) {
      toast({
        title: "Missing Information",
        description: "Please enter both Game ID and Server ID.",
        variant: "destructive",
      });
      return;
    }
    try {
      setLoading(true);
      setResult(null);
      const params = new URLSearchParams({ game, userId, serverId });
      const res = await fetch(`/api/check-id?${params.toString()}`, {
        method: "GET",
      });
      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Verification failed");
      }
      const data = await res.json();
      setResult(data);

      const payload = data?.data ?? data;
      if (payload) {
        onVerified({
          userId: payload.id,
          serverId: payload.server,
          username: payload.username ?? payload.name ?? "Unknown",
          region: payload.region ?? "",
        });
      }

      toast({
        title: "ID Verified",
        description: "Successfully retrieved player information.",
      });
    } catch (err: any) {
      toast({
        title: "Error",
        description: err?.message ?? "Failed to verify ID. Please check and try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="grid md:grid-cols-3 items-end gap-4">
        <div className="space-y-2">
          <Label htmlFor="userId" className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Game ID
          </Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              id="userId"
              className="pl-10 bg-slate-950/50 border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20"
              placeholder="e.g. 12345678"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              inputMode="numeric"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="serverId" className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Server ID
          </Label>
          <div className="relative">
            <Server className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              id="serverId"
              className="pl-10 bg-slate-950/50 border-slate-800 focus:border-indigo-500 focus:ring-indigo-500/20"
              placeholder="e.g. 1234"
              value={serverId}
              onChange={(e) => setServerId(e.target.value)}
              inputMode="numeric"
              autoComplete="off"
            />
          </div>
        </div>

        <Button 
          type="submit" 
          disabled={loading}
          className="h-10 bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 active:scale-95 transition-all"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
              Verifying...
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Verify ID
            </div>
          )}
        </Button>
      </form>

      {result && (
        <div className="mt-8 animate-in fade-in slide-in-from-top-4 duration-500">
          {(() => {
            const payload: any = (result as any)?.data ?? result;
            const username = payload?.username ?? payload?.name ?? "Unknown";
            const id = payload?.id ?? "";
            const server = payload?.server ?? "";
            const regionCode = payload?.region ?? "";

            return (
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 via-transparent to-transparent border border-indigo-500/20">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-indigo-500/20 flex items-center justify-center border border-indigo-500/40">
                      <User className="h-6 w-6 text-indigo-400" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-indigo-400/60">Verified Player</div>
                      <div className="text-xl font-black text-white">{username}</div>
                    </div>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                    Status: Online
                  </Badge>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wide font-bold">
                      <Info className="h-3 w-3" /> User ID
                    </div>
                    <div className="text-lg font-mono text-slate-200">{id}</div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wide font-bold">
                      <Server className="h-3 w-3" /> Server
                    </div>
                    <div className="text-lg font-mono text-slate-200">{server}</div>
                  </div>
                  <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 space-y-1 col-span-2 md:col-span-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 uppercase tracking-wide font-bold">
                      <Globe className="h-3 w-3" /> Region
                    </div>
                    <div className="text-lg text-slate-200">{regionCode || "International"}</div>
                  </div>
                </div>

                {/* Show Event highlight if available */}
                {Array.isArray(payload?.shop_events) && payload.shop_events.length > 0 && (
                  <div className="p-4 rounded-xl border border-fuchsia-500/20 bg-fuchsia-500/5">
                    <div className="text-xs font-bold uppercase tracking-wider text-fuchsia-400 mb-2">Available Events</div>
                    <div className="flex flex-wrap gap-2">
                      {payload.shop_events.map((evt: any, idx: number) => (
                        <div key={idx} className="px-3 py-1 bg-fuchsia-500/20 rounded-full text-xs text-fuchsia-200 border border-fuchsia-500/30">
                          {evt?.title ?? "Promo Event"}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
