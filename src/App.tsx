import { useMemo, useState } from 'react'
import { ArrowDownUp, ArrowRight, Cpu, Flame, Heart, Menu, Search, ShieldCheck, Star, Terminal, TrendingUp, X, Zap } from 'lucide-react'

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
    image: 'https://mlstatic.com',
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
    image: 'https://olx.com.br',
    tag: 'BLACK FRIDAY',
    store: 'Mercado Livre',
    colors: 'Console PlayStation 4 Slim 1TB com dois controles'
  },
]

const productLinks: Record<number, string> = {
  9: 'https://meli.la',
  10: 'https://meli.la',
  11: 'https://meli.la',
  12: 'https://meli.la',
  13: 'https://meli.la',
  14: 'https://meli.la',
}

const categories = [
  { name: 'Tudo', emoji: '◈' },
  { name: 'Eletrônicos', emoji: '⚡' },
  { name: 'Casa & cozinha', emoji: '⌂' },
  { name: 'Moda', emoji: '❖' },
  { name: 'Beleza', emoji: '✦' },
  { name: 'Esporte', emoji: '▲' },
]

const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const imageUrl = (id: string) => id.startsWith('http') ? id : `https://unsplash.com{id}?auto=format&fit=crop&w=700&q=85`

const hudStyles = `
  @import url('https://googleapis.com');

  :root {
    --hud-bg: #05070e;
    --hud-surface: #0b101d;
    --hud-surface-2: #11182c;
    --hud-cyan: #00f3ff;
    --hud-magenta: #ff007a;
    --hud-lime: #39ff14;
    --hud-text: #f1f5f9;
    --hud-muted: #94a3b8;
    --hud-border: rgba(0, 243, 255, 0.25);
  }

  * {
    box-sizing: border-box;
  }

  body, html {
    margin: 0;
    padding: 0;
    background-color: var(--hud-bg) !important;
    color: var(--hud-text) !important;
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
  }

  .site-shell {
    min-height: 100vh;
    background-color: var(--hud-bg);
    background-image: 
      radial-gradient(circle at 15% 15%, rgba(0, 243, 255, 0.08) 0%, transparent 40%),
      radial-gradient(circle at 85% 25%, rgba(255, 0, 122, 0.08) 0%, transparent 40%),
      linear-gradient(rgba(0, 243, 255, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 243, 255, 0.04) 1px, transparent 1px);
    background-size: 100% 100%, 100% 100%, 36px 36px, 36px 36px;
    color: var(--hud-text);
    position: relative;
  }

  .announcement {
    background: linear-gradient(90deg, #070b14, #0f172a, #070b14);
    border-bottom: 1px solid var(--hud-border);
    color: var(--hud-cyan);
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0.55rem 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    box-shadow: 0 0 15px rgba(0, 243, 255, 0.15);
  }

  .announcement-sep {
    color: var(--hud-magenta);
    font-weight: bold;
  }

  .header {
    position: sticky;
    top: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 5%;
    background: rgba(5, 7, 14, 0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--hud-border);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    text-decoration: none;
    font-family: 'Chakra Petch', sans-serif;
  }

  .brand-mark {
    width: 36px;
    height: 36px;
    background: rgba(0, 243, 255, 0.1);
    border: 1px solid var(--hud-cyan);
    color: var(--hud-cyan);
    display: grid;
    place-items: center;
    font-weight: 700;
    font-size: 1.25rem;
    clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px));
    box-shadow: 0 0 12px rgba(0, 243, 255, 0.35);
  }

  .brand-mark span {
    color: var(--hud-magenta);
  }

  .brand-name {
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #fff;
    text-shadow: 0 0 10px rgba(0, 243, 255, 0.4);
  }

  .main-nav {
    display: flex;
    align-items: center;
    gap: 1.75rem;
  }

  .nav-link {
    color: var(--hud-muted);
    text-decoration: none;
    font-family: 'Chakra Petch', sans-serif;
    font-weight: 600;
    font-size: 0.95rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    background: transparent;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.4rem 0.75rem;
    transition: all 0.2s ease;
  }

  .nav-link:hover, .nav-link.active {
    color: var(--hud-cyan);
    text-shadow: 0 0 8px rgba(0, 243, 255, 0.6);
  }

  .favorites-nav {
    border: 1px solid rgba(255, 0, 122, 0.4);
    background: rgba(255, 0, 122, 0.08);
    color: #fff;
    clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
  }

  .favorites-nav.selected, .favorites-nav:hover {
    border-color: var(--hud-magenta);
    background: rgba(255, 0, 122, 0.2);
    box-shadow: 0 0 15px rgba(255, 0, 122, 0.35);
    color: #fff;
  }

  .favorites-nav span {
    background: var(--hud-magenta);
    color: #fff;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    padding: 0.1rem 0.4rem;
    border-radius: 2px;
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .header-heart, .mobile-toggle {
    background: var(--hud-surface);
    border: 1px solid var(--hud-border);
    color: var(--hud-cyan);
    padding: 0.5rem 0.75rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-family: 'JetBrains Mono', monospace;
  }

  .mobile-toggle {
    display: none;
  }

  .hero {
    max-width: 1280px;
    margin: 0 auto;
    padding: 3.5rem 5% 2.5rem;
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 3rem;
    align-items: center;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--hud-cyan);
    background: rgba(0, 243, 255, 0.08);
    border: 1px solid rgba(0, 243, 255, 0.35);
    padding: 0.4rem 0.85rem;
    margin-bottom: 1.25rem;
    clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%);
  }

  .eyebrow-dot {
    width: 8px;
    height: 8px;
    background: var(--hud-lime);
    box-shadow: 0 0 8px var(--hud-lime);
    border-radius: 50%;
  }

  .hero h1 {
    font-family: 'Chakra Petch', sans-serif;
    font-size: clamp(2.4rem, 4.5vw, 3.8rem);
    line-height: 1.05;
    font-weight: 700;
    text-transform: uppercase;
    margin: 0 0 1.25rem;
    color: #fff;
    letter-spacing: -0.01em;
  }

  .hero h1 span {
    color: var(--hud-cyan);
    text-shadow: 0 0 20px rgba(0, 243, 255, 0.5);
  }

  .title-dot {
    color: var(--hud-magenta) !important;
    text-shadow: 0 0 15px var(--hud-magenta) !important;
  }

  .hero-description {
    color: var(--hud-muted);
    font-size: 1.05rem;
    line-height: 1.6;
    max-width: 520px;
    margin-bottom: 2rem;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.5rem;
    margin-bottom: 1.75rem;
  }

  .button-primary {
    background: linear-gradient(135deg, var(--hud-cyan), #00a8ff);
    color: #030712;
    font-family: 'Chakra Petch', sans-serif;
    font-weight: 700;
    font-size: 1rem;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    border: none;
    padding: 0.95rem 1.8rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
    box-shadow: 0 0 25px rgba(0, 243, 255, 0.45);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .button-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 35px rgba(0, 243, 255, 0.75);
  }

  .social-proof {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .avatar-stack {
    display: flex;
  }

  .avatar-stack span {
    width: 30px;
