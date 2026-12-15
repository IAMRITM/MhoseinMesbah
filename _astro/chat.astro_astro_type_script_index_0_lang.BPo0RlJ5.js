import{i as e,n as t,t as n}from"./site.Ch9BBYMZ.js";import{t as r}from"./format.B86L48Rp.js";var i=`mhm_chat_code`,a=`mhm_chat_token`,o=document.getElementById(`chat-root`),s=``,c=``,l=null,u=[],d=null,f=0,p=!1;function m(){try{s?localStorage.setItem(i,s):localStorage.removeItem(i),c?localStorage.setItem(a,c):localStorage.removeItem(a)}catch{}}function h(){try{return{code:localStorage.getItem(i)||``,token:localStorage.getItem(a)||``}}catch{return{code:``,token:``}}}async function g(e,t={}){let r={Accept:`application/json`};t.body!==void 0&&(r[`Content-Type`]=`application/json`),t.withToken!==!1&&c&&(r.Authorization=`Bearer ${c}`);let i=await fetch(n(e),{method:t.method||`GET`,headers:r,body:t.body===void 0?void 0:JSON.stringify(t.body)}),a=await i.text(),o=null;try{o=a?JSON.parse(a):null}catch{}if(!i.ok){let e=Error(o?.error||`خطای سرور (${i.status})`);throw e.status=i.status,e}return o}function _(e){try{return new Intl.DateTimeFormat(`fa-IR`,{hour:`2-digit`,minute:`2-digit`}).format(new Date(e))}catch{return``}}function v(e,t){let n=o?.querySelector(`[data-chat-connection]`);n&&(n.textContent=e)}function y(t=``){if(!o)return;let n=h().code;o.innerHTML=`<div class="chat-entry chat-card">
    <h2>وارد کردن کد گفتگو</h2>
    <p>کدی که هنگام آغاز گفتگو دریافت کردید را وارد کنید تا مکالمه دقیقاً از همانجایی که بودید ادامه پیدا کند. مثال: MH-2815</p>
    ${t?`<div class="chat-notice" role="alert">${r(t)}</div>`:``}
    <form id="chat-restore-form" class="chat-field">
      <label for="chat-code-input">کد گفتگو</label>
      <input id="chat-code-input" name="code" dir="ltr" inputmode="latin" autocomplete="off" placeholder="MH-2815" pattern="MH-[0-9]{4,8}" required value="${r(n)}" />
      <button class="btn btn-primary" type="submit">بازیابی و ورود به گفتگو</button>
    </form>
    <div class="chat-notice" style="margin-top:1rem">
      کد جدیدی ندارید؟ <a href="${e(`/contact`)}">از صفحه تماس یک کد بگیرید.</a>
    </div>
  </div>`,o.querySelector(`#chat-restore-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=o?.querySelector(`#chat-code-input`),n=String(t?.value||``).trim().toUpperCase();if(!/^MH-\d{4,8}$/.test(n))return;let r=o?.querySelector(`#chat-restore-form button[type="submit"]`);r&&(r.disabled=!0);try{let e=await g(`/api/public/chat/restore`,{method:`POST`,withToken:!1,body:{code:n}});s=e.code,c=e.accessToken||``,l=e.chat,u=e.messages||[],m(),S(),T()}catch(e){y(e?.message||`بازیابی گفتگو ناموفق بود.`)}})}function b(e){return e===`blocked`?`مسدود شده`:e===`closed`?`بسته شده`:`فعال`}function x(){let e=o?.querySelector(`[data-chat-messages]`);if(!e)return;let t=u.map(e=>`${e.id}:${e.sender}:${e.body}:${e.readAt||``}`).join(`|`);e.dataset.signature!==t&&(e.dataset.signature=t,u.length?(e.innerHTML=u.map(e=>`<div class="chat-msg chat-msg--${e.sender===`system`?`system`:e.sender===`admin`?`admin`:`visitor`}">
        <span class="chat-msg__label">${e.sender===`admin`?`مدیر سایت`:e.sender===`visitor`?`شما`:`سیستم`}</span>
        ${r(e.body)}
        <span class="chat-msg__time">${r(_(e.createdAt))}</span>
      </div>`).join(``),e.scrollTop=e.scrollHeight):e.innerHTML=`<div class="chat-notice">هنوز پیامی در این گفتگو وجود ندارد. می‌توانید درخواست خود را ثبت یا پیامی ارسال کنید.</div>`)}function S(){if(!o||!l)return;let e=l.status!==`open`;o.innerHTML=`<div class="chat-layout">
    <aside class="chat-side">
      <div class="chat-card">
        <h2>کد گفتگوی شما</h2>
        <p>این کد را نگهداری کنید. با وارد کردن آن در هر دستگاه دیگری می‌توانید گفتگو را ادامه دهید.</p>
        <span class="chat-code" dir="ltr">${r(l.code)}</span>
        <button class="btn btn-outline btn-sm" type="button" data-copy-code>کپی کد</button>
        <div class="chat-notice" style="margin-top:0.9rem">
          <strong>وضعیت: ${b(l.status)}</strong>
          ${l.status===`blocked`?`<span> ${r(l.blockedReason||`این گفتگو توسط مدیر مسدود شده است.`)}</span>`:``}
        </div>
      </div>
      <div class="chat-card">
        <h2>درخواست مصاحبه</h2>
        <p>اطلاعات درخواست خود را ثبت کنید تا مدیر سایت در جریان درخواست شما قرار بگیرد.</p>
        <form id="chat-request-form">
          <div class="chat-field"><label for="rq-name">نام</label><input id="rq-name" maxlength="120" value="${r(l.visitorName||``)}" /></div>
          <div class="chat-field"><label for="rq-contact">راه ارتباطی (اختیاری)</label><input id="rq-contact" maxlength="240" value="${r(l.visitorContact||``)}" /></div>
          <div class="chat-field"><label for="rq-type">نوع درخواست</label>
            <select id="rq-type">
              <option value="interview" ${l.requestType===`interview`?`selected`:``}>درخواست مصاحبه</option>
              <option value="message" ${l.requestType===`message`?`selected`:``}>پیام عمومی</option>
              <option value="collaboration" ${l.requestType===`collaboration`?`selected`:``}>پیشنهاد همکاری</option>
              <option value="other" ${l.requestType===`other`?`selected`:``}>سایر</option>
            </select>
          </div>
          <div class="chat-field"><label for="rq-subject">موضوع *</label><input id="rq-subject" maxlength="200" required value="${r(l.subject||``)}" /></div>
          <div class="chat-field"><label for="rq-time">زمان ترجیحی (اختیاری)</label><input id="rq-time" maxlength="160" value="${r(l.preferredTime||``)}" /></div>
          <div class="chat-field"><label for="rq-message">توضیحات</label><textarea id="rq-message" maxlength="4000"></textarea></div>
          <button class="btn btn-primary btn-sm" type="submit" ${e?`disabled`:``}>${l.requestSubmitted?`بهروزرسانی درخواست`:`ثبت درخواست`}</button>
        </form>
      </div>
    </aside>
    <section class="chat-panel" aria-label="مکالمه">
      <header class="chat-panel__head">
        <div>
          <strong>مکالمه با مدیر سایت</strong>
          <span>کد ${r(l.code)} · شروع ${r(new Intl.DateTimeFormat(`fa-IR`).format(new Date(l.createdAt)))}</span>
        </div>
        <div class="chat-status" data-status="${r(l.status)}">${b(l.status)}</div>
        <span class="chat-status" data-chat-connection>اتصال برقرار نشده</span>
      </header>
      <div class="chat-messages" data-chat-messages aria-live="polite"></div>
      <form class="chat-composer" id="chat-send-form">
        <textarea id="chat-input" maxlength="4000" placeholder="${e?`ارسال پیام در این گفتگو امکانپذیر نیست`:`پیام خود را بنویسید...`}" ${e?`disabled`:``}></textarea>
        <button class="btn btn-primary" type="submit" id="chat-send-btn" ${e?`disabled`:``}>ارسال</button>
      </form>
    </section>
  </div>`,x(),C()}function C(){o?.querySelector(`[data-copy-code]`)?.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(s),(o?.querySelector(`[data-copy-code]`)).textContent=`کپی شد`}catch{}}),o?.querySelector(`#chat-request-form`)?.addEventListener(`submit`,async e=>{if(e.preventDefault(),!l||l.status!==`open`)return;let t=e=>String(o?.querySelector(e)?.value||``).trim(),n=t(`#rq-subject`);if(!(n.length<2))try{let e=await g(`/api/public/chat/`+encodeURIComponent(s)+`/request`,{method:`POST`,body:{name:t(`#rq-name`),contact:t(`#rq-contact`),requestType:t(`#rq-type`),subject:n,preferredTime:t(`#rq-time`),message:t(`#rq-message`)}});l=e.chat,u=e.messages||u,S(),T()}catch(e){v(e?.message||`ثبت درخواست ناموفق بود.`,!1)}}),o?.querySelector(`#chat-send-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=o?.querySelector(`#chat-input`),n=String(t?.value||``).trim();if(!n||p||!l||l.status!==`open`)return;p=!0;let r=o?.querySelector(`#chat-send-btn`);r&&(r.disabled=!0);try{let e=typeof crypto.randomUUID==`function`?crypto.randomUUID():`c-${Date.now()}-${Math.random().toString(36).slice(2)}`,r=await g(`/api/public/chat/`+encodeURIComponent(s)+`/messages`,{method:`POST`,body:{body:n,clientId:e}});r.message&&!u.some(e=>e.id===r.message.id)&&u.push(r.message),t&&(t.value=``),x()}catch(e){v(e?.message||`ارسال پیام ناموفق بود.`,!1)}finally{p=!1,r&&l?.status===`open`&&(r.disabled=!1)}}),o?.querySelector(`#chat-input`)?.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),o?.querySelector(`#chat-send-form`)?.requestSubmit())})}function w(e){e&&(u.some(t=>t.id===e.id)||(u.push(e),x()))}function T(){if(d?.close(),window.clearInterval(f),!s||!c)return;let e=`${n(`/api/public/chat/`+encodeURIComponent(s)+`/stream`)}?token=${encodeURIComponent(c)}`;try{d=new EventSource(e),d.addEventListener(`connected`,()=>v(`متصل · پیامها زنده نمایش داده میشوند`,!0)),d.addEventListener(`message`,e=>{try{w(JSON.parse(e.data).message)}catch{}}),d.addEventListener(`request`,e=>{try{w(JSON.parse(e.data).message)}catch{}}),d.addEventListener(`status`,()=>{E()}),d.addEventListener(`deleted`,()=>{d?.close(),s=``,c=``,l=null,u=[],m(),y(`این گفتگو توسط مدیر بهطور دائمی حذف شد.`)}),d.onerror=()=>v(`اتصال موقتاً قطع است · تلاش مجدد`,!1)}catch{v(`اتصال زنده در دسترس نیست`,!1)}f=window.setInterval(()=>void E(!0),6e3)}async function E(e=!1){if(s&&c)try{let t=await g(`/api/public/chat/`+encodeURIComponent(s)),n=l?.status,r=l?.requestSubmitted;l=t.chat,u=t.messages||[],!e||n!==l.status||r!==l.requestSubmitted?S():x(),d&&d.readyState!==EventSource.CLOSED||v(`اتصال عادی · بازخوانی خودکار`,!0)}catch(t){if(t?.status===404){d?.close(),window.clearInterval(f),s=``,c=``,l=null,u=[],m(),y(`این گفتگو توسط مدیر به‌طور دائمی حذف شد.`);return}if(t?.status===401){d?.close(),window.clearInterval(f),c=``,m(),y(`کد دسترسی این گفتگو معتبر نیست. لطفاً کد گفتگو را دوباره وارد کنید.`);return}e||v(t?.message||`بازیابی گفتگو ناموفق بود.`,!1)}}function D(){o&&(o.innerHTML=`<div class="chat-entry chat-card">
    <h2>گفتگوی آنلاین در نسخه استاتیک غیرفعال است</h2>
    <p>این نسخه از سایت به‌صورت کاملاً استاتیک منتشر شده و به سرور گفتگو متصل نیست. برای فعال‌شدن گفتگوی خصوصی و ثبت درخواست مصاحبه، بک‌اند سایت را اجرا و نشانی آن را در <code dir="ltr">PUBLIC_API_BASE</code> تنظیم کنید.</p>
    <div class="chat-notice" style="margin-top:1rem">
      <a href="${e(`/contact`)}">بازگشت به صفحه تماس</a>
    </div>
  </div>`)}async function O(){if(t()){D();return}let e=new URLSearchParams(window.location.search),n=String(e.get(`code`)||``).trim().toUpperCase(),r=h();if(n&&/^MH-\d{4,8}$/.test(n)){if(r.code===n&&r.token){s=n,c=r.token;try{let e=await g(`/api/public/chat/`+encodeURIComponent(s));l=e.chat,u=e.messages||[],S(),T();return}catch{c=``,m()}}try{let e=await g(`/api/public/chat/restore`,{method:`POST`,withToken:!1,body:{code:n}});s=e.code,c=e.accessToken||``,l=e.chat,u=e.messages||[],m(),S(),T()}catch(e){y(e?.message||`کد واردشده معتبر نیست.`)}}else{if(r.code&&r.token){s=r.code,c=r.token;try{let e=await g(`/api/public/chat/`+encodeURIComponent(s));l=e.chat,u=e.messages||[],S(),T();return}catch{s=``,c=``,m()}}y()}}O();