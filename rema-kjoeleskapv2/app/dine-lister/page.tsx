"use client"

import { BottomNav } from "@/components/bottom-nav"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, ChevronRight } from "lucide-react"
import Link from "next/link"

export default function DineListePage() {
  return (
    <div className="min-h-screen bg-black pb-20 text-white">
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Header with Add Button */}
        <div className="mb-8 flex items-center justify-between">
          <h1 className="font-[family-name:var(--font-bebas)] text-6xl tracking-wider">DINE LISTER</h1>
          <Button size="icon" className="h-12 w-12 rounded-full bg-white text-black hover:bg-zinc-200">
            <Plus className="h-6 w-6" />
          </Button>
        </div>

        {/* List Items */}
        <div className="space-y-4">
          <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#003D7A]">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="text-white">
                  <path d="M16 4L18.5 11.5L26 14L18.5 16.5L16 24L13.5 16.5L6 14L13.5 11.5L16 4Z" fill="currentColor" />
                  <path d="M24 8L25 11L28 12L25 13L24 16L23 13L20 12L23 11L24 8Z" fill="currentColor" />
                  <path d="M8 20L9 23L12 24L9 25L8 28L7 25L4 24L7 23L8 20Z" fill="currentColor" />
                </svg>
              </div>
              <div>
                <p className="text-xl font-semibold">Middag</p>
                <p className="text-sm text-zinc-400">1 vare</p>
              </div>
            </div>
            <ChevronRight className="h-6 w-6 text-zinc-400" />
          </Card>

          <Link href="/oppskrifter">
            <Card className="flex items-center justify-between rounded-2xl border-none bg-zinc-900 p-4 transition-colors hover:bg-zinc-800">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E30613]">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-white"
                  >
                    <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
                    <line x1="6" y1="17" x2="18" y2="17" />
                  </svg>
                </div>
                <div>
                  <p className="text-xl font-semibold">Oppskrifter</p>
                  <p className="text-sm text-zinc-400">Få måltidsforslag</p>
                </div>
              </div>
              <ChevronRight className="h-6 w-6 text-zinc-400" />
            </Card>
          </Link>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
