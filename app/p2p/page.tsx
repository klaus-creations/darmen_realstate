import { P2PNav } from "@/components/p2p/p2p-nav";
import { P2PFilters } from "@/components/p2p/p2p-filters";
import { ListingCard } from "@/components/p2p/listing-card";

export default function P2PPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">P2P Marketplace</h1>

      <P2PNav />
      <P2PFilters />

      <div className="flex flex-col gap-3 mt-6">
        {/* Example Listings */}
        <ListingCard
          merchant="CryptoKing_99"
          orders={1450}
          completion="98.5%"
          price="1.02"
          available="5,000 USDT"
          limit="$100.00 - $2,500.00"
          payments={["Bank Transfer", "Wise"]}
        />
        <ListingCard
          merchant="Pico_Trader_Alpha"
          orders={520}
          completion="100%"
          price="1.03"
          available="12,400 USDT"
          limit="$500.00 - $10,000.00"
          payments={["Revolut"]}
        />
      </div>
    </div>
  );
}
