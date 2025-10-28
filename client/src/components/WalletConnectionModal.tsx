import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";

interface WalletConnectionModalProps {
  open: boolean;
  onClose: () => void;
  onConnect: () => void;
}

export function WalletConnectionModal({
  open,
  onClose,
  onConnect,
}: WalletConnectionModalProps) {
  const handleConnect = () => {
    onConnect();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader className="items-center space-y-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-chart-2">
            <Wallet className="h-8 w-8 text-primary-foreground" />
          </div>
          <DialogTitle className="text-center text-3xl font-bold">
            Welcome to Kuru Exchange
          </DialogTitle>
          <DialogDescription className="max-w-md text-center text-base">
            We're excited that you've decided to make Kuru Exchange your home for trading.
            In the next few steps, you'll be creating a trading specific wallet.
            We want you to have the most optimal trading experience; we hope you feel the same.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-3">
          <Button
            onClick={handleConnect}
            className="h-12 w-full text-base font-semibold"
            data-testid="button-create-wallet"
          >
            Create Wallet
          </Button>
          <button
            onClick={onClose}
            className="w-full text-sm text-muted-foreground underline hover-elevate rounded px-2 py-1"
            data-testid="button-look-around"
          >
            I'll look around first
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
