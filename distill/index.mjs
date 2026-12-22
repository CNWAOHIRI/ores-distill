// Ores Tech | Agent Services
// Extract whole lines only. Preserve case, punctuation, and original line numbers.
export function distill({text,query='',limit=12000}){
  if(typeof text!=='string'||!text.trim()||typeof query!=='string'||query.length>256||
     !Number.isInteger(limit)||limit<1||limit>100000) throw Error('Invalid text, query or limit')
  const terms=new Set(query.toLowerCase().match(/[\p{L}\p{N}]+/gu))
  const unique=new Map()
  text.split(/\r?\n/).forEach((raw,i)=>{
    const line=raw.trim()
    if(!line) return
    if(!unique.has(line)){
      const words=new Set(line.toLowerCase().match(/[\p{L}\p{N}]+/gu))
      const score=[...terms].filter(t=>words.has(t)).length
      unique.set(line,{line,score,refs:[]})
    }
    unique.get(line).refs.push(i+1)
  })
  let used=0
  const keep=[]
  const revision=row=>Number(row.score>0&&/\b(replaces?|supersedes?|revised|correction|amended)\b/i.test(row.line))
  for(const row of [...unique.values()].sort((a,b)=>b.score-a.score||revision(b)-revision(a))){
    const size=row.line.length+Number(keep.length>0)
    if(used+size<=limit){keep.push(row);used+=size}
  }
  keep.sort((a,b)=>a.refs[0]-b.refs[0])
  return {text:keep.map(r=>r.line).join('\n'),sourceLines:keep.map(r=>r.refs),
    omittedUniqueLines:unique.size-keep.length,inputChars:text.length,outputChars:used}
}
