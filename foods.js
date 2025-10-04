
import foods from '../data/foods.json'
import { useState } from 'react'

export default function Foods(){
  const [q, setQ] = useState('')
  const filterList = (arr) => arr.filter(item => item.toLowerCase().includes(q.toLowerCase()))
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-3 card">
        <h1 className="text-2xl font-bold text-seagreen-700">Aliments autorisés / interdits</h1>
        <input className="input mt-3" placeholder="Rechercher..." value={q} onChange={e=>setQ(e.target.value)} />
        <p className="text-sm text-slate-600 mt-2">Astuce : tape « farine », « bière », « quinoa », etc.</p>
      </div>
      <section className="card">
        <h2 className="font-semibold text-green-700">Autorisés (naturellement sans gluten)</h2>
        <ul className="list-disc pl-5 space-y-2 mt-3">
          {filterList(foods.autorises).map((it, i)=>(<li key={i}>{it}</li>))}
        </ul>
      </section>
      <section className="card">
        <h2 className="font-semibold text-red-700">Interdits</h2>
        <ul className="list-disc pl-5 space-y-2 mt-3">
          {filterList(foods.interdits).map((it, i)=>(<li key={i}>{it}</li>))}
        </ul>
      </section>
      <section className="card">
        <h2 className="font-semibold text-amber-700">À vérifier / précautions</h2>
        <ul className="list-disc pl-5 space-y-2 mt-3">
          {filterList(foods.attention).map((it, i)=>(<li key={i}>{it}</li>))}
        </ul>
      </section>
    </div>
  )
}
