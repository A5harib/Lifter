"use client";

import { UserButton, Show } from "@clerk/nextjs";
import { LogLiftForm } from "@/components/LogLiftForm";
import { MobileNav } from "@/components/MobileNav";

export default function LogPage() {
  return (
    <main className="page-container">
      <Show when="signed-in">
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
          <UserButton />
        </div>
        <LogLiftForm />
        <MobileNav />
      </Show>
    </main>
  );
}
