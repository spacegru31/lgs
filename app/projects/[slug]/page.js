import projects from '@/public/projects.json'
import Link from 'next/link'

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export function generateMetadata({ params }) {
  const project = projects.find((p) => p.slug === params.slug)
  return {
    title: project?.name || 'Project',
    description: project?.description || 'Project details',
  }
}

export default function ProjectPage({ params }) {
  const project = projects.find((p) => p.slug === params.slug)

  if (!project) {
    return (
      <main>
        <h1>Project not found</h1>
        <Link href="/">Back to home</Link>
      </main>
    )
  }

  return (
    <main>
      <Link href="/#projects" className="back-link">← Back to Projects</Link>
      
      <article className="project-detail">
        <div className="project-hero">
          <div className="project-image-large">
            {project.image}
          </div>
        </div>

        <section className="project-info">
          <p className="project-category">{project.category}</p>
          <h1>{project.name}</h1>
          <p className="project-price">{project.price}</p>
          
          <div className="project-description-full">
            <h2>About this project</h2>
            <p>{project.description}</p>
          </div>

          <div className="project-actions">
            <button>Get in Touch</button>
          </div>
        </section>
      </article>
    </main>
  )
}
