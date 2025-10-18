"use client"

import { useState } from "react"
import { BottomNav } from "@/components/bottom-nav"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChefHat } from "lucide-react"

// Sample refrigerator data (in a real app, this would come from your refrigerator state/API)
const sampleFridgeItems = [
  {
    name: "Grovt brød 750 g",
    forventetHoldbarhetDager: 3,
    allergens: "hvete, gluten, melk",
  },
  {
    name: "Fint brød 750 g",
    forventetHoldbarhetDager: 3,
    allergens: "hvete, gluten",
  },
  {
    name: "Surdeigsbrød 800 g",
    forventetHoldbarhetDager: 5,
    allergens: "hvete, gluten",
  },
  {
    name: "Melk 1L",
    forventetHoldbarhetDager: 2,
    allergens: "melk",
  },
  {
    name: "Yoghurt naturell 500g",
    forventetHoldbarhetDager: 8,
    allergens: "melk",
  },
  {
    name: "Epler 1kg",
    forventetHoldbarhetDager: 14,
    allergens: "",
  },
  {
    name: "Kyllingfilet 400g",
    forventetHoldbarhetDager: 1,
    allergens: "",
  },
  {
    name: "Ost Norvegia 500g",
    forventetHoldbarhetDager: 21,
    allergens: "melk",
  },
]

