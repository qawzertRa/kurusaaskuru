import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  ArrowRightLeft,
  LineChart,
  TrendingUp,
  TrendingDown,
  Copy,
  ExternalLink,
  ChevronDown,
  Star,
  Share2,
  BarChart3,
  Clock,
  Users,
  Activity,
} from "lucide-react";
import { Token } from "@shared/schema";
import { cn } from "@/lib/utils";

interface TradeHistoryItem {
  id: string;
  age: string;
  type: "Buy" | "Sell";
  price: number;
  amount: number;
  usdValue: number;
  trader: string;
}

export default function TokenTradePage() {
  const params = useParams();
  const [, navigate] = useLocation();
  const tokenSymbol = params.tokenSymbol as string;

  // State management
  const [activeTab, setActiveTab] = useState<"swap" | "limit">("swap");
  const [swapFromAmount, setSwapFromAmount] = useState("");
  const [swapToAmount, setSwapToAmount] = useState("");
  const [limitPrice, setLimitPrice] = useState("");
  const [limitAmount, setLimitAmount] = useState("");
  const [postOnlyOrder, setPostOnlyOrder] = useState(false);
  const [selectedTimeframe, setSelectedTimeframe] = useState("1h");
  const [swapMode, setSwapMode] = useState<"buy" | "sell">("buy");
  const [limitMode, setLimitMode] = useState<"buy" | "sell">("buy");

  // Fetch token data
  const { data: tokens = [] } = useQuery<Token[]>({
    queryKey: ["/api/tokens"],
  });

  const token = tokens.find((t) => t.symbol === tokenSymbol);

  useEffect(() => {
    if (!token && tokens.length > 0) {
      navigate("/discover");
    }
  }, [token, tokens, navigate]);

  if (!token) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Mock trade history data
  const tradeHistory: TradeHistoryItem[] = [
    { id: "1", age: "38s", type: "Buy", price: token.price, amount: 215.85, usdValue: 833.96, trader: "0x458f...1015" },
    { id: "2", age: "39s", type: "Sell", price: token.price * 1.001, amount: 0.3982, usdValue: 1.53, trader: "0x577B...20cd" },
    { id: "3", age: "40s", type: "Sell", price: token.price * 0.999, amount: 0.0021, usdValue: 0.01, trader: "0c3a42...025d" },
    { id: "4", age: "42s", type: "Sell", price: token.price * 1.002, amount: 0.7858, usdValue: 3.04, trader: "0x2a57...b0c0" },
    { id: "5", age: "43s", type: "Sell", price: token.price * 0.998, amount: 0.0522, usdValue: 0.2, trader: "0x700a...5f43" },
  ];

  const handlePercentageClick = (percentage: number) => {
    const amount = (percentage / 100).toFixed(4);
    setLimitAmount(amount);
  };

  const copyAddress = () => {
    if (token?.id) {
      navigator.clipboard.writeText(token.id);
    }
  };

  const priceChangeColor = token.priceChange24h >= 0 ? "text-green-500" : "text-red-500";
  const priceChangeIcon = token.priceChange24h >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black text-white"
    >
      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[calc(100vh-120px)]">
          {/* LEFT SIDEBAR - Token Info */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-3"
          >
            <Card className="bg-zinc-950/80 border-zinc-800/50 backdrop-blur-xl">
              <CardContent className="p-4 space-y-4">
                {/* Token Header */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xl font-bold">
                      {token.symbol.slice(0, 2)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg">{token.symbol}</h2>
                        <Badge variant="outline" className="text-xs border-zinc-700">
                          {token.symbol}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-zinc-500">
                        <span className="truncate max-w-[100px]">{token.id?.slice(0, 6)}...{token.id?.slice(-4)}</span>
                        <Button variant="ghost" size="icon" className="h-5 w-5" onClick={copyAddress}>
                          <Copy className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Star className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="space-y-1">
                    <div className="text-3xl font-bold">${token.price.toFixed(5)}</div>
                    <div className={cn("flex items-center gap-2 text-sm font-semibold", priceChangeColor)}>
                      {priceChangeIcon}
                      <span>{token.priceChange24h >= 0 ? "+" : ""}{token.priceChange24h.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>

                <Separator className="bg-zinc-800/50" />

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">Market cap</div>
                    <div className="font-semibold">${token.marketCap ? (token.marketCap / 1000).toFixed(1) + "K" : "$0"}</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">Liquidity</div>
                    <div className="font-semibold">${(token.liquidity / 1000).toFixed(1)}K</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">Age</div>
                    <div className="font-semibold">{token.age}</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">FDV</div>
                    <div className="font-semibold">$0</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">Circ. supply</div>
                    <div className="font-semibold">99.9B</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">Total supply</div>
                    <div className="font-semibold">99.9B</div>
                  </div>
                </div>

                <Separator className="bg-zinc-800/50" />

                {/* Timeframe Stats */}
                <div className="grid grid-cols-4 gap-2">
                  {["5m", "1h", "6h", "24h"].map((tf) => (
                    <div key={tf} className="text-center p-2 rounded-lg bg-zinc-900/50">
                      <div className="text-xs text-zinc-500 mb-1">{tf}</div>
                      <div className={cn("text-xs font-semibold", Math.random() > 0.5 ? "text-green-500" : "text-red-500")}>
                        {Math.random() > 0.5 ? "+" : "-"}{(Math.random() * 5).toFixed(2)}%
                      </div>
                    </div>
                  ))}
                </div>

                <Separator className="bg-zinc-800/50" />

                {/* Volume & Traders */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-500">5m Vol</span>
                    <span className="text-sm font-semibold">${(token.volume24h / 1000).toFixed(1)}K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-500">Net Vol.</span>
                    <span className="text-sm font-semibold text-green-500">${(token.netVolume / 1000).toFixed(2)}K</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-500">5m Traders</span>
                    <span className="text-sm font-semibold">241</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-zinc-500">Net Sellers</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-red-500">130</span>
                      <div className="relative w-12 h-2 bg-zinc-800 rounded-full overflow-hidden">
                        <div className="absolute left-0 top-0 h-full bg-red-500 rounded-full" style={{ width: "54%" }} />
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="bg-zinc-800/50" />

                {/* About */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-zinc-400">About</div>
                  <div className="space-y-1">
                    <div className="text-xs text-zinc-500">Name</div>
                    <div className="text-sm font-medium">{token.name}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-zinc-500">Address</div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono truncate">{token.id?.slice(0, 10)}...{token.id?.slice(-8)}</span>
                      <Button variant="ghost" size="icon" className="h-5 w-5">
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* CENTER - Chart & Trade History */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 space-y-3"
          >
            {/* Chart Area */}
            <Card className="bg-zinc-950/80 border-zinc-800/50 backdrop-blur-xl h-[400px]">
              <CardContent className="p-4 h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="text-sm font-semibold">{token.symbol} • 1h • kuru.io</div>
                    <div className={cn("flex items-center gap-2 text-sm font-semibold", priceChangeColor)}>
                      <span className="text-green-500">O</span> {token.price.toFixed(2)}
                      <span className="text-red-500">H</span> {(token.price * 1.02).toFixed(2)}
                      <span className="text-blue-500">L</span> {(token.price * 0.98).toFixed(2)}
                      <span>C</span> {token.price.toFixed(2)}
                      <span className={priceChangeColor}>{token.priceChange24h >= 0 ? "+" : ""}{token.priceChange24h.toFixed(2)}%</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <BarChart3 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Chart Placeholder */}
                <div className="h-[calc(100%-60px)] bg-zinc-900/30 rounded-lg flex items-center justify-center border border-zinc-800/50 relative overflow-hidden">
                  {/* Candlestick Chart Simulation */}
                  <div className="absolute inset-0 flex items-end justify-around p-8 gap-1">
                    {[...Array(40)].map((_, i) => {
                      const height = Math.random() * 80 + 20;
                      const isGreen = Math.random() > 0.5;
                      return (
                        <div key={i} className="flex-1 flex flex-col justify-end">
                          <div
                            className={cn(
                              "w-full rounded-sm transition-all hover:opacity-80",
                              isGreen ? "bg-green-500/30 border-t-2 border-green-500" : "bg-red-500/30 border-t-2 border-red-500"
                            )}
                            style={{ height: `${height}%` }}
                          />
                        </div>
                      );
                    })}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                  <LineChart className="w-16 h-16 text-zinc-700 relative z-10" />
                </div>
              </CardContent>
            </Card>

            {/* Trade History */}
            <Card className="bg-zinc-950/80 border-zinc-800/50 backdrop-blur-xl">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <Tabs defaultValue="trades" className="w-full">
                    <TabsList className="bg-zinc-900/50 border border-zinc-800/50">
                      <TabsTrigger value="trades" className="text-xs">Trades</TabsTrigger>
                      <TabsTrigger value="holders" className="text-xs">Holders</TabsTrigger>
                      <TabsTrigger value="balances" className="text-xs">Balances</TabsTrigger>
                      <TabsTrigger value="orders" className="text-xs">Open orders</TabsTrigger>
                    </TabsList>
                  </Tabs>
                  <Button variant="ghost" size="sm" className="text-xs">
                    <Activity className="w-4 h-4 mr-2" />
                    My trades
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-auto max-h-[300px]">
                  <table className="w-full text-xs">
                    <thead className="sticky top-0 bg-zinc-950 border-b border-zinc-800/50">
                      <tr className="text-zinc-500">
                        <th className="text-left p-3 font-medium">Age / Time</th>
                        <th className="text-left p-3 font-medium">Type</th>
                        <th className="text-right p-3 font-medium">Price</th>
                        <th className="text-right p-3 font-medium">Amount</th>
                        <th className="text-right p-3 font-medium">USD value</th>
                        <th className="text-right p-3 font-medium">Traders</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tradeHistory.map((trade, index) => (
                        <motion.tr
                          key={trade.id}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border-b border-zinc-900/50 hover:bg-zinc-900/30 transition-colors"
                        >
                          <td className="p-3 text-zinc-400">{trade.age}</td>
                          <td className="p-3">
                            <span className={cn("font-semibold", trade.type === "Buy" ? "text-green-500" : "text-red-500")}>
                              {trade.type}
                            </span>
                          </td>
                          <td className="p-3 text-right font-mono">${trade.price.toFixed(5)}</td>
                          <td className="p-3 text-right font-mono">{trade.amount}</td>
                          <td className="p-3 text-right font-mono">${trade.usdValue.toFixed(2)}</td>
                          <td className="p-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <span className="font-mono text-zinc-400">{trade.trader}</span>
                              <Button variant="ghost" size="icon" className="h-5 w-5">
                                <Copy className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-5 w-5">
                                <ExternalLink className="w-3 h-3" />
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* RIGHT SIDEBAR - Trading Panel */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <Card className="bg-zinc-950/80 border-zinc-800/50 backdrop-blur-xl sticky top-4">
              <CardContent className="p-4">
                <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)} className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-zinc-900/50 border border-zinc-800/50">
                    <TabsTrigger value="swap" className="text-xs data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400">
                      Swap
                    </TabsTrigger>
                    <TabsTrigger value="limit" className="text-xs data-[state=active]:bg-green-500/20 data-[state=active]:text-green-400">
                      Limit
                    </TabsTrigger>
                  </TabsList>

                  {/* Swap Tab */}
                  <TabsContent value="swap" className="space-y-4 mt-4">
                    {/* Buy/Sell Toggle */}
                    <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-900/50 rounded-lg border border-zinc-800">
                      <Button
                        variant={swapMode === "buy" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setSwapMode("buy")}
                        className={swapMode === "buy" 
                          ? "bg-green-600 hover:bg-green-700 text-white font-semibold" 
                          : "text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800"
                        }
                      >
                        Buy
                      </Button>
                      <Button
                        variant={swapMode === "sell" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setSwapMode("sell")}
                        className={swapMode === "sell" 
                          ? "bg-red-600 hover:bg-red-700 text-white font-semibold" 
                          : "text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800"
                        }
                      >
                        Sell
                      </Button>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-sm font-medium text-zinc-300">
                        {swapMode === "buy" ? "You pay" : "You sell"}
                      </Label>
                      
                      {/* Quick percentage buttons */}
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSwapFromAmount("50")}
                          className="flex-1 text-xs bg-zinc-900/50 border-zinc-700 hover:bg-zinc-800 hover:border-green-500/50"
                        >
                          50%
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSwapFromAmount("100")}
                          className="flex-1 text-xs bg-zinc-900/50 border-zinc-700 hover:bg-zinc-800 hover:border-green-500/50"
                        >
                          100%
                        </Button>
                      </div>

                      {/* From token input with better styling */}
                      <div className="rounded-xl bg-zinc-900/70 border border-zinc-800 p-4 hover:border-zinc-700 transition-colors">
                        <div className="flex items-center justify-between gap-3">
                          <Input
                            type="text"
                            placeholder="0"
                            value={swapFromAmount}
                            onChange={(e) => setSwapFromAmount(e.target.value)}
                            className="flex-1 bg-transparent border-0 text-2xl font-semibold p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                          <Button 
                            variant="secondary" 
                            size="sm"
                            className="gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700"
                          >
                            {swapMode === "buy" ? (
                              <>
                                <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">
                                  U
                                </div>
                                <span className="font-semibold">USDC</span>
                              </>
                            ) : (
                              <>
                                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold">
                                  {token.symbol.slice(0, 1)}
                                </div>
                                <span className="font-semibold">{token.symbol}</span>
                              </>
                            )}
                            <ChevronDown className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="mt-2 text-sm text-zinc-500">
                          $0.00
                        </div>
                      </div>
                    </div>

                    {/* Swap arrow button */}
                    <div className="flex justify-center -my-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => setSwapMode(swapMode === "buy" ? "sell" : "buy")}
                        className="rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 w-10 h-10"
                      >
                        <ArrowRightLeft className="w-4 h-4" />
                      </Button>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-sm font-medium text-zinc-300">
                        {swapMode === "buy" ? "You receive" : "You receive"}
                      </Label>
                      
                      {/* To token input */}
                      <div className="rounded-xl bg-zinc-900/70 border border-zinc-800 p-4 hover:border-zinc-700 transition-colors">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex-1 text-2xl font-semibold text-zinc-400">
                            {swapToAmount || "0"}
                          </div>
                          <Button 
                            variant="secondary" 
                            size="sm"
                            className="gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700"
                          >
                            {swapMode === "buy" ? (
                              <>
                                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold">
                                  {token.symbol.slice(0, 1)}
                                </div>
                                <span className="font-semibold">{token.symbol}</span>
                              </>
                            ) : (
                              <>
                                <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">
                                  U
                                </div>
                                <span className="font-semibold">USDC</span>
                              </>
                            )}
                            <ChevronDown className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="mt-2 text-sm text-zinc-500">
                          $0.00
                        </div>
                      </div>
                    </div>

                    <Button className={cn(
                      "w-full font-semibold h-12 rounded-xl mt-6",
                      swapMode === "buy" 
                        ? "bg-green-600 hover:bg-green-700 text-white" 
                        : "bg-red-600 hover:bg-red-700 text-white"
                    )}>
                      {swapMode === "buy" ? "Buy" : "Sell"} {token.symbol}
                    </Button>

                    {/* Exchange info */}
                    <div className="text-xs text-zinc-500 space-y-2 p-3 bg-zinc-900/30 rounded-lg border border-zinc-800/50">
                      <div className="flex justify-between">
                        <span>Exchange rate</span>
                        <span className="text-zinc-300">1 USDC = {(1 / token.price).toFixed(6)} {token.symbol}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Price impact</span>
                        <span className="text-green-400">~0.1%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Network fee</span>
                        <span className="text-zinc-300">~$0.02</span>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Limit Tab */}
                  <TabsContent value="limit" className="space-y-4 mt-4">
                    {/* Buy/Sell Toggle */}
                    <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-900/50 rounded-lg border border-zinc-800">
                      <Button
                        variant={limitMode === "buy" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setLimitMode("buy")}
                        className={limitMode === "buy" 
                          ? "bg-green-600 hover:bg-green-700 text-white font-semibold" 
                          : "text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800"
                        }
                      >
                        Buy
                      </Button>
                      <Button
                        variant={limitMode === "sell" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setLimitMode("sell")}
                        className={limitMode === "sell" 
                          ? "bg-red-600 hover:bg-red-700 text-white font-semibold" 
                          : "text-zinc-400 hover:text-zinc-300 hover:bg-zinc-800"
                        }
                      >
                        Sell
                      </Button>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-sm font-medium text-zinc-300">Limit price</Label>
                      
                      {/* Limit price input */}
                      <div className="rounded-xl bg-zinc-900/70 border border-zinc-800 p-4 hover:border-zinc-700 transition-colors">
                        <div className="flex items-center justify-between gap-3">
                          <Input
                            type="text"
                            placeholder="0.00"
                            value={limitPrice}
                            onChange={(e) => setLimitPrice(e.target.value)}
                            className="flex-1 bg-transparent border-0 text-2xl font-semibold p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                          <Button 
                            variant="secondary" 
                            size="sm"
                            className="gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700"
                          >
                            <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">
                              U
                            </div>
                            <span className="font-semibold">USDC</span>
                            <ChevronDown className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="mt-2 text-sm text-zinc-500">
                          Market: ${token.price.toFixed(6)}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-sm font-medium text-zinc-300">Amount</Label>
                      
                      {/* Quick percentage buttons */}
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePercentageClick(25)}
                          className="flex-1 text-xs bg-zinc-900/50 border-zinc-700 hover:bg-zinc-800 hover:border-green-500/50"
                        >
                          25%
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePercentageClick(50)}
                          className="flex-1 text-xs bg-zinc-900/50 border-zinc-700 hover:bg-zinc-800 hover:border-green-500/50"
                        >
                          50%
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePercentageClick(75)}
                          className="flex-1 text-xs bg-zinc-900/50 border-zinc-700 hover:bg-zinc-800 hover:border-green-500/50"
                        >
                          75%
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handlePercentageClick(100)}
                          className="flex-1 text-xs bg-zinc-900/50 border-zinc-700 hover:bg-zinc-800 hover:border-green-500/50"
                        >
                          100%
                        </Button>
                      </div>

                      {/* Amount input */}
                      <div className="rounded-xl bg-zinc-900/70 border border-zinc-800 p-4 hover:border-zinc-700 transition-colors">
                        <div className="flex items-center justify-between gap-3">
                          <Input
                            type="text"
                            placeholder="0"
                            value={limitAmount}
                            onChange={(e) => setLimitAmount(e.target.value)}
                            className="flex-1 bg-transparent border-0 text-2xl font-semibold p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                          <Button 
                            variant="secondary" 
                            size="sm"
                            className="gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700"
                          >
                            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xs font-bold">
                              {token.symbol.slice(0, 1)}
                            </div>
                            <span className="font-semibold">{token.symbol}</span>
                            <ChevronDown className="w-3 h-3" />
                          </Button>
                        </div>
                        <div className="mt-2 text-sm text-zinc-500">
                          Balance: 0 {token.symbol}
                        </div>
                      </div>
                    </div>

                    {/* Post only order toggle */}
                    <div className="flex items-center justify-between p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
                      <div className="space-y-0.5">
                        <Label htmlFor="post-only" className="text-sm font-medium text-zinc-300 cursor-pointer">
                          Post-only order
                        </Label>
                        <p className="text-xs text-zinc-500">Order will only be maker</p>
                      </div>
                      <Switch
                        id="post-only"
                        checked={postOnlyOrder}
                        onCheckedChange={setPostOnlyOrder}
                      />
                    </div>

                    <Button className={cn(
                      "w-full font-semibold h-12 rounded-xl mt-6",
                      limitMode === "buy" 
                        ? "bg-green-600 hover:bg-green-700 text-white" 
                        : "bg-red-600 hover:bg-red-700 text-white"
                    )}>
                      Place Limit {limitMode === "buy" ? "Buy" : "Sell"} Order
                    </Button>

                    {/* Order summary */}
                    <div className="text-xs text-zinc-500 space-y-2 p-3 bg-zinc-900/30 rounded-lg border border-zinc-800/50">
                      <div className="flex justify-between">
                        <span>Order type</span>
                        <span className="text-zinc-300">{postOnlyOrder ? "Post-only" : "Standard"} Limit</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total value</span>
                        <span className="text-zinc-300">
                          ${limitPrice && limitAmount ? (parseFloat(limitPrice) * parseFloat(limitAmount)).toFixed(2) : "0.00"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Est. fee</span>
                        <span className="text-zinc-300">~$0.02</span>
                      </div>
                    </div>

                    {/* Info boxes */}
                    <div className="space-y-2 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                      <div className="flex items-start gap-2 text-xs text-green-400">
                        <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                        <span>Your limit order will be placed on the order book and executed when the market reaches your price</span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
