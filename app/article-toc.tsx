'use client';

import { useEffect, useState } from 'react';

export function ArticleToc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-96px 0px -68%' });
    for (const item of items) {
      const heading = document.getElementById(item.id);
      if (heading) observer.observe(heading);
    }
    return () => observer.disconnect();
  }, [items]);

  return <div className="editorial-sidebar-host">
    <aside className="generated-toc" aria-label="Article tools">
      <details open>
        <summary>On this page</summary>
        <nav aria-label="Table of contents">
          {items.map(item => <a key={item.id} className={active === item.id ? 'active' : ''} href={`#${item.id}`}>{item.text}</a>)}
        </nav>
        <div className="toc-utility">
          <strong>Article guide</strong>
          <p>Use the headings to scan methods, controls, evidence, and next actions.</p>
          <a href="/services">Related service field guides</a>
          <a href="/contact-us">Discuss a role</a>
        </div>
      </details>
    </aside>
  </div>;
}
