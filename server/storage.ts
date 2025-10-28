import { type Token, type InsertToken, type Swap, type InsertSwap } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Token operations
  getAllTokens(): Promise<Token[]>;
  getToken(id: string): Promise<Token | undefined>;
  createToken(token: InsertToken): Promise<Token>;
  
  // Swap operations
  getAllSwaps(): Promise<Swap[]>;
  createSwap(swap: InsertSwap): Promise<Swap>;
}

export class MemStorage implements IStorage {
  private tokens: Map<string, Token>;
  private swaps: Map<string, Swap>;

  constructor() {
    this.tokens = new Map();
    this.swaps = new Map();
    this.initializeTokens();
  }

  private initializeTokens() {
    const mockTokens: Token[] = [
      {
        id: "0x0000000000000000000000000000000000000000",
        symbol: "MON",
        name: "Monad",
        logoUrl: "https://dsvxs4ecepqgj.cloudfront.net/0x26c693af3e2cb8afcbd330cd6543a45227a6dafe_1758812726817.png",
        price: 4.01862,
        priceChange24h: 0.63,
        volume24h: 129000,
        marketCap: null,
        liquidity: 0,
        age: "248d",
        netVolume: 3390,
        trending: 10,
      },
      {
        id: "0xf817257fed379853cde0fa4f97ab987181b1e5ea",
        symbol: "USDC",
        name: "USD Coin",
        logoUrl: "https://imagedelivery.net/pxnygiXmVn_8xDueV17jFw/4b4fde9c-9dce-4ff1-991c-01a2c3c72c00/public",
        price: 1.0,
        priceChange24h: 0.01,
        volume24h: 1500000,
        marketCap: 23200000,
        liquidity: 1980,
        age: "248d",
        netVolume: 45000,
        trending: 8,
      },
      {
        id: "0xe0590015a873bf326bd645c3e1266d4db41c4e6b",
        symbol: "CHOG",
        name: "Chog Coin",
        logoUrl: "https://imagedelivery.net/pxnygiXmVn_8xDueV17jFw/1a0efec3-9505-455d-ecf3-6af05e258d00/public",
        price: 0.25384,
        priceChange24h: 0.43,
        volume24h: 8700,
        marketCap: 25300000,
        liquidity: 0,
        age: "248d",
        netVolume: 414,
        trending: 9,
      },
      {
        id: "0x88b8e2161dedc77ef4ab7585569d2415a1c1055d",
        symbol: "USDT",
        name: "Tether USD",
        logoUrl: "https://imagedelivery.net/pxnygiXmVn_8xDueV17jFw/ee978247-a2f5-4340-f03e-a2dccf6a7900/public",
        price: 0.99489,
        priceChange24h: 0.02,
        volume24h: 6320,
        marketCap: 23200000,
        liquidity: 1.98,
        age: "72d",
        netVolume: 336,
        trending: 7,
      },
      {
        id: "0x4536471204276ab57e6918a1769ec336ce5eaf27",
        symbol: "DRP",
        name: "Drip Token",
        logoUrl: null,
        price: 0.000019207,
        priceChange24h: 111.0,
        volume24h: 5230,
        marketCap: 192000,
        liquidity: 6140,
        age: "9m",
        netVolume: 1620,
        trending: 10,
      },
      {
        id: "0xda09e49028ff33939bf9e213eeaa3f723acfa218",
        symbol: "ANAGO",
        name: "Anago Token",
        logoUrl: null,
        price: 0.0041,
        priceChange24h: 1.28,
        volume24h: 4090,
        marketCap: 41000000,
        liquidity: 1400000,
        age: "14d",
        netVolume: 3880,
        trending: 6,
      },
      {
        id: "0xfe140e1dce99be9f4f15d657cd9b7bf622270c50",
        symbol: "YAKI",
        name: "Yakitori",
        logoUrl: "https://imagedelivery.net/pxnygiXmVn_8xDueV17jFw/2feb1195-4fba-4d93-69ce-1e4a8349e900/public",
        price: 0.01564,
        priceChange24h: 0.08,
        volume24h: 716,
        marketCap: 15600000,
        liquidity: 0,
        age: "248d",
        netVolume: 43,
        trending: 4,
      },
      {
        id: "0x0f0bdebf0f83cd1ee3974779bcb7315f9808c714",
        symbol: "DAK",
        name: "Dak Token",
        logoUrl: "https://imagedelivery.net/pxnygiXmVn_8xDueV17jFw/d15652dd-869d-4488-8c90-794a87ae7800/public",
        price: 2.15391,
        priceChange24h: 0.48,
        volume24h: 503,
        marketCap: 21500000,
        liquidity: 0,
        age: "248d",
        netVolume: 22,
        trending: 3,
      },
      {
        id: "0xc790b8c949b016e6eed8e3fb0924b704ef26f0cb",
        symbol: "MOANA",
        name: "Moana Token",
        logoUrl: null,
        price: 0.000032492,
        priceChange24h: 2.3,
        volume24h: 2010,
        marketCap: 365000,
        liquidity: 141000,
        age: "40d",
        netVolume: 2010,
        trending: 5,
      },
      {
        id: "0x268e4e24e0051ec27b3d27a95977e71ce6875a05",
        symbol: "BEAN",
        name: "Bean Token",
        logoUrl: "https://imagedelivery.net/pxnygiXmVn_8xDueV17jFw/90dcf2c8-ef07-4812-330d-eaebae52ec00/public",
        price: 2.60336,
        priceChange24h: 0.71,
        volume24h: 319,
        marketCap: 26000000,
        liquidity: 0,
        age: "205d",
        netVolume: 80,
        trending: 2,
      },
      {
        id: "0xb5a30b0fdc5ea94a52fdc42e3e9760cb8449fb37",
        symbol: "WETH",
        name: "Wrapped Ether",
        logoUrl: "https://imagedelivery.net/pxnygiXmVn_8xDueV17jFw/9410087a-e861-4894-5310-04a61c666800/public",
        price: 3948.67,
        priceChange24h: 0.38,
        volume24h: 114,
        marketCap: 130000000,
        liquidity: 0,
        age: "240d",
        netVolume: 59,
        trending: 1,
      },
      {
        id: "0xcf5a6076cfa32686c0df13abada2b40dec133f1d",
        symbol: "WBTC",
        name: "Wrapped Bitcoin",
        logoUrl: "https://imagedelivery.net/pxnygiXmVn_8xDueV17jFw/4605946d-55e9-4c67-9376-d43126c5ca00/public",
        price: 111333.92,
        priceChange24h: 0.59,
        volume24h: 1,
        marketCap: null,
        liquidity: 0,
        age: "240d",
        netVolume: 1,
        trending: 0,
      },
    ];

    mockTokens.forEach(token => {
      this.tokens.set(token.id, token);
    });
  }

