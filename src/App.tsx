import { useState } from 'react'
import './hud.css'

type Product = {
  id: number
  name: string
  price?: number
  oldPrice?: number
  image?: string
  tag: string
}

const products: Product[] = [
  { id: 9, name: 'Samsung Galaxy A07', price: 674, oldPrice: 899, image: 'photo-1511707171634-5f897ff02aa9', tag: 'OFERTA' },
  { id: 10, name: 'Fone Bluetooth TWS Kaidi KD-771', price: 59, oldPrice: 99, image: 'photo-1590658268037-6bf12165a8df', tag: 'ACHADO' },
  { id: 11, name: 'Drone Profissional GT8 4K Ultra HD', tag: 'CÂMERA 4K' },
  { id: 12, name: 'LYZRC L900 PRO SE Drone GPS 4K', price: 699.99, oldPrice: 1499, image: 'photo-1473968512647-3e447244af8f', tag: 'RELÂMPAGO' },
  { id: 13, name: 'PlayStation 5 Slim Standard 1TB', price: 2549.21, image: 'photo-1606813907291-d86efa9b94db', tag: 'NOVO' },
  { id: 14, name: 'PlayStation 4 Slim 1TB + 2 controles e jogo', price: 2592, oldPrice: 2881, tag: 'BLACK FRIDAY' },
]

const money = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const search = (name: string) => `https://lista.mercadolivre.com.br/${encodeURIComponent(name)}`

export default function App() {
  const [query, setQuery] = useState('')
  const [favs, setFavs] = useState<number[]>([])

  const toggle = (id: number) =>
    setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))

  const list = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="page">
      <header className="top">
        <h1>ACHADOS<span>/</span></h1>
        <p>♥ {favs.length}</p>
      </header>

      <input
        className="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar produto"
      />

      <main className="grid">
        {list.map((p) => (
          <article className="card" key={p.id}>
            {p.image ? (
              <img src={`https://images.unsplash.com/${p.image}?auto=format&fit=crop&w=600&q=80`} alt={p.name} loading="lazy" />
            ) : (
              <div className="noimg" />
            )}
            <span className="tag">{p.tag}</span>
            <button className={favs.includes(p.id) ? 'like on' : 'like'} onClick={() => toggle(p.id)} aria-label="Favoritar">
              ♥
            </button>
            <h2>{p.name}</h2>
            <p className="price">
              {p.price ? money(p.price) : 'Ver preço na loja'}
              {p.oldPrice && <s>{money(p.oldPrice)}</s>}
            </p>
            <a href={search(p.name)} target="_blank" rel="noopener noreferrer">Ver oferta →</a>
          </article>
        ))}
      </main>
    </div>
  )
}
