import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function WholesaleApplicationPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Wholesale Partnership Application</CardTitle>
          <CardDescription className="text-center">
            Register your business for bulk pricing and net terms.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Work Email</Label>
              <Input id="email" type="email" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="companyName">Company Name</Label>
              <Input id="companyName" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="taxId">Tax ID / EIN</Label>
              <Input id="taxId" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="website">Company Website (Optional)</Label>
              <Input id="website" type="url" />
            </div>

            <Button className="w-full h-12 text-lg">Submit Application</Button>

            <p className="text-xs text-center text-muted-foreground">
              By submitting this application, you agree to our wholesale terms and conditions.
              Our team will review your application within 2-3 business days.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
