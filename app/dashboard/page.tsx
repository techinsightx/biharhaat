import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import SellerDashboard from "../../components/SellerDashboard";

export const metadata: Metadata = {
  title: "Seller Dashboard | Biharhaat",
  robots: { index: false },
};

export default function DashboardPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <SellerDashboard />
      </div>
    </PageShell>
  );
}