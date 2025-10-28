import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { TokenDiscoveryTable } from "@/components/TokenDiscoveryTable";
import { QuickBuyPanel } from "@/components/QuickBuyPanel";
import { Token } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function DiscoverPage() {
  const { toast } = useToast();
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const { data: tokens = [], isLoading, error } = useQuery<Token[]>({
    queryKey: ["/api/tokens"],
    refetchInterval: 5000,
  });

  const payToken = tokens.find(t => t.symbol === "USDC") || tokens[0];

  const swapMutation = useMutation({
    mutationFn: async ({ tokenId, amount }: { tokenId: string; amount: number }) => {
      const toToken = tokens.find(t => t.id === tokenId);
      if (!toToken || !payToken) throw new Error("Invalid tokens");
      
      const toAmount = (amount * payToken.price) / toToken.price;
      
      return apiRequest("POST", "/api/swap", {
        fromTokenId: payToken.id,
        toTokenId: tokenId,
        fromAmount: amount,
        toAmount,
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/swaps"] });
      toast({
        title: "Purchase Successful",
        description: `Bought ${data.swap.toAmount.toFixed(6)} ${data.toToken.symbol} for ${data.swap.fromAmount} ${data.fromToken.symbol}`,
      });
      setSelectedToken(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Purchase Failed",
        description: error.message || "Failed to execute purchase",
        variant: "destructive",
      });
    },
  });

  const handleQuickBuy = (tokenId: string) => {
    const token = tokens.find(t => t.id === tokenId);
    if (token) {
      setSelectedToken(token);
    }
  };

  const handleBuy = (tokenId: string, amount: number) => {
    swapMutation.mutate({ tokenId, amount });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-muted-foreground">Loading tokens...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
        <div className="text-center max-w-md">
          <p className="text-lg font-semibold text-destructive mb-2">Failed to load tokens</p>
          <p className="text-muted-foreground">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <TokenDiscoveryTable tokens={tokens} onQuickBuy={handleQuickBuy} />
      <QuickBuyPanel
        token={selectedToken}
        onClose={() => setSelectedToken(null)}
        onBuy={handleBuy}
        payToken={payToken}
      />
    </>
  );
}
