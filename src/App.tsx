import { useMemo, useState } from 'react'
import { ArrowRight, BadgeCheck, ExternalLink, Menu, MessageCircle, Search, ShieldCheck, Sparkles, X } from 'lucide-react'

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

// Catálogo original preservado. Valores ficam nos dados existentes, mas não são exibidos na vitrine.
const products: Product[] = [
  { id: 9, name: 'Samsung Galaxy A07', category: 'Eletrônicos', price: 674, oldPrice: 899, rating: 4.6, reviews: 1280, image: 'photo-1511707171634-5f897ff02aa9', tag: 'OFERTA', store: 'Mercado Livre', colors: 'Smartphone Samsung Galaxy A07' },
  { id: 10, name: 'Fone Bluetooth TWS Kaidi KD-771', category: 'Eletrônicos', price: 59, oldPrice: 99, rating: 4.5, reviews: 890, image: 'photo-1590658268037-6bf12165a8df', tag: 'ACHADO', store: 'Mercado Livre', colors: 'Fone Bluetooth TWS branco' },
  { id: 11, name: 'Drone Profissional GT8 4K Ultra HD', category: 'Eletrônicos', price: 0, image: 'https://http2.mlstatic.com/D_NQ_NP_2X_652294-MLA116382175089_082026-F.webp', tag: 'CÂMERA 4K', store: 'Mercado Livre', colors: 'Drone profissional GT8 com câmera 4K' },
  { id: 12, name: 'LYZRC L900 PRO SE Drone GPS 4K', category: 'Eletrônicos', price: 699.99, oldPrice: 1499, rating: 4.5, reviews: 70, image: 'photo-1473968512647-3e447244af8f', tag: 'OFERTA RELÂMPAGO • 53% OFF', store: 'Mercado Livre', colors: 'Drone LYZRC L900 PRO SE com GPS e câmera 4K' },
  { id: 13, name: 'PlayStation 5 Slim Standard 1TB', category: 'Eletrônicos', price: 2549.21, image: 'photo-1606813907291-d86efa9b94db', tag: 'NOVO', store: 'Mercado Livre', colors: 'Console PlayStation 5 Slim Standard 1TB' },
  { id: 14, name: 'PlayStation 4 Slim 1TB + 2 controles e jogo', category: 'Eletrônicos', price: 2592, oldPrice: 2881, image: 'https://img.olx.com.br/images/57/570680580532231.webp', tag: 'BLACK FRIDAY', store: 'Mercado Livre', colors: 'Console PlayStation 4 Slim 1TB com dois controles' },
]

// Links de afiliados existentes foram mantidos e continuam disponíveis em cada produto.
const productLinks: Record<number, string> = {
  9: 'https://meli.la/1hbjCgP',
  10: 'https://meli.la/2Jza2Ax',
  11: 'https://meli.la/1T1wfZG',
  12: 'https://meli.la/1MMe8pA',
  13: 'https://meli.la/1WBmp1z',
  14: 'https://meli.la/14TPTd4',
}

