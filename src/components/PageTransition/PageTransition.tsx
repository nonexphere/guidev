import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/** Re-triggers enter animation on route change for the main public shell. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const [key, setKey] = useState(pathname);

  useEffect(() => {
    setKey(pathname);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return (
    <div key={key} className="page-enter">
      {children}
    </div>
  );
}
