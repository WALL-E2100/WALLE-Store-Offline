"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

type TopupOption = {
  name: string;
  price: string;
  diamonds: number;
  category: "pass" | "diamonds";
  note?: string;
};

const TOPUP_OPTIONS: TopupOption[] = [
  {
    name: "WEEKLY PASS",
    price: "₹133",
    diamonds: 0,
    category: "pass",
    note: "💠 Regular Bonus",
  },
  {
    name: "TWILIGHT PASS",
    price: "₹700",
    diamonds: 0,
    category: "pass",
    note: "💠 Elite Rewards",
  },
  {
    name: "86 💎",
    price: "₹105",
    diamonds: 86,
    category: "diamonds",
    note: "50💎 task eligible",
  },
  {
    name: "112 💎",
    price: "₹155",
    diamonds: 112,
    category: "diamonds",
    note: "100💎 task eligible",
  },
  {
    name: "172 💎",
    price: "₹210",
    diamonds: 172,
    category: "diamonds",
    note: "100💎 task eligible",
  },
  { name: "257 💎", price: "₹315", diamonds: 257, category: "diamonds" },
  {
    name: "279 💎",
    price: "₹360",
    diamonds: 279,
    category: "diamonds",
    note: "250💎 task eligible",
  },
  {
    name: "344 💎",
    price: "₹420",
    diamonds: 344,
    category: "diamonds",
    note: "250💎 task eligible",
  },
  { name: "429 💎", price: "₹525", diamonds: 429, category: "diamonds" },
  { name: "514 💎", price: "₹630", diamonds: 514, category: "diamonds" },
  {
    name: "619 💎",
    price: "₹735",
    diamonds: 619,
    category: "diamonds",
    note: "500💎 task eligible",
  },
  { name: "706 💎", price: "₹840", diamonds: 706, category: "diamonds" },
  { name: "1050 💎", price: "₹1300", diamonds: 1050, category: "diamonds" },
  { name: "1412 💎", price: "₹1650", diamonds: 1412, category: "diamonds" },
  { name: "1926 💎", price: "₹2280", diamonds: 1926, category: "diamonds" },
  { name: "2195 💎", price: "₹2500", diamonds: 2195, category: "diamonds" },
  { name: "3688 💎", price: "₹4100", diamonds: 3688, category: "diamonds" },
  { name: "5532 💎", price: "₹6100", diamonds: 5532, category: "diamonds" },
  { name: "6042 💎", price: "₹7400", diamonds: 6042, category: "diamonds" },
  { name: "9288 💎", price: "₹10000", diamonds: 9288, category: "diamonds" },
  { name: "20074 💎", price: "₹25000", diamonds: 20074, category: "diamonds" },
];

interface TopupSelectorProps {
  selectedTopup: { name: string; price: string; diamonds: number } | null;
  onSelect: (topup: { name: string; price: string; diamonds: number }) => void;
}

export default function TopupSelector({
  selectedTopup,
  onSelect,
}: TopupSelectorProps) {
  const passes = TOPUP_OPTIONS.filter((t) => t.category === "pass");
  const diamonds = TOPUP_OPTIONS.filter((t) => t.category === "diamonds");

  const renderTopupCard = (option: TopupOption) => {
    const isSelected = selectedTopup?.name === option.name;
    return (
      <Card
        key={option.name}
        className={`group relative cursor-pointer overflow-hidden transition-all duration-300 border ${
          isSelected
            ? "border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500/50 scale-[1.02]"
            : "border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900/80"
        }`}
        onClick={() =>
          onSelect({
            name: option.name,
            price: option.price,
            diamonds: option.diamonds,
          })
        }
      >
        <CardContent className="p-4 flex flex-col items-center justify-between min-h-[140px]">
          {isSelected && (
            <div className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-white shadow-lg">
              <Check className="h-3 w-3" />
            </div>
          )}
          
          <div className="w-full text-center space-y-2">
            <h3 className={`font-bold transition-colors ${isSelected ? "text-indigo-300" : "text-slate-200"}`}>
              {option.name}
            </h3>
            
            {option.category === "pass" && (
              <Badge className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 border-none">
                PREMIUM PASS
              </Badge>
            )}

            <div className={`text-xl font-black ${isSelected ? "text-white" : "text-indigo-400 group-hover:text-indigo-300 transition-colors"}`}>
              {option.price}
            </div>

            {option.note && (
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">
                {option.note}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-10">
      {/* Special Passes Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-fuchsia-500 flex items-center gap-2">
          <span className="h-[1px] w-8 bg-fuchsia-500/50" />
          Special Event Passes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {passes.map(renderTopupCard)}
        </div>
      </div>

      {/* Diamonds Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-500 flex items-center gap-2">
          <span className="h-[1px] w-8 bg-indigo-500/50" />
          Select Diamond Pack
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {diamonds.map(renderTopupCard)}
        </div>
      </div>
    </div>
  );
}
