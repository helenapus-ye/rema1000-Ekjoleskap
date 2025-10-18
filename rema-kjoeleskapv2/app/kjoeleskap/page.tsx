"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Search, ArrowUpDown } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BottomNav } from "@/components/bottom-nav"

interface Product {
  productId: string
  gtin: string
  name: string
  description: string
  price: number
  pricePerUnit: number
  unit: string
  allergens: string
  carbonFootprintGram: number
  organic: boolean
  forventetHoldbarhetDager: number
}

// Sample data based on the provided format
const sampleProducts: Product[] = [
  {
    productId: "1001",
    gtin: "7091234000013",
    name: "Grovt brød 750 g",
    description: "Nybakt, grovt brød med høy fiber.",
    price: 44.18,
    pricePerUnit: 58.91,
    unit: "kg",
    allergens: "hvete, gluten, melk",
    carbonFootprintGram: 325,
    organic: false,
    forventetHoldbarhetDager: 3,
  },
  {
    productId: "1002",
    gtin: "7091234000020",
    name: "Fint brød 750 g",
    description: "Luftig hverdagsbrød.",
    price: 29.19,
    pricePerUnit: 38.92,
    unit: "kg",
    allergens: "hvete, gluten",
    carbonFootprintGram: 404,
    organic: false,
    forventetHoldbarhetDager: 3,
  },
  {
    productId: "1003",
    gtin: "7091234000037",
    name: "Surdeigsbrød 800 g",
    description: "Langtidshevet med sprø skorpe.",
    price: 25.95,
    pricePerUnit: 32.44,
    unit: "kg",
    allergens: "hvete, gluten",
    carbonFootprintGram: 395,
    organic: false,
    forventetHoldbarhetDager: 5,
  },
  {
    productId: "1004",
    gtin: "7091234000044",
    name: "Melk 1L",
    description: "Fersk helmelk.",
    price: 19.9,
    pricePerUnit: 19.9,
    unit: "L",
    allergens: "melk",
    carbonFootprintGram: 1200,
    organic: false,
    forventetHoldbarhetDager: 2,
  },
  {
    productId: "1005",
    gtin: "7091234000051",
    name: "Yoghurt naturell 500g",
    description: "Kremet naturell yoghurt.",
    price: 24.5,
    pricePerUnit: 49.0,
    unit: "kg",
    allergens: "melk",
    carbonFootprintGram: 850,
    organic: true,
    forventetHoldbarhetDager: 8,
  },
  {
    productId: "1006",
    gtin: "7091234000068",
    name: "Epler 1kg",
    description: "Sprø og saftige epler.",
    price: 34.9,
    pricePerUnit: 34.9,
    unit: "kg",
    allergens: "",
    carbonFootprintGram: 150,
    organic: false,
    forventetHoldbarhetDager: 14,
  },
  {
    productId: "1007",
    gtin: "7091234000075",
    name: "Kyllingfilet 400g",
    description: "Fersk norsk kylling.",
    price: 59.9,
    pricePerUnit: 149.75,
    unit: "kg",
    allergens: "",
    carbonFootprintGram: 2400,
    organic: false,
    forventetHoldbarhetDager: 1,
  },
  {
    productId: "1008",
    gtin: "7091234000082",
    name: "Ost Norvegia 500g",
    description: "Klassisk norsk ost.",
    price: 89.9,
    pricePerUnit: 179.8,
    unit: "kg",
    allergens: "melk",
    carbonFootprintGram: 3500,
    organic: false,
    forventetHoldbarhetDager: 21,
  },
]

