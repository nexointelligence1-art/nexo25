import { useMemo, useState } from 'react'
import { ArrowDownUp, ArrowRight, BadgeCheck, Check, ChevronDown, Heart, Menu, Search, ShieldCheck, ShoppingBag, SlidersHorizontal, Sparkles, Star, TrendingUp, X } from 'lucide-react'

type Product = {
  id: number
  name: string
  category: string
  price: number
  oldPrice?: number
  rating?: number
  reviews?: number
  image: string
  tag?: string
  store: string
  colors: string
}

const products: Product[] = [
  {
    id: 9,
    name: 'Samsung Galaxy A07',
    category: 'Eletrônicos',
    price: 674,
    oldPrice: 899,
    rating: 4.6,
    reviews: 1280,
    image: 'photo-1511707171634-5f897ff02aa9',
    tag: 'OFERTA',
    store: 'Mercado Livre',
    colors: 'Smartphone Samsung Galaxy A07'
  },
  {
    id: 10,
    name: 'Fone Bluetooth TWS Kaidi KD-771',
    category: 'Eletrônicos',
    price: 59,
    oldPrice: 99,
    rating: 4.5,
    reviews: 890,
    image: 'photo-1590658268037-6bf12165a8df',
    tag: 'ACHADO',
    store: 'Mercado Livre',
    colors: 'Fone Bluetooth TWS branco'
  },
  {
    id: 11,
    name: 'Drone Profissional GT8 4K Ultra HD',
    category: 'Eletrônicos',
    price: 0,
    image: 'https://http2.mlstatic.com/D_NQ_NP_2X_652294-MLA116382175089_082026-F.webp',
    tag: 'CÂMERA 4K',
    store: 'Mercado Livre',
    colors: 'Drone profissional GT8 com câmera 4K'
  },
  {
    id: 12,
    name: 'LYZRC L900 PRO SE Drone GPS 4K',
    category: 'Eletrônicos',
    price: 699.99,
    oldPrice: 1499,
    rating: 4.5,
    reviews: 70,
    image: 'photo-1473968512647-3e447244af8f',
    tag: 'OFERTA RELÂMPAGO • 53% OFF',
    store: 'Mercado Livre',
    colors: 'Drone LYZRC L900 PRO SE com GPS e câmera 4K'
  },
  {
    id: 13,
    name: 'PlayStation 5 Slim Standard 1TB',
    category: 'Eletrônicos',
    price: 2549.21,
    image: 'photo-1606813907291-d86efa9b94db',
    tag: 'NOVO',
    store: 'Mercado Livre',
    colors: 'Console PlayStation 5 Slim Standard 1TB'
  },
  {
    id: 14,
    name: 'PlayStation 4 Slim 1TB + 2 controles e jogo',
    category: 'Eletrônicos',
    price: 2592,
    oldPrice: 2881,
    image: 'https://img.olx.com.br/images/57/570680580532231.webp',
    tag: 'BLACK FRIDAY',
    store: 'Mercado Livre',
    colors: 'Console PlayStation 4 Slim 1TB com dois controles'
  },
]

const productLinks: Record<number, string> = {
  9: 'https://meli.la/1hbjCgP',
  10: 'https://meli.la/2Jza2Ax',
  11: 'https://meli.la/1T1wfZG',
  12: 'https://meli.la/1MMe8pA',
  13: 'https://meli.la/1WBmp1z',
  14: 'https://meli.la/14TPTd4',
}

