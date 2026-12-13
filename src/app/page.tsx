import Link from "next/link";

const sections = [
  ["About", "/about"],
  ["Documentation", "/docs"],
  ["Learn", "/learn"],
  ["GitHub Center", "/githubcenter"],
  ["Packages", "/packages"],
  ["Playground", "/playground"],
  ["Blog", "/blog"],
  ["Downloads", "/downloads"],
  ["Community", "/community"],
  ["Reference", "/reference"],
  ["Proposals", "/proposals"],
  ["Changelog", "/changelog"],
  ["Examples", "/examples"],
] as const;

export default function HomePage() {
  return (
    <main>
      <header>
        <Link href="/">Delix</Link>
        <nav aria-label="Main navigation">
          {sections.map(([label, href]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
      </header>

      <section>
        <p>Programming language project</p>
        <h1>Welcome to Delix</h1>
        <p>The official home of the Delix programming language.</p>
        <p>Language specifications and official releases are currently in progress.</p>
        <p>
          <Link href="/docs">Explore documentation</Link>{" "}
          <Link href="/about">About Delix</Link>
        </p>
      </section>

      <footer>
        <p>Delix — official website</p>
      </footer>
    </main>
  );
}
