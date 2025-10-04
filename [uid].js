
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { db } from '../../lib/firebase'
import { collection, onSnapshot, orderBy, query, where } from 'firebase/firestore'
import PostCard from '../../components/PostCard'

export default function Profile(){
  const { query: q } = useRouter()
  const [posts, setPosts] = useState([])

  useEffect(()=>{
    if(!q.uid) return
    const col = collection(db, 'posts')
    const qu = query(col, where('authorId','==', q.uid), orderBy('createdAt','desc'))
    return onSnapshot(qu, snap => setPosts(snap.docs.map(d=>({id:d.id, ...d.data()}))))
  }, [q.uid])

  return (
    <section>
      <h1 className="text-2xl font-bold">Profil</h1>
      <p className="text-slate-600">Publications de cet utilisateur</p>
      <div className="mt-4 space-y-4">
        {posts.map(p => <PostCard key={p.id} post={p} onLike={()=>{}} />)}
      </div>
    </section>
  )
}
