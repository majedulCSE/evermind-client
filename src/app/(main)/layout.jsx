import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Navbar and Footer are on every page (dashboard included) except the 404 page
export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100vh-4.25rem)]">{children}</main>
      <Footer />
    </>
  );
}