  async getAllTokens(): Promise<Token[]> {
    return Array.from(this.tokens.values()).sort((a, b) => b.trending - a.trending);
  }

  async updateTokenPrice(id: string, priceChange: number): Promise<void> {
    const token = this.tokens.get(id);
    if (token) {
      const newPrice = token.price * (1 + priceChange);
      const priceChangePercent = ((newPrice - token.price) / token.price) * 100;
      token.price = newPrice;
      token.priceChange24h = priceChangePercent;
      this.tokens.set(id, token);
    }
  }

  simulatePriceUpdates(): void {
    setInterval(() => {
      this.tokens.forEach((token) => {
        const randomChange = (Math.random() - 0.5) * 0.02;
        const newPrice = token.price * (1 + randomChange);
        token.price = newPrice;
        token.priceChange24h = token.priceChange24h + randomChange * 100;
      });
    }, 5000);
  }

  async getToken(id: string): Promise<Token | undefined> {
    return this.tokens.get(id);
  }

  async createToken(insertToken: InsertToken): Promise<Token> {
    const token: Token = insertToken as Token;
    this.tokens.set(token.id, token);
    return token;
  }

  async getAllSwaps(): Promise<Swap[]> {
    return Array.from(this.swaps.values());
  }

  async createSwap(insertSwap: InsertSwap): Promise<Swap> {
    const id = randomUUID();
    const swap: Swap = { ...insertSwap, id };
    this.swaps.set(id, swap);
    return swap;
  }
}

export const storage = new MemStorage();
