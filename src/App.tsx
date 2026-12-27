import { useEffect, useRef, useState } from 'react'
import { lazy, Suspense } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, MoveUpRight, Phone, MessageCircle, Ruler, ShieldCheck, PanelsTopLeft, Sparkles } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { phoneNumbers, products, whatsappLink } from './data'
const Showroom = lazy(() => import('./components/Showroom'))
const HeroInstallation = lazy(() => import('./scene/HeroInstallation'))
gsap.registerPlugin(ScrollTrigger)
const visual = (id: string, width = 1100) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=78`
const gallery = [
  { src: 'photo-1600607687939-ce8a6c25118c', title: 'Light, framed with intention', label: 'DEMONSTRATION IMAGE · RESIDENTIAL' },
  { src: 'photo-1486406146926-c627a92ad1ab', title: 'A cleaner commercial frontage', label: 'DEMONSTRATION IMAGE · COMMERCIAL' },
  { src: 'photo-1600210492486-724fe5c67fb0', title: 'Open sightlines. Defined spaces.', label: 'DEMONSTRATION IMAGE · INTERIOR' },
]
function Header({ selected }: { selected: string }) {
  const [open, setOpen] = useState(false)
  const links = [['Solutions','#solutions'],['Showroom','#showroom'],['Our approach','#approach'],['Contact','#contact']]
  return <header className="site-header"><a className="brand" href="#home" aria-label="A Z Aluminium home"><span className="brand-mark">A<span>Z</span></span><span className="brand-name">A Z <b>ALUMINIUM</b></span></a>
    <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">{links.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className={selected === href.slice(1) ? 'current' : ''}>{name}</a>)}<a className="nav-cta" href="#quote" onClick={() => setOpen(false)}>Get a quote <ArrowUpRight size={14} /></a></nav>
    <button className="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </header>
}
function App() {
  const [active, setActive] = useState('')
  const [selectedProduct, setSelectedProduct] = useState('')
  const [showroomReady, setShowroomReady] = useState(false)
  const [form, setForm] = useState({ name:'', phone:'', product:'', location:'', dimensions:'', description:'' })
  const [formError, setFormError] = useState('')
  const heroRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.from('.hero-copy > *', { y: 30, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .1 })
        gsap.from('.hero-art', { opacity: 0, scale: 1.035, duration: 1.5, ease: 'power2.out' })
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el => gsap.from(el, { y: 30, opacity: 0, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } }))
      }
    }, heroRef)
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }), { rootMargin: '-30% 0px -60% 0px' })
    document.querySelectorAll('main section[id]').forEach(s => observer.observe(s))
    const showroomObserver = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { setShowroomReady(true); showroomObserver.disconnect() } }, { rootMargin: '180px' })
    const showroomElement = document.querySelector('.showroom-section')
    if (showroomElement) showroomObserver.observe(showroomElement)
    const productEvent = (e: Event) => { const detail = (e as CustomEvent<string>).detail; setSelectedProduct(detail); setForm(f => ({ ...f, product: detail })) }
    window.addEventListener('az-product', productEvent)
    return () => { ctx.revert(); observer.disconnect(); showroomObserver.disconnect(); window.removeEventListener('az-product', productEvent) }
  }, [])
  const pickProduct = (name: string) => { setSelectedProduct(name); setForm(f => ({ ...f, product: name })) }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setFormError('')
    if (!form.name.trim() || !form.phone.trim() || !form.product || !form.location.trim() || !form.description.trim()) { setFormError('Please complete your name, phone, product, location and project description.'); return }
    if (!/^[+\d\s()\-]{7,}$/.test(form.phone.trim())) { setFormError('Enter a valid phone number so we can follow up about your project.'); return }
    const message = `Hello A Z Aluminium, I would like to request a quotation.\n\nName: ${form.name}\nPhone: ${form.phone}\nProduct: ${form.product}\nProject location: ${form.location}\nApproximate dimensions: ${form.dimensions || 'Not specified'}\nProject details: ${form.description}`
    window.open(whatsappLink(phoneNumbers[0].wa, message), '_blank', 'noopener,noreferrer')
  }
  const quickMessage = (product?: string) => `Hello A Z Aluminium, I would like to enquire${product ? ` about ${product}` : ' about your aluminium solutions'}. Please share more information.`
  return <><Header selected={active} /><main>
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-art" style={{ backgroundImage: `linear-gradient(90deg, rgba(13,16,15,.98) 0%, rgba(13,16,15,.82) 41%, rgba(13,16,15,.16) 100%), linear-gradient(0deg,#111311 0%,transparent 28%),url(${visual('photo-1600607687939-ce8a6c25118c',1800)})` }}><Suspense fallback={null}><HeroInstallation /></Suspense></div>
      <div className="hero-grid"><div className="hero-copy"><div className="eyebrow"><span /> BUILT AROUND THE WAY YOU LIVE</div><h1>Precision in Aluminium.<br /><em>Excellence in Every Detail.</em></h1><p>Discover aluminium solutions designed to bring strength, elegance and lasting functionality to modern spaces.</p><div className="hero-actions"><a className="button button-gold" href="#solutions">Explore our solutions <ArrowRight size={16} /></a><a className="button button-line" href="#quote">Request a quotation <ArrowUpRight size={16} /></a></div><div className="hero-proof"><span className="proof-icon"><Ruler size={17}/></span><span>Thoughtful design<br/>for everyday spaces</span><i/><span className="proof-icon"><PanelsTopLeft size={17}/></span><span>Residential &<br/>commercial systems</span></div></div><div className="hero-caption"><span>01 — MATERIAL STUDY</span><span>ALUMINIUM / GLASS / LIGHT</span></div></div>
      <a className="scroll-cue" href="#solutions"><ArrowDown size={15}/> SCROLL TO DISCOVER</a><div className="hero-index">LAGOS · NIGERIA</div>
    </section>
    <section id="solutions" className="section solutions-section"><div className="section-head" data-reveal><div><div className="eyebrow dark"><span/> MADE TO FIT YOUR SPACE</div><h2>Spaces work better<br/>when the details do.</h2></div><p>From a single window to a full commercial frontage, explore systems designed around how a space needs to look, feel and function.</p></div>
      <div className="solution-grid">{products.map((p,i)=><a key={p.id} className="solution-card" href="#showroom" onClick={()=>pickProduct(p.name)} data-reveal><div className="solution-visual" style={{backgroundImage:`linear-gradient(0deg,rgba(18,20,19,.55),transparent 62%),url(${visual(gallery[i%3].src,700)})`}}><span className="solution-num">0{i+1}</span><span className="solution-link"><ArrowUpRight size={17}/></span><span className="solution-symbol">{p.icon}</span></div><div className="solution-meta"><div><h3>{p.name}</h3><p>{p.description}</p></div><ArrowRight size={17}/></div></a>)}</div>
    </section>
    <section id="showroom" className="section showroom-section"><div className="section-head showroom-heading" data-reveal><div><div className="eyebrow"><span/> THE A Z SHOWROOM</div><h2>See the details.<br/><em>Make them yours.</em></h2></div><p>Choose a system, adjust the finish and explore the frame from every angle. Your selections can travel straight into your enquiry.</p></div>{showroomReady ? <Suspense fallback={<div className="showroom-loading"><span className="loader"/>Loading interactive showroom…</div>}><Showroom onSelectProduct={pickProduct}/></Suspense> : <div className="showroom-loading showroom-placeholder">The interactive product view loads as you approach the showroom.</div>}</section>
    <section className="section why-section"><div className="why-visual" style={{backgroundImage:`url(${visual('photo-1600566753086-00f18fb6b3ea',1200)})`}} data-reveal><div className="image-label">MATERIAL · FORM · FUNCTION</div><div className="why-stamp"><span>MADE FOR</span><b>the way<br/>you use<br/>a space.</b></div></div><div className="why-copy" data-reveal><div className="eyebrow"><span/> WHY A Z ALUMINIUM</div><h2>Good design should<br/>make daily life easier.</h2><p className="why-intro">The right aluminium system should feel considered in the details and practical in the way it works every day.</p><div className="value-list"><div><span><ShieldCheck size={18}/></span><p><b>Workmanship with care</b><small>Attention at the frame, finish and fit points that shape the final result.</small></p></div><div><span><Sparkles size={18}/></span><p><b>Design that feels right</b><small>Clean lines and useful configurations for contemporary spaces.</small></p></div><div><span><PanelsTopLeft size={18}/></span><p><b>Residential to commercial</b><small>Explore systems for homes, workplaces, retail and shared interiors.</small></p></div><div><span><MessageCircle size={18}/></span><p><b>A conversation built around you</b><small>Share your needs and get help identifying a suitable starting point.</small></p></div></div></div></section>
    <section className="section gallery-section"><div className="section-head" data-reveal><div><div className="eyebrow dark"><span/> MATERIAL IN CONTEXT</div><h2>Imagine what<br/>the frame makes possible.</h2></div><p>These demonstration images illustrate the kinds of spaces aluminium and glass can complement. They are not A Z Aluminium installation projects.</p></div><div className="gallery-grid">{gallery.map((item,i)=><article className={`gallery-card gallery-${i}`} key={item.src} data-reveal><img src={visual(item.src, i===0?1000:700)} alt={item.title} loading="lazy"/><div className="gallery-overlay"><span>{item.label}</span><h3>{item.title}</h3></div></article>)}</div></section>
    <section id="approach" className="section process-section"><div className="section-head" data-reveal><div><div className="eyebrow"><span/> A CLEAR WAY FORWARD</div><h2>From first thought<br/>to finished space.</h2></div><p>A proposed customer journey that keeps your brief, choices and next steps clear along the way.</p></div><div className="process-track">{[['01','Discovery','Tell us how the space should work.'],['02','Design','Discuss the product and configuration.'],['03','Quotation','Review a quote based on your project details.'],['04','Fabrication','Move forward with the agreed specifications.'],['05','Installation','Plan the installation for your space.']].map(([n,title,desc],i)=><article className="process-step" key={n} data-reveal><span className="process-no">{n}</span><div className="process-line"><i style={{animationDelay:`${i*.12}s`}}/></div><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
    <section id="quote" className="quote-section"><div className="quote-intro" data-reveal><div className="eyebrow"><span/> START A CONVERSATION</div><h2>Tell us what<br/>you’re working on.</h2><p>A few project details will help us understand what you need and how to follow up.</p><div className="quote-direct"><span>Prefer a quick chat?</span>{phoneNumbers.map(n=><a key={n.tel} href={whatsappLink(n.wa,quickMessage(selectedProduct))}><MessageCircle size={16}/>{n.display}<ArrowUpRight size={14}/></a>)}</div></div>
      <form className="quote-form" onSubmit={submit} noValidate data-reveal><div className="form-top"><span>PROJECT ENQUIRY</span><span>01 — 06</span></div><div className="form-row"><label>Your name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name" autoComplete="name"/></label><label>Phone number<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="e.g. 0801 234 5678" type="tel" autoComplete="tel"/></label></div><div className="form-row"><label>Product category<select value={form.product} onChange={e=>setForm({...form,product:e.target.value})}><option value="">Select a product</option>{products.map(p=><option key={p.id} value={p.name}>{p.name}</option>)}<option value="Other / not sure">Other / not sure</option></select></label><label>Project location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="City or area" autoComplete="address-level2"/></label></div><label className="wide-label">Approximate dimensions <span>(optional)</span><input value={form.dimensions} onChange={e=>setForm({...form,dimensions:e.target.value})} placeholder="e.g. 2 windows, approx. 120 × 145 cm each"/></label><label className="wide-label">A little about the project<textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="What would you like the aluminium system to do for your space?" rows={3}/></label>{formError&&<p className="form-error" role="alert">{formError}</p>}<div className="form-submit"><small>Submitting opens WhatsApp with your enquiry ready to send.</small><button className="button button-gold" type="submit">Continue on WhatsApp <ArrowUpRight size={16}/></button></div></form></section>
    <section id="contact" className="contact-section"><div><div className="eyebrow"><span/> A Z ALUMINIUM</div><h2>Let’s talk<br/>about your space.</h2><p>Call or message us to discuss a product, ask a question or start a quotation.</p></div><div className="contact-numbers">{phoneNumbers.map((n,i)=><div className="contact-number" key={n.tel}><span className="contact-index">0{i+1} / PHONE & WHATSAPP</span><a className="number-display" href={`tel:${n.tel}`}><Phone size={18}/>{n.display}<MoveUpRight size={16}/></a><div><a href={`tel:${n.tel}`}>Call now <ArrowRight size={14}/></a><a href={whatsappLink(n.wa,quickMessage(selectedProduct))}>WhatsApp <ArrowUpRight size={14}/></a></div></div>)}</div></section>
    </main><footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">A<span>Z</span></span><span className="brand-name">A Z <b>ALUMINIUM</b></span></a><p>Precision in Aluminium.<br/>Excellence in Every Detail.</p><nav aria-label="Footer navigation"><a href="#solutions">Solutions</a><a href="#showroom">Showroom</a><a href="#approach">Our approach</a><a href="#quote">Request a quote</a></nav><div className="footer-bottom"><span>© {new Date().getFullYear()} A Z Aluminium</span><span>Designed for modern spaces.</span><a href="#home">BACK TO TOP ↑</a></div></footer></>
}
export default App
