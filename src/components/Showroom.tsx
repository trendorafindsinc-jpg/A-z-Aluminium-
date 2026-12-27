import { Component, Suspense, lazy, useMemo, useState } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Maximize2, Rotate3D, ZoomIn } from 'lucide-react'
import { finishes, glasses, products } from '../data'
import type { ProductId } from '../data'
const Scene = lazy(() => import('../scene/ShowroomScene'))
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('3D showroom failed to load', error, info) }
  render() { return this.state.failed ? <div className="scene-fallback"><span>3D preview unavailable</span><p>You can still explore products and request a quotation below.</p></div> : this.props.children }
}
export default function Showroom({ onSelectProduct }: { onSelectProduct: (name: string) => void }) {
  const [productId, setProductId] = useState<ProductId>('sliding')
  const [finish, setFinish] = useState<string>(finishes[0].id)
  const [glass, setGlass] = useState<string>(glasses[0].id)
  const [size, setSize] = useState(1)
  const product = products.find(p => p.id === productId)!
  const currentFinish = finishes.find(f => f.id === finish)!
  const currentGlass = glasses.find(g => g.id === glass)!
  const dimensions = useMemo(() => ({ width: product.sizes[size], height: product.id === 'door' ? 220 : product.id === 'curtain' ? 240 : product.id === 'shopfront' ? 230 : product.id === 'partition' ? 210 : 145 }), [product, size])
  const chooseProduct = (id: ProductId) => { setProductId(id); onSelectProduct(products.find(p => p.id === id)!.name) }
  return <div className="showroom-grid">
    <div className="viewer">
      <div className="viewer-top"><span className="live-dot" /> LIVE PRODUCT VIEW <span className="viewer-index">01 / 06</span></div>
      <div className="canvas-wrap"><SceneBoundary><Suspense fallback={<div className="scene-loading"><span className="loader" />Preparing your showroom</div>}><Scene product={productId} frameColor={currentFinish.color} glassColor={currentGlass.color} glassOpacity={currentGlass.opacity} {...dimensions} /></Suspense></SceneBoundary></div>
      <div className="viewer-tip"><Rotate3D size={15} /> Drag to rotate <span /> <ZoomIn size={15} /> Scroll to zoom</div>
      <div className="dimension-tag"><Maximize2 size={13} /> {dimensions.width} × {dimensions.height} cm <small>approx.</small></div>
    </div>
    <aside className="config-panel">
      <div className="panel-kicker">CONFIGURE YOUR VIEW</div><h3>{product.name}</h3><p className="product-desc">{product.description}</p>
      <label className="control-label">PRODUCT TYPE</label>
      <div className="product-picker">{products.map((p, i) => <button key={p.id} className={`product-option ${productId === p.id ? 'active' : ''}`} onClick={() => chooseProduct(p.id)} aria-pressed={productId === p.id}><span className="product-number">0{i + 1}</span><span>{p.name}</span><span className="option-arrow">↗</span></button>)}</div>
      <label className="control-label">FRAME FINISH <span>{currentFinish.name}</span></label>
      <div className="swatches">{finishes.map(f => <button key={f.id} className={`swatch ${finish === f.id ? 'selected' : ''}`} style={{ backgroundColor: f.color }} onClick={() => setFinish(f.id)} aria-label={`${f.name} frame finish`} aria-pressed={finish === f.id} />)}</div>
      <label className="control-label">GLASS APPEARANCE <span>{currentGlass.name}</span></label>
      <div className="glass-options">{glasses.map(g => <button key={g.id} className={`glass-option ${glass === g.id ? 'active' : ''}`} onClick={() => setGlass(g.id)} aria-pressed={glass === g.id}><span className={`glass-sample ${g.id}`} />{g.name}</button>)}</div>
      <label className="control-label">WIDTH <span>{dimensions.width} cm · approximate</span></label>
      <input className="width-range" type="range" min="0" max="2" value={size} onChange={e => setSize(Number(e.target.value))} aria-label="Approximate width" />
      <button className="button button-gold full-button" onClick={() => { document.querySelector('#quote')?.scrollIntoView({behavior:'smooth'}); window.dispatchEvent(new CustomEvent('az-product', { detail: product.name })) }}>Discuss this configuration <span>↗</span></button>
    </aside>
  </div>
}
