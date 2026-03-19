"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, CreditCard, Lock, User, Mail, FileText } from "lucide-react";

interface CustomerOrderFormProps {
  selectedTopup: { name: string; price: string; diamonds: number } | null;
  verifiedUser: {
    userId: string;
    serverId: string;
    username: string;
    region: string;
  } | null;
}

export default function CustomerOrderForm({
  selectedTopup,
  verifiedUser,
}: CustomerOrderFormProps) {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    game: "mobile-legends",
    userId: "",
    serverId: "",
    product: "",
    notes: "",
  });

  useEffect(() => {
    if (selectedTopup) {
      setForm((f) => ({ ...f, product: selectedTopup.name }));
      setSubmitted(false);
    }
  }, [selectedTopup]);

  useEffect(() => {
    if (verifiedUser) {
      setForm((f) => ({
        ...f,
        userId: verifiedUser.userId,
        serverId: verifiedUser.serverId,
      }));
    }
  }, [verifiedUser]);

  function update<K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K]
  ) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (
      !form.fullName ||
      !form.email ||
      !form.userId ||
      !form.serverId ||
      !form.product
    ) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all required fields to proceed.",
        variant: "destructive",
      });
      return;
    }
    try {
      setSubmitting(true);
      const res = await fetch("/api/submit-customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to submit order");
      }

      setSubmitted(true);
      toast({
        title: "Order Received",
        description: "We are processing your top-up. Delivery within 12h.",
      });
      setForm({
        fullName: "",
        email: "",
        game: "mobile-legends",
        userId: "",
        serverId: "",
        product: "",
        notes: "",
      });

      setTimeout(() => setSubmitted(false), 8000);
    } catch (err: any) {
      toast({
        title: "Submission Error",
        description: err?.message ?? "An unexpected error occurred. Please contact support.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in zoom-in-95 duration-500">
        <div className="h-20 w-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6 border border-emerald-500/40">
          <CheckCircle2 className="w-10 h-10 text-emerald-400" />
        </div>
        <h3 className="text-2xl font-black text-white mb-3">Order Confirmed!</h3>
        <p className="text-slate-400 max-w-sm mb-8">
          Thank you for choosing WALLE Store. Your diamonds will be arriving shortly (usually under 12 hours).
        </p>
        <Button 
          variant="outline" 
          onClick={() => setSubmitted(false)}
          className="border-slate-800 text-slate-400 hover:text-white"
        >
          Place Another Order
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      {/* Order Summary Card */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-fuchsia-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
        <Card className="relative border-slate-800 bg-slate-950/80 p-6 rounded-2xl overflow-hidden">
          {selectedTopup ? (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                  <CreditCard className="h-6 w-6 text-indigo-400" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Selected Item</div>
                  <div className="text-lg font-black text-white">{selectedTopup.name}</div>
                </div>
              </div>
              <div className="md:text-right">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Price</div>
                <div className="text-2xl font-black text-indigo-400">{selectedTopup.price}</div>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 text-amber-500">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Please select a package first</span>
            </div>
          )}
        </Card>
      </div>

      <div className="grid gap-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Customer Name
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600" />
              <Input
                id="fullName"
                className="pl-10 bg-slate-900 border-slate-800 focus:border-indigo-500/50"
                placeholder="Your full name"
                value={form.fullName}
                onChange={(e) => update("fullName", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Email Address
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600" />
              <Input
                id="email"
                type="email"
                className="pl-10 bg-slate-900 border-slate-800 focus:border-indigo-500/50"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes" className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Order Notes (Optional)
          </Label>
          <div className="relative">
            <FileText className="absolute left-3 top-3 h-4 w-4 text-slate-600" />
            <textarea
              id="notes"
              className="w-full min-h-[100px] pl-10 pt-2.5 bg-slate-900 border-slate-800 rounded-md text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all"
              placeholder="Any special instructions or character names..."
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-4">
        <div className="flex items-center gap-2 text-[10px] text-slate-600 uppercase tracking-widest font-bold justify-center">
          <Lock className="w-3 h-3" /> Encrypted Secure Checkout
        </div>
        <Button
          type="submit"
          disabled={submitting || !selectedTopup}
          className={`w-full h-14 text-lg font-black tracking-wide shadow-2xl transition-all active:scale-[0.98] ${
            submitting 
              ? "bg-slate-800 cursor-not-allowed" 
              : "bg-gradient-to-r from-indigo-600 via-indigo-500 to-fuchsia-600 hover:from-indigo-500 hover:to-fuchsia-500 text-white shadow-indigo-500/10"
          }`}
        >
          {submitting ? (
            <div className="flex items-center gap-3">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/20 border-t-white" />
              Processing Order...
            </div>
          ) : (
            `CONFIRM ORDER - ${selectedTopup?.price || "SELECT ITEM"}`
          )}
        </Button>
      </div>
    </form>
  );
}
