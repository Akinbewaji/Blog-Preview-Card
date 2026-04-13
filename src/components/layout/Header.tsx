import Link from "next/link";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { UserRole, CustomerType } from "@prisma/client";

export async function Header() {
  const session = await auth();
  const user = session?.user;

  const isWholesale = user?.customerType === CustomerType.WHOLESALE;
  const isAdmin = user?.role === UserRole.ADMIN;

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">
          BeverageCo
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {isWholesale ? (
            <>
              <Link href="/wholesale/products" className="text-sm font-medium">
                Wholesale Catalog
              </Link>
              <Link href="/wholesale/quick-order" className="text-sm font-medium">
                Quick Order (CSV)
              </Link>
              <Link href="/wholesale/invoices" className="text-sm font-medium">
                Invoices
              </Link>
            </>
          ) : (
            <>
              <Link href="/products" className="text-sm font-medium">
                Shop
              </Link>
              <Link href="/subscriptions" className="text-sm font-medium">
                Subscriptions
              </Link>
              <Link href="/delivery-schedule" className="text-sm font-medium">
                Delivery Schedule
              </Link>
            </>
          )}
          {isAdmin && (
            <Link href="/admin" className="text-sm font-medium text-primary">
              Admin Dashboard
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">{user.email}</span>
              <Button variant="outline" size="sm">
                Sign Out
              </Button>
            </div>
          ) : (
            <>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/auth/signin">Sign In</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/auth/signup">Get Started</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
