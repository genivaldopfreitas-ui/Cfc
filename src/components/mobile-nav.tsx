"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "next-auth/react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Painel", icon: "📊" },
  { href: "/alunos", label: "Alunos", icon: "🎓" },
  { href: "/instrutores", label: "Instrutores", icon: "🧑‍🏫" },
  { href: "/veiculos", label: "Veículos", icon: "🚗" },
  { href: "/aulas", label: "Aulas", icon: "📅" },
  { href: "/financeiro", label: "Financeiro", icon: "💰" },
  { href: "/exames", label: "Exames", icon: "📝" },
];

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden sticky top-0 z-20 bg-gray-900 text-gray-100">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 font-bold text-sm">C</div>
          <span className="font-semibold text-sm">CFC Autoescola</span>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
          className="rounded-lg p-2 hover:bg-gray-800"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <nav className="px-3 pb-3 space-y-1 border-t border-gray-800 pt-3">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium ${
                  active ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800"
                }`}
              >
                <span aria-hidden>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="mt-2 w-full rounded-lg border border-gray-700 px-3 py-2 text-sm font-medium text-gray-300 hover:bg-gray-800"
          >
            Sair
          </button>
        </nav>
      )}
    </div>
  );
}