export default function KjoleskapPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [sortByExpiry, setSortByExpiry] = useState(false)

  const getExpiryBadge = (days: number) => {
    if (days <= 2) return { text: `${days}d`, color: "bg-[#E30613] text-white" }
    if (days < 7) return { text: `${days}d`, color: "bg-orange-500 text-white" }
    return { text: `${days}d`, color: "bg-zinc-700 text-zinc-300" }
  }

  // Filter and search logic
  const filteredProducts = useMemo(() => {
    let filtered = sampleProducts

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Category filter
    if (filterCategory !== "all") {
      filtered = filtered.filter((product) => {
        if (filterCategory === "critical") return product.forventetHoldbarhetDager <= 2
        if (filterCategory === "warning")
          return product.forventetHoldbarhetDager < 7 && product.forventetHoldbarhetDager > 2
        if (filterCategory === "organic") return product.organic
        return true
      })
    }

    // Sort by expiry
    if (sortByExpiry) {
      filtered = [...filtered].sort((a, b) => a.forventetHoldbarhetDager - b.forventetHoldbarhetDager)
    }

    return filtered
  }, [searchQuery, filterCategory, sortByExpiry])

  return (
    <div className="min-h-screen bg-black pb-20 text-white">
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Header */}
        <h1 className="mb-8 font-[family-name:var(--font-bebas)] text-6xl tracking-wider">DITT KJØLESKAP</h1>

        {/* Search and Filter Controls */}
        <div className="mb-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
            <Input
              type="text"
              placeholder="Søk etter matvarer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-2xl border-none bg-zinc-900 pl-10 text-white placeholder:text-zinc-500"
            />
          </div>

          {/* Filter and Sort Controls */}
          <div className="flex flex-wrap gap-3">
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-[180px] rounded-xl border-none bg-zinc-900">
                <SelectValue placeholder="Filtrer" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Alle varer</SelectItem>
                <SelectItem value="critical">Kritiske (≤2 dager)</SelectItem>
                <SelectItem value="warning">Snart utgått (&lt;7 dager)</SelectItem>
                <SelectItem value="organic">Økologisk</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant={sortByExpiry ? "default" : "outline"}
              onClick={() => setSortByExpiry(!sortByExpiry)}
              className={`gap-2 rounded-xl ${sortByExpiry ? "bg-[#003D7A] hover:bg-[#002855]" : "border-none bg-zinc-900"}`}
            >
              <ArrowUpDown className="h-4 w-4" />
              Sorter etter holdbarhet
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="space-y-3">
          {filteredProducts.length === 0 ? (
            <Card className="rounded-2xl border-none bg-zinc-900 p-8 text-center">
              <p className="text-zinc-400">Ingen matvarer funnet</p>
            </Card>
          ) : (
            filteredProducts.map((product) => {
              const badge = getExpiryBadge(product.forventetHoldbarhetDager)
              return (
                <Card key={product.productId} className="rounded-2xl border-none bg-zinc-900 p-4 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="mb-1 flex items-start gap-2">
                        <h3 className="font-semibold text-lg text-white">{product.name}</h3>
                        {product.organic && (
                          <span className="rounded-full bg-green-600 px-2 py-0.5 text-xs text-white">Økologisk</span>
                        )}
                      </div>
                      <p className="mb-2 text-sm text-zinc-400">{product.description}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
                        <span>Pris: {product.price.toFixed(2)} kr</span>
                        <span>
                          ({product.pricePerUnit.toFixed(2)} kr/{product.unit})
                        </span>
                        {product.allergens && <span className="text-yellow-500">Allergener: {product.allergens}</span>}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${badge.color}`}>
                        {badge.text}
                      </span>
                      <span className="text-xs text-zinc-500">CO₂: {product.carbonFootprintGram}g</span>
                    </div>
                  </div>
                </Card>
              )
            })
          )}
        </div>

        {/* Summary */}
        <div className="mt-8 rounded-2xl border-none bg-zinc-900 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-zinc-400">Totalt antall varer:</span>
            <span className="font-semibold text-white">{filteredProducts.length}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-zinc-400">Kritiske varer (≤2 dager):</span>
            <span className="font-semibold text-[#E30613]">
              {filteredProducts.filter((p) => p.forventetHoldbarhetDager <= 2).length}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-zinc-400">Snart utgått (&lt;7 dager):</span>
            <span className="font-semibold text-orange-500">
              {filteredProducts.filter((p) => p.forventetHoldbarhetDager < 7 && p.forventetHoldbarhetDager > 2).length}
            </span>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
