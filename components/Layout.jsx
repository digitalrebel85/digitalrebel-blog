export default function Layout({children}){
  return (
    <div>
      <header className="nav">
        <div className="container nav-inner">
          <a className="brand" href="/"><span>●</span> digitalrebel</a>
          <nav>
            <a href="/">Posts</a>
            <a href="/projects">Projects</a>
            <a href="/stack">Stack</a>
          </nav>
        </div>
      </header>
      <main className="container">{children}</main>
      <footer className="footer">
        <div className="container" style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:12}}>
          <span>© {new Date().getFullYear()} digitalrebel</span>
          <span>Neo‑mint theme • MDX + Shiki</span>
        </div>
      </footer>
    </div>
  )
}
