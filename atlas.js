window.ARCHIVE_ANCHORS=["ab-whole-run-comparison","analysis-time-track","archive-anchor-expanded-trend-clearance","archive-original-crop-locator","archive-original-crop-organize","audit-open-summary-weight","audited-selection-markers","c-evidence-keyboard-return","c-inline-link","c-inline-patch","c-inline-proof","c-status-reading","calibration-and-trend-label-clearance","calibration-editorial-plate","calibration-shared-time-mount","calibration-shared-time-plate","case-evidence-editorial","chapter03-04-evidence-story","chapter03-calibration-plot-reading","chapter03-reading-evidence","checkpoint-c","checkpoint-c-cta","checkpoint-c-state-header","checkpoint-data","checkpoint-eta-a","checkpoint-eta-b","checkpoint-eta-c","checkpoint-final-reference","checkpoint-full-results","checkpoint-heading","checkpoint-image-a","checkpoint-image-b","checkpoint-image-c","checkpoint-link","checkpoint-logic","checkpoint-observation","codex-lab-plate-motion","desktop-calibration-wave-encoding","desktop-disclosure-cues","desktop-evidence-action-alignment","desktop-fit-explanation","desktop-graphite-reading-chrome","desktop-method-disclosure-alignment","desktop-method-reading-route","desktop-quiet-stop-selector","desktop-transfer-exhibit-first-paint","edge-case","edge-case-note","edge-current-gap","edge-current-gap-callout","edge-data","edge-error","edge-inspect","edge-legend","edge-legend-mobile","edge-lens-home","edge-line-guide","edge-local","edge-local-canvas","edge-local-control","edge-local-missing","edge-local-panel","edge-materials","edge-play","edge-plot","edge-plot-core","edge-plot-desktop","edge-plot-mobile","edge-readout","edge-shared-time","edge-source-context","edge-source-locator","edge-source-locator-note","edge-source-locator-proof","edge-time","edge-time-controls","edge-time-desktop","edge-time-mobile","edge-times","edge-video","edge-whole","edge-window-label","edge-window-options","edge-zoom","editorial-evidence-merge","editorial-reader-path","evidence-bands-stage","evidence-caption-grouping","evidence-chart","evidence-clock","evidence-controls","evidence-data","evidence-gap-count","evidence-led-sequence","evidence-led-sequence-mount","evidence-on","evidence-overlay","evidence-plate-first-controls","evidence-plate-first-controls-mount","evidence-play","evidence-player","evidence-preset","evidence-reading-key","evidence-reading-pass","evidence-reading-rhythm","evidence-series","evidence-sync-selected","evidence-time","evidence-video","evidence-zero-caption","evidence-zero-tick","exp-head","expanded-trend-reading-notes","experiment","film-caption-text","film-note","first-figure","five-stop-editorial-layout","five-stop-editorial-order","focus-control-layout","hero-dot-a","hero-dot-b","hero-edge","hero-stem-a","hero-stem-b","holdout-pairs-layout","isolated-next-js","lab-scene-title","legacy-active-csv","legacy-aligned-entry","legacy-camera-active","legacy-camera-options","legacy-caption-affordance","legacy-compact-heading","legacy-compact-reading","legacy-diagnostic","legacy-evidence-in-view","legacy-flow-domain","legacy-flow-ruler","legacy-index","legacy-keyframe-context","legacy-presented-clock","legacy-retreat-reveal","legacy-sampled-time","legacy-selected-value","legacy-source-reading-band","legacy-spectrum-band-legend","legacy-trace-time-axis","liquid-atlas-mount","liquid-check","liquid-heading","main","matched-checkpoints","method","method-annotated-labels","method-check-a","method-check-b","method-check-c","method-check-out","method-check-title","method-continuity","method-head","method-jaw-label","method-liquid-label","method-specimen","narrative-01-02-exhibit","narrative-01-02-exhibit-style","narrative-matched-opening","narrative-matched-opening-style","narrative-single-evidence-plate","narrative-single-evidence-plate-mount","narrative-zero-step-trend","narrative-zero-step-trend-mount","narrow-evidence-readability","narrow-legacy-plate","narrow-legacy-plate-mount","old-chain-shared-time-scaffold","opening-definition-and-source-list","pair-context","pair-frame-proof","pair-frame-status","paired","paired-clock","paired-detail-a","paired-detail-b","paired-play","paired-reset","paired-seal-audit","paired-seal-audit-layout","paired-seal-audit-link","paired-section-rhythm-and-navigation","paired-slot","paired-still-a","paired-still-b","paired-still-occluded","paired-supplement","paired-supplement-caption","paired-supplement-notes","paired-supplement-source-note","paired-supplement-technical-notes","paired-supplement-title","paired-time","paired-trend-aligned-headers","paired-video","plate-repro-sources","plot-0","plot-1","plot-2","plot-3","plot-4","plot-5","proof-keyboard-return","reading-dot-a","reading-dot-b","reading-explainer","reading-explainer-chart-title","reading-explainer-title","reading-stem-a","reading-stem-b","repro-edge-title","repro-guide-title","repro-head","repro-pair-title","reproduce","research-source-index","result","result-head","reward-default-path","reward-reading","rhythm-context-lane","rhythm-legacy-case","rhythm-legacy-context","rhythm-legacy-judgment","rhythm-method-caption","rhythm-method-current","rhythm-method-proof","route-state","same-frame-occlusion","same-frame-occlusion-mount","same-place-occlusion-mount","same-place-occlusion-proof","series-boundary","showcase","showcase-detail","showcase-detail-data","showcase-detail-toggle","showcase-motion","showcase-play","showcase-scrub","showcase-still","showcase-time","single-comparison-plate","single-wave-plate","source-proof-footer","source-slot","story-direct-nav","story-lead","story-plate-entry","technical-archive","technical-archive-title","technical-menu","technical-menu-items","technical-scene","technical-scene-slot","top","trace-exact-note","trace-originals","trend-c-caption","trend-c-source","trend-disclosure-in-view","trend-reading-bridge","visible-instant-legacy-verdict","wave-cursor","wave-cursor-label","wave-desc","wave-overlay","wave-path-a","wave-path-b","wave-stacked","wave-stacked-cursor-clip","wave-title","wide-evidence-spread-proof","widescreen-evidence-margin","work-c-missing-state","work-diagram-desc","work-diagram-title","work-fit-a","work-fit-b","work-frame-meta","work-liquid-ink","work-mechanism","work-vial-inner","work-vial-wall"];
(() => {
  "use strict";
  const $=id=>document.getElementById(id), all=(q)=>[...document.querySelectorAll(q)];
  const root=document.documentElement, legacy=root.dataset.reference||"reference.html", repro=root.dataset.reproRoot||"repro/";
  const chapters=new Set(["top","main","water-demo","compare","run","limits","calibrate","verdict","materials"]);
  function archived(hash){
    const id=hash.slice(1);
    if(/^[\w:-]+$/.test(id) && !$(id) && window.ARCHIVE_ANCHORS.includes(id)){
      location.replace(legacy+"#"+id);return true;
    }return false;
  }
  if(archived(location.hash))return;
  const mp=$("intro-video"), bt=$("intro-toggle"), stage=$("top"), status=$("intro-status"), copy=stage.querySelector(".cover-copy");
  const bar=stage.querySelector(".cover-control");const barSize=()=>stage.style.setProperty("--control-h",bar.getBoundingClientRect().height+"px");barSize();if(window.ResizeObserver)new ResizeObserver(barSize).observe(bar);
  const playing=on=>{barSize();stage.classList.toggle("is-playing",on);bt.querySelector(".play-icon").textContent=on?"Ⅱ":"▶";bt.querySelector(".play-label").textContent=on?"暂停演示":mp.ended?"重播演示":"播放演示";bt.setAttribute("aria-pressed",String(on));copy.inert=on};
  bt.addEventListener("click",()=>{if(!mp.paused&&!mp.ended){mp.pause();return}if(mp.ended)mp.currentTime=0;mp.play().catch(()=>{status.textContent="演示未能播放。详细图录中仍可查看原始场景。";playing(false)})});mp.addEventListener("play",()=>playing(true));for(const name of ["pause","ended"])mp.addEventListener(name,()=>playing(false));
  const db=window.MEASURES;if(!db)return;
  const asset=p=>window.ATLAS_FILES?.[p]||p;
  // Normal routes open the original file. Embedded previews open the identical bytes
  // in another tab, keeping the document that owns the Blob URL available.
  const objectURLs=new Map();
  function setSourceLink(link,p){
    const v=asset(p);
    if(v.startsWith("data:")){
      if(!objectURLs.has(p)){
        const comma=v.indexOf(","),type=v.slice(5,comma).split(";")[0];
        objectURLs.set(p,URL.createObjectURL(new Blob([Uint8Array.from(atob(v.slice(comma+1)),c=>c.charCodeAt(0))],{type})));
      }
      link.href=objectURLs.get(p);link.target="_blank";link.rel="noopener";
    }else{link.href=v;}
  }
  const groups={short:["A · 短加减速","0.12 s"],long:["B · 长加减速","0.80 s"],"short-obscured":["C · 短加减速＋遮挡","0.12 s"]};
  const setup=$("frame-setup"), pairSetup={
    95:setup.textContent,
    269:"C 取自 A 的同一段视频，只在第 251 至 304 帧加入数字遮挡。两幅截图来自同一时刻，液面运动没有改变。",
    599:"第 599 帧是末帧。C 的遮挡已经结束，此时可与同一时刻的 A 组画面对照。"
  };
  const notes={95:"第 95 帧（0.792 秒）：A 组的边缘读数比 B 组更偏离零位。",269:"第 269 帧（2.242 秒）：A 的液面边缘仍可读，C 的液面边缘被遮挡。",599:"第 599 帧（4.992 秒）：A、C 的读数都接近零位。末帧恢复可读不改变此前的缺测。"};
  const slider=$("trace-slider"),gline=$("trace-guide"),xAt=n=>51+1093*n/600,yAt=v=>107-87*v/6, calPlayer=()=>$("cal-video");
  const initial={frame:95,mode:"detail",cal:0,trace:95};
  const validStop=new Set(db.stops.map(String));
  const readNumber=(r,min,max,alt)=>r!==null&&/^\d{1,3}$/.test(r)&&Number(r)>=min&&Number(r)<=max?Number(r):alt;
  const digest=(n)=>Math.abs(n)<.0005?"≈ 0":n.toFixed(3).replace("-","−");
  function route(){
    const [anchor="",args=""]=location.hash.slice(1).split("!",2), qs=new URLSearchParams(args);
    const frame=validStop.has(qs.get("f"))?Number(qs.get("f")):95;
    return {anchor:chapters.has(anchor)?anchor:"",annotated:!!args,state:{frame,mode:qs.get("m")==="full"?"frame":"detail",cal:readNumber(qs.get("c"),1,6,1)-1,trace:readNumber(qs.get("r"),0,599,frame)}};
  }
  let state={...initial}, seen="";
  function hashFor(anchor,s){
    const fields=new URLSearchParams();if(s.frame!==95)fields.set("f",s.frame);if(s.mode!=="detail")fields.set("m","full");if(s.cal!==0)fields.set("c",s.cal+1);if(s.trace!==s.frame)fields.set("r",s.trace);
    return "#"+anchor+(fields.size?"!"+fields:"");
  }
  function renderCompare(){
    const {frame,mode}=state, right=frame===95?"long":"short-obscured";
    for(const [side,k] of [["fa","short"],["fb",right]]){
      const r=db.cases[k][String(frame)], g=groups[k], img=$(side+"-img"), val=$(side+"-val"), link=$(side+"-source"), group=g[0][0];
      $(side+"-title").textContent=g[0];$(side+"-ramp").textContent=g[1];
      img.src=asset("plates/"+r.file+"-"+mode+".png");img.alt=g[0]+"，第 "+frame+" 帧，"+(mode==="detail"?"同尺度液面局部":"完整原始画面");
      val.classList.toggle("null",r.eta===null);
      if(r.eta===null)val.textContent="缺测";else{const sm=document.createElement("small");sm.textContent="mm";val.replaceChildren(document.createTextNode(digest(r.eta)+" "),sm)}
      link.textContent=group+" 原图 ↗";link.setAttribute("aria-label","查看 "+group+" 组第 "+frame+" 帧的完整原图，1280 × 960");link.title=group+" 组 · 第 "+frame+" 帧的完整 PNG";setSourceLink(link,"plates/"+r.file+"-frame.png");
      if(side==="fb")$("fb-label").textContent=r.eta===null?"液面边缘读数 · 遮挡":"液面边缘读数";
    }
    all("[data-stop]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.stop)===frame)));
    all("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));
    setup.textContent=pairSetup[frame];
    $("frame-caption").textContent=notes[frame];
  }
  const caseCues=[
    "看试管内的液面边缘。4.35 Hz 的起伏幅度小，全景里不容易辨认。",
    "与第一组相比，液面边缘在相同时间内往复得更快。",
    "这一组只改变光照。亮度虽有轻微变化，设定的液面保持不动。",
    "试管整体平移，但液面在管内保持静止。这里核对相机校正后的读数。",
    "液面在 2.09 至 2.41 秒间被挡。这是独立校验，与前文 C 组的 54 帧不是同一段视频。",
    "1.81 至 2.08 秒间，灰块挡住左侧三个参考点。液面仍可见，但试管位置无法可靠对齐，这段不出读数。"
  ];
  const jumps={4:2.25,5:1.95},cue=$("cal-cue"),locate=$("cal-seek"),quality=$("cal-quality");
  let showOriginalSize=false,qualityBindings;
  const lastCalTimestamp=4.992; // Actual browser-file timestamp of frame 599 in all six cases/both sizes.
  const calClip=$("cal-original");
  const qualityNotice=document.createElement("p"),qualityCopy=document.createTextNode(""),qualityRetry=document.createElement("button");
  qualityNotice.id="cal-quality-status";qualityNotice.className="media-status";
  qualityNotice.setAttribute("role","status");qualityNotice.hidden=true;
  qualityRetry.type="button";qualityRetry.className="data-locate";qualityRetry.textContent="重试原尺寸回放";
  qualityNotice.append(qualityCopy,qualityRetry);$("cal-video-status").after(qualityNotice);
  function getCalAnchor(player){
    const held=player.dataset.heldLastFrame;
    if(player.ended||(held&&Math.abs(player.currentTime-Number(held))<=.005))return {time:lastCalTimestamp,last:true};
    return player.readyState>=2&&player.currentTime>0?{time:player.currentTime,last:false}:null;
  }
  function bindCalQuality(player,hd,lite,label){
    qualityBindings?.abort();qualityBindings=new AbortController();
    const opt={signal:qualityBindings.signal};
    const requestedHD=showOriginalSize;
    function refresh(){
      if(player!==calPlayer())return;
      const native=player.readyState>=1&&player.videoWidth===1280&&player.videoHeight===960;
      const reduced=player.readyState>=1&&player.videoWidth===640&&player.videoHeight===480;
      const fallback=requestedHD&&reduced;
      quality.dataset.actual=native?"native":reduced?"light":"unloaded";
      const current=native?"1280 × 960 原尺寸":reduced?"640 × 480 轻量":requestedHD?"1280 × 960 原尺寸":"640 × 480 轻量";
      const retried=player.querySelector("source")?.dataset.retrySource;
      setSourceLink(calClip,native?(retried||hd):reduced?lite:requestedHD?(retried||hd):lite);
      calClip.title="打开「"+label+"」的 "+current+"回放；归档原片见下载包";
      quality.title=fallback?"已选择原尺寸，但当前实际载入 640 × 480 轻量回放":
        (native||reduced?"已载入 ":"已选择，尚未载入：")+current+"回放";
      if(fallback){
        const message="原尺寸视频未能载入，当前为 640 × 480 轻量回放。";
        if(qualityCopy.data!==message)qualityCopy.data=message;
        qualityNotice.hidden=false;quality.setAttribute("aria-describedby",qualityNotice.id);
      }else{
        qualityNotice.hidden=true;quality.removeAttribute("aria-describedby");
      }
    }
    for(const event of ["loadstart","emptied","loadedmetadata","loadeddata","resize","error"])player.addEventListener(event,refresh,opt);
    player.addEventListener("play",stopSeek,opt);
    player.addEventListener("seeking",()=>{
      if(!seekJob&&seekStatus.textContent.startsWith("已停在末帧"))seekStatus.textContent="";
    },opt);
    refresh();
  }
  quality.hidden=false;
  quality.addEventListener("click",()=>{
    const anchor=getCalAnchor(calPlayer());
    showOriginalSize=!showOriginalSize;
    renderCal(anchor);
  });
  qualityRetry.addEventListener("click",()=>{
    if(!showOriginalSize||qualityNotice.hidden)return;
    renderCal(getCalAnchor(calPlayer()),true);
    quality.focus({preventScroll:true});
  });
  const seekStatus=$("cal-seek-status");
  let seekJob=null;
  function stopSeek(){
    if(seekJob){seekJob.abort();seekJob=null}
    seekStatus.textContent="";
  }
  function seekFrame(player,t,holdLast=false){
    stopSeek();player.pause();
    const task=new AbortController();seekJob=task;
    const opt={signal:task.signal},label=t.toFixed(holdLast?3:2)+" 秒";
    const inSeekable=()=>{
      const q=player.seekable;for(let j=0;j<q.length;j++)if(t>=q.start(j)&&t<=q.end(j))return true;
      return false;
    };
    let attempts=0,last=-Infinity,verified=false,validTime=0;
    function finish(text,confirmed=false){
      if(seekJob!==task)return;
      stopSeek();seekStatus.textContent=text;
      if(confirmed&&holdLast){
        player.dataset.heldLastFrame=String(t);
        player.dispatchEvent(new Event("atlas-held-last"));
      }
    }
    function examine(evt){
      if(seekJob!==task||calPlayer()!==player)return;
      const near=player.readyState>=2&&!player.seeking&&Math.abs(player.currentTime-t)<=.0045;
      if(near){
        if(evt?.type==="seeked")verified=true;
        if(!validTime)validTime=performance.now();
        // Native seek completion may precede availability of the actual target frame.
        if(verified||performance.now()-validTime>=240){
          finish(holdLast?"已停在末帧（"+label+"）":"已定位 "+label,true);return;
        }
      }else validTime=0;
      if(near||player.seeking||player.readyState<1||!inSeekable()||attempts>=3||performance.now()-last<350)return;
      attempts++;last=performance.now();
      try{player.currentTime=t}catch(_){/* Some file servers or media engines cannot seek immediately. */}
    }
    const unavailable=()=>finish(holdLast?
      "未能保留末帧。可重新播放，或在进度条可拖动后手动定位。":
      "未能定位到 "+label+"。可重试，或在进度条可拖动后手动定位。");
    const limit=setTimeout(unavailable,5200),poll=setInterval(examine,200);
    opt.signal.addEventListener("abort",()=>{clearTimeout(limit);clearInterval(poll)},{once:true});
    for(const e of ["loadedmetadata","loadeddata","canplay","progress","seeked"])player.addEventListener(e,examine,opt);
    for(const e of ["play","pointerdown","keydown"])player.addEventListener(e,stopSeek,opt);
    player.addEventListener("error",unavailable,opt);
    seekStatus.textContent="正在定位 "+label+"…";
    if(player.readyState<1){
      player.preload="auto";
      if(player.networkState!==player.NETWORK_LOADING)player.load();
    }
    examine();
  }
  locate.addEventListener("click",()=>{
    const t=jumps[state.cal];if(t!==undefined){
      const player=calPlayer();delete player.dataset.heldLastFrame;player.dispatchEvent(new Event("atlas-held-last"));
      seekFrame(player,t);
    }
  });
  function renderCal(anchor=null,retry=false){
    const i=state.cal,e=db.edge[i],before=calPlayer(),hd="plates/cal-native-"+i+".webm",lite="plates/cal-"+i+".webm";
    const primary=showOriginalSize?hd:lite;
    let player=before;
    const previousSource=before.querySelector("source");
    if(retry||(previousSource.dataset.original||previousSource.getAttribute("src"))!==asset(primary)){
      // Selection does not decode or fetch a video. Loading starts on explicit play or seek.
      player=before.cloneNode(false);delete player.dataset.heldLastFrame;player.preload="none";player.poster=asset("plates/cal-native-"+i+".webp");
      for(const path of (showOriginalSize?[primary,lite]:[lite])){
        const source=document.createElement("source"),original=asset(path);
        source.type="video/webm";source.dataset.original=original;
        let url=original;
        if(retry&&path===hd&&/^https?:$/.test(location.protocol)&&!original.startsWith("data:")){
          // A deliberately requested retry must not immediately reuse a cached 404.
          const fresh=new URL(original,document.baseURI);fresh.searchParams.set("retry",Date.now());
          source.dataset.retrySource=url=fresh.href;
        }
        source.setAttribute("src",url);player.append(source);
      }
      const fallback=document.createElement("a");setSourceLink(fallback,lite);fallback.textContent="打开轻量回放";player.append(fallback);
      stopSeek();before.pause();before.replaceWith(player);
      document.querySelector('[data-media="cal-video"]').dispatchEvent(new Event("atlas-media-replaced"));
    }
    quality.setAttribute("aria-pressed",String(showOriginalSize));
    if(player!==before||!qualityBindings)bindCalQuality(player,hd,lite,e.label);
    // Intentional mode changes preserve the paused instant; retries do not autoplay.
    if(player!==before&&anchor)seekFrame(player,anchor.time,anchor.last);
    else if(player!==before&&retry){player.preload="auto";player.load()}
    $("cal-name").textContent=e.label;
    $("cal-note").textContent=e.note
      .replace(/^参考 (.+?)；主频 (.+?)；逐帧 RMSE (.+?)。/,"设定频率 $1，测得主频 $2。逐帧均方根误差（RMSE）为 $3。")
      .replace("参考振幅","设定振幅")
      .replace("参考液面不动；600 帧均有效。","液面设为静止，600 帧都有读数。")
      .replace("相对零位的边缘读数 RMS","相对零位的读数均方根为")
      .replace("理想合成对照，不代表实物仪器精度。","这是合成对照，不是实物仪器的精度。")
      .replace(/预设遮挡的 (\d+) 帧中，\1 帧均拒绝读数；遮挡外有效覆盖 100%。/,"遮挡的 $1 帧均无读数；其余帧全部可读（100%）。");player.setAttribute("aria-label",e.label+"，独立合成校验视频");
    const data=$("cal-record");data.href=repro+"edge-v3-"+e.case+".zip";data.title="下载「"+e.label+"」的原始视频与读数";
    cue.textContent=caseCues[i];locate.hidden=!Object.hasOwn(jumps,i);
    if(!locate.hidden)locate.textContent="定格 "+jumps[i].toFixed(2)+" 秒的遮挡";
    all("[data-cal]").forEach(j=>j.setAttribute("aria-pressed",String(i===Number(j.dataset.cal))));
  }
  function renderTrace(){
    const n=state.trace, xx=xAt(n), t=(n/120).toFixed(3);slider.value=n;gline.setAttribute("x1",xx);gline.setAttribute("x2",xx);$("trace-value").textContent="第 "+n+" 帧 · "+t+" s";slider.setAttribute("aria-valuetext","第 "+n+" 帧，"+t+" 秒");
    for(const [i,tag] of ["short","long","short-obscured"].entries()){
      const v=db.obs[tag][n],letter="abc"[i];$("trace-read-"+letter).textContent=v===null?"缺测":digest(v)+" mm";
      if(i<2){$("trace-"+letter).setAttribute("cx",xx);$("trace-"+letter).setAttribute("cy",yAt(v))}
    }
  }
  function activate(anchor,key=false){const el=$(anchor);if(!el)return;el.scrollIntoView({block:"start",behavior:"instant"});if(key){const focus=el.querySelector("h1,h2")||el;focus.tabIndex=-1;focus.focus({preventScroll:true})}}
  const anchors=all('a[href^="#"]').map(a=>[a,a.getAttribute("href").slice(1)]).filter(([,id])=>chapters.has(id));
  function targetState(a){if(a.matches(".main-cta"))return {...state,frame:95,trace:95};if(a.hasAttribute("data-go-gap"))return {...state,frame:269,trace:269};return state}
  function renderLinks(){for(const [a,id] of anchors)a.href=hashFor(id,targetState(a));const water=$("optical-link");if(water)water.href="water.html"+hashFor("materials",state);
    const slow=$("water-slow-link");if(slow){
      const query=hashFor("water-demo",state).split("!")[1];
      slow.href="water.html?from=water-demo"+(query?"&"+query:"")+"#water-brake";
    }
  }
  function update(next,always=false){
    const old=state;state=next;
    if(always||old.frame!==next.frame||old.mode!==next.mode)renderCompare();
    if(always||old.cal!==next.cal)renderCal();
    if(always||old.trace!==next.trace)renderTrace();
    renderLinks();
  }
  function remember(anchor,next,replace=false){const hash=hashFor(anchor,next);if(hash!==location.hash)history[replace?"replaceState":"pushState"](null,"",hash);seen=location.hash}
  function change(anchor,next){update(next);remember(anchor,next)}
  function restore(jump=false){if(archived(location.hash))return;const loc=route();update(loc.state,true);seen=location.hash;if(jump&&loc.anchor&&loc.annotated)activate(loc.anchor)}
  restore(false);
  const first=route(), navigated=performance.getEntriesByType("navigation")[0]?.type;
  if(first.anchor&&first.annotated&&navigated!=="back_forward")requestAnimationFrame(()=>activate(first.anchor));
  addEventListener("popstate",()=>{if(seen!==location.hash)restore(false)});
  addEventListener("hashchange",()=>{if(seen!==location.hash)restore(true)});
  addEventListener("pageshow",()=>{if(seen!==location.hash)restore(false)});
  for(const [a,id] of anchors)a.addEventListener("click",evt=>{
    if(evt.defaultPrevented||evt.button!==0||evt.ctrlKey||evt.metaKey||evt.shiftKey||evt.altKey)return;
    evt.preventDefault();change(id,targetState(a));activate(id,evt.detail===0);
  });
  all("[data-stop]").forEach(b=>b.onclick=()=>{const n=Number(b.dataset.stop);change("compare",{...state,frame:n,trace:n})});
  all("[data-mode]").forEach(b=>b.onclick=()=>change("compare",{...state,mode:b.dataset.mode}));
  all("[data-cal]").forEach(b=>b.addEventListener("click",()=>change("calibrate",{...state,cal:Number(b.dataset.cal)})));
  document.querySelector(".trace-reader").hidden=false;
  slider.addEventListener("input",()=>{state={...state,trace:Number(slider.value)};renderTrace();renderLinks()});slider.addEventListener("change",()=>remember("run",state,true));
  const chart=$("run-chart").querySelector("svg");chart.addEventListener("click",ev=>{const point=chart.createSVGPoint();point.x=ev.clientX;point.y=ev.clientY;const q=point.matrixTransform(chart.getScreenCTM().inverse());change("run",{...state,trace:Math.max(0,Math.min(599,Math.round((q.x-51)*600/1093)))})});
  [["[data-stop]",false],["[data-mode]",false],["[data-cal]",true]].forEach(([s,vertical])=>{const a=all(s);a.forEach((b,i)=>b.addEventListener("keydown",evt=>{const k=evt.key;let j=k==="Home"?0:k==="End"?a.length-1:k==="ArrowRight"||(vertical&&k==="ArrowDown")?(i+1)%a.length:k==="ArrowLeft"||(vertical&&k==="ArrowUp")?(i+a.length-1)%a.length:-1;if(j>=0){evt.preventDefault();a[j].focus();a[j].click()}}))});
})();
