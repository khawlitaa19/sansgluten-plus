
import Image from 'next/image'

export default function PostCard({post, onLike}){
  return (
    <div className="card">
      <div className="flex items-center gap-2">
        <div className="h-10 w-10 rounded-full bg-seagreen-200 flex items-center justify-center text-seagreen-800 font-bold">
          {post.authorName?.[0]?.toUpperCase() || 'U'}
        </div>
        <div>
          <p className="font-semibold">{post.authorName || 'Utilisateur'}</p>
          <p className="text-xs text-slate-500">{new Date(post.createdAt).toLocaleString()}</p>
        </div>
      </div>
      {post.text && <p className="mt-3 whitespace-pre-wrap">{post.text}</p>}
      {post.imageUrl && <Image src={post.imageUrl} alt="post" width={1200} height={800} className="rounded-xl mt-3"/>}
      <div className="flex gap-3 mt-3">
        <button className="btn" onClick={onLike}>❤️ {post.likes || 0}</button>
      </div>
    </div>
  )
}
