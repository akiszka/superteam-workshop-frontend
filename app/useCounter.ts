import CounterIdl from "@/app/idl/first_program.json";
import * as anchor from "@coral-xyz/anchor";
import { Provider } from "@reown/appkit-adapter-solana";
import { useAppKitConnection } from "@reown/appkit-adapter-solana/react";
import { useAppKitProvider } from "@reown/appkit/react";
import { useCallback, useMemo } from "react";
import { FirstProgram } from "./idl/first_program";

function getCounterPubkey(signer: anchor.web3.PublicKey) {
  const [pubkey, bump] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("counter"), signer.toBuffer()],
    new anchor.web3.PublicKey("CTRjZk3T2gv725NoxYP3aERKXG2AYq7zWJLCAQvmnYCd"),
  );

  return pubkey;
}

export function useCounter() {
  const { walletProvider } = useAppKitProvider<Provider>("solana");
  const { connection } = useAppKitConnection();

  const program = useMemo(() => {
    if (!walletProvider || !connection) {
      return;
    }

    const wallet: anchor.Wallet = {
      publicKey: walletProvider.publicKey!,
      payer: undefined as unknown as anchor.web3.Keypair,
      signTransaction: (tx) => {
        return walletProvider.signTransaction(tx);
      },
      signAllTransactions: (txs) => {
        return walletProvider.signAllTransactions(txs);
      },
    };

    const anchorProvider = new anchor.AnchorProvider(connection, wallet);
    const program = new anchor.Program(
      CounterIdl,
      anchorProvider,
    ) as anchor.Program<FirstProgram>;

    return program;
  }, [connection, walletProvider]);

  const initialize = useCallback(async () => {
    if (!connection || !program) {
      return;
    }
    const signer = program.provider.publicKey;
    if (!signer) {
      return;
    }

    const tx = await program.methods
      .initialize()
      .accounts({
        signer,
      })
      .transaction();

    const recentBlockhash = await connection.getLatestBlockhash();
    tx.recentBlockhash = recentBlockhash.blockhash;
    tx.feePayer = signer;

    const signature = await walletProvider.sendTransaction(tx, connection);
    console.log("Sent tx with signature:", signature);
  }, [connection, program, walletProvider]);

  const increment = useCallback(async () => {
    if (!connection || !program) {
      return;
    }
    const signer = program.provider.publicKey;
    if (!signer) {
      return;
    }

    const tx = await program.methods
      .increment()
      .accounts({
        signer,
      })
      .transaction();

    const recentBlockhash = await connection.getLatestBlockhash();
    tx.recentBlockhash = recentBlockhash.blockhash;
    tx.feePayer = signer;

    const signature = await walletProvider.sendTransaction(tx, connection);
    console.log("Sent tx with signature:", signature);
  }, [connection, program, walletProvider]);

  const fetchCounter = useCallback(async () => {
    if (!program) {
      return;
    }
    const signer = program.provider.publicKey;
    if (!signer) {
      return;
    }

    const counterAddress = getCounterPubkey(signer);
    const counterAccount =
      await program.account.counterState.fetchNullable(counterAddress);

    if (!counterAccount) {
      return "0";
    }
    return counterAccount.value.toString() as string;
  }, [program]);

  return { initialize, increment, fetchCounter };
}
