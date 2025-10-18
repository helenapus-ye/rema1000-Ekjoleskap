"use client"

import { BottomNav } from "@/components/bottom-nav"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight, User, CreditCard, Barcode, Store, Bell } from "lucide-react"

export default function ProfilPage() {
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

        {/* Menu Items */}
        <div className="space-y-3">
          <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold">Endre Profil</p>
                <p className="text-sm text-zinc-400">Legg til navn og profilbilde</p>
              </div>
            </div>
            <ChevronRight className="h-6 w-6 text-zinc-400" />
          </Card>

          <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold">Betalingsmåter i kasse</p>
                <p className="text-sm text-zinc-400">Registrer priskutt, bonus og handleturer automatisk</p>
              </div>
            </div>
            <ChevronRight className="h-6 w-6 text-zinc-400" />
          </Card>

          <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800">
                <Barcode className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold">Legg til REMA-kode</p>
                <p className="text-sm text-zinc-400">Tast eller skann kode for å aktivere kampanje</p>
              </div>
            </div>
            <ChevronRight className="h-6 w-6 text-zinc-400" />
          </Card>

          <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800">
                <Store className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold">Din REMA 1000 butikk</p>
                <p className="text-sm text-zinc-400">Se åpningstider og informasjon</p>
              </div>
            </div>
            <ChevronRight className="h-6 w-6 text-zinc-400" />
          </Card>

          <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800">
                <Bell className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold">Pushvarsler</p>
                <p className="text-sm text-zinc-400">Administrer varsler</p>
              </div>
            </div>
            <ChevronRight className="h-6 w-6 text-zinc-400" />
          </Card>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
