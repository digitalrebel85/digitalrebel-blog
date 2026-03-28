import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import Link from 'next/link'
import Layout from '../components/Layout'

export async function getStaticProps(){
  const dir = path.join(process.cwd(),'content','posts')
  const files = fs.readdirSync(dir).filter(f=>f.endsWith('.mdx'))
  const posts = files.map(filename=>{
    const slug = filename.replace(/\.mdx$/,'')
    const { data } = matter(fs.readFileSync(path.join(dir, filename),'utf8'))
    return { slug, ...(data||{}) }
  }).sort((a,b)=> new Date(b.date||0) - new Date(a.date||0))
  return { props: { posts } }
}

export default function Home({posts}){
  return (
    <Layout>
      <section className="hero">
        <h1 className="h1">Build logs, frameworks, experiments</h1>
        <p className="lead">Notes from the workbench — systems, code, and shipping at pace.</p>
      </section>

      <section>
        <div className="grid cols-2">
          {posts.map(p=> (
            <article className="card" key={p.slug}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
                <h3><Link href={`/posts/${p.slug}`}>{p.title||p.slug}</Link></h3>
                {p.tag ? <span className='badge'>{p.tag}</span>: null}
              </div>
              <p style={{color:'var(--muted)'}}>{p.excerpt||''}</p>
              <div style={{fontSize:13,color:'#6b7280',marginTop:8}}>{p.date? new Date(p.date).toLocaleDateString():''}</div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  )
}
