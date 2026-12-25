import {readFileSync,readdirSync,lstatSync} from 'node:fs'
const urls=new Map()
const sources=new Set(readdirSync('solutions',{recursive:true}).filter(f=>/\.(cpp|go|js|java)$/.test(f)))
const patterns=[/-----BEGIN (?:[A-Z ]+ )?PRIVATE KEY-----/,/gh[pousr]_[A-Za-z0-9]{30,}/,/github_pat_[A-Za-z0-9_]{30,}/,/AKIA[A-Z0-9]{16}/,/\/Users\/[^/]+\//,/https?:\/\/(?:www\.)?notion\.so\//i]
const check=(file,why)=>{throw new Error(file+' — '+why)}
for(const folder of ['posts','leetcode','swordoffer','thoughts','assets']){
  if(folder==='assets'&&!readdirSync('.').includes(folder))continue
  for(const name of readdirSync(folder,{recursive:true})){
    const file=folder+'/'+name
    const stat=lstatSync(file)
    if(stat.isSymbolicLink())check(file,'不允许符号链接')
    if(stat.isDirectory())continue
    if(folder==='assets'){
      if(!/\.(?:png|jpe?g|webp|gif|avif)$/i.test(name))check(file,'只接收公开图片')
      continue
    }
    const text=readFileSync(file,'utf8')
    if(patterns.some(r=>r.test(text)))check(file,'请检查敏感信息')
    if(file==='thoughts/entries.json'){
      const ids=new Set()
      for(const entry of JSON.parse(text)){
        if(!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)||!Array.isArray(entry.lines)||!entry.lines.length)check(file,'摘记格式错误')
        if(entry.id && ids.has(entry.id))check(file,'重复锚点')
        ids.add(entry.id)
      }
      continue
    }
    if(!name.endsWith('.md'))check(file,'请使用 Markdown')
    const header=text.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n/)?.[1]||''
    if(/^draft:(?!\s*false\s*$)/mi.test(header))check(file,'请勿提交草稿')
    const path=header.match(/^path: *(.+)$/m)?.[1].trim()
    if(!path?.startsWith(folder+'/')||/[?#\\]|(^|\/)\.\.?(\/|$)|\/\//.test(path)||path.endsWith('/'))check(file,'请填写稳定的相对 path')
    if(urls.has(path))check(file,'与 '+urls.get(path)+' 的路径重复')
    for(const [,source] of text.matchAll(/https:\/\/github\.com\/oxygenbytes\/notes\/blob\/main\/solutions\/([^)]*)\)/g)){
      if(!sources.delete(source))check(file,'源码链接重复或文件不存在 '+source)
    }
    urls.set(path,file)
  }
}
for(const entry of JSON.parse(readFileSync('thoughts/entries.json','utf8'))){
  if(entry.path && !urls.has('posts/'+entry.path))check(entry.path,'摘记引用的文章不存在')
}
console.log('已检查 '+urls.size+' 个 Markdown 地址和摘记')

if(sources.size)check([...sources][0],'缺少题解引用')
