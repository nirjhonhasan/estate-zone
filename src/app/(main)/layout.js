import Navbar from "@/components/navbar/Navbar";

// Layout for normal pages: shows the navbar on top
export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
