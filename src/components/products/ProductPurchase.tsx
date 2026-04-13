"use client";

import { useState } from "react";
import { Product, ProductVariant } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, RefreshCcw } from "lucide-react";

interface ProductPurchaseProps {
  product: Product & { variants: ProductVariant[] };
}

export function ProductPurchase({ product }: ProductPurchaseProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id);
  const [isSubscription, setIsSubscription] = useState(false);
  const [frequency, setFrequency] = useState("MONTHLY");

  const selectedVariant = product.variants.find((v) => v.id === selectedVariantId);
  const price = selectedVariant?.price || 0;
  const subscriptionPrice = price * 0.9; // 10% discount for subscription

  const finalPrice = isSubscription ? subscriptionPrice : price;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-3">Select Size</h3>
        <RadioGroup
          value={selectedVariantId}
          onValueChange={setSelectedVariantId}
          className="grid grid-cols-2 gap-4"
        >
          {product.variants.map((variant) => (
            <div key={variant.id}>
              <RadioGroupItem
                value={variant.id}
                id={variant.id}
                className="peer sr-only"
              />
              <Label
                htmlFor={variant.id}
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <span className="font-semibold">{variant.sizeLabel}</span>
                <span className="text-xs text-muted-foreground">${variant.price}</span>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {product.isSubscriptionEligible && (
        <Card className={isSubscription ? "border-primary bg-primary/5" : ""}>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base font-semibold">Subscribe & Save 10%</Label>
                <p className="text-sm text-muted-foreground">
                  Get regular deliveries and never run out.
                </p>
              </div>
              <Switch
                checked={isSubscription}
                onCheckedChange={setIsSubscription}
              />
            </div>

            {isSubscription && (
              <div className="pt-2">
                <Label className="text-sm font-medium mb-2 block">Frequency</Label>
                <div className="flex gap-2">
                  {["WEEKLY", "BI_WEEKLY", "MONTHLY"].map((f) => (
                    <Button
                      key={f}
                      variant={frequency === f ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFrequency(f)}
                      className="text-xs"
                    >
                      {f.replace("_", " ")}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <div className="space-y-4 pt-4 border-t">
        <div className="flex justify-between items-center text-lg font-bold">
          <span>Price</span>
          <span>${finalPrice.toFixed(2)}</span>
        </div>

        {product.containerDepositFee > 0 && (
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>Container Deposit</span>
            <span>+${product.containerDepositFee.toFixed(2)}</span>
          </div>
        )}

        <Button className="w-full h-12 text-lg gap-2">
          {isSubscription ? <RefreshCcw className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
          {isSubscription ? "Subscribe Now" : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}