const WHATSAPP_GROUP = 'https://chat.whatsapp.com/Jo7Yojbthzq3gLgWcaGsUY'
const categories = ['Tudo', ...Array.from(new Set(products.map((product) => product.category)))]
const imageUrl = (image: string) => image.startsWith('http') ? image : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=800&q=85`

function App() {
  const [category, setCategory] = useState('Tudo')
  const [query, setQuery] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'Tudo' || product.category === category
    const matchesQuery = `${product.name} ${product.category} ${product.store} ${product.colors}`.toLowerCase().includes(query.trim().toLowerCase())
    return matchesCategory && matchesQuery
  }), [category, query])

  const scrollToProducts = () => document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="site-shell" id="inicio">
      <div className="announcement"><Sparkles size={14} aria-hidden="true" /><span>NEXO apresenta <strong>VALTRO</strong></span><span className="announcement-divider">·</span><span>Ofertas e achados selecionados</span></div>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="NEXO apresenta VALTRO, início">
          <span className="brand-symbol">N<span>.</span></span><span className="brand-copy"><strong>NEXO</strong><small>apresenta <b>VALTRO</b></small></span>
        </a>
        <button className="mobile-toggle" aria-label={mobileMenu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={mobileMenu} onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X size={22} /> : <Menu size={22} />}</button>
        <nav className={`main-nav ${mobileMenu ? 'nav-open' : ''}`} aria-label="Navegação principal">
          <a href="#inicio" onClick={() => setMobileMenu(false)}>Início</a>
          <a href="#produtos" onClick={() => setMobileMenu(false)}>Produtos</a>
          <a href="#comunidade" onClick={() => setMobileMenu(false)}>Como funciona</a>
          <a className="nav-cta" href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> Entrar no grupo</a>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-mark"><Sparkles size={13} /></span> NEXO apresenta VALTRO</div>
            <h1 id="hero-title">Boas escolhas.<br /><span>Ofertas no seu radar.</span></h1>
            <p className="hero-description">A VALTRO reúne produtos selecionados para você descobrir. Entre no grupo oficial NEXO para consultar preços, condições e novidades.</p>
            <div className="hero-actions">
              <a className="button-primary" href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> ENTRAR NO GRUPO <ArrowRight size={17} /></a>
              <button className="button-secondary" onClick={scrollToProducts}>Explorar produtos <ArrowRight size={16} /></button>
            </div>
            <div className="hero-note"><ShieldCheck size={16} /> Produtos e links preservados do catálogo NEXO</div>
          </div>
          <div className="hero-visual" aria-label="Produtos selecionados pela VALTRO">
            <div className="visual-glow" />
            <div className="visual-label"><span className="pulse-dot" /> VITRINE NEXO</div>
            <div className="visual-product visual-product-main"><img src={imageUrl(products[0].image)} alt={products[0].colors} /><span className="visual-product-caption">TECNOLOGIA SELECIONADA</span></div>
            <div className="visual-product visual-product-small"><img src={imageUrl(products[1].image)} alt={products[1].colors} /></div>
            <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
            <div className="visual-stamp"><Sparkles size={16} /><span>ACHADOS<br />NEXO</span></div>
            <div className="visual-index">01 <span>/</span> 06</div>
          </div>
        </section>

        <section className="value-strip" aria-label="Sobre a vitrine">
          <div className="value-item"><span className="value-icon"><BadgeCheck size={19} /></span><span><strong>Seleção NEXO</strong><small>Produtos já cadastrados na vitrine</small></span></div>
          <div className="value-item"><span className="value-icon"><MessageCircle size={19} /></span><span><strong>Preço no grupo</strong><small>Consulte condições atualizadas no WhatsApp</small></span></div>
          <div className="value-item"><span className="value-icon"><ShieldCheck size={19} /></span><span><strong>Compra consciente</strong><small>Você decide onde e quando comprar</small></span></div>
        </section>

        <section className="catalog-section" id="produtos" aria-labelledby="catalog-title">
          <div className="section-heading">
            <div><span className="section-kicker">VITRINE VALTRO</span><h2 id="catalog-title">Produtos em <span>destaque</span></h2><p>Veja os produtos disponíveis e consulte ofertas no grupo oficial.</p></div>
            <a className="catalog-cta" href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> Ver ofertas no grupo</a>
          </div>
          <div className="catalog-toolbar">
            <div className="category-list" role="group" aria-label="Filtrar por categoria">
              {categories.map((item) => <button key={item} className={`category-chip ${category === item ? 'category-active' : ''}`} onClick={() => setCategory(item)} aria-pressed={category === item}>{item === 'Tudo' && <span aria-hidden="true">✳</span>}{item}</button>)}
            </div>
            <label className="search-box"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar produto" aria-label="Buscar produto" />{query && <button type="button" aria-label="Limpar busca" onClick={() => setQuery('')}><X size={14} /></button>}</label>
          </div>
          <div className="results-line"><span>{filteredProducts.length} {filteredProducts.length === 1 ? 'PRODUTO' : 'PRODUTOS'}</span><span>Preços e condições no grupo oficial</span></div>
          {filteredProducts.length === 0 ? <div className="empty-state"><Search size={23} /><h3>Nenhum produto encontrado</h3><p>Tente buscar por outro termo ou escolha outra categoria.</p><button className="button-primary" onClick={() => { setQuery(''); setCategory('Tudo') }}>Limpar filtros</button></div> : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image-wrap"><img className="product-image" src={imageUrl(product.image)} alt={product.colors} loading="lazy" decoding="async" referrerPolicy="no-referrer" />{product.tag && <span className="product-tag">{product.tag}</span>}</div>
                  <div className="product-info">
                    <div className="product-meta"><span>{product.category}</span>{product.rating && <span className="rating" aria-label={`Avaliação ${product.rating} de 5`}>★ {product.rating.toFixed(1)}{product.reviews ? <small> ({product.reviews.toLocaleString('pt-BR')})</small> : null}</span>}</div>
                    <h3>{product.name}</h3>
                    <p className="product-description">{product.colors}</p>
                    <div className="product-bottom"><span className="store-name"><span className="store-dot" />{product.store}</span><a className="affiliate-link" href={productLinks[product.id]} target="_blank" rel="noopener noreferrer sponsored" aria-label={`Ver ${product.name} na loja`}>Ver na loja <ExternalLink size={13} /></a></div>
                    <a className="product-whatsapp" href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} /> Consultar no grupo <ArrowRight size={14} /></a>
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className="catalog-footnote"><ShieldCheck size={15} /> A vitrine não exibe preços. Consulte valores e condições diretamente no grupo oficial.</div>
        </section>

        <section className="community-section" id="comunidade">
          <div className="community-orb" aria-hidden="true" />
          <div className="community-content"><span className="section-kicker">A COMUNIDADE NEXO</span><h2>As ofertas acontecem<br />no <span>grupo oficial.</span></h2><p>Entre no WhatsApp para consultar preços e condições, acompanhar novidades e encontrar os links compartilhados pela comunidade.</p><a className="button-primary" href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> ENTRAR NO GRUPO <ArrowRight size={17} /></a><small>Você será direcionado ao grupo oficial NEXO no WhatsApp.</small></div>
          <div className="community-card"><span className="community-card-icon"><MessageCircle size={23} /></span><strong>NEXO <span>×</span> VALTRO</strong><p>Descobertas, ofertas e novidades em um só lugar.</p><div className="community-card-line"><span /><span /><span /></div></div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#inicio" aria-label="NEXO apresenta VALTRO, início"><span className="brand-symbol">N<span>.</span></span><span className="brand-copy"><strong>NEXO</strong><small>apresenta <b>VALTRO</b></small></span></a>
        <p><strong>VALTRO</strong> é uma ferramenta de vendas e divulgação de ofertas do ecossistema NEXO.</p>
        <div className="footer-links"><a href="#inicio">Início</a><a href="#produtos">Produtos</a><a href="#comunidade">Como funciona</a><a href={WHATSAPP_GROUP} target="_blank" rel="noopener noreferrer">Grupo WhatsApp <ExternalLink size={12} /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} NEXO. Todos os direitos reservados.</span><span>Preços e condições são divulgados no grupo oficial.</span></div>
      </footer>
    </div>
  )
}

export default App
