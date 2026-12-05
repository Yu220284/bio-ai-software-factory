import { BillingResult } from "@/components/billing-result";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function BillingSuccessPage() {
  return (
    <>
      <SiteHeader />
      <main id="content">
        <BillingResult status="success" />
      </main>
      <SiteFooter />
    </>
  );
}
