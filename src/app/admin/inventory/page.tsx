import prisma from "@/lib/prisma";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";

export default async function AdminInventoryPage() {
  const variants = await prisma.productVariant.findMany({
    include: { product: true },
    orderBy: { stockQuantity: "asc" },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Inventory Tracking</h1>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Available</TableHead>
              <TableHead>Reserved (B2B)</TableHead>
              <TableHead>Stock Level</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {variants.map((variant) => {
              const total = variant.stockQuantity + variant.reservedQuantity;
              const percentage = total > 0 ? (variant.stockQuantity / total) * 100 : 0;

              return (
                <TableRow key={variant.id}>
                  <TableCell className="font-mono text-xs">{variant.sku}</TableCell>
                  <TableCell>{variant.product.name}</TableCell>
                  <TableCell>{variant.sizeLabel}</TableCell>
                  <TableCell className="font-bold">{variant.stockQuantity}</TableCell>
                  <TableCell className="text-muted-foreground">{variant.reservedQuantity}</TableCell>
                  <TableCell className="w-[200px]">
                    <div className="space-y-1">
                      <Progress value={percentage} className="h-2" />
                      <div className="text-[10px] flex justify-between">
                        <span>Available</span>
                        <span>Total: {total}</span>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
