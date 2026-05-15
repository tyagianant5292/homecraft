import Link from 'next/link'
const products = [
  {icon:'👗',name:'Floral baby frock',sub:'0–6 months · Cotton',price:'₹450',badge:'New',bg:'#fff0f5'},
  {icon:'🦚',name:'Kanha peacock outfit',sub:'Full set · Silk blend',price:'₹850',badge:'Bestseller',bg:'#f0fff8'},
  {icon:'💋',name:'Ruffle pout dress',sub:'1–2 years · Georgette',price:'₹620',badge:'Trending',bg:'#fff0f8'},
  {icon:'🌸',name:'Smocked cotton frock',sub:'6–12 months · Cotton',price:'₹520',badge:'New',bg:'#fff8f0'},
  {icon:'🪘',name:'Kanha dhoti set',sub:'Full set · Cotton silk',price:'₹750',badge:'Bestseller',bg:'#fffbf0'},
  {icon:'🎀',name:'Bow pout gown',sub:'2–3 years · Crepe',price:'₹580',badge:'Trending',bg:'#fff0f8'},
  {icon:'🌷',name:'Lace frill dress',sub:'3–6 months · Net lace',price:'₹480',badge:'New',bg:'#fff0f5'},
  {icon:'👑',name:'Kanha crown set',sub:'With crown · Velvet',price:'₹950',badge:'Premium',bg:'#fff8ee'},
  {icon:'🎗️',name:'Layered pout gown',sub:'1–3 years · Satin',price:'₹720',badge:'New',bg:'#fff5ee'},
]
export default function Shop() {
  return (
    <main style={{minHeight:'100vh',background:'#FDF6EC',fontFamily:'Poppins,sans-serif'}}>
      <nav style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0.8rem 2rem',background:'#fff',borderBottom:'2px solid #FAF0DC',position:'sticky',top:0,zIndex:50}}>
        <span style={{fontFamily:'serif',fontSize:'20px',fontWeight:'bold',color:'#7B1C1C'}}>🧵 Infinity HomeCraft</span>
        <div style={{display:'flex',gap:'1.5rem',fontSize:'13px',fontWeight:500}}>
          <Link href="/" style={{color:'#666',textDecoration:'none'}}>Home</Link>
          <Link href="/shop" style={{color:'#7B1C1C',textDecoration:'none',borderBottom:'2px solid #FF6B1A'}}>Shop</Link>
          <Link href="/about" style={{color:'#666',textDecoration:'none'}}>About us</Link>
          <Link href="/contact" style={{color:'#666',textDecoration:'none'}}>Contact</Link>
        </div>
        <Link href="/shop" style={{background:'#7B1C1C',color:'#fff',padding:'8px 20px',borderRadius:'6px',fontSize:'12px',fontWeight:600,textDecoration:'none'}}>Shop Now</Link>
      </nav>
      <div style={{padding:'1.5rem 2rem 0.5rem'}}>
        <div style={{fontSize:'10px',textTransform:'uppercase',letterSpacing:'0.12em',color:'#FF6B1A',fontWeight:600}}>✦ Handmade with love</div>
        <h1 style={{fontFamily:'serif',fontSize:'28px',color:'#7B1C1C'}}>All products</h1>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'14px',padding:'1rem 2rem 3rem'}}>
        {products.map(p=>(
          <div key={p.name} style={{border:'1.5px solid #f0e0c0',borderRadius:'14px',overflow:'hidden',background:'#fff'}}>
            <div style={{height:'140px',background:p.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'52px'}}>{p.icon}</div>
            <div style={{padding:'12px'}}>
              <span style={{fontSize:'10px',background:'#FFD700',color:'#7B1C1C',padding:'2px 8px',borderRadius:'4px',fontWeight:700}}>{p.badge}</span>
              <div style={{fontWeight:600,fontSize:'13px',margin:'6px 0 2px'}}>{p.name}</div>
              <div style={{fontSize:'11px',color:'#aaa',marginBottom:'8px'}}>{p.sub}</div>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <span style={{color:'#7B1C1C',fontWeight:700,fontSize:'14px'}}>{p.price}</span>
                <Link href="/contact" style={{background:'#7B1C1C',color:'#fff',padding:'5px 12px',borderRadius:'6px',fontSize:'11px',fontWeight:600,textDecoration:'none'}}>Order</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
