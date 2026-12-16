export default function Home() {
  return (
    <>
      <section className="hero-section page-gutters">
        <div className="page-container">
          <div className="flex flex-col gap-6">
            <span className="font-mono text-nav text-accent">Tyler Varzeas</span>

            <h1 className="text-hero">
              Full-Stack
              <br />
              Software Engineer
            </h1>

            <p className="max-w-reading text-lead text-secondary-text">
              I build scalable web applications with React, Next.js, and TypeScript, connecting
              intuitive interfaces to reliable APIs and relational databases.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
