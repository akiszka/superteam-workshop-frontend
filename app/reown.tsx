"use client";

import { SolanaAdapter } from "@reown/appkit-adapter-solana/react";
import { solanaDevnet } from "@reown/appkit/networks";
import { createAppKit } from "@reown/appkit/react";

const solanaWeb3JsAdapter = new SolanaAdapter();

const projectId = process.env.NEXT_PUBLIC_REOWN_PROJECT_ID;
if (!projectId) {
  console.error(
    "Missing project id - please get one from dashboard.reown.com and put it in NEXT_PUBLIC_REOWN_PROJECT_ID in .env.local",
  );
}

const metadata = {
  name: "Counter",
  description: "Count on Solana",
  url: "https://example.com",
  icons: ["https://avatars.githubusercontent.com/u/179229932"],
};

export function initializeAppKit() {
  createAppKit({
    adapters: [solanaWeb3JsAdapter],
    networks: [solanaDevnet],
    metadata: metadata,
    projectId: projectId!,
    features: {
      analytics: false,
    },
  });
}
