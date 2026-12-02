// 개략공사비 매뉴얼 화면 캡처 — usage: node capture_cc.js <repoDir> <outDir>
// 규격: 1440×900 · DSF 1.25 · serviceWorkers block · _marks.json · _example.json(앱 계산 결과) — 53 capture_sa.js 와 같은 방식
// 이용 잠금: 잠금 화면 그림(s00)만 잠긴 채로 찍고, 나머지는 index.html 안의 해시(LK54_H)를 저장소에 넣어 연 상태로 찍는다(비밀번호 원문은 쓰지 않음).
// 예제 값은 손으로 옮기지 않는다 — 계산 뒤 compute() 결과와 화면 표시값을 읽어 _example.json 에 기록한다.
const {chromium}=require(process.env.MM_PW||'playwright');const fs=require('fs');const path=require('path');const {setup,server}=require('./serve');
const repo=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]);fs.mkdirSync(out,{recursive:true});
const VW=+(process.env.MM_VW||1440),VH=+(process.env.MM_VH||900),DSF=+(process.env.MM_DSF||1.25),PORT=+(process.env.MM_PORT||8904);
const IDX=fs.readFileSync(path.join(repo,'index.html'),'utf8');const GATE=(IDX.match(/LK54_H\s*=\s*['"]([0-9a-f]{64})['"]/)||[])[1];if(!GATE)throw new Error('LK54_H 해시를 찾지 못함');
const FREEZE=open=>`(()=>{const T=new Date(2026,11,2,10,0,0).getTime();const D=Date;class F extends D{constructor(...a){if(a.length)super(...a);else super(T);}static now(){return T;}}window.Date=F;window.alert=()=>{};window.confirm=()=>true;try{localStorage.clear();localStorage.setItem('pwa-dismissed','1');${open?`localStorage.setItem('MANMIN_COST54_GATE','${GATE}');`:''}}catch(e){}})()`;
const HIDE='#mm-toast,.toast,#pwa-banner,#ios-guide-modal,#pwa-install-bar,.pwa-install-banner{display:none!important}header.app-header.mm-hdr,.mm-hdr{position:static!important}';
const HELP=`window.__vis=e=>e&&e.getClientRects().length>0;
window.__find=sel=>{if(sel.startsWith('nth:')){const [q,i]=sel.slice(4).split('|');return [...document.querySelectorAll(q)].filter(__vis)[+i]||null;}
 for(const s of sel.split(',')){const e=[...document.querySelectorAll(s)].find(__vis);if(e)return e;}return null;};
window.__set=(o)=>{switchTab('input');const g=id=>document.getElementById(id);const s=(k,v)=>{const e=g(k);if(e.type==='checkbox')e.checked=v;else e.value=v;};
 s('type',o.type);onType();s('area',o.area);s('str',o.str??'-1');s('flA',o.flA??'');s('flB',o.flB??'');s('sido',o.sido??'-1');s('kind',o.kind||'new');
 s('baseYm',o.base||'202609');s('orderYm',o.order||'');s('esc',o.esc||'0');s('win','auto');s('sameStr',false);s('sameSido',false);s('incExt',false);
 s('projectName','○○군 행정복지센터 신축공사(예시)');s('client','○○군');s('siteLoc','전북 ○○군');s('author','김만민');
 document.querySelectorAll('#sepBox input[type=checkbox]').forEach((c,i)=>c.checked=[0,1,2,3].includes(i));recalc();window.scrollTo(0,0);};
window.__ex=()=>{const R=compute();const t=id=>{const x=document.getElementById(id);return x?x.innerText.replace(/\\s+/g,' ').trim():'';};
 return {P:{type:R.P.type,area:R.P.area,str:R.P.str,kind:R.P.kind,base:R.P.base,order:R.P.order,esc:R.P.esc},n:R.n,pool:R.pool.length,win:R.win,filt:R.filt,fb:!!R.fb,weak:!!R.weak,extrap:!!R.extrap,
  q:R.q,app:R.app,cost:R.cost||null,g:R.g,mon:R.mon,baseIdx:R.baseIdx,prov:!!R.prov,disc:R.disc,notes:R.notes,
  seoul:R.seoul?{cat:R.seoul.cat.nm,row:R.seoul.row,v:R.seoul.v,conv:R.seoul.conv}:null,sim:R.sim.slice(0,3).map(c=>c[2]),
  ui:{banner:t('banner-total'),bannerSub:t('banner-sub'),ppm:t('bigPpm'),ppmS:t('bigPpmS'),cost:t('bigCost'),costS:t('bigCostS'),range:t('rangeBody'),sample:t('sampleBox'),nBadge:t('nBadge'),
   note:t('resNote'),seoul:t('seoulBox'),baseIdx:t('baseIdx'),save:t('saveStat'),sb:['sb-type','sb-area','sb-ppm','sb-cost','sb-n'].map(t)}};};`;
const C=i=>'nth:#tab-input .card|'+i;
const S1={type:'일반청사',area:'3000',str:'0',flA:'4',flB:'1',sido:'12'};
const SHOTS=[
 {id:'s01_overview',pre:`__set(${JSON.stringify(S1)})`,wait:1200,clip:'viewport',m:[['.tab-bar-inner','작업 탭 · 📘 매뉴얼'],['.sum-bar','요약 띠 — 용도 · 연면적 · ㎡당 · 개략공사비 · 표본'],['.law-strip','예산 편성 참고용 안내'],['.total-banner','개략공사비(중앙값) · 범위'],[C(0),'① 사업 조건'],[C(1),'② 기준 시점 · 물가']]},
 {id:'s02_tabs',clip:'header.app-header',m:[['nth:.tab-bar-inner .tb|0','조건 입력 · 산정'],['nth:.tab-bar-inner .tb|1','개략공사비 검토서'],['nth:.tab-bar-inner .tb|2','기준표 · 자료'],['.tb-manual','📘 매뉴얼']]},
 {id:'s03_cond',clip:C(0),m:[['#type','용도 (조달청 공사유형 · 괄호 = 실적 건수)'],['#area','연면적(㎡)'],['#str','구조(유사 사례 · 선택)'],['#flA','지상 · 지하 층수(선택)'],['#sido','시 · 도(선택)'],['#kind','공사 구분 — 신축 · 증축(수평 · 수직)'],['#kindHint','증축 비율 근거 · 주의']]},
 {id:'s04_base',clip:C(1),m:[['#baseYm','기준 시점(건설공사비지수 연월)'],['#baseIdx','기준 시점 지수'],['#orderYm','발주 예정 연월(선택)'],['#esc','연 상승률 %(선택)']]},
 {id:'s05_sample',clip:C(2),m:[['#nBadge','표본 건수 · 참고 약함 표시'],['#win','규모 범위 — 자동 · 1/2~2배 · 1/3~3배 · 전체'],['#sameStr','같은 구조만'],['#sameSido','같은 시 · 도만'],['#incExt','증축 · 증개축 사례 포함'],['#sampleBox','표본을 고른 결과']]},
 {id:'s06_project',clip:C(3),m:[['#projectName','사업명'],['#client','발주기관(건축주)'],['#siteLoc','위치'],['#author','작성자'],['#reportDate','작성일'],['#saveStat','자동 저장 시각']]},
 {id:'s07_result',clip:C(4),m:[['#baseBadge','기준 시점'],['#bigPpm','적용 ㎡당 공사비(중앙)'],['#bigCost','개략공사비(중앙) · 범위'],['#rangeBody','하한 25 % · 중앙 50 % · 상한 75 %'],['#distBox','표본 분포'],['#resNote','유의 · 경고']]},
 {id:'s08_disc',clip:C(5),m:[['#discBody','공종 7종 비율 · 금액']]},
 {id:'s09_seoul',clip:C(6),m:[['#seoulCat','서울시 시설 구분(자동 제안 · 바꿀 수 있음)'],['#seoulBox','규모 구간 단가 · 기준 시점 환산 · 조달청 대비 %']]},
 {id:'s10_case',clip:C(7),m:[['#caseBox','연면적이 가까운 사례 10건 · 환산 ㎡당']]},
 {id:'s11_sep',clip:C(8),m:[['#sepBox','설계비 · 감리비 · 부담금 등 — 고르면 A4에 표시']]},
 {id:'s12_weak',pre:"__set({type:'노유자시설',area:'800'})",wait:1000,clip:C(4),m:[['#bigPpm','㎡당 · 금액은 그대로 산정'],['#resNote','유형 전체 사용 · 외삽 경고(참고 약함)']]},
 {id:'s12b_weaksample',clip:C(2),m:[['#nBadge','55건 · 참고 약함'],['#sampleBox','비슷한 규모 9건 → 유형 전체 55건']]},
 {id:'s13_order',pre:`__set(${JSON.stringify(Object.assign({},S1,{order:'2028-03',esc:'3'}))})`,wait:1000,clip:C(1),m:[['#orderYm','발주 예정 2028-03'],['#esc','연 3 %'],['#escHint','개월 수 · 상승 계수']]},
 {id:'s14_a4',pre:`__set(${JSON.stringify(S1)});switchTab('result');renderResult();scrollTo(0,0)`,wait:1600,clip:'viewport',m:[['.mm-btn-print','인쇄 / PDF'],['.mm-btn-jpg','JPG 저장'],['button[onclick="downloadCSV()"]','표본 CSV'],['#a4Page','A4 개략공사비 검토서']]},
 {id:'s15_a4page',clip:'#a4Page',crop:3000,m:[['#r-type','▣1 산정 조건'],['#r-range','▣2 개략공사비'],['#r-disc','▣3 공종별 배분'],['#r-seoul','▣4 서울시 대조'],['#r-case','▣5 유사 사례'],['#r-sep','▣6 별도 계상'],['#r-notes','유의사항'],['#r-law','적용 기준 및 자료']]},
 {id:'s16_reference',pre:"switchTab('reference');scrollTo(0,0)",wait:900,clip:'#tab-reference',crop:1600,m:[['#refN','내장 실적 건수'],['#refType','공사유형별 환산 ㎡당 공사비'],['#refIdx','지수 연평균 · 연도별 중앙값']]},
 {id:'s17_seoultbl',pre:"(()=>{const e=document.getElementById('refSeoul');window.scrollTo(0,e.getBoundingClientRect().top+scrollY-60);})()",wait:600,clip:'#refSeoul',crop:1200,m:[]},
 {id:'s18_modal',pre:"switchTab('input');openModal()",wait:700,fixed:true,clip:'.fml-box',m:[['nth:.fml-itab|0','이용방법'],['nth:.fml-itab|1','산정 방식'],['nth:.fml-itab|2','자료 · 주의']]},
 {id:'s19_modal_calc',pre:"switchSec(document.querySelectorAll('.fml-itab')[1])",wait:600,fixed:true,clip:'.fml-box',post:"closeModal()",m:[]},
];
(async()=>{
 const s=await server(repo,PORT);const b=await chromium.launch({args:['--lang=ko-KR']});
 const ex={};const meta={};const errs=[];
 // s00 잠금 화면 — 잠긴 상태
 {const lc=await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:DSF,serviceWorkers:'block',locale:'ko-KR'});await setup(lc);
  const lp=await lc.newPage();await lp.addInitScript(FREEZE(false));lp.on('pageerror',e=>errs.push('lock '+e.message));
  await lp.goto(`http://127.0.0.1:${PORT}/index.html`);await lp.waitForTimeout(2000);await lp.addStyleTag({content:HIDE});
  const r=await lp.evaluate(()=>{const g=id=>document.getElementById(id).getBoundingClientRect();const box=document.querySelector('.lk54-box').getBoundingClientRect();
    const P=24,c={x:box.left-P,y:box.top-P,w:box.width+2*P,h:box.height+2*P};const mk=(n,l,e)=>({n,label:l,x:+((e.left-c.x)/c.w*100).toFixed(2),y:+((e.top-c.y)/c.h*100).toFixed(2),w:+(e.width/c.w*100).toFixed(2),h:+(e.height/c.h*100).toFixed(2)});
    return {c,marks:[mk(1,'비밀번호 입력',g('lk54Pw')),mk(2,'이 기기에서 기억(끄면 이번 창만)',g('lk54Rm').parentElement?document.querySelector('.lk54-rm').getBoundingClientRect():g('lk54Rm')),mk(3,'열기',document.querySelector('.lk54-btn').getBoundingClientRect())],locked:!document.documentElement.classList.contains('lk54-ok')};});
  ex.lock={locked:r.locked};await lp.screenshot({path:path.join(out,'s00_lock.png'),clip:{x:r.c.x,y:r.c.y,width:r.c.w,height:r.c.h}});
  meta['s00_lock']={w:Math.round(r.c.w),h:Math.round(r.c.h),marks:r.marks};await lc.close();}
 const ctx=await b.newContext({viewport:{width:VW,height:VH},deviceScaleFactor:DSF,serviceWorkers:'block',locale:'ko-KR'});await setup(ctx);
 const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(FREEZE(true));
 await pg.goto(`http://127.0.0.1:${PORT}/index.html`);await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(2500);
 await pg.addStyleTag({content:HIDE});await pg.evaluate(HELP);
 ex.open=await pg.evaluate(()=>document.documentElement.classList.contains('lk54-ok'));
 for(const S of SHOTS){
  if(S.pre){try{await pg.evaluate(S.pre);}catch(e){errs.push(S.id+' pre '+e.message);}}
  await pg.waitForTimeout(S.wait||700);
  if(S.clip!=='viewport'&&!S.fixed){await pg.evaluate(([c,u])=>{const e=__find(c),e2=u&&__find(u);const t=Math.min(e?e.getBoundingClientRect().top:1e9,e2?e2.getBoundingClientRect().top:1e9);if(t<1e9)window.scrollTo(0,t+scrollY-40);},[S.clip,S.union||null]);await pg.waitForTimeout(500);}
  await pg.evaluate(v=>{const f=document.getElementById('fab-group');if(f)f.style.visibility=v?'':'hidden';},S.clip==='viewport');
  if(S.id==='s01_overview'){ex.A=await pg.evaluate('__ex()');ex.save=await pg.evaluate(()=>{try{const o=JSON.parse(localStorage.getItem('MANMIN_PROJECT_V1')||'null');return o&&{keys:Object.keys(o),tool:o.tool||o._tool||null};}catch(e){return 'err';}});}
  if(S.id==='s12_weak')ex.W=await pg.evaluate('__ex()');
  if(S.id==='s13_order')ex.O=await pg.evaluate('__ex()');
  if(S.id==='s15_a4page')ex.A_a4=await pg.evaluate(()=>document.getElementById('a4Page').innerText.replace(/\s+/g,' '));
  if(S.id==='s16_reference')ex.ref={n:await pg.evaluate(()=>document.getElementById('refN').innerText),ym:await pg.evaluate(()=>document.getElementById('refYm').innerText),idx:await pg.evaluate(()=>document.getElementById('refIdxR').innerText)};
  const info=await pg.evaluate(({S,VW,VH})=>{
   const abs=e=>{const r=e.getBoundingClientRect();return {x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height};};
   let clip;
   if(S.clip==='viewport'){clip={x:0,y:scrollY,width:VW,height:VH};}
   else{const el=__find(S.clip);if(!el)return {err:'clip '+S.clip};const a=S.fixed?(r=>({x:r.left,y:r.top,w:r.width,h:r.height}))(el.getBoundingClientRect()):abs(el);clip={x:a.x,y:a.y,width:a.w,height:a.h};
     if(S.union){const e2=__find(S.union);if(e2){const a2=abs(e2);const x0=Math.min(clip.x,a2.x),y0=Math.min(clip.y,a2.y),x1=Math.max(clip.x+clip.width,a2.x+a2.w),y1=Math.max(clip.y+clip.height,a2.y+a2.h);clip={x:x0,y:y0,width:x1-x0,height:y1-y0};}}
     const P=12;clip={x:Math.max(0,clip.x-P),y:Math.max(0,clip.y-P),width:clip.width+2*P,height:clip.height+2*P};
     if(S.crop&&clip.height>S.crop)clip.height=S.crop;}
   const marks=[];(S.m||[]).forEach(([sel,label],i)=>{const e=__find(sel);if(!e){marks.push({n:i+1,label,miss:sel});return;}const r=e.getBoundingClientRect();const a=S.fixed?{x:r.left,y:r.top,w:r.width,h:r.height}:abs(e);
     marks.push({n:i+1,label,x:+((a.x-clip.x)/clip.width*100).toFixed(2),y:+((a.y-clip.y)/clip.height*100).toFixed(2),w:+(Math.min(a.w,clip.x+clip.width-a.x)/clip.width*100).toFixed(2),h:+(Math.min(a.h,clip.y+clip.height-a.y)/clip.height*100).toFixed(2)});});
   return {clip,marks};},{S,VW,VH});
  if(info.err){errs.push(S.id+' '+info.err);continue;}
  const c=info.clip;const cl={x:Math.max(0,c.x),y:Math.max(0,c.y),width:Math.min(c.width,VW-Math.max(0,c.x)),height:c.height};
  if(S.clip==='viewport'){await pg.screenshot({path:path.join(out,S.id+'.png'),clip:{x:0,y:0,width:VW,height:VH}});}
  else if(S.fixed){await pg.screenshot({path:path.join(out,S.id+'.png'),clip:{x:Math.max(0,c.x),y:Math.max(0,c.y),width:Math.min(c.width,VW),height:Math.min(c.height,VH-Math.max(0,c.y))}});}
  else{try{await pg.screenshot({path:path.join(out,S.id+'.png'),clip:cl,fullPage:true});}catch(e){errs.push(S.id+' shot '+JSON.stringify(cl));continue;}}
  meta[S.id]={w:Math.round(cl.width),h:Math.round(Math.min(cl.height,S.fixed?VH:1e9)),marks:info.marks};
  if(S.post){try{await pg.evaluate(S.post);}catch(e){errs.push(S.id+' post '+e.message);}await pg.waitForTimeout(400);}
 }
 const mctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,serviceWorkers:'block',isMobile:true,hasTouch:true,locale:'ko-KR'});await setup(mctx);
 const mp=await mctx.newPage();await mp.addInitScript(FREEZE(true));mp.on('pageerror',e=>errs.push('mobile '+e.message));
 await mp.goto(`http://127.0.0.1:${PORT}/index.html`);await mp.waitForTimeout(2500);
 await mp.addStyleTag({content:HIDE});await mp.evaluate(HELP);await mp.evaluate(`__set(${JSON.stringify(S1)})`);await mp.waitForTimeout(1000);
 await mp.screenshot({path:path.join(out,'s20_mobile_input.png')});meta['s20_mobile_input']={w:390,h:844,marks:[]};
 await mp.evaluate(()=>{const e=document.querySelectorAll('#tab-input .card')[4];window.scrollTo(0,e.getBoundingClientRect().top+scrollY-12);});await mp.waitForTimeout(800);
 await mp.screenshot({path:path.join(out,'s21_mobile_result.png')});meta['s21_mobile_result']={w:390,h:844,marks:[]};
 await mp.evaluate(()=>{switchTab('result');renderResult();window.scrollTo(0,0);});await mp.waitForTimeout(1500);
 await mp.screenshot({path:path.join(out,'s22_mobile_a4.png')});meta['s22_mobile_a4']={w:390,h:844,marks:[]};
 ex.mobile=await mp.evaluate(()=>({page:document.documentElement.scrollWidth,vw:innerWidth}));
 fs.writeFileSync(path.join(out,'_marks.json'),JSON.stringify(meta,null,1));fs.writeFileSync(path.join(out,'_example.json'),JSON.stringify(ex,null,1));
 const miss=[];Object.entries(meta).forEach(([k,v])=>v.marks.forEach(m=>{if(m.miss)miss.push(k+':'+m.miss);else if(m.x<0||m.y<0||m.x+m.w>100.5||m.y+m.h>100.5||m.w<=0||m.h<=0)miss.push(k+':OUT '+m.label+' '+m.x+','+m.y+','+m.w+','+m.h);}));
 console.log(JSON.stringify({lock:ex.lock,open:ex.open,A:{n:ex.A.n,app:ex.A.app,cost:ex.A.cost},W:{n:ex.W.n,weak:ex.W.weak,extrap:ex.W.extrap},O:{g:ex.O.g,mon:ex.O.mon},mobile:ex.mobile,sizes:Object.fromEntries(Object.entries(meta).map(([k,v])=>[k,v.w+'x'+v.h])),miss,errs:errs.slice(0,15)},null,1));
 await b.close();s.close();
})();
