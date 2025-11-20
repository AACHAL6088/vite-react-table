import React, { useMemo, useState } from 'react'
import * as XLSX from 'xlsx'

const initial = Array.from({length:50}).map((_,i)=>({
  id:i+1, name:`Company ${i+1}`, email:`user${i+1}@mail.com`, phone:`9000${(1000+i).toString().slice(-6)}`, website:'example.com', industry:'IT', remark:''
}))

export default function Accounts(){
  const [data] = useState(initial)
  const [search,setSearch] = useState('')
  const [sortCfg,setSortCfg] = useState({key:null,dir:null})
  const [page,setPage] = useState(1)
  const per = 10

  const filtered = useMemo(()=> data.filter(d=> Object.values(d).join(' ').toLowerCase().includes(search.toLowerCase())),[data,search])

  const sorted = useMemo(()=>{
    if(!sortCfg.key) return filtered
    return [...filtered].sort((a,b)=>{
      if(a[sortCfg.key] < b[sortCfg.key]) return sortCfg.dir==='asc'? -1:1
      if(a[sortCfg.key] > b[sortCfg.key]) return sortCfg.dir==='asc'? 1:-1
      return 0
    })
  },[filtered,sortCfg])

  const pageData = sorted.slice((page-1)*per, page*per)

  const requestSort = (k)=>{
    let dir='asc'
    if(sortCfg.key===k && sortCfg.dir==='asc') dir='desc'
    setSortCfg({key:k,dir})
  }

  const download = ()=>{
    const ws = XLSX.utils.json_to_sheet(sorted)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb,ws,'Sheet1')
    XLSX.writeFile(wb,'accounts.xlsx')
  }

  return (
    <div>
      <div style={{display:'flex', gap:12, marginBottom:12}}>
        <input className="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Global filter..." />
        <button className="btn" onClick={download}>Download Excel</button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              {['id','name','email','phone','website','industry','remark'].map(c=>(
                <th key={c} onClick={()=>requestSort(c)}>{c.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map(r=>(
              <tr key={r.id}>
                <td>{r.id}</td><td>{r.name}</td><td>{r.email}</td><td>{r.phone}</td><td>{r.website}</td><td>{r.industry}</td><td>{r.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pager">
        {Array.from({length: Math.ceil(sorted.length/per)}).map((_,i)=>(
          <button key={i} onClick={()=>setPage(i+1)} className="btn" style={{marginRight:6}}>{i+1}</button>
        ))}
      </div>
    </div>
  )
}
