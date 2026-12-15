import{t as e}from"./site-data.I38tHr4i.js";import{a as t}from"./render.DIoJ84O3.js";import{a as n,c as r,r as i,t as a,u as o}from"./format.B86L48Rp.js";import{i as s,r as c}from"./site.Ch9BBYMZ.js";function l(e){let r=c(e.coverPath);return`<a class="related-item" href="${s(`/videos`)}/${encodeURIComponent(e.id)}">
    <span class="related-item__thumb">${r?`<img src="${a(r)}" alt="کاور ${a(e.title)}" width="1280" height="720" loading="lazy" decoding="async" />`:``}</span>
    <span class="related-item__body">
      <strong>${a(e.title)}</strong>
      <span>${a(e.outlet||``)}${o(e)?` · ${a(o(e))}`:``}${e.duration?` · ${a(n(e.duration))}`:``}</span>
    </span>
    <span class="related-item__arrow" aria-hidden="true">${t(`arrow-left`,18)}</span>
  </a>`}function u(e){let n=e.publishedAt?r(e.publishedAt):``,i=(e.text||`توییت بدون متن`).replace(/\s+/g,` `).slice(0,120),o=e.tweetUrl||s(`/tweets`);return`<a class="related-item" href="${a(o)}" ${e.tweetUrl?`target="_blank" rel="noopener noreferrer"`:``}>
    <span class="related-item__thumb" style="display:grid;place-items:center;background:#141414;color:#faf8f3">${t(`x`,22)}</span>
    <span class="related-item__body">
      <strong>${a(i)}</strong>
      <span>توییت${n?` · ${a(n)}`:``}</span>
    </span>
    <span class="related-item__arrow" aria-hidden="true">${t(`arrow-up-left`,18)}</span>
  </a>`}function d(e,n,r,o){let s=(e.videoIds||[]).map(e=>o.videos.find(t=>t.id===e)).filter(e=>!!e),c=o.tweets.filter(t=>t.themeId===e.id),d=[];return s.length>0&&d.push(`<div class="theme-block__content-title">${t(`play`,15)} گفتگوهای مرتبط (${a(i(s.length))})</div>
      <div class="related-list">${s.map(l).join(``)}</div>`),c.length>0&&d.push(`<div class="theme-block__content-title">${t(`x`,14)} توییت‌های مرتبط (${a(i(c.length))})</div>
      <div class="related-list">${c.map(u).join(``)}</div>`),d.length===0&&d.push(`<div class="theme-empty">هنوز گفتگو یا توییت تأییدشده‌ای در این محور در آرشیو ثبت نشده است.</div>`),`<article class="theme-block" id="${a(e.slug)}">
    <div class="theme-block__head">
      <span class="theme-block__index">${a(i(n+1).padStart(2,`۰`))} / ${a(i(r).padStart(2,`۰`))}</span>
      <span class="theme-icon" aria-hidden="true">${t(e.icon||`scale`,23)}</span>
      <h2 class="theme-block__title">${a(e.title)}</h2>
      <p class="theme-block__desc">${a(e.description)}</p>
    </div>
    <div class="theme-block__content">${d.join(``)}</div>
  </article>`}e().then(e=>{let t=document.getElementById(`views-intro`);t&&e.pages.views?.contentHtml&&(t.innerHTML=e.pages.views.contentHtml);let n=document.getElementById(`views-blocks`);n&&(n.innerHTML=e.themes.map((t,n)=>d(t,n,e.themes.length,e)).join(``))});