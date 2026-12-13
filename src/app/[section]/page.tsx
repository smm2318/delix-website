import Link from "next/link";

import { notFound } from "next/navigation";

const pages: Record<string, { title: string; description: string }> = {
  about: {
    title: "About Delix",
    description: "Learn about the goals and direction of the Delix programming language project.",
  },
  docs: {
    title: "Documentation",
    description: "The documentation structure is being prepared. Official language details will be published here.",
  },
  learn: {
    title: "Learn Delix",
    description: "A learning path for Delix is planned. Lessons will be published as the language specification develops.",
  },
  githubcenter: {
    title: "GitHub Center",
    description: "Follow development of the official Delix website and language project on GitHub.",
  },
  packages: {
    title: "Packages",
    description: "The Delix package ecosystem is planned. No official package registry is available yet.",
  },
  playground: {
    title: "Playground",
    description: "An online editor is planned. Code execution is not available yet because a Delix runtime has not been published.",
  },
  blog: {
    title: "Blog",
    description: "Official Delix articles and project updates will appear here.",
  },
  downloads: {
    title: "Downloads",
    description: "There are no official Delix releases to download yet.",
  },
  community: {
    title: "Community",
    description: "Community channels will be listed here when official spaces are available.",
  },
  reference: {
    title: "Language Reference",
    description: "The language reference is being prepared. Syntax and behavior will be documented after they are finalized.",
  },
  proposals: {
    title: "Proposals",
    description: "A place for proposed language features and design discussions. Proposals are not official language features.",
  },
  changelog: {
    title: "Changelog",
    description: "No official language release has been published yet.",
  },
  examples: {
    title: "Examples",
    description: "Illustrative examples may be added here. The language syntax is not finalized, so snippets are not executable Delix code.",
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((section) => ({ section }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const page = pages[section];
  return page ? { title: page.title, description: page.description } : {};
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const page = pages[section];

  if (!page) notFound();

  return (
    <main>
      <header>
        <Link href="/">Delix</Link>
        <nav aria-label="Page navigation">
          <Link href="/">Home</Link>
          <Link href="/docs">Documentation</Link>
          <Link href="/githubcenter">GitHub Center</Link>
        </nav>
      </header>
      <section>
        <h1>{page.title}</h1>
        <p>{page.description}</p>
        <p><Link href="/">Return to home</Link></p>
      </section>
      <footer><p>Delix — official website</p></footer>
    </main>
  );
}
