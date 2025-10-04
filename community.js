
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { db, storage } from '../lib/firebase'
import { addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, updateDoc, doc, increment } from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'
import PostCard from '../components/PostCard'
import { v4 as uuid } from 'uuid'

export default function Community(){
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [text, setText] = useState('')
  const [file, setFile] = useState(null)

  useEffect(()=>{
    const q = query(collection(db, 'posts'), orderBy('createdAt','desc'))
    return onSnapshot(q, snap => {
      setPosts(snap.docs.map(d=>({id:d.id, ...d.data(), createdAt: d.data().createdAt?.toDate?.() || d.data().createdAt})))
    })
  }, [])

  const createPost = async (e) => {
    e.preventDefault()
    if(!user) return alert('Connectez-vous pour publier.')
    let imageUrl = null
    if(file){
      const path = `posts/${user.uid}/${uuid()}`
      const r = ref(storage, path)
      await uploadBytes(r, file)
      imageUrl = await getDownloadURL(r)
    }
    await addDoc(collection(db, 'posts'), {
      text,
      imageUrl,
      authorId: user.uid,
      authorName: user.displayName || user.email,
      createdAt: serverTimestamp(),
      likes: 0
    })
    setText(''); setFile(null)
  }

  const like = async (id) => {
    await updateDoc(doc(db,'posts',id), { likes: increment(1) })
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <section className="card md:col-span-1">
        <h2 className="font-semibold text-seagreen-700">Publier dans la communauté</h2>
        <form onSubmit={createPost} className="space-y-3 mt-3">
          <textarea className="input h-28" placeholder="Partagez une recette, une astuce resto, un produit certifié..." value={text} onChange={e=>setText(e.target.value)} />
          <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
          <button className="btn" type="submit">Publier</button>
        </form>
      </section>
      <section className="md:col-span-2 space-y-4">
        {posts.map(p => <PostCard key={p.id} post={p} onLike={()=>like(p.id)} />)}
      </section>
    </div>
  )
}
