import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFoundView from "@/components/NotFoundView";

// Statik eksportda out/404.html bo‘ladi, nginx topilmagan manzillarga shuni beradi
export const metadata: Metadata = { title: "Sahifa topilmadi" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content">
        <NotFoundView />
      </main>
      <Footer />
    </>
  );
}