const categories = [
  { name: 'Tudo', emoji: '✳' },
  { name: 'Eletrônicos', emoji: '⌁' },
  { name: 'Casa & cozinha', emoji: '⌂' },
  { name: 'Moda', emoji: '◌' },
  { name: 'Beleza', emoji: '✿' },
  { name: 'Esporte', emoji: '↗' },
]

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const imageUrl = (id: string) => id.startsWith('http') ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`

function App() {
  const [category, setCategory] = useState('Tudo')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('nexo-favorites') || '[]') as number[] } catch { return [] }
  })
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [sort, setSort] = useState('Recomendados')
  const [mobileMenu, setMobileMenu] = useState(false)

  const toggleFavorite = (id: number) => {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      localStorage.setItem('nexo-favorites', JSON.stringify(next))
      return next
    })
  }

  const cycleSort = () => {
    setSort((current) => {
      const options = ['Recomendados', 'Menor preço', 'Maior desconto', 'Melhor avaliados']
      const index = options.indexOf(current)
      return options[(index + 1) % options.length]
    })
  }

  const filtered = useMemo(() => {
    const result = products.filter((product) => {
      const matchesCategory = category === 'Tudo' || product.category === category
      const matchesQuery = `${product.name} ${product.category} ${product.store}`.toLowerCase().includes(query.toLowerCase())
      return matchesCategory && matchesQuery && (!favoritesOnly || favorites.includes(product.id))
    })
    if (sort === 'Menor preço') result.sort((a, b) => (a.price || Number.POSITIVE_INFINITY) - (b.price || Number.POSITIVE_INFINITY))
    if (sort === 'Maior desconto') result.sort((a, b) => ((b.oldPrice ?? b.price) - b.price) - ((a.oldPrice ?? a.price) - a.price))
    if (sort === 'Melhor avaliados') result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    return result
  }, [category, query, sort, favorites, favoritesOnly])

  const scrollToDeals = () => document.getElementById('achados')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="site-shell">
      <div className="announcement"><Sparkles size={14} /><span>Curadoria esperta. Compra mais leve.</span><span className="announcement-sep">·</span><span>Novos achados todos os dias</span></div>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="Nexo, início"><span className="brand-mark">n<span>.</span></span><span className="brand-name">nexo</span></a>
        <nav className={`main-nav ${mobileMenu ? 'nav-open' : ''}`} aria-label="Navegação principal">
          <a className="nav-link active" href="#achados" onClick={() => setMobileMenu(false)}>Descobrir</a>
          <a className="nav-link" href="#categorias" onClick={() => setMobileMenu(false)}>Categorias</a>
          <button className={`nav-link favorites-nav ${favoritesOnly ? 'selected' : ''}`} onClick={() => { setFavoritesOnly(!favoritesOnly); scrollToDeals(); setMobileMenu(false) }}><Heart size={16} fill={favoritesOnly ? 'currentColor' : 'none'} /> {favoritesOnly ? 'Ver todos' : 'Meus favoritos'}<span>{favorites.length}</span></button>
        </nav>
        <div className="header-actions">
          <button className="header-heart" aria-label="Ver favoritos" onClick={() => { setFavoritesOnly(!favoritesOnly); scrollToDeals() }}><Heart size={19} /><span>{favorites.length}</span></button>
          <button className="mobile-toggle" aria-label="Abrir menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> A internet tem muita coisa. A gente filtra.</div>
            <h1>Seu próximo<br />bom achado <span>tá aqui<span className="title-dot">.</span></span></h1>
            <p className="hero-description">Produtos que valem a pena, selecionados por gente de verdade. Sem caça ao tesouro — só boas escolhas.</p>
            <div className="hero-actions"><button className="button-primary" onClick={scrollToDeals}>Explorar achados <ArrowRight size={17} /></button><div className="social-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>10 mil+</strong><small>pessoas economizando</small></div></div></div>
            <div className="hero-footnote"><ShieldCheck size={15} /> Achados selecionados. Compra segura direto na loja.</div>
          </div>
          <div className="hero-art" aria-label="Seleção de produtos em destaque">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="hero-photo"><img src={imageUrl('photo-1490312278390-ab64016e0aa9')} alt="Ambiente acolhedor com design contemporâneo" /><div className="photo-shade" /></div>
            <div className="hero-sticker"><span>ACHADO<br />DA SEMANA</span><Sparkles size={18} /></div>
            <div className="floating-card price-float"><span className="float-icon"><TrendingUp size={17} /></span><span><small>Tá valendo muito</small><strong>até 40% OFF</strong></span></div>
            <div className="floating-card community-float"><span className="community-icon"><Heart size={
