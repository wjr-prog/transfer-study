/* The native player owns the clock. These explicit actions reflect it, including native
   pause/end, source changes, replay and return via page history. No seek on pause. */
(() => {
  "use strict";
  for(const button of document.querySelectorAll("button[data-media]")){
    let v=document.getElementById(button.dataset.media);const label=button.querySelector(".media-verb"),icon=button.querySelector(".media-icon");
    if(!v || !label || !icon)continue;
    const output=document.getElementById(v.id+"-status");
    let errorText="";
    function restart(){
      delete v.dataset.heldLastFrame;
      v.currentTime=0;
    }
    function sync(){
      const active=!v.paused&&!v.ended,replay=!active&&(v.ended||Boolean(v.dataset.heldLastFrame));
      icon.textContent=active?"Ⅱ":replay?"↻":"▶";
      label.textContent=(active?"暂停":replay?"重播":"播放")+button.dataset.subject;
      button.dataset.state=active?"playing":replay?"ended":"paused";
      if(output)output.textContent=errorText;
    }
    function fail(){
      errorText=v.id==="cal-video"?"未能播放；可切换回放尺寸，或下载归档原片。":"未能播放；可在清水展示页打开视频文件。";
      sync();
    }
    let bindings;
    function attach(player){
      if(bindings)bindings.abort();bindings=new AbortController();v=player;
      const options={signal:bindings.signal};
      for(const signal of ["playing","pause","ended","loadedmetadata","atlas-held-last"])v.addEventListener(signal,sync,options);
      v.addEventListener("play",()=>{if(v.dataset.heldLastFrame)restart();sync()},options);
      v.addEventListener("seeking",()=>{
        if(v.dataset.heldLastFrame&&Math.abs(v.currentTime-Number(v.dataset.heldLastFrame))>.005){
          delete v.dataset.heldLastFrame;sync();
        }
      },options);
      for(const signal of ["emptied","loadstart"])v.addEventListener(signal,()=>{errorText="";sync()},options);
      v.addEventListener("error",fail,options);
    }
    attach(v);
    button.addEventListener("atlas-media-replaced",()=>{
      const player=document.getElementById(button.dataset.media);
      if(player&&player!==v){errorText="";attach(player);sync()}
    });
    button.addEventListener("click",()=>{
      if(!v.paused&&!v.ended){v.pause();sync();return}
      if(v.ended||v.dataset.heldLastFrame)restart();
      errorText="";sync();
      const attempt=v.play();if(attempt)attempt.catch(err=>{if(err.name!=="AbortError")fail()});
    });
    addEventListener("pageshow",sync);
    button.hidden=false;sync();
  }
})();

/* Optical playback switches between two existing public files. The calibration loupe
   displays the real frame under the player clock, never resynthesizing any motion. */
