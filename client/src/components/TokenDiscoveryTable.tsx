import { useState } from "react";
import { useLocation } from "wouter";
import { Token, TimeInterval, TokenType } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, TrendingUp, Search, Zap, BarChart3 } from "lucide-react";

interface TokenDiscoveryTableProps {
  tokens: Token[];
  onQuickBuy?: (tokenId: string) => void;
}

export function TokenDiscoveryTable({ tokens, onQuickBuy }: TokenDiscoveryTableProps) {
  const [, navigate] = useLocation();
  const [tokenType, setTokenType] = useState<TokenType>("trending");
  const [timeInterval, setTimeInterval] = useState<TimeInterval>("5m");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchActive, setSearchActive] = useState(false);

  const formatNumber = (num: number | null | undefined): string => {
    if (num === null || num === undefined || num === 0) return "--";

    if (num >= 1e9) return `$${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(1)}K`;
    return `$${num.toFixed(2)}`;
  };

  const formatPrice = (price: number): string => {
    if (price === 0) return "$0";
    if (price >= 1) return `$${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const priceStr = price.toString();
    const match = priceStr.match(/^0\.0+/);
    if (match) {
      const zeros = match[0].length - 2;
      const significantDigits = priceStr.slice(match[0].length, match[0].length + 5);
      return `$0.0₃${zeros}${significantDigits}`.replace('₃0', '').replace('₃', `₀${zeros}`);
    }
    return `$${price.toFixed(6)}`;
  };

  // Filter tokens based on search query
  const filteredTokens = tokens.filter(token => 
    token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="mx-auto w-full max-w-7xl p-6 md:p-8">
      {/* Filter Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full md:w-auto md:min-w-[280px]">
          <div 
            className={`flex items-center gap-2 rounded-xl px-4 py-2 transition-all duration-300 ${
              searchActive ? 'search-ring-active' : ''
            }`}
            style={{ 
              backgroundColor: '#262626'
            }}
          >
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tokens..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchActive(true)}
              onBlur={() => setSearchActive(false)}
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              data-testid="input-search-tokens"
            />
          </div>
        </div>
        {/* Token Type Tabs */}
        <div className="flex items-center gap-2 rounded-xl bg-muted p-1">
          <button
            onClick={() => setTokenType("trending")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              tokenType === "trending"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover-elevate"
            }`}
            data-testid="button-filter-trending"
          >
            <TrendingUp className="mr-2 inline-block h-4 w-4" />
            Trending
          </button>
          <button
            onClick={() => setTokenType("new")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
              tokenType === "new"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover-elevate"
            }`}
            data-testid="button-filter-new"
          >
            New
          </button>
        </div>

        {/* Time Interval Filters */}
        <div className="flex items-center gap-2">
          {(["5m", "1h", "6h", "24h"] as TimeInterval[]).map((interval) => (
            <button
              key={interval}
              onClick={() => setTimeInterval(interval)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                timeInterval === interval
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover-elevate"
              }`}
              data-testid={`button-interval-${interval}`}
            >
              {interval}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b">
              <th className="h-12 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Token
              </th>
              <th className="hidden h-12 px-4 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground md:table-cell">
                Age
              </th>
              <th className="h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Price
              </th>
              <th className="h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Change
              </th>
              <th className="hidden h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground lg:table-cell">
                Market Cap
              </th>
              <th className="hidden h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground xl:table-cell">
                Volume
              </th>
              <th className="hidden h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground xl:table-cell">
                Liquidity
              </th>
              <th className="h-12 px-4 text-right text-xs font-semibold uppercase tracking-wide text-muted-foreground">

              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTokens.map((token, index) => (
              <tr
                key={token.id}
                className="border-b transition-colors hover-elevate cursor-pointer"
                data-testid={`row-token-${token.symbol}`}
                onClick={() => navigate(`/token/${token.symbol}`)}
              >
                {/* Token Info */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20">
                      {token.logoUrl ? (
                        <img
                          src={token.logoUrl}
                          alt={token.symbol}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-sm font-bold text-primary">
                          {token.symbol.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="font-bold">{token.symbol}</div>
                      <div className="hidden text-sm text-muted-foreground sm:block">
                        {token.name}
                      </div>
                    </div>
                  </div>
                </td>

                {/* Age */}
                <td className="hidden px-4 py-3 md:table-cell">
                  <span className="text-sm text-muted-foreground">{token.age}</span>
                </td>

                {/* Price */}
                <td className="px-4 py-3 text-right">
                  <span className="font-mono font-medium">{formatPrice(token.price)}</span>
                </td>

                {/* Change */}
                <td className="px-4 py-3 text-right">
                  <span
                    className={`font-mono font-semibold ${
                      token.priceChange24h >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {token.priceChange24h >= 0 ? "+" : ""}
                    {token.priceChange24h.toFixed(2)}%
                  </span>
                </td>

                {/* Market Cap */}
                <td className="hidden px-4 py-3 text-right lg:table-cell">
                  <span className="font-mono text-sm">{formatNumber(token.marketCap)}</span>
                </td>

                {/* Volume */}
                <td className="hidden px-4 py-3 text-right xl:table-cell">
                  <span className="font-mono text-sm">{formatNumber(token.volume24h)}</span>
                </td>

                {/* Liquidity */}
                <td className="hidden px-4 py-3 text-right xl:table-cell">
                  <span className="font-mono text-sm">{formatNumber(token.liquidity)}</span>
                </td>

                {/* Swap & Limit Buttons */}
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/swap?token=${token.symbol}`);
                      }}
                      className="gap-1.5 border-purple-500/50 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 hover:text-purple-300"
                      data-testid={`button-swap-${token.symbol}`}
                    >
                      <Zap className="h-3.5 w-3.5" />
                      Swap
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/token/${token.symbol}?mode=limit`);
                      }}
                      className="gap-1.5 border-blue-500/50 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 hover:text-blue-300"
                      data-testid={`button-limit-${token.symbol}`}
                    >
                      <BarChart3 className="h-3.5 w-3.5" />
                      Limit
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredTokens.length === 0 && (
        <div className="py-20 text-center text-muted-foreground">
          {searchQuery ? `No tokens found matching "${searchQuery}"` : 'No tokens found'}
        </div>
      )}
    </div>
  );
}
