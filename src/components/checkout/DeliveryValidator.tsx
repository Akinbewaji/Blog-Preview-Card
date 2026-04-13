"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, CheckCircle2, XCircle } from "lucide-react";

export function DeliveryValidator() {
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState<"idle" | "checking" | "valid" | "invalid">("idle");

  const handleCheck = async () => {
    setStatus("checking");
    // Simulate API call to /api/validate-address
    setTimeout(() => {
      // For demo purposes, any address with "123" is valid
      if (address.includes("123")) {
        setStatus("valid");
      } else {
        setStatus("invalid");
      }
    }, 1500);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Check Delivery Zone
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Enter your street address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <Button onClick={handleCheck} disabled={status === "checking"}>
            {status === "checking" ? "Checking..." : "Check"}
          </Button>
        </div>

        {status === "valid" && (
          <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-md border border-green-200">
            <CheckCircle2 className="w-5 h-5" />
            <span>Great! We deliver to your area.</span>
          </div>
        )}

        {status === "invalid" && (
          <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-md border border-red-200">
            <XCircle className="w-5 h-5" />
            <span>Sorry, we don&apos;t deliver to this area yet.</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