(() => {
  let native=document.getElementById("inline-water");
  if(native){
    const choices=[...document.querySelectorAll("[data-water-clip]")],
      play=document.querySelector('[data-media="inline-water"]'),cap=document.getElementById("water-mode-caption");
    const spec={
      normal:["water/water-macro-naturalspeed.mp4","water/home-first-frame.webp","原速视频","5 秒 · 原速渲染","清水转运光学仿真，原速五秒，非实拍"],
      brake:["water/braking-389-401-20x.mp4","water/braking-first-frame.webp","制动慢放","13 幅渲染帧 · 20 倍慢放","制动回摆光学仿真，二十倍慢放，非实拍"]
    };
    choices.forEach((button,i)=>{
      button.addEventListener("click",()=>{
        const d=spec[button.dataset.waterClip];if(!d||native.querySelector("source").getAttribute("src")===d[0])return;
        // Calling load() inside a user gesture can fetch video despite preload=none.
        // A fresh unplayed native player retains controls, and makes source selection inert.
        const next=native.cloneNode(false),source=document.createElement("source");
        next.preload="none";next.poster=d[1];next.setAttribute("aria-label",d[4]);
        source.type="video/mp4";source.setAttribute("src",d[0]);next.append(source);
        const fallback=document.createElement("a");fallback.href=d[0];fallback.textContent="打开视频文件";next.append(fallback);
        native.pause();native.replaceWith(next);native=next;
        play.dataset.subject=d[2];cap.textContent=d[3];play.dispatchEvent(new Event("atlas-media-replaced"));
        choices.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      });
      button.addEventListener("keydown",ev=>{
        if(!["ArrowLeft","ArrowRight","Home","End"].includes(ev.key))return;
        ev.preventDefault();const j=ev.key==="Home"?0:ev.key==="End"?choices.length-1:(i+1)%choices.length;choices[j].focus();choices[j].click();
      });
    });
  }
  const btn=document.getElementById("tube-toggle"),lens=document.getElementById("tube-lens"),
    cap=document.getElementById("tube-caption"),c=document.getElementById("tube-canvas"),
    play=document.querySelector('[data-media="cal-video"]');
  if(!btn||!lens||!c||!cap||!play)return;
  const cx=c.getContext("2d",{alpha:false});if(!cx)return;
  let v,poster,bindings,cb=null,raf=null,visible=true;
  const watcher=window.IntersectionObserver ? new IntersectionObserver(entries=>{
    const entry=entries.find(item=>item.target===v);if(entry){visible=entry.isIntersecting;loop()}
  }):null;
  function clear(){cx.fillStyle="#23282c";cx.fillRect(0,0,c.width,c.height)}
  function lensFrame(image,w,h){
    const k=w===1280&&h===960?2:w===640&&h===480?1:0;
    if(!k)return false;cx.drawImage(image,408*k,252*k,85*k,100*k,0,0,c.width,c.height);return true;
  }
  const setCaption=text=>{if(cap.textContent!==text)cap.textContent=text};
  function draw(){
    if(lens.hidden||document.hidden||!visible)return;
    if(v.readyState>=2&&lensFrame(v,v.videoWidth,v.videoHeight)){setCaption("同一帧的试管局部");return}
    if(!poster&&v.poster){
      const img=new Image();
      poster=img;img.addEventListener("load",()=>{if(poster===img)draw()},{once:true});img.src=v.poster;
    }
    if(poster&&poster.complete&&lensFrame(poster,poster.naturalWidth,poster.naturalHeight)){setCaption("视频首帧的试管局部");return}
    clear();setCaption("试管局部 · 仅供观察");
  }
  function cancel(){
    if(cb!==null&&v?.cancelVideoFrameCallback)v.cancelVideoFrameCallback(cb);
    if(raf!==null)cancelAnimationFrame(raf);cb=raf=null;
  }
  function loop(){
    cancel();draw();if(lens.hidden||document.hidden||!visible||v.paused||v.ended)return;
    if(v.requestVideoFrameCallback)cb=v.requestVideoFrameCallback(()=>{cb=null;loop()});
    else raf=requestAnimationFrame(()=>{raf=null;loop()});
  }
  function attach(player){
    if(!player||v===player)return;
    cancel();
    if(bindings){bindings.abort();watcher?.unobserve(v)}
    v=player;poster=null;visible=true;
    bindings=new AbortController();const opt={signal:bindings.signal};
    for(const e of ["seeked","loadeddata","canplay","play","playing","pause","ended","resize"])v.addEventListener(e,loop,opt);
    v.addEventListener("emptied",()=>{cancel();draw()},opt);
    watcher?.observe(v);loop();
  }
  attach(document.getElementById("cal-video"));if(!v)return;
  play.addEventListener("atlas-media-replaced",()=>attach(document.getElementById("cal-video")));
  document.addEventListener("visibilitychange",loop);
  btn.addEventListener("click",()=>{lens.hidden=!lens.hidden;btn.setAttribute("aria-pressed",String(!lens.hidden));
    btn.textContent=lens.hidden?"放大试管局部":"收起试管局部";loop()});
  btn.hidden=false;
})();
