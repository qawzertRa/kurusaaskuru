import { useState, useEffect } from "react";
import { ArrowDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Token } from "@shared/schema";
import { TokenSelectorModal } from "./TokenSelectorModal";
import { useLocation } from "wouter";

interface SwapInterfaceProps {
  tokens: Token[];
  onSwap: (fromTokenId: string, toTokenId: string, amount: number) => void;
}

export function SwapInterface({ tokens, onSwap }: SwapInterfaceProps) {
  const [location] = useLocation();
  const [fromToken, setFromToken] = useState<Token | null>(tokens[0] || null);
  const [toToken, setToToken] = useState<Token | null>(tokens[1] || null);
  const [fromAmount, setFromAmount] = useState("");
  const [toAmount, setToAmount] = useState("");
  const [showFromSelector, setShowFromSelector] = useState(false);
  const [showToSelector, setShowToSelector] = useState(false);

  // Handle URL parameters for token preselection
  useEffect(() => {
    const params = new URLSearchParams(location.split('?')[1] || '');
    const tokenSymbol = params.get('token');
    
    if (tokenSymbol && tokens.length > 0) {
      const selectedToken = tokens.find(t => t.symbol.toLowerCase() === tokenSymbol.toLowerCase());
      if (selectedToken) {
        setToToken(selectedToken);
        // Set from token to a different one (preferably USDC or first available)
        const defaultFromToken = tokens.find(t => t.symbol === 'USDC') || tokens.find(t => t.id !== selectedToken.id) || tokens[0];
        if (defaultFromToken) {
          setFromToken(defaultFromToken);
        }
      }
    } else if (tokens.length > 0 && !fromToken) {
      setFromToken(tokens[0]);
      setToToken(tokens[1] || tokens[0]);
    }
  }, [location, tokens]);

  const calculateToAmount = (amount: string) => {
    if (!amount || !fromToken || !toToken) return "";
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return "";
    const rate = fromToken.price / toToken.price;
    return (numAmount * rate).toFixed(6);
  };

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    setToAmount(calculateToAmount(value));
  };

  const handlePercentage = (percentage: number) => {
    const amount = "100";
    const calculatedAmount = (parseFloat(amount) * percentage / 100).toString();
    handleFromAmountChange(calculatedAmount);
  };

  const handleSwap = () => {
    if (fromToken && toToken && fromAmount) {
      onSwap(fromToken.id, toToken.id, parseFloat(fromAmount));
      setFromAmount("");
      setToAmount("");
    }
  };

  const switchTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-4">
      <Card className="w-full max-w-md p-6 shadow-lg">
        {/* You Pay Section */}
        <div className="mb-4 space-y-2">
          <div className="text-sm font-medium text-muted-foreground">You pay</div>
          
          {/* Percentage Buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePercentage(50)}
              className="flex-1 text-xs"
              data-testid="button-50-percent"
            >
              50%
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePercentage(100)}
              className="flex-1 text-xs"
              data-testid="button-100-percent"
            >
              100%
            </Button>
          </div>

          {/* Amount Input */}
          <div className="rounded-xl bg-muted p-4">
            <div className="flex items-center justify-between gap-4">
              <input
                type="text"
                value={fromAmount}
                onChange={(e) => handleFromAmountChange(e.target.value)}
                placeholder="0"
                className="flex-1 bg-transparent text-3xl font-mono font-medium outline-none"
                data-testid="input-from-amount"
              />
              <Button
                variant="secondary"
                onClick={() => setShowFromSelector(true)}
                className="gap-2 px-4 py-2"
                data-testid="button-select-from-token"
              >
                {fromToken && (
                  <div className="h-6 w-6 overflow-hidden rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20">
                    {fromToken.logoUrl ? (
                      <img
                        src={fromToken.logoUrl}
                        alt={fromToken.symbol}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs font-bold text-primary">
                        {fromToken.symbol.charAt(0)}
                      </div>
                    )}
                  </div>
                )}
                <span className="font-semibold">{fromToken?.symbol || "Select"}</span>
              </Button>
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              ${fromToken && fromAmount ? (parseFloat(fromAmount) * fromToken.price).toLocaleString(undefined, { maximumFractionDigits: 2 }) : "0"}
            </div>
          </div>
        </div>

        {/* Swap Arrow */}
        <div className="flex justify-center">
          <button
            onClick={switchTokens}
            className="rounded-lg bg-muted p-2 hover-elevate active-elevate-2"
            data-testid="button-switch-tokens"
          >
            <ArrowDown className="h-5 w-5" />
          </button>
        </div>

        {/* You Receive Section */}
        <div className="mt-4 space-y-2">
          <div className="text-sm font-medium text-muted-foreground">You receive</div>
          
          {/* Amount Display */}
          <div className="rounded-xl bg-muted p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 text-3xl font-mono font-medium text-muted-foreground">
                {toAmount || "0"}
              </div>
              <Button
                variant="secondary"
                onClick={() => setShowToSelector(true)}
                className="gap-2 px-4 py-2"
                data-testid="button-select-to-token"
              >
                {toToken && (
                  <div className="h-6 w-6 overflow-hidden rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20">
                    {toToken.logoUrl ? (
                      <img
                        src={toToken.logoUrl}
                        alt={toToken.symbol}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs font-bold text-primary">
                        {toToken.symbol.charAt(0)}
                      </div>
                    )}
                  </div>
                )}
                <span className="font-semibold">{toToken?.symbol || "Select"}</span>
              </Button>
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              ${toToken && toAmount ? (parseFloat(toAmount) * toToken.price).toLocaleString(undefined, { maximumFractionDigits: 2 }) : "0"}
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <Button
          onClick={handleSwap}
          disabled={!fromToken || !toToken || !fromAmount || parseFloat(fromAmount) <= 0}
          className="mt-6 h-12 w-full rounded-xl text-base font-semibold"
          data-testid="button-swap"
        >
          Swap
        </Button>
      </Card>

      {/* Token Selector Modals */}
      <TokenSelectorModal
        open={showFromSelector}
        onClose={() => setShowFromSelector(false)}
        onSelect={setFromToken}
        tokens={tokens}
        selectedTokenId={fromToken?.id}
      />
      <TokenSelectorModal
        open={showToSelector}
        onClose={() => setShowToSelector(false)}
        onSelect={setToToken}
        tokens={tokens}
        selectedTokenId={toToken?.id}
      />
    </div>
  );
}
