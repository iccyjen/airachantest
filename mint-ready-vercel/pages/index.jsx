
import { ConnectWallet, Web3Button, useContract } from "@thirdweb-dev/react";

export default function Home() {
  const { contract } = useContract(process.env.NEXT_PUBLIC_TW_CONTRACT);

  return (
    <main style={{ padding: 40 }}>
      <h1>Mint NFT</h1>
      <ConnectWallet />

      <Web3Button
        contractAddress={process.env.NEXT_PUBLIC_TW_CONTRACT}
        action={(contract) => contract.erc721.claim(1)}
      >
        Mint NFT
      </Web3Button>
    </main>
  );
}
