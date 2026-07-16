import { Outlet } from "react-router-dom";
import { Footer } from "../Footer/Footer";
import { Header } from "../Header/Header";
import { PageTransition } from "../PageTransition/PageTransition";
import { QuickNavigation } from "../QuickNavigation/QuickNavigation";

export function Layout() {
  return (
    <>
      <Header />
      <main>
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <QuickNavigation />
      <Footer />
    </>
  );
}
