"use client";

import React, { useEffect, useState } from "react";
import Navbar from "../shared/nav-bar";
import Footer from "../shared/footer";
import { Page } from "@/types/page";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);
  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Navbar onNavigate={setCurrentPage} activePage={currentPage} />
      <main className="container mx-auto mb-24">
        {children}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}
