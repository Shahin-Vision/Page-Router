import type { AppProps } from "next/app";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/globals.css";
import Navigation from "../components/Nav/Navigation";
import Footer from "../components/Footer/Footer";
import { CartProvider } from "@/context/CartContext";


export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    if (typeof window === "undefined") return;

    const publicPaths = ["/login"];
    const isPublicPath = publicPaths.includes(router.pathname);

    if (!isPublicPath) {
      const userCookie = document.cookie
        .split("; ")
        .find((row) => row?.startsWith("user="));

      if (!userCookie) {
        router.replace("/login");
      }
    }
  }, [router.pathname]);

  // ✅ Avoid rendering until client is mounted (prevents hydration errors)
  if (!mounted) return null;

  return (
    <CartProvider>
      <div className="d-flex flex-column min-vh-100">
        {/* ✅ Navbar fixed at top */}
        <Navigation />

        {/* ✅ Main content area */}
        <main className="flex-grow-1 pt-5 mt-3">
          <Component {...pageProps} />
        </main>

        {/* ✅ Footer always at bottom */}
        <Footer />
      </div>
    </CartProvider>
  );
}
