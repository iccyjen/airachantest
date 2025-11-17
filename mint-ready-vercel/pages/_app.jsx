
import { ThirdwebProvider } from "@thirdweb-dev/react";

function MyApp({ Component, pageProps }) {
  return (
    <ThirdwebProvider activeChain="sepolia">
      <Component {...pageProps} />
    </ThirdwebProvider>
  );
}

export default MyApp;
