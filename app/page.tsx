import { Business } from "@/components/business";
import { Dashboard } from "@/components/dashboard";
import { Closing } from "@/components/closing";
import { Configurator } from "@/components/configurator";
import { Hero } from "@/components/hero";
import { Market } from "@/components/market";
import { Pipeline } from "@/components/pipeline";
import { Products } from "@/components/products";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="content">
        <Dashboard />
        <Hero />
        <Pipeline />
        <Configurator />
        <Products />
        <Business />
        <Market />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}
