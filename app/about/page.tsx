import Link from 'next/link'
export default function About() {
  return (
    <main style={{minHeight:'100vh',background:'#FDF6EC',fontFamily:'Poppins,sans-serif'}}>
      <nav style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0.8rem 2rem',background:'#fff',borderBottom:'2px solid #FAF0DC',position:'sticky',top:0,zIndex:50}}>
        <span style={{fontFamily:'serif',fontSize:'20px',fontWeight:'bold',color:'#7B1C1C'}}>🧵 Infinity HomeCraft</span>
        <div style={{display:'flex',gap:'1.5rem',fontSize:'13px',fontWeight:500}}>
          <Link href="/" style={{color:'#666',textDecoration:'none'}}>Home</Link>
          <Link href="/shop" style={{color:'#666',textDecoration:'none'}}>Shop</Link>
          <Link href="/about" style={{color:'#7B1C1C',textDecoration:'none',borderBottom:'2px solid #FF6B1A'}}>About us</Link>
          <Link href="/contact" style={{color:'#666',textDecoration:'none'}}>Contact</Link>
        </div>
        <Link href="/shop" style={{background:'#7B1C1C',color:'#fff',padding:'8px 20px',borderRadius:'6px',fontSize:'12px',fontWeight:600,textDecoration:'none'}}>Shop Now</Link>
      </nav>
      <section style={{background:'linear-gradient(135deg,#fff8ee,#fdebd0)',padding:'3rem 2rem',textAlign:'center',borderBottom:'3px solid #FAF0DC'}}>
        <div style={{fontSize:'10px',textTransform:'uppercase',letterSpacing:'0.12em',color:'#FF6B1A',fontWeight:600,marginBottom:'8px'}}>✦ Our story</div>
        <h1 style={{fontFamily:'serif',fontSize:'38px',color:'#7B1C1C',lineHeight:1.2,marginBottom:'1rem'}}>Made with a mother's<br/><span style={{color:'#FF6B1A'}}>love & devotion</span></h1>
        <p style={{fontSize:'14px',color:'#666',maxWidth:'460px',margin:'0 auto',lineHeight:1.7}}>From the heart of Muzaffarnagar, UP — every stitch in our garments carries warmth, devotion, and a deep love for children and the divine.</p>
      </section>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'14px',padding:'2rem'}}>
        {[
          ['🧵','100% handmade','Every piece hand-stitched by skilled artisans using traditional techniques passed down through generations in Muzaffarnagar.'],
          ['🌿','Pure soft fabrics','Baby-safe, skin-friendly fabrics only — pure cotton, silk blends & georgette, gentle on the most delicate skin.'],
          ['🦚','Devotional craftsmanship','Our Kanha ji outfits are made with special devotion, honouring the sacred tradition of dressing the divine.'],
          ['💌','Made to order','Custom sizing, colour choices & personalisation available. Each piece crafted fresh — ₹300 to ₹2000.'],
        ].map(([icon,title,desc])=>(
          <div key={title} style={{padding:'1.5rem',border:'1.5px solid #f0e0c0',borderRadius:'14px',background:'#fff'}}>
            <div style={{fontSize:'28px',marginBottom:'10px'}}>{icon}</div>
            <h3 style={{fontSize:'14px',fontWeight:700,color:'#7B1C1C',marginBottom:'6px'}}>{title}</h3>
            <p style={{fontSize:'12px',color:'#777',lineHeight:1.6}}>{desc}</p>
          </div>
        ))}
      </div>
      <div style={{background:'#fff8ee',border:'1.5px solid #f0e0c0',borderRadius:'14px',padding:'1.5rem',maxWidth:'400px',margin:'0 2rem 3rem',textAlign:'center'}}>
        <div style={{fontSize:'28px',marginBottom:'8px'}}>🙏</div>
        <h3 style={{fontFamily:'serif',fontSize:'16px',color:'#7B1C1C',marginBottom:'8px'}}>Visit us in Muzaffarnagar</h3>
        <p style={{fontSize:'12px',color:'#888',lineHeight:1.8}}>Muzaffarnagar, Uttar Pradesh<br/>WhatsApp: +91 70175 00000<br/>Instagram: @tyagiinfinity98</p>
        <Link href="/contact" style={{display:'block',background:'#7B1C1C',color:'#fff',padding:'10px',borderRadius:'6px',marginTop:'1rem',fontSize:'13px',fontWeight:600,textDecoration:'none'}}>Get in touch 🙏</Link>
      </div>
    </main>
  )
}
