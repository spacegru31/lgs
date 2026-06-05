import Link from 'next/link'
import projects from '@/public/projects.json'

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <h1>Creative Portfolio</h1>
        <p>Exploring narrative design and textile art</p>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.slug}`}>
              <div className="project-card">
                <div className="project-image">
                  {project.image}
                </div>
                <div className="project-content">
                  <p className="project-category">{project.category}</p>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <p className="project-price">{project.price}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
