"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

export function Sidebar({ userName, userRole }: { userName?: string | null; userRole?: string | null }) {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-60 md:flex-col md:fixed md:inset-y-0 bg-gray-900 text-gray-100">
      <div className="flex items-center gap-2 px-5 h-16 border-b border-gray-800">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 font-bold">C</div>
        <span className="font-semibold">CFC Autoescola</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                active ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <span aria-hidden>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-gray-800 p-4">
        <p className="text-sm font-medium truncate">{userName ?? "Usuário"}</p>
        <p className="text-xs text-gray-400 truncate">{userRole ?? ""}</p>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="mt-3 w-full rounded-lg border border-gray-700 px-3 py-1.5 text-xs font-medium text-gray-300 hover:bg-gray-800"
        >
          Sair
        </button>
      </div>
    </aside>
  );
}
