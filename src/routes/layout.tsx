import { component$, Slot } from "@builder.io/qwik";
import { routeLoader$, useLocation } from "@builder.io/qwik-city";
import { Footer } from "~/components/footer";
import { GlobalHeroBanner } from "~/components/layout/GlobalHeroBanner";
import { SiteAnswers } from "~/components/seo/SiteAnswers";
import Header from "~/components/starter/header/header";

export const useServerTimeLoader = routeLoader$(() => {
  return {
    date: new Date().toISOString(),
  };
});

export default component$(() => {
  const loc = useLocation();
  const isHome = loc.url.pathname === "/";
  return (
    <>
      <Header />
      {!isHome && <GlobalHeroBanner />}
      <main>
        <Slot />
        <SiteAnswers />
      </main>
      <Footer />
    </>
  );
});
