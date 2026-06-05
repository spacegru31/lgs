import './globals.css'

export const metadata = {
  title: 'LGS Portfolio',
  description: 'Creative portfolio showcasing narrative design and textile art',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <div className="nav-container">
            <h1 className="logo">LGS</h1>
            <ul className="nav-links">
              <li><a href="/">Home</a></li>
              <li><a href="/#projects">Projects</a></li>
              <li><a href="/about">About</a></li>
            </ul>
          </div>
        </nav>
        {children}
        <footer className="footer">
          <p>&copy; 2026 LGS Portfolio. All rights reserved.</p>
        </footer>
      </body>
    </html>
  )
}
