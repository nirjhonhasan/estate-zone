import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import NotFoundScene from "@/components/not-found/NotFoundScene";

export const metadata = {
  title: { absolute: "Page not found | Estate Zone" },
};

// Shown when a page does not exist (404)
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <NotFoundScene />
      </main>
      <Footer />
    </>
  );
}
