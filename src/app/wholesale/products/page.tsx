import prisma from "@/lib/prisma";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default async function WholesaleCatalog() {
  const variants = await prisma.productVariant.findMany({
    include: {
      product: true,
      wholesaleTiers: {
        orderBy: { minQuantity: "asc" },
      },
    },
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Wholesale Catalog</h1>
          <p className="text-muted-foreground">Order in bulk with tiered pricing.</p>
        </div>
        <Button>Review Order</Button>
      </div>

      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Case Size</TableHead>
              <TableHead>Pricing Tiers (per unit)</TableHead>
              <TableHead className="w-[100px]">Quantity</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {variants.map((variant) => (
              <TableRow key={variant.id}>
                <TableCell className="font-mono text-xs">{variant.sku}</TableCell>
                <TableCell className="font-medium">{variant.product.name}</TableCell>
                <TableCell>{variant.sizeLabel}</TableCell>
                <TableCell>{variant.caseSize}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-muted px-2 py-1 rounded">
                      1+: ${variant.price}
                    </span>
                    {variant.wholesaleTiers.map((tier) => (
                      <span key={tier.id} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {tier.minQuantity}+: ${tier.pricePerUnit}
                      </span>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <Input type="number" min="0" placeholder="0" className="h-8" />
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="outline">Add</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
