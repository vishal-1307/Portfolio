import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="wrap section missing-page">
        <h1>Page not found</h1>
        <p>This address may have changed.</p>
        <Link className="text-link" href="/#work">Browse projects</Link>
      </main>
      <Footer />
    </>
  );
}
