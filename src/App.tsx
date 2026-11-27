import { useMemo, useState, type FormEvent } from 'react'
import { ArrowDownUp, ArrowRight, BadgeCheck, Check, ChevronDown, Heart, Menu, Search, ShieldCheck, ShoppingBag, Sparkles, Star, TrendingUp, X } from 'lucide-react'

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
  { id: 9, name: 'Samsung Galaxy A07', category: 'Eletrônicos', price: 674, oldPrice: 899, rating: 4.6, reviews: 1280, image: 'photo-1511707171634-5f897ff02aa9', tag: 'OFERTA', store: 'Mercado Livre', colors: 'Smartphone Samsung Galaxy A07' },
  { id: 10, name: 'Fone Bluetooth TWS Kaidi KD-771', category: 'Eletrônicos', price: 59, oldPrice: 99, rating: 4.5, reviews: 890, image: 'photo-1590658268037-6bf12165a8df', tag: 'ACHADO', store: 'Mercado Livre', colors: 'Fone Bluetooth TWS branco' },
  { id: 11, name: 'Drone Profissional GT8 4K Ultra HD', category: 'Eletrônicos', price: 0, image: 'https://http2.mlstatic.com/D_NQ_NP_2X_652294-MLA116382175089_082026-F.webp', tag: 'CÂMERA 4K', store: 'Mercado Livre', colors: 'Drone profissional GT8 com câmera 4K' },
  { id: 12, name: 'LYZRC L900 PRO SE Drone GPS 4K', category: 'Eletrônicos', price: 699.99, oldPrice: 1499, rating: 4.5, reviews: 70, image: 'photo-1473968512647-3e447244af8f', tag: 'OFERTA RELÂMPAGO • 53% OFF', store: 'Mercado Livre', colors: 'Drone LYZRC L900 PRO SE com GPS e câmera 4K' },
  { id: 13, name: 'PlayStation 5 Slim Standard 1TB', category: 'Eletrônicos', price: 2549.21, image: 'photo-1606813907291-d86efa9b94db', tag: 'NOVO', store: 'Mercado Livre', colors: 'Console PlayStation 5 Slim Standard 1TB' },
  { id: 14, name: 'PlayStation 4 Slim 1TB + 2 controles e jogo', category: 'Eletrônicos', price: 2592, oldPrice: 2881, image: 'https://img.olx.com.br/images/57/570680580532231.webp', tag: 'BLACK FRIDAY', store: 'Mercado Livre', colors: 'Console PlayStation 4 Slim 1TB com dois controles' },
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

