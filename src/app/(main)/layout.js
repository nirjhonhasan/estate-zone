import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

// Layout for normal pages: navbar on top, footer at the bottom
export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
