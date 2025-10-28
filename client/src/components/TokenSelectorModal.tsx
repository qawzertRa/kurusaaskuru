import { useState } from "react";
import { Search, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Token } from "@shared/schema";

interface TokenSelectorModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (token: Token) => void;
  tokens: Token[];
  selectedTokenId?: string;
}

export function TokenSelectorModal({
  open,
  onClose,
  onSelect,
  tokens,
  selectedTokenId,
}: TokenSelectorModalProps) {
  const [search, setSearch] = useState("");

  const filteredTokens = tokens.filter(
    (token) =>
      token.symbol.toLowerCase().includes(search.toLowerCase()) ||
      token.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (token: Token) => {
    onSelect(token);
    onClose();
    setSearch("");
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0">
        <DialogHeader className="px-6 pt-6">
          <DialogTitle className="text-2xl font-bold">Select a token</DialogTitle>
        </DialogHeader>

        {/* Search Input */}
        <div className="px-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search tokens..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12 pl-11 pr-4"
              data-testid="input-token-search"
              autoFocus
            />
          </div>
        </div>

        {/* Token List */}
        <ScrollArea className="max-h-[60vh] px-6 pb-6">
          <div className="space-y-1">
            {filteredTokens.map((token) => (
              <button
                key={token.id}
                onClick={() => handleSelect(token)}
                className={`flex w-full items-center justify-between rounded-lg px-4 py-3 hover-elevate active-elevate-2 ${
                  token.id === selectedTokenId ? "bg-muted" : ""
                }`}
                data-testid={`button-select-token-${token.symbol}`}
              >
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 overflow-hidden rounded-full bg-gradient-to-br from-primary/20 to-chart-2/20">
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
                  <div className="text-left">
                    <div className="font-semibold">{token.symbol}</div>
                    <div className="text-sm text-muted-foreground">{token.name}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-sm font-medium">
                    ${token.price.toLocaleString(undefined, { maximumFractionDigits: 6 })}
                  </div>
                </div>
              </button>
            ))}
            {filteredTokens.length === 0 && (
              <div className="py-12 text-center text-muted-foreground">
                No tokens found
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
