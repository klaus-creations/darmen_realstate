"use client"

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function P2PNav() {
  return (
    <div className="flex flex-col gap-4 border-b pb-4">
      <div className="flex items-center justify-between">
        <Tabs defaultValue="buy" className="w-[200px]">
          <TabsList className="grid w-full grid-cols-2 border bg-transparent">
            <TabsTrigger value="buy" className="data-[state=active]:text-green-600">Buy</TabsTrigger>
            <TabsTrigger value="sell" className="data-[state=active]:text-red-600">Sell</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex gap-4 text-sm font-medium">
          <span className="cursor-pointer text-primary">USDT</span>
          <span className="cursor-pointer text-muted-foreground hover:text-primary">BTC</span>
          <span className="cursor-pointer text-muted-foreground hover:text-primary">ETH</span>
        </div>
      </div>
    </div>
  )
}
