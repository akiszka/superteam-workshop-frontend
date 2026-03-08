"use client";

import {
  AppKitButton,
  useAppKitAccount
} from "@reown/appkit/react";
import { initializeAppKit } from "./reown";
import UserActions from "./user-actions";

if (typeof window !== "undefined") {
  initializeAppKit();
}

export default function Home() {
  const { address } = useAppKitAccount();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex-1 flex w-full justify-center items-center flex-col gap-4">
        <h1 className="font-bold text-2xl">Counter Program Demo</h1>
        <AppKitButton />
        {address && <UserActions />}
      </main>
    </div>
  );
}
