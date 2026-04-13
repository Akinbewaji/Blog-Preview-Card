"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, FileText, Trash2, ShoppingCart } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface QuickOrderItem {
  sku: string;
  quantity: number;
}

export default function QuickOrderPage() {
  const [items, setItems] = useState<QuickOrderItem[]>([]);
  const [skuInput, setSkuInput] = useState("");
  const [qtyInput, setQtyInput] = useState("");

  const handleAddRow = () => {
    if (skuInput && qtyInput) {
      setItems([...items, { sku: skuInput, quantity: parseInt(qtyInput) }]);
      setSkuInput("");
      setQtyInput("");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const csv = event.target?.result as string;
      const lines = csv.split("\n");
      const newItems: QuickOrderItem[] = lines
        .slice(1) // skip header
        .map(line => {
          const [sku, qty] = line.split(",");
          return { sku: sku?.trim(), quantity: parseInt(qty?.trim()) };
        })
        .filter(item => item.sku && !isNaN(item.quantity));

      setItems([...items, ...newItems]);
    };
    reader.readAsText(file);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Quick Order</h1>

      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add by SKU</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-4">
            <div className="flex-1">
              <input
                className="w-full border rounded px-3 py-2 text-sm"
                placeholder="SKU (e.g. WATER-1L)"
                value={skuInput}
                onChange={(e) => setSkuInput(e.target.value)}
              />
            </div>
            <div className="w-24">
              <input
                type="number"
                className="w-full border rounded px-3 py-2 text-sm"
                placeholder="Qty"
                value={qtyInput}
                onChange={(e) => setQtyInput(e.target.value)}
              />
            </div>
            <Button onClick={handleAddRow}>Add</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Upload CSV</CardTitle>
            <div className="relative">
              <input
                type="file"
                accept=".csv"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={handleFileUpload}
              />
              <Button variant="outline" size="sm" className="gap-2">
                <Upload className="w-4 h-4" />
                Upload File
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground mb-4">
              Upload a CSV file with two columns: <strong>SKU</strong> and <strong>Quantity</strong>.
            </p>
          </CardContent>
        </Card>

        {items.length > 0 && (
          <div className="space-y-4">
            <div className="border rounded-md">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>SKU</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead className="w-[100px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {items.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-mono">{item.sku}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setItems(items.filter((_, i) => i !== index))}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <Button className="w-full gap-2" size="lg">
              <ShoppingCart className="w-5 h-5" />
              Add All to Cart
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
