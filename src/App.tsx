import { experience, profile, projects } from "./content/site";

export default function App() {
  return (
    <>
      <header className="bg-white border-bottom">
        <nav className="container py-3 d-flex justify-content-between align-items-center">
          <span className="fw-bold">{profile.name}</span>
          <div className="d-flex gap-3">
            <a href="#about" className="link-secondary text-decoration-none">About</a>
            <a href="#experience" className="link-secondary text-decoration-none">Experience</a>
            <a href="#projects" className="link-secondary text-decoration-none">Projects</a>
            <a href="#contact" className="link-secondary text-decoration-none">Contact</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="container py-5">
          <h1 className="display-5 fw-bold">{profile.name}</h1>
          <p className="lead text-muted">{profile.tagline}</p>
        </section>

        <section id="about" className="container py-4">
          <h2 className="h3 mb-3">About</h2>
          <p>{profile.about}</p>
        </section>

        <section id="experience" className="container py-4">
          <h2 className="h3 mb-3">Experience</h2>
          {experience.map((job) => (
            <div key={job.role + job.organization} className="card mb-3 shadow-sm">
              <div className="card-body">
                <h3 className="h5 mb-1">{job.role} <span className="text-muted">· {job.organization}</span></h3>
                <p className="small text-muted mb-2">{job.period}</p>
                <p className="mb-0">{job.summary}</p>
              </div>
            </div>
          ))}
        </section>

        <section id="projects" className="container py-4">
          <h2 className="h3 mb-3">Projects</h2>
          <div className="row g-3">
            {projects.map((p) => (
              <div key={p.title} className="col-md-6">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h3 className="h5">{p.title}</h3>
                    <p>{p.description}</p>
                    <a href={p.url} className="btn btn-outline-primary btn-sm">View</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="container py-4 pb-5">
          <h2 className="h3 mb-3">Get in touch</h2>
          <a href={`mailto:${profile.email}`} className="btn btn-primary me-2">Email me</a>
          {profile.links.map((l) => (
            <a key={l.label} href={l.url} className="btn btn-outline-secondary me-2" target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </section>
      </main>

      <footer className="border-top text-center text-muted small py-3">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
