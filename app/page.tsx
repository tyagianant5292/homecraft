import Link from 'next/link'
export default function Home() {
  return (
    <main className="min-h-screen" style={{background:'#FDF6EC',fontFamily:'Poppins,sans-serif'}}>
      <nav style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0.8rem 2rem',background:'#fff',borderBottom:'2px solid #FAF0DC',position:'sticky',top:0,zIndex:50}}>
        <span style={{fontFamily:'serif',fontSize:'20px',fontWeight:'bold',color:'#7B1C1C'}}>🧵 Infinity HomeCraft</span>
        <div style={{display:'flex',gap:'1.5rem',fontSize:'13px',fontWeight:500}}>
          <Link href="/" style={{color:'#7B1C1C',textDecoration:'none'}}>Home</Link>
          <Link href="/shop" style={{color:'#666',textDecoration:'none'}}>Shop</Link>
          <Link href="/about" style={{color:'#666',textDecoration:'none'}}>About us</Link>
          <Link href="/contact" style={{color:'#666',textDecoration:'none'}}>Contact</Link>
        </div>
        <Link href="/shop" style={{background:'#7B1C1C',color:'#fff',padding:'8px 20px',borderRadius:'6px',fontSize:'12px',fontWeight:600,textDecoration:'none'}}>Shop Now</Link>
      </nav>

      <section style={{background:'linear-gradient(135deg,#fff8ee,#fdebd0)',padding:'4rem 2rem',textAlign:'center'}}>
        <div style={{display:'inline-block',background:'#fff',border:'1px solid #f0c080',color:'#C9820A',fontSize:'10px',fontWeight:600,padding:'4px 14px',borderRadius:'99px',marginBottom:'1.2rem',letterSpacing:'0.08em'}}>🪔 MUZAFFARNAGAR, UP · EST. 2024</div>
        <h1 style={{fontFamily:'serif',fontSize:'52px',lineHeight:1.1,color:'#7B1C1C',marginBottom:'1rem'}}>Handcrafted with<br/><span style={{color:'#FF6B1A'}}>divine love</span></h1>
        <p style={{color:'#666',fontSize:'15px',maxWidth:'500px',margin:'0 auto 1.5rem',lineHeight:1.7}}>Baby dresses, Kanha ji outfits & pouts — each piece handstitched with pure fabrics & devotion. Starting ₹300.</p>
        <div style={{display:'flex',gap:'10px',justifyContent:'center'}}>
          <Link href="/shop" style={{background:'#7B1C1C',color:'#fff',padding:'10px 24px',borderRadius:'6px',fontSize:'13px',fontWeight:600,textDecoration:'none'}}>Explore Collection</Link>
          <Link href="/about" style={{border:'1.5px solid #7B1C1C',color:'#7B1C1C',padding:'10px 24px',borderRadius:'6px',fontSize:'13px',fontWeight:600,textDecoration:'none'}}>Our Story</Link>
        </div>
      </section>

      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',background:'#7B1C1C'}}>
        {[['500+','Happy families'],['100%','Handmade'],['4.9★','Avg rating'],['₹300+','Starting price']].map(([n,l])=>(
          <div key={l} style={{textAlign:'center',padding:'1rem',borderRight:'1px solid rgba(255,255,255,0.15)'}}>
            <div style={{fontFamily:'serif',fontSize:'22px',color:'#FFD700',fontWeight:'bold'}}>{n}</div>
            <div style={{fontSize:'10px',color:'rgba(255,255,255,0.7)',marginTop:'3px',textTransform:'uppercase',letterSpacing:'0.06em'}}>{l}</div>
          </div>
        ))}
      </div>

      <section style={{padding:'2.5rem 2rem'}}>
        <div style={{fontSize:'10px',textTransform:'uppercase',letterSpacing:'0.12em',color:'#FF6B1A',fontWeight:600,marginBottom:'6px'}}>✦ Browse by category</div>
        <h2 style={{fontFamily:'serif',fontSize:'26px',color:'#7B1C1C',marginBottom:'1.5rem'}}>Our collections</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'10px',marginBottom:'2.5rem'}}>
          {[['👗','Baby dresses','24 items','/shop'],['🦚','Kanha ji dresses','18 items','/shop'],['💋','Pouts','12 items','/shop'],['✨','All items','54 items','/shop']].map(([icon,name,count,href])=>(
            <Link key={name} href={href} style={{padding:'1.2rem',border:'1.5px solid #f0e0c0',borderRadius:'12px',textAlign:'center',textDecoration:'none',background:'#fff',display:'block'}}>
              <div style={{fontSize:'30px',marginBottom:'8px'}}>{icon}</div>
              <div style={{fontSize:'12px',fontWeight:600,color:'#7B1C1C'}}>{name}</div>
              <div style={{fontSize:'10px',color:'#aaa',marginTop:'2px'}}>{count}</div>
            </Link>
          ))}
        </div>

        <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:'1rem'}}>
          <h2 style={{fontFamily:'serif',fontSize:'22px',color:'#7B1C1C'}}>New arrivals</h2>
          <Link href="/shop" style={{fontSize:'12px',color:'#aaa',textDecoration:'underline'}}>See all →</Link>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'14px'}}>
          {[
            {icon:'👗',name:'Floral baby frock',sub:'0–6 months · Cotton',price:'₹450',badge:'New',bg:'#fff0f5'},
            {icon:'🦚',name:'Kanha peacock outfit',sub:'Full set · Silk blend',price:'₹850',badge:'Bestseller',bg:'#f0fff8'},
            {icon:'💋',name:'Ruffle pout dress',sub:'1–2 years · Georgette',price:'₹620',badge:'Trending',bg:'#fff0f8'},
          ].map(p=>(
            <div key={p.name} style={{border:'1.5px solid #f0e0c0',borderRadius:'14px',overflow:'hidden',background:'#fff'}}>
              <div style={{height:'130px',background:p.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'48px'}}>{p.icon}</div>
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
      </section>

      <div style={{background:'#7B1C1C',padding:'2rem',textAlign:'center'}}>
        <h2 style={{fontFamily:'serif',fontSize:'22px',color:'#FFD700',marginBottom:'6px'}}>New collection alerts</h2>
        <p style={{fontSize:'12px',color:'rgba(255,255,255,0.7)',marginBottom:'1rem'}}>Get notified on WhatsApp for new launches</p>
        <div style={{display:'flex',gap:'8px',maxWidth:'340px',margin:'0 auto'}}>
          <input type="tel" placeholder="Your WhatsApp number" style={{flex:1,padding:'8px 14px',borderRadius:'6px',border:'none',fontSize:'12px'}}/>
          <button style={{background:'#FFD700',color:'#7B1C1C',border:'none',padding:'8px 16px',borderRadius:'6px',fontWeight:700,fontSize:'12px',cursor:'pointer',whiteSpace:'nowrap'}}>Notify Me</button>
        </div>
      </div>

      <footer style={{background:'#2C1A0E',padding:'1.5rem 2rem',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'8px'}}>
        <span style={{fontFamily:'serif',fontSize:'16px',color:'#FFD700'}}>🧵 Infinity HomeCraft</span>
        <span style={{fontSize:'11px',color:'rgba(255,255,255,0.5)'}}>Muzaffarnagar, UP · Made with 🧡</span>
        <span style={{fontSize:'11px',color:'rgba(255,255,255,0.4)'}}>© 2026 Infinity HomeCraft</span>
      </footer>
    </main>
  )
}
