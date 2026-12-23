const TechStack = () => {
  return (
    <section className="section page-gutters" id="stack">
      <div className="page-container">
        <div className="flex flex-col gap-6">
          <span className="section-subheader">Core tech stack</span>
          <h2 className="section-header">The tools I build with</h2>
        </div>

        <div className="grid grid-cols-1 divide-y divide-border rounded-xl border border-border bg-card-surface md:grid-cols-4 md:divide-x md:divide-y-0">
          <div className="px-8 py-10">
            <h3 className="section-subheader">Frontend</h3>
            <div className="divider-y divider-border mt-6 flex flex-col divide-y divide-border">
              <p className="pb-6 text-2xl font-semibold">React</p>
              <p className="py-6 text-2xl font-semibold">Next.js</p>
              <p className="pt-6 text-2xl font-semibold">TypeScript</p>
            </div>
          </div>
          <div className="px-8 py-10">
            <h3 className="section-subheader">Backend</h3>
            <div className="divider-y divider-border mt-6 flex flex-col divide-y divide-border">
              <p className="pb-6 text-2xl font-semibold">REST APIs</p>
              <p className="py-6 text-2xl font-semibold">Python</p>
              <p className="pt-6 text-2xl font-semibold">Node.js</p>
            </div>
          </div>
          <div className="px-8 py-10">
            <h3 className="section-subheader">Database</h3>
            <div className="divider-y divider-border mt-6 flex flex-col divide-y divide-border">
              <p className="pb-6 text-2xl font-semibold">PostgreSQL</p>
              <p className="py-6 text-2xl font-semibold">Microsoft SQL Server</p>
            </div>
          </div>
          <div className="px-8 py-10">
            <h3 className="section-subheader">Cloud & DevOps</h3>
            <div className="divider-y divider-border mt-6 flex flex-col divide-y divide-border">
              <p className="pb-6 text-2xl font-semibold">Cloud Deployment</p>
              <p className="py-6 text-2xl font-semibold">GitHub</p>
              <p className="pt-6 text-2xl font-semibold">Azure DevOps</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
