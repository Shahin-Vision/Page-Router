"use client";

import { useEffect } from "react";

export default function Footer() {
  useEffect(() => {
    console.log("Footer mounted");
  }, []);

  return (
    <footer className="text-center py-4 bg-light">
      <p>© 2025 Smile Shop. All rights reserved.</p>
    </footer>
  );
}
