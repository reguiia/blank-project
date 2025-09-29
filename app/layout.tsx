import "./globals.css"
import Link from "next/link"

export const metadata = {
  title: "Gestion des Factures",
  description: "App de gestion clients, factures et paiements"
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <div className="min-h-screen flex">
          <aside className="w-64 hidden md:block border-r bg-gray-50">
            <div className="p-4 font-semibold">Facturation</div>
            <nav className="flex flex-col gap-1 p-2">
              <Link className="px-3 py-2 rounded hover:bg-gray-100" href="/dashboard">Tableau de bord</Link>
              <Link className="px-3 py-2 rounded hover:bg-gray-100" href="/clients">Clients</Link>
              <Link className="px-3 py-2 rounded hover:bg-gray-100" href="/invoices">Factures</Link>
              <Link className="px-3 py-2 rounded hover:bg-gray-100" href="/payments">Paiements</Link>
              <Link className="px-3 py-2 rounded hover:bg-gray-100" href="/import-export">Export / Import</Link>
              <Link className="px-3 py-2 rounded hover:bg-gray-100" href="/audit">Historique (Admin)</Link>
              <Link className="px-3 py-2 rounded hover:bg-gray-100" href="/admin/users">Administration</Link>
            </nav>
          </aside>
          <main className="flex-1">
            <header className="border-b p-4 flex items-center justify-between">
              <div className="md:hidden">
                <Link className="font-semibold" href="/dashboard">Facturation</Link>
              </div>
              <div className="flex-1" />
              <form action="/logout" method="post">
                <button className="text-sm text-gray-600 hover:text-gray-900" type="submit">Se déconnecter</button>
              </form>
            </header>
            <div>{children}</div>
          </main>
        </div>
      </body>
    </html>
  )
}