const sortOptions = ['Recomendados', 'Menor preço', 'Maior desconto', 'Melhor avaliados']

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const imageUrl = (id: string) => id.startsWith('http') ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=85`
const discountOf = (product: Product) => (product.price && product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0)

function App() {
  const [category, setCategory] = useState('Tudo')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('nexo-favorites') || '[]') as number[] } catch { return [] }
  })
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [sort, setSort] = useState('Recomendados')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const toggleFavorite = (id: number) => {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      try { localStorage.setItem('nexo-favorites', JSON.stringify(next)) } catch { /* armazenamento indisponível */ }
      return next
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
  const resetFilters = () => { setCategory('Tudo'); setQuery(''); setFavoritesOnly(false); setSort('Recomendados') }

  const subscribe = (event: FormEvent) => {
    event.preventDefault()
    if (email.includes('@')) setSubscribed(true)
  }

  return (
    <div className="site-shell">
      <div className="announcement"><Sparkles size={14} /><span>Curadoria esperta. Compra mais leve.</span><span className="announcement-sep">·</span><span>Novos achados todos os dias</span></div>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="Nexo, início"><span className="brand-mark">n<span>.</span></span><span className="brand-name">nexo</span></a>
        <nav className={`main-nav ${mobileMenu ? 'nav-open' : ''}`} aria-label="Navegação principal">
          <a className="nav-link active" href="#achados" onClick={() => setMobileMenu(false)}>Descobrir</a>
          <a className="nav-link" href="#categorias" onClick={() => setMobileMenu(false)}>Categorias</a>
          <button className={`nav-link favorites-nav ${favoritesOnly ? 'selected' : ''}`} onClick={() => { setFavoritesOnly(!favoritesOnly); scrollToDeals(); setMobileMenu(false) }}><Heart size={16} fill={favoritesOnly ? 'currentColor' : 'none'} /> {favoritesOnly ? 'Ver todos' : 'Meus favoritos'}<span className="favorite-count">{favorites.length}</span></button>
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
            <div className="floating-card community-float"><span className="community-icon"><Heart size={16} /></span><span><small>Favorito da galera</small><strong>4,6 <Star size={12} fill="currentColor" /></strong></span></div>
            <div className="hero-caption"><span className="caption-line" />Seleção do dia</div>
            <span className="hero-decor decor-a">✦</span><span className="hero-decor decor-b">✺</span>
          </div>
        </section>

        <section className="trust-strip" aria-label="Por que confiar">
          <div className="trust-item"><span className="trust-icon mint"><BadgeCheck size={18} /></span><span><strong>Curadoria real</strong><small>Gente escolhendo, não robô</small></span></div>
          <span className="trust-divider" />
          <div className="trust-item"><span className="trust-icon peach"><ShoppingBag size={18} /></span><span><strong>Compra na loja</strong><small>Você paga direto no site oficial</small></span></div>
          <span className="trust-divider" />
          <div className="trust-item"><span className="trust-icon lavender"><ShieldCheck size={18} /></span><span><strong>Sem pegadinha</strong><small>Preço e link sempre à vista</small></span></div>
          <div className="trust-note"><span className="live-dot" /> Atualizado hoje</div>
        </section>

        <section className="catalog-section" id="achados">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Achados do dia</span>
              <h2>O que vale a pena <span>agora</span></h2>
              <p>Ofertas conferidas, com desconto calculado e link direto.</p>
            </div>
            <button className={`saved-button ${favoritesOnly ? 'saved-active' : ''}`} onClick={() => setFavoritesOnly(!favoritesOnly)}>
              <Heart size={15} fill={favoritesOnly ? 'currentColor' : 'none'} /> {favoritesOnly ? 'Ver todos' : 'Salvos'}<span>{favorites.length}</span>
            </button>
          </div>

          <div className="catalog-toolbar">
            <div className="category-list" id="categorias" role="tablist" aria-label="Categorias">
              {categories.map((item) => (
                <button key={item.name} className={`category-chip ${category === item.name ? 'category-active' : ''}`} onClick={() => setCategory(item.name)}>
                  <span aria-hidden="true">{item.emoji}</span>{item.name}
                </button>
              ))}
            </div>
            <div className="toolbar-controls">
              <label className="search-box">
                <Search size={15} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar produto" aria-label="Buscar produto" />
                {query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery('')}><X size={14} /></button>}
              </label>
              <label className="sort-box">
                <ArrowDownUp size={14} />
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Ordenar produtos">
                  {sortOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
                <ChevronDown size={14} />
              </label>
            </div>
          </div>

          <div className="results-line"><span>{filtered.length} {filtered.length === 1 ? 'ACHADO' : 'ACHADOS'}</span><span>Ordem: {sort}</span></div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon"><Search size={20} /></span>
              <h3>Nada por aqui ainda</h3>
              <p>Tente outra busca ou categoria.</p>
              <button className="button-primary" onClick={resetFilters}>Limpar filtros</button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((product) => {
                const discount = discountOf(product)
                const liked = favorites.includes(product.id)
                return (
                  <article className="product-card" key={product.id}>
                    <div className="product-image-wrap">
                      <img className="product-image" src={imageUrl(product.image)} alt={product.colors} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                      {product.tag && <span className="product-tag">{product.tag}</span>}
                      <button className={`heart-button ${liked ? 'heart-active' : ''}`} onClick={() => toggleFavorite(product.id)} aria-pressed={liked} aria-label={liked ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}>
                        <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
                      </button>
                      {discount > 0 && <span className="discount-badge">-{discount}%</span>}
                    </div>
                    <div className="product-info">
                      <div className="product-meta">
                        <span>{product.category}</span>
                        {product.rating && <span className="rating"><Star size={11} fill="currentColor" /> {product.rating.toFixed(1)}{product.reviews ? <small>({product.reviews.toLocaleString('pt-BR')})</small> : null}</span>}
                      </div>
                      <h3 title={product.name}>{product.name}</h3>
                      {product.oldPrice && <div className="old-price">{money(product.oldPrice)}</div>}
                      <div className="price-line">
                        {product.price ? <><strong>{money(product.price)}</strong><span>à vista</span></> : <strong>Ver preço na loja</strong>}
                      </div>
                      {product.price > 0 && <div className="installments">ou 10x de {money(product.price / 10)}</div>}
                      <div className="product-bottom">
                        <span className="store-name"><span className="store-dot" />{product.store}</span>
                        <a className="buy-button" href={productLinks[product.id]} target="_blank" rel="noopener noreferrer sponsored">Ver oferta <ArrowRight size={13} /></a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}

          <div className="catalog-footer">
            <span><Check size={14} /> Preços e links conferidos hoje</span>
            <button onClick={() => document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' })}>Voltar ao topo <ArrowRight size={13} /></button>
          </div>
        </section>

        <section className="newsletter">
          <span className="newsletter-spark" aria-hidden="true">✦</span>
          <div className="newsletter-copy">
            <span className="newsletter-label">Newsletter</span>
            <h2>Os melhores achados,<br />direto no seu e-mail.</h2>
            <p>Uma seleção curta, sem spam. Cancele quando quiser.</p>
          </div>
          <form className="newsletter-form" onSubmit={subscribe}>
            <label htmlFor="newsletter-email">Seu melhor e-mail</label>
            <div className="email-field">
              <input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@email.com" />
              <button type="submit" aria-label="Quero receber">{subscribed ? <Check size={16} /> : <ArrowRight size={16} />}</button>
            </div>
            <small>{subscribed ? 'Pronto! Você está na lista.' : 'Sem spam. Só o que vale a pena.'}</small>
          </form>
          <div className="newsletter-decoration" aria-hidden="true">n<span>.</span></div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#inicio" aria-label="Nexo, início"><span className="brand-mark">n<span>.</span></span><span className="brand-name">nexo</span></a>
        <p>Curadoria esperta. Compra mais leve.</p>
        <div className="footer-right"><a className="nav-link" href="#achados">Descobrir</a><a className="nav-link" href="#categorias">Categorias</a><span className="footer-copyright">© 2026 Nexo</span></div>
      </footer>
      <div className="affiliate-note"><ShieldCheck size={12} /> Alguns links podem gerar comissão, sem custo extra para você.</div>
    </div>
  )
}

export default App
