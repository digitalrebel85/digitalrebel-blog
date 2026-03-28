import Layout from '../components/Layout'
export default function Stack(){
  return (
    <Layout>
      <section className="hero"><h1 className="h1">Stack</h1><p className="lead">Frameworks, tools, and patterns I reach for.</p></section>
      <ul>
        <li>Next.js, React, TypeScript</li>
        <li>Custom CSS (neo‑mint), shadcn/ui when needed</li>
        <li>Vercel, Fly.io, Cloudflare</li>
        <li>tRPC/GraphQL, Prisma/Drizzle</li>
      </ul>
    </Layout>
  )
}
