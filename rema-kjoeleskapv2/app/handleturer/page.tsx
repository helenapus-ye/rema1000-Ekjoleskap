"use client"

import { useState } from "react"
import { BottomNav } from "@/components/bottom-nav"
import { Card } from "@/components/ui/card"
import { ChevronRight } from "lucide-react"

export default function HandleturerPage() {
  const [activeTab, setActiveTab] = useState("oktober")

  const tabs = [
    { id: "oktober", label: "Oktober" },
    { id: "hittil", label: "Hittil i år" },
    { id: "totalt", label: "Totalt" },
    { id: "historikk", label: "Historikk" },
  ]

  return (
    <div className="min-h-screen bg-black pb-20 text-white">
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Header */}
        <h1 className="mb-6 font-[family-name:var(--font-bebas)] text-6xl tracking-wider">HANDLETURER</h1>

        {/* Tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto rounded-2xl bg-zinc-900 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id ? "bg-[#003D7A] text-white" : "text-zinc-400"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Savings Summary */}
        <Card className="mb-6 rounded-2xl border-none bg-zinc-900 p-6">
          <p className="mb-2 text-sm text-zinc-400">Spart totalt</p>
          <p className="mb-4 text-4xl font-bold">55,27 kr</p>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" />
                    <line x1="8" y1="5" x2="8" y2="11" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <span className="text-sm">Priskutt i kassa</span>
              </div>
              <span className="font-semibold">30,62 kr</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-800">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" />
                    <line x1="8" y1="5" x2="8" y2="11" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <span className="text-sm">Bonus tjent</span>
              </div>
              <span className="font-semibold">24,65 kr</span>
            </div>
          </div>
          <div className="mt-4 border-t border-zinc-800 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Du har handlet for totalt</span>
              <span className="text-lg font-bold">852,68 kr</span>
            </div>
          </div>
        </Card>

        {/* Bonus Account */}
        <Card className="mb-6 flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-600">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                <path
                  d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <div>
              <p className="text-lg font-semibold">24 kr på din bonuskonto</p>
              <p className="text-sm text-zinc-400">Bruk bonusen din</p>
            </div>
          </div>
          <ChevronRight className="h-6 w-6 text-zinc-400" />
        </Card>

        {/* Transaction History */}
        <div>
          <h2 className="mb-3 text-2xl font-semibold">Dine handleturer</h2>

          {/* Juni */}
          <div className="mb-4">
            <h3 className="mb-2 text-lg text-zinc-400">Juni</h3>
            <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
              <div className="flex-1">
                <p className="text-lg font-semibold">REMA 1000 ETTERSTAD</p>
                <p className="text-sm text-zinc-400">Torsdag 19. juni kl. 09:48</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold">146,60 kr</span>
                <ChevronRight className="h-6 w-6 text-zinc-400" />
              </div>
            </Card>
          </div>

          {/* Mai */}
          <div>
            <h3 className="mb-2 text-lg text-zinc-400">Mai</h3>
            <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
              <div className="flex-1">
                <p className="text-lg font-semibold">REMA 1000 MAJORSTUA</p>
                <p className="text-sm text-zinc-400">Fredag 24. mai kl. 16:32</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold">89,12 kr</span>
                <ChevronRight className="h-6 w-6 text-zinc-400" />
              </div>
            </Card>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
