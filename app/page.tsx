import { DiffWorkspace } from "@/components/diff/DiffWorkspace";
import { Footer } from "@/components/layout/Footer";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export default function Home() {
  return (
    <main className="app-shell">
      <section className="dashboard-content compact">
        <header className="page-hero">
          <div className="page-hero-top">
            <h1>DiffGuard</h1>
            <ThemeToggle />
          </div>
          <p>Private, local-first diff checker for text, JSON, YAML, XML, and files.</p>
        </header>
        <DiffWorkspace />
        <Footer />
      </section>
    </main>
  );
}
