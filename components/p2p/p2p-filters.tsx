import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"

export function P2PFilters() {
  return (
    <div className="flex flex-wrap gap-4 py-4">
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium px-1">Amount</label>
        <Input placeholder="Enter amount" className="w-[180px] bg-transparent" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium px-1">Fiat</label>
        <Select defaultValue="USD">
          <SelectTrigger className="w-[120px] bg-transparent">
            <SelectValue placeholder="Currency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="USD">USD</SelectItem>
            <SelectItem value="EUR">EUR</SelectItem>
            <SelectItem value="GBP">GBP</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium px-1">Payment</label>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px] bg-transparent">
            <SelectValue placeholder="All Payments" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Payments</SelectItem>
            <SelectItem value="bank">Bank Transfer</SelectItem>
            <SelectItem value="wise">Wise</SelectItem>
            <SelectItem value="revolut">Revolut</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
