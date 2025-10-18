"use client"

import { BottomNav } from "@/components/bottom-nav"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export default function HjemPage() {
  return (
    <div className="min-h-screen bg-black pb-20 text-white">
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Header */}
        <h1 className="mb-8 font-[family-name:var(--font-bebas)] text-6xl tracking-wider">PROFIL</h1>

        {/* Barcode Card */}
        <Card className="mb-6 overflow-hidden rounded-3xl border-none bg-white p-6 text-center">
          <h2 className="mb-4 text-xl font-semibold text-[#003D7A]">Strekkoden din</h2>
          <div className="mb-4 flex justify-center">
            <svg width="300" height="80" viewBox="0 0 300 80" className="mx-auto">
              {/* Barcode pattern */}
              <rect x="10" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="16" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="22" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="30" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="36" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="43" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="49" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="57" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="63" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="70" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="78" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="84" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="91" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="97" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="105" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="112" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="118" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="126" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="132" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="139" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="145" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="153" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="160" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="166" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="174" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="180" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="187" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="195" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="201" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="208" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="214" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="222" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="229" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="235" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="243" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="249" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="256" y="10" width="2" height="50" fill="#003D7A" />
              <rect x="262" y="10" width="4" height="50" fill="#003D7A" />
              <rect x="270" y="10" width="3" height="50" fill="#003D7A" />
              <rect x="277" y="10" width="2" height="50" fill="#003D7A" />
              <text x="150" y="75" textAnchor="middle" className="text-sm font-semibold" fill="#003D7A">
                2975177087957
              </text>
            </svg>
          </div>
          <p className="text-sm font-medium text-[#003D7A]">Klikk for mer informasjon</p>
        </Card>

        {/* Wallet Button */}
        <div className="mb-6 flex justify-center">
          <Button variant="outline" className="gap-2 rounded-xl border-zinc-700 bg-zinc-900 text-white">
            <div className="h-5 w-5 rounded bg-gradient-to-br from-orange-400 to-pink-500" />
            Legg til i Lommebok
          </Button>
        </div>

        {/* Bonuskonto */}
        <div className="mb-6">
          <h2 className="mb-3 text-2xl font-semibold">Bonuskonto</h2>
          <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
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
        </div>

        {/* Promotional Banner */}
        <div className="mb-6">
          <h2 className="mb-3 flex items-center gap-2 text-2xl font-semibold">
            REMA 1000 er mestvinnende i pristester
            <span className="text-2xl">🏆</span>
          </h2>
          <Card className="overflow-hidden rounded-2xl border-none bg-[#003D7A] p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="mb-4">
                  <svg width="120" height="120" viewBox="0 0 120 120" className="mx-auto">
                    {/* Shopping basket illustration */}
                    <rect x="30" y="60" width="60" height="40" rx="4" fill="#4A90E2" />
                    <rect x="35" y="65" width="10" height="30" rx="2" fill="#FFD700" />
                    <rect x="50" y="65" width="10" height="30" rx="2" fill="#FF6B6B" />
                    <rect x="65" y="65" width="10" height="30" rx="2" fill="#4ECDC4" />
                    <path d="M25 60 L35 40 L85 40 L95 60" stroke="white" strokeWidth="3" fill="none" />
                    {/* Podium */}
                    <rect x="40" y="100" width="40" height="15" fill="#FFD700" />
                    <text x="60" y="112" textAnchor="middle" className="text-xl font-bold" fill="#003D7A">
                      1
                    </text>
                  </svg>
                </div>
              </div>
              <div className="flex-1 text-right">
                <h3 className="mb-2 text-2xl font-bold text-white">MESTVINNENDE I PRISTESTER</h3>
                <Button className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-[#003D7A]">
                  Les mer på REMA.NO
                </Button>
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-zinc-900 p-4">
              <p className="text-center text-white">Det er sluttsummen på kassalappen som teller!</p>
              <p className="mt-1 text-center text-sm text-zinc-400">Les mer her</p>
            </div>
          </Card>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
