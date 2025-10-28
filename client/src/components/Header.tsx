import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { useTheme } from "./ThemeProvider";

interface HeaderProps {
  onConnectWallet: () => void;
}

export function Header({ onConnectWallet }: HeaderProps) {
  const [location] = useLocation();
  const { theme } = useTheme();
  const isLiteMode = location === "/" || location === "/swap";
  const isProMode = location === "/discover";
  
  // Text color for light mode
  const lightModeTextColor = '#101010';
  const darkModeTextColor = '#ffffff';

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-lg px-3 py-2" data-testid="link-home">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-chart-2">
            <span className="text-lg font-bold text-primary-foreground">K</span>
          </div>
          <span className="hidden text-lg font-bold sm:inline">Kuru</span>
        </Link>

        {/* Mode Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/swap"
            className="rounded-full px-6 py-2 text-sm font-semibold transition-all duration-200"
            style={isLiteMode 
              ? { 
                  backgroundColor: '#76a757', 
                  color: '#183008',
                  border: '2px solid #76a757',
                  boxShadow: '0 0 10px rgba(118, 167, 87, 0.3)'
                } 
              : {
                  backgroundColor: 'transparent',
                  color: theme === 'light' ? lightModeTextColor : darkModeTextColor,
                  border: `1px solid ${theme === 'light' ? lightModeTextColor : darkModeTextColor}`
                }
            }
            data-testid="link-lite"
          >
            Lite
          </Link>
          <Link
            href="/discover"
            className="rounded-full px-6 py-2 text-sm font-semibold transition-all duration-200"
            style={isProMode 
              ? { 
                  backgroundColor: '#76a757', 
                  color: '#183008',
                  border: '2px solid #76a757',
                  boxShadow: '0 0 10px rgba(118, 167, 87, 0.3)'
                } 
              : {
                  backgroundColor: 'transparent',
                  color: theme === 'light' ? lightModeTextColor : darkModeTextColor,
                  border: `1px solid ${theme === 'light' ? lightModeTextColor : darkModeTextColor}`
                }
            }
            data-testid="link-pro"
          >
            Pro
          </Link>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={onConnectWallet}
            className="gap-2 rounded-full px-6 py-2 text-sm font-semibold transition-all duration-200 hover:opacity-90 flex items-center bg-transparent"
            style={{
              color: theme === 'light' ? lightModeTextColor : darkModeTextColor,
              border: `1px solid ${theme === 'light' ? lightModeTextColor : darkModeTextColor}`
            }}
            data-testid="button-connect-wallet"
          >
            <Wallet className="h-4 w-4" />
            <span className="hidden sm:inline">Connect wallet</span>
          </button>
        </div>
      </div>
    </header>
  );
}
