import Link from "next/link";
export default function NotFound() { return <div className="not-found"><p className="eyebrow">404 · LOST, BRIEFLY</p><h1>这束光不在这里。</h1><p>回到作品中，也许会遇见另一件让你停下来的饰品。</p><Link className="button button--dark" href="/products">浏览全部作品</Link></div>; }
