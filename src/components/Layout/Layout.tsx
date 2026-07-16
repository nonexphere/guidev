import { Outlet } from "react-router-dom";
import { Footer } from "../Footer/Footer";
import { Header } from "../Header/Header";
import { QuickNavigation } from "../QuickNavigation/QuickNavigation";

export function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <QuickNavigation />
      <Footer />
    </>
  );
}
