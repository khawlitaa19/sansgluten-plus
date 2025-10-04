
import { useRouter } from 'next/router'
import Image from 'next/image'
import recipes from '../../data/recipes.json'

export default function RecipePage(){
  const { query } = useRouter();
  const recipe = recipes.find(r => r.id === query.id)
  if(!recipe) return <p>Chargement…</p>
  return (
    <article className="card">
      <Image src={recipe.image} width={1200} height={800} alt={recipe.title} className="rounded-xl"/>
      <h1 className="text-3xl font-bold mt-4">{recipe.title}</h1>
      <p className="text-sm text-slate-600">⏱ {recipe.time}</p>
      <h2 className="font-semibold mt-4">Ingrédients</h2>
      <ul className="list-disc pl-5">
        {recipe.ingredients.map((it,i)=>(<li key={i}>{it}</li>))}
      </ul>
      <h2 className="font-semibold mt-4">Étapes</h2>
      <ol className="list-decimal pl-5 space-y-2">
        {recipe.steps.map((it,i)=>(<li key={i}>{it}</li>))}
      </ol>
    </article>
  )
}