export default function OppskrifterPage() {
  const [mealType, setMealType] = useState<string>("")
  const [portions, setPortions] = useState<string>("2")
  const [allergies, setAllergies] = useState<string>("")
  const [preferences, setPreferences] = useState<string>("")
  const [additionalInfo, setAdditionalInfo] = useState<string>("")
  const [generatedPrompt, setGeneratedPrompt] = useState<string>("")

  const generatePrompt = () => {
    // Sort items by expiry date
    const sortedItems = [...sampleFridgeItems].sort((a, b) => a.forventetHoldbarhetDager - b.forventetHoldbarhetDager)

    // Categorize items by urgency
    const criticalItems = sortedItems.filter((item) => item.forventetHoldbarhetDager <= 2)
    const urgentItems = sortedItems.filter(
      (item) => item.forventetHoldbarhetDager > 2 && item.forventetHoldbarhetDager < 7,
    )
    const normalItems = sortedItems.filter((item) => item.forventetHoldbarhetDager >= 7)

    // Build the prompt
    let prompt = `Du er en profesjonell kokk og ernæringsekspert. Jeg trenger 5 forskjellige oppskrifter basert på følgende informasjon:\n\n`

    // Add meal type if specified
    if (mealType) {
      prompt += `MÅLTIDSTYPE: ${mealType}\n`
    }

    // Add portions
    prompt += `ANTALL PORSJONER: ${portions}\n\n`

    // Add allergies if specified
    if (allergies) {
      prompt += `ALLERGIER/INTOLERANSER: ${allergies}\nVIKTIG: Oppskriftene MÅ unngå disse allergenene!\n\n`
    }

    // Add user preferences
    if (preferences) {
      prompt += `BRUKERENS ØNSKER: ${preferences}\n\n`
    }

    // Add additional info
    if (additionalInfo) {
      prompt += `TILLEGGSINFORMASJON: ${additionalInfo}\n\n`
    }

    // Add refrigerator contents
    prompt += `INNHOLD I KJØLESKAPET:\n\n`

    if (criticalItems.length > 0) {
      prompt += `KRITISK - MÅ BRUKES NÅ (${criticalItems.length > 1 ? criticalItems.length + " dager" : "1 dag"} eller mindre igjen):\n`
      criticalItems.forEach((item) => {
        prompt += `- ${item.name} (${item.forventetHoldbarhetDager} dag${item.forventetHoldbarhetDager !== 1 ? "er" : ""} igjen)${item.allergens ? ` [Allergener: ${item.allergens}]` : ""}\n`
      })
      prompt += `\n`
    }

    if (urgentItems.length > 0) {
      prompt += `SNART UTGÅTT (mindre enn 7 dager igjen):\n`
      urgentItems.forEach((item) => {
        prompt += `- ${item.name} (${item.forventetHoldbarhetDager} dager igjen)${item.allergens ? ` [Allergener: ${item.allergens}]` : ""}\n`
      })
      prompt += `\n`
    }

    if (normalItems.length > 0) {
      prompt += `ANDRE VARER (god holdbarhet):\n`
      normalItems.forEach((item) => {
        prompt += `- ${item.name} (${item.forventetHoldbarhetDager} dager igjen)${item.allergens ? ` [Allergener: ${item.allergens}]` : ""}\n`
      })
      prompt += `\n`
    }

    // Add instructions for the AI
    prompt += `INSTRUKSJONER:\n`
    prompt += `1. Generer 5 forskjellige oppskrifter som passer til kriteriene ovenfor\n`

    if (criticalItems.length > 0) {
      prompt += `2. PRIORITET 1: Minst 2-3 oppskrifter MÅ bruke de kritiske varene (${criticalItems.map((i) => i.name).join(", ")})\n`
    }

    prompt += `${criticalItems.length > 0 ? "3" : "2"}. PRIORITET 2: Prøv å lage oppskrifter der brukeren ikke trenger å kjøpe noe ekstra\n`
    prompt += `${criticalItems.length > 0 ? "4" : "3"}. Noen oppskrifter kan tilpasses mer etter brukerens ønsker, selv om det krever noen ekstra ingredienser\n`
    prompt += `${criticalItems.length > 0 ? "5" : "4"}. Hver oppskrift skal inneholde:\n`
    prompt += `   - Navn på retten\n`
    prompt += `   - Ingredienser med mengder\n`
    prompt += `   - Steg-for-steg instruksjoner\n`
    prompt += `   - Tilberedningstid\n`
    prompt += `   - Hvilke varer fra kjøleskapet som brukes\n`
    prompt += `   - Eventuelle ekstra ingredienser som må kjøpes (hvis nødvendig)\n`

    if (allergies) {
      prompt += `\nHUSK: Alle oppskrifter må være trygge for personer med følgende allergier: ${allergies}\n`
    }

    setGeneratedPrompt(prompt)

    // Here you would normally send this prompt to your AI API
    console.log("[v0] Generated prompt:", prompt)
  }

  return (
    <div className="min-h-screen bg-black pb-20 text-white">
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E30613]">
            <ChefHat className="h-8 w-8 text-white" />
          </div>
          <h1 className="font-[family-name:var(--font-bebas)] text-5xl tracking-wider">OPPSKRIFTER</h1>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Meal Type */}
          <Card className="rounded-2xl border-none bg-zinc-900 p-6">
            <Label htmlFor="meal-type" className="mb-2 block text-sm font-medium text-zinc-300">
              Type måltid
            </Label>
            <Select value={mealType} onValueChange={setMealType}>
              <SelectTrigger id="meal-type" className="rounded-xl border-none bg-zinc-800">
                <SelectValue placeholder="Velg type måltid" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="frokost">Frokost</SelectItem>
                <SelectItem value="lunsj">Lunsj</SelectItem>
                <SelectItem value="middag">Middag</SelectItem>
                <SelectItem value="kvelds">Kvelds</SelectItem>
                <SelectItem value="snacks">Snacks</SelectItem>
              </SelectContent>
            </Select>
          </Card>

          {/* Portions */}
          <Card className="rounded-2xl border-none bg-zinc-900 p-6">
            <Label htmlFor="portions" className="mb-2 block text-sm font-medium text-zinc-300">
              Antall porsjoner
            </Label>
            <Input
              id="portions"
              type="number"
              min="1"
              max="12"
              value={portions}
              onChange={(e) => setPortions(e.target.value)}
              className="rounded-xl border-none bg-zinc-800"
            />
          </Card>

          {/* Allergies */}
          <Card className="rounded-2xl border-none bg-zinc-900 p-6">
            <Label htmlFor="allergies" className="mb-2 block text-sm font-medium text-zinc-300">
              Allergier / Intoleranser
            </Label>
            <Input
              id="allergies"
              type="text"
              placeholder="F.eks. gluten, melk, nøtter..."
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              className="rounded-xl border-none bg-zinc-800 placeholder:text-zinc-500"
            />
          </Card>

          {/* Preferences */}
          <Card className="rounded-2xl border-none bg-zinc-900 p-6">
            <Label htmlFor="preferences" className="mb-2 block text-sm font-medium text-zinc-300">
              Hva har du lyst på?
            </Label>
            <Textarea
              id="preferences"
              placeholder="Beskriv hva slags mat du har lyst på... F.eks. 'noe sunt og raskt', 'italiensk', 'vegetarisk', etc."
              value={preferences}
              onChange={(e) => setPreferences(e.target.value)}
              className="min-h-[100px] rounded-xl border-none bg-zinc-800 placeholder:text-zinc-500"
            />
          </Card>

          {/* Additional Info */}
          <Card className="rounded-2xl border-none bg-zinc-900 p-6">
            <Label htmlFor="additional" className="mb-2 block text-sm font-medium text-zinc-300">
              Annen informasjon
            </Label>
            <Textarea
              id="additional"
              placeholder="Legg til annen relevant informasjon... F.eks. tilgjengelig utstyr, tidsbegrensninger, etc."
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              className="min-h-[100px] rounded-xl border-none bg-zinc-800 placeholder:text-zinc-500"
            />
          </Card>

          {/* Generate Button */}
          <Button
            onClick={generatePrompt}
            className="w-full rounded-2xl bg-[#E30613] py-6 text-lg font-semibold hover:bg-[#C00510]"
          >
            Gi meg en oppskrift
          </Button>

          {/* Display Generated Prompt (for debugging - remove in production) */}
          {generatedPrompt && (
            <Card className="rounded-2xl border-none bg-zinc-900 p-6">
              <Label className="mb-2 block text-sm font-medium text-zinc-300">Generert prompt (for testing):</Label>
              <pre className="max-h-[400px] overflow-auto whitespace-pre-wrap rounded-xl bg-zinc-800 p-4 text-xs text-zinc-300">
                {generatedPrompt}
              </pre>
            </Card>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
