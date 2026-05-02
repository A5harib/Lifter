"use client";

import { UserButton, Show } from "@clerk/nextjs";
import { History } from "@/components/History";
import { MobileNav } from "@/components/MobileNav";

export default function HistoryPage() {
  return (
    <main className="page-container">
      <Show when="signed-in">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
          <UserButton />
        </div>
        <History />
        <MobileNav />
      </Show>
    </main>
  );
}
