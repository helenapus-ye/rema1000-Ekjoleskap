"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Wallet, List, User, UtensilsCrossed } from "lucide-react"

export function BottomNav() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", label: "Hjem", icon: Home },
    { href: "/handleturer", label: "Handleturer", icon: Wallet },
    { href: "/dine-lister", label: "Dine lister", icon: List },
    { href: "/kjoeleskap", label: "Kjøleskap", icon: UtensilsCrossed },
    { href: "/profil", label: "Profil", icon: User },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-800 bg-black">
      <div className="mx-auto flex max-w-4xl items-center justify-around">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center gap-1 py-3 text-xs transition-colors ${
                isActive ? "text-white" : "text-zinc-500"
              }`}
            >
              <Icon className="h-6 w-6" />
              <span className="text-[10px]">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
