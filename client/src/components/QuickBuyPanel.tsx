import { useState, useEffect } from "react";
import { X, ChevronDown, ChevronUp, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Token } from "@shared/schema";

type TabType = "buy" | "sell" | "swap" | "limit";

interface QuickBuyPanelProps {
  token: Token | null;
  onClose: () => void;
  onBuy: (tokenId: string, amount: number) => void;
  payToken: Token | null;
}

export function QuickBuyPanel({ token, onClose, onBuy, payToken }: QuickBuyPanelProps) {
  const [amount, setAmount] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>("buy");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [slippage, setSlippage] = useState("Auto");
  const [limitPrice, setLimitPrice] = useState("4.0234");
  const [postOnly, setPostOnly] = useState(false);
  const [limitAmount, setLimitAmount] = useState(0);

  useEffect(() => {
    if (token) {
      setAmount("100");
    }
  }, [token]);

  if (!token || !payToken) return null;

  const receiveAmount = payToken && amount 
    ? (parseFloat(amount) * payToken.price / token.price).toFixed(6)
    : "0";

  const handleBuy = () => {
    if (amount && parseFloat(amount) > 0) {
      onBuy(token.id, parseFloat(amount));
      onClose();
    }
  };

  const priceImpact = 0.01; // Simulated
  const minimumReceived = parseFloat(receiveAmount) * 0.995;
  const priorityFee = 0.0001;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:bg-transparent md:backdrop-blur-0">
      <div className="fixed bottom-0 left-0 right-0 md:bottom-auto md:right-8 md:top-24 md:left-auto md:w-96">
        <Card className="rounded-t-2xl md:rounded-2xl p-0 shadow-2xl" style={{ backgroundColor: '#171717' }}>
          {/* Tabs */}
          <div className="flex items-center gap-2 p-4 pb-3 border-b border-border/50">
            <button
              onClick={() => setActiveTab("buy")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                activeTab === "buy" 
                  ? "text-[#183008]" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={activeTab === "buy" ? { backgroundColor: '#76a757' } : {}}
            >
              Buy
            </button>
            <button
              onClick={() => setActiveTab("sell")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                activeTab === "sell" 
                  ? "text-[#183008]" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={activeTab === "sell" ? { backgroundColor: '#76a757' } : {}}
            >
              Sell
            </button>
            <button
              onClick={() => setActiveTab("limit")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all flex items-center gap-1 ${
                activeTab === "limit" 
                  ? "text-[#183008]" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={activeTab === "limit" ? { backgroundColor: '#76a757' } : {}}
            >
              Limit
              <ChevronDown className="h-3 w-3" />
            </button>
            <button
              onClick={onClose}
              className="ml-auto rounded-lg p-1 hover-elevate active-elevate-2"
              data-testid="button-close-quick-buy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-4">{/* Content */}

          {activeTab === "limit" ? (
            /* LIMIT ORDER CONTENT */
            <>
              {/* Available Balance */}
              <div className="mb-4 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Available balance</span>
                <span className="font-medium">0 {payToken.symbol}</span>
              </div>

              {/* Limit Price */}
              <div className="mb-4">
                <label className="text-sm font-medium mb-2 block">Limit price</label>
                <div className="rounded-xl p-3 mb-2" style={{ backgroundColor: '#262626' }}>
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      value={limitPrice}
                      onChange={(e) => setLimitPrice(e.target.value)}
                      className="bg-transparent text-lg font-mono outline-none flex-1"
                    />
                    <button className="flex items-center gap-1 text-sm font-semibold hover:opacity-80">
                      {payToken.symbol}
                      <ChevronDown className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                
                {/* Quick Price Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted hover:bg-muted/80">
                    MID
                  </button>
                  <button className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted hover:bg-muted/80">
                    BID
                  </button>
                  <button className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted hover:bg-muted/80">
                    1% ↑
                  </button>
                  <button className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted hover:bg-muted/80">
                    5% ↑
                  </button>
                  <button className="flex-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted hover:bg-muted/80">
                    10% ↑
                  </button>
                </div>
              </div>

              {/* Amount */}
              <div className="mb-4">
                <label className="text-sm font-medium mb-2 block">Amount</label>
                <div className="rounded-xl p-3 mb-2" style={{ backgroundColor: '#262626' }}>
                  <div className="flex items-center justify-between">
                    <input
                      type="text"
                      placeholder="Enter amount"
                      value={limitAmount || ""}
                      onChange={(e) => setLimitAmount(parseFloat(e.target.value) || 0)}
                      className="bg-transparent text-lg outline-none flex-1"
                    />
                    <button className="flex items-center gap-1 text-sm font-semibold hover:opacity-80">
                      {token.symbol}
                      <ChevronDown className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                
                {/* Slider */}
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={limitAmount}
                    onChange={(e) => setLimitAmount(parseFloat(e.target.value))}
                    className="flex-1 h-1 bg-muted rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-sm font-medium min-w-[40px]">{limitAmount}%</span>
                </div>
              </div>

              {/* Post Only Order */}
              <div className="mb-4 flex items-center justify-between p-3 rounded-xl" style={{ backgroundColor: '#262626' }}>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Post only order</span>
                  <button className="text-muted-foreground hover:text-foreground">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                <button
                  onClick={() => setPostOnly(!postOnly)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    postOnly ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                    postOnly ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Action Button */}
              <button
                onClick={handleBuy}
                className="h-12 w-full rounded-xl text-base font-semibold mb-4 transition-opacity"
                style={{ backgroundColor: '#76a757', color: '#183008' }}
              >
                Login via Privy
              </button>

              {/* Info Messages */}
              <div className="mb-4 space-y-2 text-xs text-muted-foreground">
                <div className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full border border-current flex items-center justify-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                  </div>
                  <span>Placing order on {token.symbol}/{payToken.symbol}</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-4 h-4 rounded-full border border-current flex items-center justify-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                  </div>
                  <span>Claim tokens after order is filled.</span>
                </div>
              </div>

              {/* Summary */}
              <div className="rounded-xl p-3 space-y-2" style={{ backgroundColor: '#262626' }}>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{payToken.symbol} required</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Order value</span>
                  <span className="font-medium">$0</span>
                </div>
              </div>
            </>
          ) : (
            /* REGULAR BUY/SELL/SWAP CONTENT */
            <>
          {/* You Pay */}
          <div className="mb-3 space-y-2">
            <div className="text-sm font-medium text-muted-foreground">You pay</div>
            <div className="rounded-xl p-3" style={{ backgroundColor: '#262626' }}>
              <div className="flex items-center justify-between mb-2">
                <button className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-white/5">
                  <div className="h-5 w-5 rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center text-xs">
                    {payToken.symbol.charAt(0)}
                  </div>
                  <span className="font-semibold text-sm">{payToken.symbol}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="bg-transparent text-right text-2xl font-mono font-medium outline-none w-32"
                  data-testid="input-quick-buy-amount"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Bal: 0 {payToken.symbol}</span>
                <div className="flex items-center gap-2">
                  <button className="text-primary hover:underline">MAX</button>
                  <span>≈ ${amount ? (parseFloat(amount) * payToken.price).toFixed(2) : "0"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex justify-center my-2">
            <div className="rounded-full p-1 bg-muted">
              <ChevronDown className="h-4 w-4" />
            </div>
          </div>

          {/* You Receive */}
          <div className="mb-4 space-y-2">
            <div className="text-sm font-medium text-muted-foreground">You receive</div>
            <div className="rounded-xl p-3" style={{ backgroundColor: '#262626' }}>
              <div className="flex items-center justify-between mb-2">
                <button className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-white/5">
                  <div className="h-5 w-5 rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center text-xs">
                    {token.symbol.charAt(0)}
                  </div>
                  <span className="font-semibold text-sm">{token.symbol}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
                <div className="text-right text-2xl font-mono font-medium w-32">
                  {receiveAmount}
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Bal: 0 {token.symbol}</span>
                <span>${receiveAmount ? (parseFloat(receiveAmount) * token.price).toFixed(2) : "0"}</span>
              </div>
            </div>
          </div>

          {/* Advanced Settings */}
          <div className="mb-4">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center justify-between w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>Advanced settings</span>
              {showAdvanced ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
            {showAdvanced && (
              <div className="mt-3 p-3 rounded-xl" style={{ backgroundColor: '#262626' }}>
                <div className="text-xs text-muted-foreground mb-2">Slippage Tolerance</div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setSlippage("Auto")}
                    className={`px-3 py-1 rounded text-xs ${slippage === "Auto" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                  >
                    Auto
                  </button>
                  <button 
                    onClick={() => setSlippage("0.5%")}
                    className={`px-3 py-1 rounded text-xs ${slippage === "0.5%" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                  >
                    0.5%
                  </button>
                  <button 
                    onClick={() => setSlippage("1%")}
                    className={`px-3 py-1 rounded text-xs ${slippage === "1%" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                  >
                    1%
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <button
            onClick={handleBuy}
            disabled={!amount || parseFloat(amount) <= 0}
            className="h-12 w-full rounded-xl text-base font-semibold mb-4 transition-opacity disabled:opacity-50"
            style={{ backgroundColor: '#76a757', color: '#183008' }}
            data-testid="button-execute-quick-buy"
          >
            Login via Privy
          </button>

          {/* Summary */}
          <div className="rounded-xl p-3" style={{ backgroundColor: '#262626' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Summary</span>
              <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                <RefreshCw className="h-3 w-3" />
                Refresh quote
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Price impact</span>
                <span className="text-red-500">---</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Minimum received</span>
                <span>{minimumReceived.toFixed(4)} {token.symbol}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Slippage</span>
                <span>{slippage}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Priority fee</span>
                <span className="flex items-center gap-1">
                  <span className="text-xs">⚡</span>
                  Eco
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Route</span>
                <span>---</span>
              </div>
            </div>
          </div>
            </>
          )}
          </div>
        </Card>
      </div>
    </div>
  );
}
