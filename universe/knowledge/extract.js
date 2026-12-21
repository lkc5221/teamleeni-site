/* Read only inert WP fragments. Build a constrained document model, never mount CMS HTML. */
window.KExtract=(()=>{
 const text=s=>String(s||'').replace(/[\u200b\ufeff]/g,'').replace(/\s+/g,' ').trim();
 function url(s,local=false){
   if(!s||typeof s!=='string'||/^[#?]/.test(s)||!/^https?:\/\/|^\//i.test(s))return '';
   try{
     const u=new URL(s,'https://sectoron.net/');
     if(u.username||u.password||u.port)return '';
     const own=/^(www\.)?sectoron\.net$/.test(u.hostname);
     if(local&&!own)return '';
     if(own){u.hostname='sectoron.net';u.protocol='https:'}
     if(u.protocol!=='https:')return '';
     return u.href;
   }catch{return ''}
 }
 function path(s){
   const clean=url(s,true);if(!clean)return '';
   const u=new URL(clean);
   if(u.searchParams.has('p')&&/^\d+$/.test(u.searchParams.get('p')))return '?p='+u.searchParams.get('p');
   return u.pathname.replace(/\/+$/,'').toLowerCase();
 }
 function yt(href){
   const clean=url(href);if(!clean)return '';
   const u=new URL(clean);
   const v=/^(www\.)?youtu\.be$/.test(u.hostname)?u.pathname.split('/')[1]:
     /^(www\.|m\.)?youtube(-nocookie)?\.com$/.test(u.hostname)?u.searchParams.get('v')||u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1]:'';
   return /^[a-zA-Z0-9_-]{11}$/.test(v)?v:'';
 }
 const picture=s=>{const u=url(s,true);return /\.(jpe?g|webp|png|avif|gif)(\?|$)/i.test(u)?u:''};
 const video=s=>yt(s)?'https://www.youtube.com/watch?v='+yt(s):/\.(mp4|m4v|webm)(\?|$)/i.test(url(s,true))?url(s,true):'';
 const vkey=s=>yt(s)||path(s);
 const uniq=ar=>[...new Set(ar.filter(Boolean))];
 function meta(p){
   const names={'229':'000660','303':'005930','297':'6857','359':'8035','56':'サイバーセキュリティ','57':'ネットワークセキュリティ','47':'先端パッケージング','45':'半導体製造装置','260':'投資の習慣','66':'長期供給契約'};
   const terms=pre=>uniq((p.class_list||[]).filter(t=>t.startsWith(pre)).map(t=>t.slice(pre.length).toLowerCase()));
   return {tags:terms('tag-').map(t=>names[t]||t),categories:terms('category-'),image:picture(p.yoast_head_json?.og_image?.[0]?.url||p.jetpack_featured_media_url||p._embedded?.['wp:featuredmedia']?.[0]?.source_url)};
 }
 function extract(p){
   if(!p||p.status!=='publish'||p.content?.protected||!url(p.link,true))return;
   const template=document.createElement('template');template.innerHTML=p.content?.rendered??p.content??'';
   const f=template.content;
   f.querySelectorAll('script,style,object,svg,template,noscript,nav,form,button,input,canvas,[hidden],[aria-hidden=true],.sectoron-stock-chart,.wp-block-query,.wp-block-social-links,.ad-slot,.ez-toc-container,.sharedaddy,.entry-footer,.post-navigation').forEach(x=>x.remove());
   const cards=[],refs=[],clips=[],blocks=[],names={},pics={},labels={};
   const imageOf=e=>picture(e?.getAttribute('data-src')||e?.getAttribute('src'));
   const poster=e=>picture(e?.getAttribute('poster'));
   for(const a of f.querySelectorAll('a[href]')){
     const u=url(a.getAttribute('href'),true),pathTo=path(u);
     if(!pathTo||pathTo===path(p.link)||!/^\/[^/.]+$|^\?p=\d+$/.test(pathTo)||/^\/(terms-of-service|privacy-policy|newsletter-signup|about|contact|learn|ai-infrastructure-guide)$/.test(pathTo))continue;
     const card=a.closest('.sectoron-related-card,[class*="related-card"],.wp-block-latest-posts,.blog-card,.wp-block-embed');
     const name=text(a.textContent);
     if(card)cards.push(u);else refs.push(u);
     if(!names[u]||name.length>names[u].length)names[u]=name.slice(0,120);
     if(card){
       const im=imageOf(card.querySelector('img'));if(im)pics[u]=im;
       if(card.classList.contains('sectoron-followup-card'))labels[u]='続報カード';
       else if(card.classList.contains('sectoron-original-card'))labels[u]='元記事カード';
     }
   }
   f.querySelectorAll('.sectoron-related-card,.wp-block-buttons,.wp-block-post-navigation-link,.toc').forEach(e=>e.remove());
   const imgs=[];
   function media(e){
     let src=video(e.getAttribute('src')||e.getAttribute('data-src')||e.getAttribute('href')||e.querySelector('source')?.getAttribute('src')||text(e.textContent));
     if(!src)return false;
     if(!clips.includes(src)){
       clips.push(src);const cap=text(e.closest('figure')?.querySelector('figcaption')?.textContent||e.getAttribute('title')||e.getAttribute('aria-label')||e.closest('.wp-block-embed')?.querySelector('figcaption')?.textContent);
       names[src]=cap||'';
       if(poster(e))pics[src]=poster(e);
       blocks.push({k:'clip',src});
     }return true
   }
   const skip=/^(?:©|転載禁止|目次へ戻る|この記事の目次|\[sectoron[^\]]*\]$)/;
   function walk(e){
     if(e.nodeType!==1&&e!==f)return;
     let tag=e.tagName;
     if(tag==='IMG'){const src=imageOf(e);if(src&&!imgs.includes(src)){imgs.push(src);blocks.push({k:'image',src,alt:text(e.alt)})}return}
     if(['VIDEO','IFRAME','LITE-YOUTUBE','EMBED'].includes(tag)){media(e);return}
     if(tag==='A'&&media(e))return;
     if(tag==='TABLE'){
       const rows=[...e.rows].map(r=>[...r.cells].map(c=>({s:text(c.textContent),head:c.tagName==='TH',w:Math.min(32,c.colSpan||1),h:Math.min(100,c.rowSpan||1)})));
       if(rows.length)blocks.push({k:'table',rows,title:text(e.caption?.textContent)});return
     }
     if(e.classList?.contains('wp-block-embed__wrapper')&&!e.querySelector('iframe')&&media(e))return;
     let buf=[];
     function flush(){
       let s=text(buf.map(i=>i.s).join(''));const nodes=buf;buf=[];
       if(!s||skip.test(s))return;
       if(video(s)){media(e);return}
       if(blocks.at(-1)?.s===s)return;
       const k=/^H[1-6]$/.test(tag)?'heading':tag==='FIGCAPTION'?'caption':tag==='LI'?'li':tag==='BLOCKQUOTE'?'quote':'p';
       blocks.push({k,s,...(nodes.some(v=>v.href||v.bold)?{nodes}: {})})
     }
     function visit(n,bold=false,href=''){
       if(n.nodeType===3){if(n.data)buf.push({s:n.data.replace(/\s+/g,' '),...(bold?{bold:true}:{}),...(href?{href}:{})});return}
       if(n.nodeType!==1)return;
       if(n.tagName==='BR'){buf.push({s:' '});return}
       if(/^(P|DIV|SECTION|FIGURE|FIGCAPTION|H[1-6]|VIDEO|IFRAME|IMG|EMBED|TABLE|LI|UL|OL|BLOCKQUOTE|DETAILS|SUMMARY|DL|DT|DD|ARTICLE|HR|ASIDE|AUDIO|PRE)$/.test(n.tagName)||n.tagName==='A'&&video(n.getAttribute('href'))){
         flush();walk(n);return
       }
       for(const c of n.childNodes)visit(c,bold||n.tagName==='B'||n.tagName==='STRONG',n.tagName==='A'?url(n.getAttribute('href')):href);
     }
     for(const c of e.childNodes)visit(c);flush()
   }
   walk(f);
   const m=meta(p);
   return {...m,modified:p.modified?.replace(' ','T').slice(0,19),links:uniq(cards),refs:uniq(refs).filter(x=>!cards.includes(x)),videos:clips,names,pics,labels,blocks,image:m.image||imgs[0]||'',lead:blocks.find(b=>b.k==='p'&&b.s.length>37)?.s?.slice(0,220)||''}
 }
 // Reuse parsed keys when redrawing or moving to another article.
 const memo=fn=>{
   const values=new Map();
   return s=>{
     if(values.has(s))return values.get(s);
     const out=fn(s);
     if(typeof s==='string'&&s.length<1500){
       if(values.size>=3000)values.delete(values.keys().next().value);
       values.set(s,out)
     }
     return out
   }
 };
 return {url,yt:memo(yt),path:memo(path),video:memo(video),vkey:memo(vkey),picture:memo(picture),meta,extract}
})();
