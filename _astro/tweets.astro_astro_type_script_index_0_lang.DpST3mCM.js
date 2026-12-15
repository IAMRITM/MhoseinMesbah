import{t as e}from"./site-data.I38tHr4i.js";import{a as t,c as n,n as r}from"./render.DIoJ84O3.js";import{r as i,t as a}from"./format.B86L48Rp.js";import{n as o,t as s}from"./site.Ch9BBYMZ.js";function c(e){return e.replace(/[يى]/g,`ی`).replace(/ك/g,`ک`).replace(/[\u064B-\u065F\u0670\u200C\u200D\u200E\u200F]/g,` `).replace(/\s+/g,` `).trim().toLowerCase()}var l={q:``,category:``,sort:`newest`},u=null,d=0,f=!1;function p(){let e=document.getElementById(`tweet-lightbox`);if(e||(e=document.createElement(`div`),e.id=`tweet-lightbox`,e.className=`lightbox`,e.dataset.open=`false`,e.setAttribute(`role`,`dialog`),e.setAttribute(`aria-modal`,`true`),e.setAttribute(`aria-label`,`نمایش تصویر توییت`),e.innerHTML=`<figure class="lightbox__figure">
      <button class="lightbox__close" type="button" aria-label="بستن تصویر">${t(`close`,20)}</button>
      <img class="lightbox__img" alt="اسکرین‌شات توییت" />
      <figcaption class="lightbox__caption"></figcaption>
    </figure>`,document.body.appendChild(e)),!f){f=!0;let t=()=>{e.dataset.open=`false`,e.setAttribute(`aria-hidden`,`true`),document.body.style.overflow=``};e.addEventListener(`click`,n=>{(n.target===e||n.target.closest(`.lightbox__close`))&&t()}),document.addEventListener(`keydown`,n=>{n.key===`Escape`&&e.dataset.open===`true`&&t()})}return e}function m(e,t){let n=p(),r=n.querySelector(`.lightbox__img`),i=n.querySelector(`.lightbox__caption`);r&&(r.src=e,r.alt=t||`اسکرین‌شات توییت`),i&&(i.textContent=t),n.dataset.open=`true`,n.setAttribute(`aria-hidden`,`false`),document.body.style.overflow=`hidden`,n.querySelector(`.lightbox__close`)?.focus()}function h(e,t){return[...e].sort((e,n)=>{let r=e.publishedAt||``,i=n.publishedAt||``;return t===`oldest`?r.localeCompare(i):i.localeCompare(r)})}function g(e){let t=c(l.q);return h(e.filter(e=>!(l.category&&String(e.themeId)!==l.category||t&&!c(e.text||``).includes(t))),l.sort)}function _(){if(!u)return;let e=g(u.tweets),a=document.getElementById(`tweets-grid`),o=document.getElementById(`tweet-count`),s=document.getElementById(`tweet-reset`),c=!!(l.q||l.category||l.sort!==`newest`);s&&(s.hidden=!c),o&&(o.innerHTML=`نمایش <strong>${i(e.length)}</strong> توییت از ${i(u.tweets.length)} توییت`),a&&(a.innerHTML=e.length===0?`<div style="grid-column:1/-1">${r(`search`,`توییتی با این فیلترها پیدا نشد`,`عبارت جستجو یا فیلتر موضوع را تغییر دهید.`,`<button class="btn btn-primary btn-sm" type="button" id="tweet-reset-inline">${t(`reset`,15)} پاک کردن فیلترها</button>`)}</div>`:e.map(e=>n(e,u.profile)).join(``))}function v(e){let n=document.getElementById(`tweets-content`);if(!n)return;let r=new Set(e.tweets.map(e=>e.themeId).filter(e=>e!=null)),i=e.themes.filter(e=>r.has(e.id)).map(e=>`<option value="${e.id}">${a(e.title)}</option>`).join(``);n.innerHTML=`<div class="filters-panel" role="search" aria-label="جستجو و فیلتر توییت‌ها">
      <div class="filters-row">
        <div class="search-box">
          ${t(`search`,18)}
          <label class="sr-only" for="tweet-search">جستجو در متن توییت‌ها</label>
          <input id="tweet-search" type="search" placeholder="جستجو در متن توییت‌ها..." autocomplete="off" value="${a(l.q)}" />
        </div>
        <div class="select-field">
          <label class="sr-only" for="tweet-category">موضوع</label>
          <select id="tweet-category" aria-label="فیلتر موضوعی">
            <option value="">همه موضوعات</option>
            ${i}
          </select>
        </div>
        <div class="select-field">
          <label class="sr-only" for="tweet-sort">مرتب‌سازی</label>
          <select id="tweet-sort" aria-label="مرتب‌سازی">
            <option value="newest">جدیدترین</option>
            <option value="oldest">قدیمی‌ترین</option>
          </select>
        </div>
        <button class="reset-filters" id="tweet-reset" type="button" hidden>${t(`reset`,15)} حذف فیلترها</button>
      </div>
    </div>
    <div class="videos-toolbar">
      <p class="results-count" id="tweet-count" aria-live="polite"></p>
    </div>
    <div class="tweet-grid" id="tweets-grid"></div>`;let o=document.getElementById(`tweet-search`),s=document.getElementById(`tweet-category`),c=document.getElementById(`tweet-sort`),u=document.getElementById(`tweet-reset`);s&&(s.value=l.category),c&&(c.value=l.sort),o?.addEventListener(`input`,()=>{window.clearTimeout(d),d=window.setTimeout(()=>{l.q=o.value.trim(),_()},160)}),s?.addEventListener(`change`,()=>{l.category=s.value,_()}),c?.addEventListener(`change`,()=>{l.sort=c.value||`newest`,_()});let f=()=>{l.q=``,l.category=``,l.sort=`newest`,o&&(o.value=``),s&&(s.value=``),c&&(c.value=`newest`),_()};u?.addEventListener(`click`,f),n.addEventListener(`click`,e=>{let n=e.target,r=n.closest(`[data-expand-tweet]`);if(r){let e=r.parentElement?.querySelector(`[data-tweet-text]`),n=r.getAttribute(`aria-expanded`)===`true`;e?.classList.toggle(`is-expanded`,!n),r.setAttribute(`aria-expanded`,String(!n)),r.innerHTML=n?`ادامه مطلب ${t(`chevron-left`,13)}`:`نمایش کمتر ${t(`chevron-left`,13)}`;return}n.closest(`#tweet-reset-inline`)&&f();let i=n.closest(`[data-lightbox-src]`);i&&m(i.dataset.lightboxSrc||``,i.dataset.lightboxCaption||``)})}async function y(){let e=document.getElementById(`tweet-sync-banner`);if(e){if(o())e.hidden=!0;else try{let t=await fetch(s(`/api/public/tweets/sync-status`),{headers:{Accept:`application/json`}});if(!t.ok)throw Error(`sync status unavailable`);let n=await t.json(),r=n.lastAt?new Intl.DateTimeFormat(`fa-IR`,{dateStyle:`medium`,timeStyle:`short`}).format(new Date(n.lastAt)):`هنوز همگام‌سازی نشده است`;e.innerHTML=n.configured?`<strong>همگام‌سازی خودکار توییت‌ها فعال است.</strong>
         <span>منبع: ${a(n.source)} · آخرین اجرا: ${a(r)} · ${i(n.syncedTweets)} توییت ذخیره‌شده</span>`:`<strong>آرشیو به‌صورت دستی مدیریت می‌شود.</strong>
         <span>برای دریافت خودکار توییت‌ها، منبع همگام‌سازی در تنظیمات سرور فعال شود. هیچ متنی به‌صورت حدسی منتشر نخواهد شد.</span>`,e.hidden=!1}catch{e.hidden=!0}}}e().then(e=>{u=e,document.querySelectorAll(`[data-tweet-total]`).forEach(t=>t.textContent=i(e.tweets.length)),e.tweets.length!==0&&(v(e),_())}),y();