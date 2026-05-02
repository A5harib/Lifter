"use client";

import { UserButton, Show } from "@clerk/nextjs";
import { Stats } from "@/components/Stats";
import { MobileNav } from "@/components/MobileNav";

export default function StatsPage() {
  return (
    <main className="page-container">
      <Show when="signed-in">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
          <UserButton />
        </div>
        <Stats />
        <MobileNav />
      </Show>
    </main>
  );
}
