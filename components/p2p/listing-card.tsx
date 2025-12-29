import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ListingProps {
  merchant: string;
  orders: number;
  completion: string;
  price: string;
  available: string;
  limit: string;
  payments: string[];
}

export function ListingCard({
  merchant,
  orders,
  completion,
  price,
  available,
  limit,
  payments,
}: ListingProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 border rounded-xl items-center hover:border-primary/50 transition-colors">
      {/* Merchant Info */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarFallback className="text-[10px] bg-transparent border">
              {merchant[0]}
            </AvatarFallback>
          </Avatar>
          <span className="font-bold text-blue-600 underline cursor-pointer">
            {merchant}
          </span>
        </div>
        <div className="text-xs text-muted-foreground">
          {orders} orders | {completion} completion
        </div>
      </div>

      {/* Price */}
      <div className="flex flex-col">
        <span className="text-xs text-muted-foreground">Price</span>
        <span className="text-xl font-bold">
          {price} <span className="text-sm font-normal">USD</span>
        </span>
      </div>

      {/* Available & Limits */}
      <div className="flex flex-col gap-1 text-sm">
        <div className="flex justify-between max-w-[150px]">
          <span className="text-muted-foreground">Available</span>
          <span>{available}</span>
        </div>
        <div className="flex justify-between max-w-[150px]">
          <span className="text-muted-foreground">Limit</span>
          <span>{limit}</span>
        </div>
      </div>

      {/* Payment & Action */}
      <div className="flex items-center justify-between md:justify-end gap-6">
        <div className="flex gap-1">
          {payments.map((p) => (
            <Badge
              key={p}
              variant="outline"
              className="font-normal border-orange-200 text-orange-700 bg-transparent"
            >
              {p}
            </Badge>
          ))}
        </div>
        <Button className="bg-green-600 hover:bg-green-700 text-white px-8">
          Buy USDT
        </Button>
      </div>
    </div>
  );
}
