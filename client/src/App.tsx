import { useState } from "react";
import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { WalletConnectionModal } from "@/components/WalletConnectionModal";
import SwapPage from "@/pages/SwapPage";
import DiscoverPage from "@/pages/DiscoverPage";
import TokenTradePage from "@/pages/TokenTradePage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/swap" />} />
      <Route path="/swap" component={SwapPage} />
      <Route path="/discover" component={DiscoverPage} />
      <Route path="/token/:tokenSymbol" component={TokenTradePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);

  const handleConnectWallet = () => {
    if (walletConnected) {
      setWalletConnected(false);
    } else {
      setShowWalletModal(true);
    }
  };

  const handleWalletConnect = () => {
    setWalletConnected(true);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-background">
            <Header onConnectWallet={handleConnectWallet} />
            <Router />
            <WalletConnectionModal
              open={showWalletModal}
              onClose={() => setShowWalletModal(false)}
              onConnect={handleWalletConnect}
            />
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
