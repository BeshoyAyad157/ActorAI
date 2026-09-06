'use client'

import { Sidebar } from '@/shared/components/layout/Sidebar'
import { MobileNav } from '@/shared/components/layout/MobileNav'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex h-screen bg-obsidian overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <MobileNav />
        {/* Main scrollable content area */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8">
          <div className="max-w-7xl mx-auto w-full pb-24">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
