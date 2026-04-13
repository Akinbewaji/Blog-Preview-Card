import prisma from "@/lib/prisma";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    include: { variants: true },
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Our Beverages</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.slug}`}>
            <Card className="hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-muted relative">
                {/* Image Placeholder */}
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle>{product.name}</CardTitle>
                  {product.isSubscriptionEligible && (
                    <Badge variant="secondary">Subscription Available</Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
              </CardContent>
              <CardFooter className="font-bold">
                From ${Math.min(...product.variants.map(v => v.price)).toFixed(2)}
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
