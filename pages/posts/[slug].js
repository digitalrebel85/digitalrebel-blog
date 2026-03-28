import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { MDXRemote } from 'next-mdx-remote'
import { mdxToHtml } from '../../lib/mdx'
import Layout from '../../components/Layout'

export async function getStaticPaths(){
  const dir = path.join(process.cwd(),'content','posts')
  const files = fs.readdirSync(dir).filter(f=>f.endsWith('.mdx'))
  const paths = files.map(f=> ({ params: { slug: f.replace(/\.mdx$/,'') } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }){
  const file = path.join(process.cwd(),'content','posts', params.slug + '.mdx')
  const raw = fs.readFileSync(file,'utf8')
  const { content, data } = matter(raw)
  const mdx = await mdxToHtml(content)
  return { props: { mdx, meta: data||{} } }
}

export default function PostPage({ mdx, meta }){
  return (
    <Layout>
      <article className="post">
        <h1 className="h1" style={{marginTop:32}}>{meta.title||''}</h1>
        {meta.excerpt ? <p className="lead">{meta.excerpt}</p> : null}
        <div style={{marginTop:24}}>
          <MDXRemote {...mdx} />
        </div>
      </article>
    </Layout>
  )
}
