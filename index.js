
import Link from 'next/link'
import Image from 'next/image'
import recipes from '../../data/recipes.json'

export default function Recipes(){
  return (
    <div>
      <h1 className="text-2xl font-bold text-seagreen-700 mb-4">Recettes sans gluten</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {recipes.map(r => (
          <Link key={r.id} href={`/recipes/${r.id}`} className="card">
            <Image src={r.image} width={800} height={600} alt={r.title} className="rounded-xl"/>
            <div className="mt-3">
              <h3 className="font-semibold">{r.title}</h3>
              <p className="text-sm text-slate-600">⏱ {r.time}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
