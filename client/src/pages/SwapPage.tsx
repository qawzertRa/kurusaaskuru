import { useQuery, useMutation } from "@tanstack/react-query";
import { SwapInterface } from "@/components/SwapInterface";
import { Token } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function SwapPage() {
  const { toast } = useToast();
  const { data: tokens = [], isLoading, error } = useQuery<Token[]>({
    queryKey: ["/api/tokens"],
    refetchInterval: 5000,
  });

  const swapMutation = useMutation({
    mutationFn: async ({ fromTokenId, toTokenId, fromAmount, toAmount }: {
      fromTokenId: string;
      toTokenId: string;
      fromAmount: number;
      toAmount: number;
    }) => {
      return apiRequest("POST", "/api/swap", {
        fromTokenId,
        toTokenId,
        fromAmount,
        toAmount,
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/swaps"] });
      toast({
        title: "Swap Executed Successfully",
        description: `Swapped ${data.swap.fromAmount} ${data.fromToken.symbol} for ${data.swap.toAmount.toFixed(6)} ${data.toToken.symbol}`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Swap Failed",
        description: error.message || "Failed to execute swap",
        variant: "destructive",
      });
    },
  });

  const handleSwap = (fromTokenId: string, toTokenId: string, amount: number) => {
    const fromToken = tokens.find(t => t.id === fromTokenId);
    const toToken = tokens.find(t => t.id === toTokenId);
    
    if (!fromToken || !toToken) return;
    
    const toAmount = (amount * fromToken.price) / toToken.price;
    
    swapMutation.mutate({
      fromTokenId,
      toTokenId,
      fromAmount: amount,
      toAmount,
    });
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

  return <SwapInterface tokens={tokens} onSwap={handleSwap} />;
}
