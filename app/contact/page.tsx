import Link from 'next/link'
export default function Contact() {
  return (
    <main style={{minHeight:'100vh',background:'#FDF6EC',fontFamily:'Poppins,sans-serif'}}>
      <nav style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'0.8rem 2rem',background:'#fff',borderBottom:'2px solid #FAF0DC',position:'sticky',top:0,zIndex:50}}>
        <span style={{fontFamily:'serif',fontSize:'20px',fontWeight:'bold',color:'#7B1C1C'}}>🧵 Infinity HomeCraft</span>
        <div style={{display:'flex',gap:'1.5rem',fontSize:'13px',fontWeight:500}}>
          <Link href="/" style={{color:'#666',textDecoration:'none'}}>Home</Link>
          <Link href="/shop" style={{color:'#666',textDecoration:'none'}}>Shop</Link>
          <Link href="/about" style={{color:'#666',textDecoration:'none'}}>About us</Link>
          <Link href="/contact" style={{color:'#7B1C1C',textDecoration:'none',borderBottom:'2px solid #FF6B1A'}}>Contact</Link>
        </div>
        <Link href="/shop" style={{background:'#7B1C1C',color:'#fff',padding:'8px 20px',borderRadius:'6px',fontSize:'12px',fontWeight:600,textDecoration:'none'}}>Shop Now</Link>
      </nav>
      <div style={{maxWidth:'480px',margin:'0 auto',padding:'2.5rem 1.5rem'}}>
        <div style={{textAlign:'center',marginBottom:'1.5rem'}}>
          <div style={{fontSize:'10px',textTransform:'uppercase',letterSpacing:'0.12em',color:'#FF6B1A',fontWeight:600,marginBottom:'6px'}}>✦ Reach out to us</div>
          <h1 style={{fontFamily:'serif',fontSize:'32px',color:'#7B1C1C',marginBottom:'6px'}}>We'd love to hear<br/>from you 🙏</h1>
          <p style={{fontSize:'12px',color:'#aaa'}}>Custom orders, bulk enquiries or just say hello!</p>
        </div>
        <form style={{display:'flex',flexDirection:'column',gap:'12px'}}>
          {[['Your name','text','Priya Sharma'],['WhatsApp number','tel','+91 98765 43210'],['Email address','email','priya@email.com']].map(([label,type,ph])=>(
            <div key={label}><label style={{fontSize:'12px',fontWeight:600,color:'#2C1A0E',display:'block',marginBottom:'4px'}}>{label}</label>
            <input type={type} placeholder={ph} style={{width:'100%',padding:'9px 12px',border:'1.5px solid #e8d5b0',borderRadius:'8px',fontSize:'13px',outline:'none',fontFamily:'inherit'}}/></div>
          ))}
          <div><label style={{fontSize:'12px',fontWeight:600,color:'#2C1A0E',display:'block',marginBottom:'4px'}}>I'm interested in</label>
            <select style={{width:'100%',padding:'9px 12px',border:'1.5px solid #e8d5b0',borderRadius:'8px',fontSize:'13px',outline:'none',fontFamily:'inherit'}}>
              <option>Baby dress</option><option>Kanha ji dress</option><option>Pout dress</option><option>Custom order</option><option>Bulk order</option>
            </select></div>
          <div><label style={{fontSize:'12px',fontWeight:600,color:'#2C1A0E',display:'block',marginBottom:'4px'}}>Budget range</label>
            <select style={{width:'100%',padding:'9px 12px',border:'1.5px solid #e8d5b0',borderRadius:'8px',fontSize:'13px',outline:'none',fontFamily:'inherit'}}>
              <option>₹300 – ₹500</option><option>₹500 – ₹1000</option><option>₹1000 – ₹1500</option><option>₹1500 – ₹2000</option>
            </select></div>
          <div><label style={{fontSize:'12px',fontWeight:600,color:'#2C1A0E',display:'block',marginBottom:'4px'}}>Message</label>
            <textarea rows={4} placeholder="Tell us about your requirements..." style={{width:'100%',padding:'9px 12px',border:'1.5px solid #e8d5b0',borderRadius:'8px',fontSize:'13px',outline:'none',fontFamily:'inherit',resize:'vertical'}}/></div>
          <button type="submit" style={{background:'#7B1C1C',color:'#fff',padding:'12px',borderRadius:'6px',fontSize:'14px',fontWeight:700,border:'none',cursor:'pointer'}}>Send Message 🙏</button>
        </form>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'10px',marginTop:'1.5rem'}}>
          {[['💬','WhatsApp','+91 70175 00000'],['📸','Instagram','@tyagiinfinity98'],['📍','Location','Muzaffarnagar, UP']].map(([icon,title,val])=>(
            <div key={title} style={{padding:'1rem',border:'1.5px solid #f0e0c0',borderRadius:'12px',textAlign:'center',background:'#fff'}}>
              <div style={{fontSize:'22px',marginBottom:'4px'}}>{icon}</div>
              <div style={{fontSize:'11px',fontWeight:700,color:'#7B1C1C'}}>{title}</div>
              <div style={{fontSize:'10px',color:'#888',marginTop:'2px'}}>{val}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
