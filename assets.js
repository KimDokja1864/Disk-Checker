<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Смена в «Дисководе»</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&family=Oswald:wght@500;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{
  color-scheme: dark;
  --ink:#0c110f; --panel:#141b18; --panel2:#1b2420; --line:#2b3832;
  --lamp:#e9a73c; --cold:#cfe6e0; --muted:#8c9a92;
  --blue:#1f3b66; --red:#b3322c; --green:#6fd08c;
  --paper:#d8d1ba; --paper-ink:#221e16;
  --head:"Oswald","Arial Narrow",Impact,sans-serif;
  --body:"PT Sans","Segoe UI",Arial,sans-serif;
  --mono:"IBM Plex Mono","Courier New",monospace;
  box-sizing:border-box;
  padding-top:env(safe-area-inset-top,0px);
  padding-bottom:env(safe-area-inset-bottom,0px);
}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
*,*::before,*::after{box-sizing:inherit}
html,body{margin:0;min-height:100%;background:var(--ink);color:var(--cold);font-family:var(--body);font-size:17px;line-height:1.5}
button{font:inherit;color:inherit;cursor:pointer}
button:focus-visible,a:focus-visible{outline:2px solid var(--lamp);outline-offset:2px}
h1,h2,h3{font-family:var(--head);font-weight:700;margin:0;letter-spacing:.01em}
p{margin:0 0 .8em}
#app{max-width:1100px;margin:0 auto;padding:0 14px 28px}

/* generic screens */
.screen{min-height:calc(100vh - 20px);display:flex;flex-direction:column;justify-content:center;gap:18px;padding:22px 0}
.hero{position:relative;border-radius:2px;overflow:hidden;border:1px solid var(--line);background:#000 center/cover no-repeat}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,12,10,.25),rgba(8,12,10,.92))}
.hero .in{position:relative;z-index:1;padding:34px 26px 26px;min-height:360px;display:flex;flex-direction:column;justify-content:flex-end;gap:12px}
.hero h1{font-size:clamp(40px,8vw,84px);line-height:.95;color:#fff}
.hero .sub{font-family:var(--head);font-size:20px;color:var(--lamp);font-weight:500}
.btn{background:var(--lamp);color:#1a1205;border:0;padding:12px 22px;font-family:var(--head);font-size:19px;font-weight:700;letter-spacing:.02em;border-radius:2px;align-self:flex-start}
.btn:hover{background:#f4b852}
.btn.ghost{background:transparent;color:var(--cold);border:1px solid var(--line)}
.btn.ghost:hover{border-color:var(--lamp);color:var(--lamp)}
.btn.danger{background:var(--red);color:#fff}
.btn.danger:hover{background:#cc3e37}
.btn[disabled]{opacity:.35;cursor:not-allowed}
.small{font-size:14px;color:var(--muted)}

/* pager */
.pager{background:#9bb08a;color:#1b2616;font-family:var(--mono);padding:16px 18px;border:3px solid #2a3322;border-radius:6px;box-shadow:inset 0 0 0 2px #7e9370;max-width:640px}
.pager .hd{display:flex;justify-content:space-between;font-weight:600;font-size:13px;margin-bottom:8px;border-bottom:1px solid #5b6d50;padding-bottom:6px}
.pager p{font-size:15px;line-height:1.45}
.rules{background:var(--paper);color:var(--paper-ink);padding:16px 20px;max-width:640px;border-left:8px solid var(--red)}
.rules h3{font-size:22px;margin-bottom:6px}
.rules ul{margin:0;padding-left:20px}
.rules li{margin:5px 0}
.brief{display:grid;grid-template-columns:1fr;gap:16px}
@media(min-width:860px){.brief{grid-template-columns:1fr 1fr;align-items:start}}
.dayhead h2{font-size:clamp(34px,6vw,58px);line-height:1}
.dayhead .date{color:var(--lamp);font-family:var(--head);font-size:19px;font-weight:500}

/* shift */
.hud{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line);font-family:var(--head);font-size:17px;font-weight:500}
.hud .clock{font-family:var(--mono);font-size:20px;color:var(--lamp);font-weight:600}
.hud .sp{flex:1}
.hud .bad{color:#ff8a80}
.hud button{background:none;border:1px solid var(--line);padding:3px 12px;font-family:var(--head);font-size:16px}
.hud button:hover{border-color:var(--lamp)}
.desk{display:grid;grid-template-columns:1fr;gap:10px;align-content:start}
@media(min-width:560px){.desk{grid-template-columns:1fr 1fr}.desk .wide{grid-column:1/-1}}
.doc{background:var(--paper);color:var(--paper-ink);padding:10px 14px;font-size:15px;position:relative}
.doc h4{margin:0 0 4px;font-family:var(--head);font-size:15px;font-weight:700;color:#6b5f3e}
.doc.rc{font-family:var(--mono);font-size:13px;background:#e7e3d3}
.doc.rc .ln{display:flex;justify-content:space-between;gap:10px}
.doc.rc .tot{border-top:1px dashed #555;margin-top:4px;padding-top:4px;font-weight:600}
.doc.cam{background:#0b100e;color:var(--green);font-family:var(--mono);border:1px solid #1f3a2a;font-size:14px}
.doc.cam h4{color:#3f8a56}
.doc.note{background:#232c27;color:var(--cold);border-left:4px solid var(--lamp)}
.doc.note h4{color:var(--lamp)}
.doc.alert{background:#1d1212;color:#f3d2cf;border-left:4px solid var(--red)}
.doc.alert h4{color:#ff7b72}
.doc ul{margin:0;padding-left:18px}
.acts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
.acts.two{grid-template-columns:repeat(2,1fr)}
.acts button{padding:14px 8px;font-family:var(--head);font-size:20px;font-weight:700;border:0;border-radius:2px;transition:transform .14s ease,filter .18s}
.acts .pass{background:#2d6a43;color:#fff}.acts .stop{background:#8a5a1c;color:#fff}.acts .rep{background:var(--blue);color:#fff}
.acts .gun{background:#8e231e;color:#fff}.acts .watch{background:#26363c;color:#e6f2f0;border:1px solid #49656f}
.acts button:hover{filter:brightness(1.18)}
.acts button[disabled]{opacity:.35;cursor:not-allowed;filter:none}
.acts small{display:block;font-family:var(--body);font-weight:400;font-size:13px;opacity:.85}
.acts.hungry-1 button{opacity:.78;animation:hungerTremor 2.4s ease-in-out infinite}
@keyframes hungerTremor{0%,92%,100%{transform:translate(0,0)}94%{transform:translate(-2px,1px)}96%{transform:translate(2px,-1px)}98%{transform:translate(-1px,-1px)}}
.acts.hungry-2 button{opacity:.7}
.acts.hungry-3 button{opacity:.65}
@media(max-width:560px){.acts,.acts.two{grid-template-columns:1fr}}
.verdict{margin-top:14px;background:var(--panel2);border:1px solid var(--line);border-left:6px solid var(--muted);padding:14px 18px;display:grid;gap:10px}
.verdict.ok{border-left-color:var(--green)}.verdict.bad{border-left-color:#ff6b5e}
.verdict b{font-family:var(--head);font-size:20px}

/* evening */
.ledger{background:var(--paper);color:var(--paper-ink);padding:16px 20px;max-width:520px;font-family:var(--mono);font-size:14px}
.ledger .ln{display:flex;justify-content:space-between;padding:2px 0}
.ledger .tot{border-top:2px solid #000;margin-top:6px;padding-top:6px;font-weight:600}
.choice{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 4px}
.choice button{background:var(--panel2);border:1px solid var(--line);padding:10px 14px;font-family:var(--head);font-size:17px;text-align:left}
.choice button.on{border-color:var(--lamp);background:#2a2415}
.choice button[disabled]{opacity:.35;cursor:not-allowed}
.news{border-left:4px solid var(--blue);padding:4px 14px;color:var(--cold);max-width:640px}
.inc{border-left:4px solid #ff6b5e;padding:4px 14px;max-width:640px}

/* overlay */
.ov{position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:20;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:20px}
.ov .box{max-width:560px;width:100%}
.ov img{width:100%;display:block}
.ov .x{position:sticky;top:0;float:right;background:var(--lamp);color:#1a1205;border:0;padding:6px 14px;font-family:var(--head);font-size:18px;font-weight:700;margin-bottom:8px}

.end h2{font-size:clamp(34px,7vw,64px);line-height:1}
.end .q{font-style:italic;border-left:3px solid var(--lamp);padding-left:14px;color:var(--cold);max-width:640px}
@media(prefers-reduced-motion:no-preference){.booth svg{animation:hum 5s steps(1) infinite}@keyframes hum{0%,96%{opacity:1}97%{opacity:.86}98%{opacity:1}99%{opacity:.9}}}

.dialog{margin-top:14px;background:var(--panel2);border:1px solid var(--line);border-left:6px solid var(--lamp);padding:14px 18px;display:grid;gap:10px}
.dialog .say{font-size:18px}
.dialog .opts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.dialog .opts button{background:var(--blue);color:#fff;border:0;padding:12px 8px;font-family:var(--head);font-size:17px;font-weight:500;border-radius:2px}
.dialog .opts button:hover{background:#2a4f87}
@media(max-width:560px){.dialog .opts{grid-template-columns:1fr}}
.doc.empty{background:#1b2420;color:var(--muted);border:1px dashed #3a4a43}
.doc.empty h4{color:var(--muted)}
.ask{background:transparent;color:var(--lamp);border:1px solid var(--lamp);padding:6px 12px;font-family:var(--head);font-size:16px;margin-top:2px}
.ask:hover{background:var(--lamp);color:#1a1205}
.morn{display:grid;gap:8px;max-width:640px}
.morn .strip{height:150px;background:center/cover;border:1px solid var(--line);filter:brightness(.8)}
.morn p{margin:0}
.free{font-family:var(--head);font-size:18px;color:var(--lamp)}

/* широкий макет сцены */
.stage{display:grid;grid-template-columns:1fr;gap:14px;margin-top:14px}
@media(min-width:900px){.stage{grid-template-columns:minmax(0,1.75fr) minmax(300px,1fr);align-items:start}}
#app:has(.stage){max-width:min(1760px,100%)}
@media(min-width:900px){#app:has(.stage){padding-left:24px;padding-right:24px}}
.booth{position:relative;aspect-ratio:var(--ar,.8);max-height:calc(100vh - 210px);width:100%;border:1px solid var(--line);background:#000;overflow:hidden}
.booth .bgimg{position:absolute;inset:0;background:center/cover;filter:brightness(.55) saturate(.9);transform:scale(1.04)}
.booth .bgimg.custom{filter:none;transform:none}
.booth .chars{position:absolute;inset:0;transform:translateY(calc(var(--cy,0)*1%)) scale(var(--cs,1));transform-origin:50% 100%}
.booth .chars svg{width:100%;height:100%;display:block}
.booth .fg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.booth .fgdesk{position:absolute;left:0;right:0;bottom:0;height:14%;background:linear-gradient(#5a4731 0 5px,#33281c 5px 100%);border-top:2px solid #8a7452;box-shadow:0 -12px 26px rgba(0,0,0,.55)}
.booth .dshade{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.booth .scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.16) 0 1px,transparent 1px 3px);pointer-events:none}
.booth.mem-cold .bgimg{filter:brightness(.32) saturate(.35) hue-rotate(175deg) contrast(1.15)}
.booth.mem-cold::after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 85px rgba(70,130,170,.42);animation:coldPulse 3.6s ease-in-out infinite}
@keyframes coldPulse{0%,100%{opacity:.55}50%{opacity:1}}
.plate{position:absolute;left:0;right:0;top:0;background:rgba(8,12,10,.82);padding:6px 14px;font-family:var(--head);font-size:19px;display:flex;justify-content:space-between;gap:10px;z-index:3}
.plate .q{color:var(--muted);font-size:15px;align-self:center;font-weight:500}
.plate.danger{background:rgba(36,10,12,.9);color:#ffb3ad}
.ov .box.wide{max-width:820px}

/* визуальная новелла: сцены в конце смены */
.vn{position:relative;aspect-ratio:16/9;max-height:84vh;width:100%;overflow:hidden;border:1px solid var(--line);background:#000 center/cover no-repeat;cursor:pointer;user-select:none;-webkit-user-select:none}
.vn::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.12) 40%,rgba(0,0,0,.55));pointer-events:none;z-index:1}
.vn .sl{position:absolute;bottom:0;height:90%;display:flex;align-items:flex-end;justify-content:center;transition:filter .25s,opacity .25s;pointer-events:none;z-index:2}
.vn .sl.l{left:3%}.vn .sl.r{right:3%}
.vn .sl img{height:100%;width:auto;max-width:46vw;object-fit:contain;display:block;filter:drop-shadow(0 6px 14px rgba(0,0,0,.6))}
.vn .sl.dim{filter:brightness(.45) saturate(.65)}
.vn .sl.off{opacity:0}
.vn .ph{height:100%;aspect-ratio:3/5;display:flex;align-items:flex-start;justify-content:center;padding-top:22%;box-sizing:border-box;font-family:var(--head);font-size:clamp(40px,9vw,110px);font-weight:700;color:rgba(255,255,255,.55);background:linear-gradient(180deg,rgba(40,52,46,.0),rgba(40,52,46,.85)),radial-gradient(ellipse 38% 22% at 50% 30%,#56655d 0 60%,transparent 62%),radial-gradient(ellipse 60% 55% at 50% 100%,#3d4a43 0 60%,transparent 62%)}
.vn .box{position:absolute;left:3%;right:3%;bottom:4%;min-height:24%;background:rgba(10,14,12,.88);border:1px solid var(--line);border-left:6px solid var(--lamp);padding:28px 26px 22px;box-sizing:border-box;z-index:5}
.vn .nm{position:absolute;top:-17px;left:18px;background:var(--lamp);color:#1a1205;font-family:var(--head);font-weight:700;font-size:20px;padding:2px 16px;letter-spacing:.02em}
.vn .vt{font-size:clamp(16px,2.3vw,23px);line-height:1.5}
.vn .vt.narr{font-style:italic;color:var(--cold)}
.vn .nx{position:absolute;right:16px;bottom:7px;color:var(--lamp);font-family:var(--head);font-size:15px;animation:vnb 1s steps(2) infinite}
@keyframes vnb{50%{opacity:.2}}
.vnhint{color:var(--muted);font-size:14px;text-align:center}

/* события */
.evframe{position:relative;aspect-ratio:16/9;max-height:78vh;width:100%;overflow:hidden;border:1px solid var(--line);background:#050809}
.evframe .slide{position:absolute;inset:0;opacity:0;transition:opacity 1.15s ease-in-out;display:flex;align-items:center;justify-content:center;background:#050809}
.evframe .slide.on{opacity:1}
.evframe .slide img,.evframe .slide svg{width:100%;height:100%;object-fit:cover;display:block}
.evframe .slide.on img,.evframe .slide.on svg{animation:vnDrift 4.4s ease-out forwards}
@keyframes vnDrift{from{transform:scale(1)}to{transform:scale(1.07)}}
.evframe .vign{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 45%,transparent 35%,rgba(0,0,0,.82) 100%);z-index:2}
.evframe .scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 1px,transparent 1px 3px);pointer-events:none;z-index:3}
.evframe.shake{animation:shakeHit .42s linear}
@keyframes shakeHit{0%,100%{transform:translate(0,0)}20%{transform:translate(-10px,6px)}40%{transform:translate(9px,-6px)}60%{transform:translate(-7px,-4px)}80%{transform:translate(6px,5px)}}
.evcaption{background:rgba(10,14,12,.92);border:1px solid var(--line);border-left:6px solid var(--red);padding:16px 20px;font-size:19px;line-height:1.5}
.evcaption.cold{border-left-color:#78a8b8}
.evcaption .whisper{font-family:var(--head);font-size:28px;letter-spacing:.08em;color:#e7f2c8;margin:4px 0}

/* QTE-дверь */
.qte-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;font-family:var(--head);font-size:20px}
.qte-bar{flex:1;min-width:180px;height:12px;background:#1a221e;border:1px solid var(--line);overflow:hidden}
.qte-fill{height:100%;width:100%;background:var(--lamp);transition:width .08s linear}
.qte-arena{position:relative;aspect-ratio:16/9;max-height:72vh;width:100%;overflow:hidden;border:1px solid var(--line);background:#070b0a}
.qte-arena .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.58)}
.qte-btn{position:absolute;transform:translate(-50%,-50%);background:var(--lamp);color:#1a1205;border:2px solid #fff3c4;padding:12px 18px;font-family:var(--head);font-size:19px;font-weight:700;border-radius:3px;box-shadow:0 6px 20px rgba(0,0,0,.75);z-index:4}
.qte-btn:hover{background:#ffd273;transform:translate(-50%,-50%) scale(1.05)}
.qte-btn.done{background:#2d6a43;color:#fff;border-color:#98e6b2;opacity:.75;cursor:default}

/* Мини-игра «Поймай Абсолюта» (в стиле Бон-Бона) */
.aim-hud{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;font-family:var(--head);font-size:19px}
.prox-wrap{flex:1;min-width:200px}
.prox-track{height:14px;background:#1d1212;border:1px solid #572623;overflow:hidden}
.prox-fill{height:100%;width:0%;background:linear-gradient(90deg,#e9a73c,#d93829);transition:width .12s linear}
.aim-arena{position:relative;aspect-ratio:16/9;max-height:74vh;width:100%;overflow:hidden;border:1px solid var(--line);background:#060908;cursor:crosshair}
.aim-arena .bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.52) contrast(1.08)}
.peek-spot{position:absolute;bottom:0;width:28%;height:78%;display:flex;align-items:flex-end;justify-content:center;pointer-events:none;z-index:2}
.peek-spot.left{left:4%}
.peek-spot.mid{left:36%}
.peek-spot.right{right:4%}
.peek-fig{max-height:100%;max-width:100%;object-fit:contain;opacity:0;transform:translateY(14%) scale(.92);transition:opacity .18s ease,transform .22s ease;filter:drop-shadow(0 0 18px rgba(0,0,0,.95))}
.peek-fig.show{opacity:1;transform:translateY(0) scale(1)}
.aim-targets{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,1fr);z-index:4}
.aim-zone{background:transparent;border:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;padding:16px;font-family:var(--head);font-size:18px;color:rgba(255,255,255,.35);transition:background .12s,color .12s}
.aim-zone:hover{background:rgba(233,167,60,.08);color:var(--lamp)}
.aim-zone span{background:rgba(8,12,10,.78);padding:4px 10px;border:1px solid rgba(255,255,255,.16);border-radius:2px}
.aim-gun{position:absolute;right:18%;bottom:-4%;width:32%;max-height:44%;pointer-events:none;z-index:5;transform-origin:80% 90%;transition:transform .09s ease}
.aim-gun.shot{transform:translate(-8px,-16px) rotate(-14deg) scale(1.05)}
.aim-gun img{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 -4px 14px rgba(0,0,0,.9))}
.flash-hit{position:absolute;inset:0;background:rgba(255,220,140,.35);opacity:0;pointer-events:none;z-index:6;transition:opacity .14s}
.flash-hit.on{opacity:1}

/* Больничная палата + медленный выход Абсолюта слева */
.hosp{position:relative;aspect-ratio:16/9;max-height:80vh;width:100%;overflow:hidden;border:1px solid var(--line);background:#070d10 center/cover no-repeat}
.hosp .tvglow{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 65% 55% at 72% 48%,rgba(130,190,255,.2),transparent 70%);animation:tvFlic 2.8s steps(3) infinite;z-index:1}
@keyframes tvFlic{0%,100%{opacity:.7}35%{opacity:1}70%{opacity:.55}}
.hosp .creep{position:absolute;left:-2%;bottom:0;height:96%;width:48%;pointer-events:none;z-index:3;transform:translateX(-115%);opacity:0;display:flex;align-items:flex-end}
.hosp .creep img,.hosp .creep svg{height:100%;width:auto;max-width:100%;object-fit:contain;filter:drop-shadow(12px 0 24px rgba(0,0,0,.95))}
.hosp .creep.go{animation:ennardCreep 5.2s cubic-bezier(.18,.04,.35,1) forwards}
@keyframes ennardCreep{
  0%{transform:translateX(-115%);opacity:.15}
  20%{transform:translateX(-82%) translateY(4px);opacity:.75}
  38%{transform:translateX(-78%) translateY(0);opacity:.85}
  58%{transform:translateX(-46%) translateY(5px);opacity:.95}
  74%{transform:translateX(-42%) translateY(0);opacity:1}
  100%{transform:translateX(-4%) scale(1.04);opacity:1}
}
.hosp .blackout{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none;z-index:6;transition:opacity .35s ease}
.hosp .blackout.on{opacity:1}
.hosp .box{position:absolute;left:3%;right:3%;bottom:4%;background:rgba(8,12,14,.9);border:1px solid var(--line);border-left:6px solid var(--lamp);padding:18px 22px;z-index:5}
.hosp .box.dread{border-left-color:var(--red)}
.hosp .vt{font-size:clamp(16px,2.1vw,21px);line-height:1.5}

.doc.bill{background:#cfd8c0;color:#1d2a18;border:2px solid #5d7050;font-size:14px}
.doc.bill h4{color:#3d5230}
.pd{font-size:14px;line-height:1.35}
.pd b{font-family:var(--head);font-size:17px;letter-spacing:.03em}
.doc.pdoc{background:#e4dcc0}
.gate{color:#ffb07a;font-size:15px;margin-top:10px}
.memo h4{margin:14px 0 4px;font-family:var(--head);font-size:18px}
.memo ul{margin:0;padding-left:20px}
.memo li{margin:3px 0}
.lock{opacity:.5}
</style>
</head>
<body>
<div id="app"></div>
<script src="assets.js?v=4"></script>
<script src="dialogs.js?v=4"></script>
<script>
const A=window.ASSETS||{};
const enc=p=>p?encodeURI(p):p;
const IMG={ROOM:enc((A.ui||{}).room),FOOD:enc((A.ui||{}).food),POSTER:enc((A.ui||{}).poster),STREET:enc((A.ui||{}).street),MEMORIAL:enc((A.ui||{}).memorial)};
const ENDINGS={};Object.entries(A.endings||{}).forEach(([k,v])=>{if(v)ENDINGS[k]=enc(v)});
const endingImg=key=>ENDINGS[key]||IMG.MEMORIAL||IMG.ROOM;

const $=s=>document.querySelector(s), app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* =====================================================
   НАСТРОЙКИ ИГРЫ (7 дней, жёсткая экономика + события)
   ===================================================== */
const CONFIG={
  totalDays:7,
  startMoney:18,
  unlock:{cam:2,doc:3,money:5},
  mandatory:{doc:3,money:5},
  bigCheck:1000,
  freeErrors:[2,2,1,1,1,0,0],
  penalty:[4,5,7,9,12,15,20],
  incident:[0,12,14,16,20,24,28],
  wage:[45,45,50,50,55,55,60],
  warnOver:[99,99,3,3,2,2,2],
  rent:25,
  clockStep:9,
  shiftEnd:1230,
  memoryEvent:{minDay:2,maxDay:5,chance:0.45},
  racismEvent:{minDay:3,maxDay:7,chance:0.45}
};

/* ---------- настройки из assets.js ---------- */
const DB={init(){return Promise.resolve()},get(k){try{return Promise.resolve(JSON.parse(localStorage.getItem('dk_'+k)))}catch(e){return Promise.resolve(null)}},set(k,v){try{localStorage.setItem('dk_'+k,JSON.stringify(v));return Promise.resolve(true)}catch(e){return Promise.resolve(false)}}};
const ART={bg:enc(A.background)||null,view:enc(A.desk)||null,viewShadow:enc(A.deskShadow)||null,shadowTop:A.shadowTop??66,shadowOpacity:(A.shadowOpacity??80)/100,viewRatio:A.deskRatio||0,charScale:A.charScale||100,charY:A.charY||0,pShadows:2};
const NPCS=(A.npcs||[]).filter(n=>n&&n.file&&(n.gender==='m'||n.gender==='f')&&typeof n.age==='number');
const SKIPPED=(A.npcs||[]).length-NPCS.length;
let ANTON=A.anton&&A.anton.file?A.anton:null;
let SOUNDS={};Object.entries(A.sounds||{}).forEach(([k,v])=>{if(v)SOUNDS[k]=enc(v)});
const EV_ALL=A.events||{};
const MEM_RAW=EV_ALL.memoryAbs||{};
const MEM={
  counter:enc(MEM_RAW.counter)||null,
  choke:enc(MEM_RAW.choke)||null,
  eaten:enc(MEM_RAW.eaten)||null,
  hospitalBg:enc(MEM_RAW.hospitalBg)||null,
  hospitalCreep:enc(MEM_RAW.hospitalCreep)||null,
  slides:(MEM_RAW.slides||[]).filter(Boolean).map(enc)
};
const RAC_RAW=EV_ALL.racismAbs||{};
const RAC={
  doorEvent:enc(RAC_RAW.doorEvent)||null,
  windowBreak:enc(RAC_RAW.windowBreak)||null,
  fleeFall:enc(RAC_RAW.fleeFall)||null,
  headCrush:enc(RAC_RAW.headCrush)||null,
  aimBg:enc(RAC_RAW.aimBg)||null,
  gunHand:enc(RAC_RAW.gunHand)||null,
  peekLeft:enc(RAC_RAW.peekLeft)||null,
  peekMid:enc(RAC_RAW.peekMid)||null,
  peekRight:enc(RAC_RAW.peekRight)||null
};
let PROBLEMS=[];
const DEFAULT_DIALOGS=[
 {day:1,cond:'always',text:"Администратор: Ну что, первый день. Без кражи, считай, повезло.\nНикита: Я даже не успел понять, где у вас что лежит.\nАдминистратор: Поймёшь. Тут все в конце концов понимают."},
 {day:2,cond:'caught',text:"Орлова: Вижу отметку. Неплохо.\nНикита: Он даже не сопротивлялся.\nОрлова: Они не сопротивляются. Они идут по маршруту."},
 {day:2,cond:'missed',text:"Орлова: В 19:12 у стенда был инцидент.\nНикита: Я не успел.\nОрлова: Не успел или не заметил?"},
 {day:0,cond:'innocent',text:"Орлова: Чисто. Бывает.\nНикита: Бывает?\nОрлова: Спокойной ночи, Никита."},
 {day:0,cond:'anton_stop',text:"Антон: Мне он не нужен.\nНикита: Тогда зачем брал?\nАнтон: Хотелось, чтобы хоть что-то хотелось."},
 {day:0,cond:'anton_pass',text:"Никита: Я его отпустил.\nНикита: Зачем я его отпустил?"}
];
let DIALOGS=(window.DIALOGS_DATA||DEFAULT_DIALOGS).map(x=>({...x}));

/* ---------- очистка таймеров событий ---------- */
let EV_TIMERS=[];
function evLater(fn,ms){const id=setTimeout(fn,ms);EV_TIMERS.push({t:'to',id});return id}
function evEvery(fn,ms){const id=setInterval(fn,ms);EV_TIMERS.push({t:'iv',id});return id}
function clearEvTimers(){EV_TIMERS.forEach(x=>x.t==='to'?clearTimeout(x.id):clearInterval(x.id));EV_TIMERS=[]}

/* ---------- звук ---------- */
const Snd=(()=>{
 let ctx=null,master=null,muted=false,custom={},amb=null,ambKind='off';
 function init(){if(ctx)return true;try{const AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();master=ctx.createGain();master.gain.value=.55;master.connect(ctx.destination);return true}catch(e){ctx=null;return false}}
 function osc(f,d,type,v,t0,f2){const t=ctx.currentTime+(t0||0);const o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.03)}
 function noise(d,v,hp,lp,t0){const t=ctx.currentTime+(t0||0);const n=Math.max(1,Math.floor(ctx.sampleRate*d));const b=ctx.createBuffer(1,n,ctx.sampleRate);const a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=ctx.createBufferSource();s.buffer=b;const f1=ctx.createBiquadFilter();f1.type='highpass';f1.frequency.value=hp||200;const f2=ctx.createBiquadFilter();f2.type='lowpass';f2.frequency.value=lp||6000;const g=ctx.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f1);f1.connect(f2);f2.connect(g);g.connect(master);s.start(t)}
 const lib={
  click:()=>osc(1500,.03,'square',.04),
  paper:()=>{noise(.09,.2,1800,9000);noise(.07,.13,1200,7000,.1)},
  zip:()=>noise(.24,.16,900,5000),
  stamp:()=>{osc(140,.15,'sine',.5,0,50);noise(.05,.28,200,2500)},
  ding:()=>{osc(1568,.5,'sine',.16);osc(2093,.6,'sine',.11,.07)},
  buzz:()=>{osc(110,.3,'sawtooth',.18);osc(117,.3,'sawtooth',.14)},
  ok:()=>{osc(660,.12,'triangle',.18);osc(990,.24,'triangle',.18,.1)},
  pager:()=>{[0,.18,.36].forEach(t=>osc(2400,.1,'square',.08,t))},
  door:()=>{osc(660,.35,'sine',.11);osc(880,.45,'sine',.09,.18)},
  blip:()=>{osc(900,.05,'square',.04);osc(1200,.05,'square',.04,.06)},
  gun:()=>{noise(.04,.35,2400,8000);osc(520,.06,'square',.12,.05,210);noise(.05,.25,1800,6500,.09)},
  shot:()=>{noise(.14,.55,400,7500);osc(180,.18,'sawtooth',.35,0,42)},
  crunch:()=>{osc(95,.32,'sawtooth',.45,0,34);noise(.26,.45,350,3200);noise(.14,.35,1200,5000,.06)},
  glass:()=>{noise(.22,.4,2600,9500);noise(.18,.28,3200,10000,.08)},
  phone:()=>{[0,.45].forEach(t=>{osc(1046,.16,'sine',.14,t);osc(1318,.16,'sine',.12,t+.18)})},
  popcorn:()=>{noise(.05,.18,2200,7500);noise(.06,.14,1900,6800,.09);noise(.04,.16,2500,8000,.17)},
  sting:()=>{osc(62,1.6,'sawtooth',.24,0,46);osc(65,1.6,'sawtooth',.22,0,49);noise(1.1,.28,120,1400,.05)}
 };
 function play(name){
  if(muted)return;
  if(custom[name]){try{const a=new Audio(custom[name]);a.volume=.8;a.play().catch(()=>{})}catch(e){}return}
  if(!init())return;if(ctx.state==='suspended')ctx.resume();
  try{lib[name]&&lib[name]()}catch(e){}
 }
 function stopAmb(){if(amb){try{amb.stop&&amb.stop();amb.el&&amb.el.pause()}catch(e){}amb=null}}
 function ambient(kind){
  ambKind=kind;stopAmb();if(muted||kind==='off')return;
  if(custom.ambient&&kind==='mall'){try{const a=new Audio(custom.ambient);a.loop=true;a.volume=.45;a.play().catch(()=>{});amb={el:a}}catch(e){}return}
  if(custom.memory&&kind==='memory'){try{const a=new Audio(custom.memory);a.loop=true;a.volume=.55;a.play().catch(()=>{});amb={el:a}}catch(e){}return}
  if(!init())return;if(ctx.state==='suspended')ctx.resume();
  const stops=[];
  if(kind==='memory'){
    const o1=ctx.createOscillator(),o2=ctx.createOscillator(),o3=ctx.createOscillator(),g=ctx.createGain();
    o1.type='sine';o2.type='triangle';o3.type='sine';
    o1.frequency.value=44;o2.frequency.value=46.5;o3.frequency.value=131;
    g.gain.value=.085;
    o1.connect(g);o2.connect(g);o3.connect(g);g.connect(master);
    o1.start();o2.start();o3.start();
    stops.push(()=>o1.stop(),()=>o2.stop(),()=>o3.stop());
    amb={stop(){stops.forEach(f=>{try{f()}catch(e){}})}};
    return;
  }
  const mall=kind==='mall';
  const n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const s=ctx.createBufferSource();s.buffer=b;s.loop=true;
  const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=mall?520:180;
  const g=ctx.createGain();g.gain.value=mall?.06:.025;s.connect(lp);lp.connect(g);g.connect(master);s.start();
  const o1=ctx.createOscillator(),o2=ctx.createOscillator(),og=ctx.createGain();
  o1.type=o2.type='sine';o1.frequency.value=mall?100:50;o2.frequency.value=mall?100.8:50.4;og.gain.value=.02;
  o1.connect(og);o2.connect(og);og.connect(master);o1.start();o2.start();
  stops.push(()=>s.stop(),()=>o1.stop(),()=>o2.stop());
  if(mall){const p1=ctx.createOscillator(),p2=ctx.createOscillator(),pg=ctx.createGain(),lf=ctx.createOscillator(),lg=ctx.createGain();
    p1.frequency.value=220;p2.frequency.value=277.2;p1.type=p2.type='sine';pg.gain.value=.012;lf.frequency.value=.12;lg.gain.value=.01;
    lf.connect(lg);lg.connect(pg.gain);p1.connect(pg);p2.connect(pg);pg.connect(master);p1.start();p2.start();lf.start();
    stops.push(()=>p1.stop(),()=>p2.stop(),()=>lf.stop())}
  amb={stop(){stops.forEach(f=>{try{f()}catch(e){}})}};
 }
 return{play,ambient,setCustom(c){custom=c||{}},get muted(){return muted},
  toggle(){muted=!muted;if(muted)stopAmb();else ambient(ambKind);return muted},setMuted(m){muted=!!m}};
})();
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button'))Snd.play('click')});

/* ---------- random ---------- */
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pickR=(r,a)=>a[Math.floor(r()*a.length)];
const shuffle=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const p2=n=>String(n).padStart(2,'0');

/* ---------- данные ---------- */
const FN_M=["Дмитрий","Сергей","Олег","Игорь","Максим","Артём","Кирилл","Павел","Андрей","Роман","Виктор","Глеб"];
const FN_F=["Ольга","Наталья","Юлия","Ирина","Анна","Екатерина","Светлана","Марина","Татьяна","Вера"];
const SN=[["Орлов","Орлова"],["Крылов","Крылова"],["Зайцев","Зайцева"],["Беляев","Беляева"],["Тихонов","Тихонова"],["Гусев","Гусева"],["Фомин","Фомина"],["Лебедев","Лебедева"],["Серов","Серова"],["Комаров","Комарова"],["Власов","Власова"],["Рябов","Рябова"]];
const COATS=["#3b4a5a","#5a3b3b","#2f3d34","#6b6252","#26282b","#4a3f5e","#58503a"];
const HAIRS=["#16110d","#4a3320","#8a6a3a","#b9b2a2","#2b2420"];
const SKINS=["#e0b99a","#d2a07f","#efcfb3","#c58f6e"];
const HL2={t:"Half-Life 2 (2 DVD)",r:18,p:890};
const ITEMS=[
 {t:"Need for Speed Underground 2",r:12,p:490},{t:"The Sims 2",r:12,p:520},{t:"Pro Evolution Soccer 4",r:0,p:390},
 {t:"Warcraft III: The Frozen Throne",r:12,p:430},{t:"Counter-Strike: Condition Zero",r:16,p:350},{t:"FIFA 2005",r:0,p:450},
 {t:"CD: «Ленинград» — Дачники",r:0,p:190},{t:"CD: Земфира — Вендетта",r:0,p:210},{t:"CD: Aphex Twin — Drukqs",r:0,p:360},
 {t:"CD: Ария — Крещение огнём",r:0,p:200},{t:"CD: Global Goon — Vatican Nitez",r:0,p:240},{t:"CD: Squarepusher — Ultravisitor",r:0,p:340},
 {t:"Age of Mythology",r:12,p:300},{t:"Prince of Persia: Warrior Within",r:16,p:420},{t:"CD-R болванки, 10 шт.",r:0,p:120}
];
const R18=[HL2,{t:"Doom 3",r:18,p:640},{t:"GTA: San Andreas",r:18,p:790},{t:"Hitman: Contracts",r:18,p:560}];
const SERIES_ABS={
 4:[{t:"Resident Evil",r:18,p:350},{t:"Resident Evil 2",r:18,p:350},{t:"Resident Evil 3: Nemesis",r:18,p:350}],
 5:[{t:"Silent Hill",r:18,p:350},{t:"Silent Hill 2",r:18,p:350},{t:"Silent Hill 3",r:18,p:350}],
 6:[{t:"Fallout",r:16,p:360},{t:"Fallout 2",r:16,p:360},{t:"Fallout Tactics",r:16,p:360}],
 7:[{t:"Half-Life",r:18,p:380},{t:"Half-Life: Opposing Force",r:18,p:380},{t:"Half-Life: Blue Shift",r:18,p:380}]
};
const SERIES_FAN=[{t:"Max Payne",r:16,p:300},{t:"Max Payne 2",r:16,p:420}];
const NOTES=["Торопится, смотрит на часы.","Листает рекламный буклет.","Спорит с продавцом о скидке.","Говорит по Nokia 6610.","Оставляет мокрые следы на кафеле.","Берёт подарок на Новый год.","Греет руки о стаканчик из фуд-корта.","Что-то напевает.","Уже второй раз возвращается за сдачей."];
const NOSCAN="Идёт к кассе по прямой и не сворачивает. Ценники не читает. Упавший стеллаж не заметил.";

const TEMPER={
 proud:{right:'polite',
  bag:{start:["«Вы меня за вора держите? Я тут каждый месяц покупаю!» Он выпрямляется и ждёт извинений.","«Я? Проверять? Вы хоть знаете, с кем разговариваете?» Подбородок вздёрнут."],ok:"«Ладно. Мне скрывать нечего. Смотрите»."},
  doc:{start:["«Документы? Я что, подозреваемый? Я взрослый человек!»","«Вы вообще имеете право? Я не школьник, чтобы мне документы совать!»"],ok:"«Вот. Только без намёков, пожалуйста»."},
  wrong:["Он оскорблённо отворачивается: «С такими манерами я и говорить не стану».","«Ну всё. Теперь вообще ничего не покажу». Он скрещивает руки."]},
 aggr:{right:'firm',
  bag:{start:["«А ты кто такой, чтоб в мою сумку лезть? Попробуй сам открой!» Он делает шаг вперёд.","«Отвали, охрана». Он прижимает сумку к боку и смотрит исподлобья."],ok:"«Да пожалуйста. Подавись»."},
  doc:{start:["«Паспорт тебе ещё? А больше ничего не надо?» Он смотрит сверху вниз.","«Сам себе документы покажи». Он давит плечом."],ok:"«На. Читай внимательно»."},
  wrong:["Он смеётся тебе в лицо и отступает на шаг.","«Шутишь, что ли?» Он толкает тебя плечом, проходя вперёд."]},
 nerv:{right:'soothe',
  bag:{start:["«Я... там личное! Не надо! Я просто...» Пальцы белеют на ремне. Он озирается.","«Что вам нужно? Я ничего не делал». Голос ломается на последних словах."],ok:"«Спасибо... извини. Вот, смотри»."},
  doc:{start:["«Документы... а зачем? Они дома, то есть... нет, вот они...» Он шарит по карманам.","«Я... можно позже? Я спешу, меня ждут». Он потеет, хотя в атриуме прохладно."],ok:"«Вот. Простите, я правда не хотел задерживать»."},
  wrong:["Он вздрагивает, будто ты ударил его. Губы дрожат.","Он отступает и смотрит на выход."]}
};
const APPROACH=[["polite","Вежливо объяснить правила"],["firm","Твёрдо потребовать"],["soothe","Успокоить и пошутить"]];
const CALM_BAG=["Молча открывает сумку.","«Конечно, пожалуйста», кладёт сумку на стойку.","Пожимает плечами и открывает молнию.","Показывает, не отрываясь от телефона."];
const CALM_DOC=["Молча протягивает документ.","«Держите», кладёт документ на стойку.","Достаёт документ из внутреннего кармана.","Показывает документ, не глядя на тебя."];

const DAYS=[
{n:1,date:"Понедельник, 13 декабря 2004",title:"Xtal · Хрусталь",
 pager:["Никита. Для остальных ты охранник в «Дисководе». Для меня — глаза на третьем этаже.","Сегодня Абсолюта не ищем. Научись стоять так, чтобы на тебя не смотрели. Пока тебе доступны только чек и сумка: допуск к остальному у тебя ещё не оформлен."],
 rules:["Чек и сумку сам не покажут: проси. Просьба стоит время.","Всё, что в сумке, должно быть в чеке. Лишнее — остановить.","Игры 18+ продаются с 18 лет. Документов пока нет, смотри на человека: «на вид».","Гордых успокаивает вежливость, наглых — твёрдость, пугливых — мягкость.","Пейджер ВОЗР сегодня не трогай."],
 plan:["normal","normal","normal","normal","thief","thief","underage","underage"],
 tv:"По ТВ: предновогодняя распродажа. Горожане берут кредиты на подарки. Диктор улыбается слишком долго.",inc:""},

{n:2,date:"Вторник, 14 декабря 2004",title:"Flim · Плёнка",
 pager:["Вчера вечером в атриуме человек четыре часа простоял у стенда с демо-версией. Не моргал. Камеры его не взяли.","Подозреваем Абсолюта Прохождения. Он убеждён, что у любой ситуации есть единственный правильный маршрут, а люди вокруг — фон. Живёт в чужом теле. Следи за тенями. Тебе открыли камеру у входа."],
 rules:["Под лампами атриума у человека две тени. Одна тень — это уже не человек.","Теперь можно перемотать запись камеры у входа.","Вызов ВОЗР — два за смену. Ошибка — не оплошность, а чья-то жизнь.","Памятка по мемориальным сущностям: при прямом контакте не провоцировать без угрозы."],
 plan:["normal","normal","normal","thief","thief","underage","abs","normal","normal"],
 tv:"На экране человек в тёмном пиджаке поднимает ладонь, будто просит тишины. Ты переключаешь канал. Он на каждом.",
 inc:"В 19:12 у стенда с демо-версиями неподвижно простоял человек. Двадцать посетителей не смогли потом вспомнить, как вышли из магазина."},

{n:3,date:"Среда, 15 декабря 2004",title:"Nannou · Нанну",
 pager:["Он понял, что мы смотрим на тени. Наш человек на входе видел две. Значит, Абсолют стал аккуратнее. Но он торопится: чек у него готов раньше, чем он вошёл в магазин.","Начальство ввело правило: без проверки документа решение не принимается. Среди документов уже находили фальшивые. Памятка в твоём шкафчике."],
 rules:["Документ обязателен: без него «Пропустить», «Остановить» и пейджер не работают.","Читай документ по памятке: у подделок всегда есть дефект.","Чек не может быть пробит раньше, чем человек вошёл в магазин.","Один признак Абсолюта — не повод. Нужны два."],
 plan:["normal","normal","normal","thief","thief","underage","abs","decoyShadow","forger","normal"],
 tv:"Канал 5 показывает метель. Через час метель повторяется кадр в кадр.",
 inc:"В 18:40 на третьем этаже десять минут горели все мониторы разом. Они показывали одного и того же человека. Он стоял в очереди в кассу."},

{n:4,date:"Четверг, 16 декабря 2004",title:"Ageispolis · Агеисполис",
 pager:["Время он больше не путает. Зато начал покупать так, как проходят игры: часть за частью, без выбора, глядя только вперёд. Но любителей серий в декабре — половина города.","В город ударили морозы: обогреватель теперь жрёт больше. Если у прилавка потемнеет — не дёргайся сразу к кобуре."],
 rules:["Все части одной серии подряд — признак Абсолюта.","Не читает ценники, не реагирует на происходящее — признак.","Документ обязателен для всех.","Два признака — звони. Один — просто человек."],
 plan:["normal","normal","normal","thief","thief","underage","abs","decoySeries","decoyTime","forger","normal"],
 tv:"Реклама телефонов. Реклама телефонов. Реклама телефонов. Ты не можешь вспомнить ни одного сегодняшнего сюжета.",
 inc:"В 19:05 на эскалаторе все двигались в одну сторону и в одном темпе. Посетитель, шедший против, был сбит с ног. Никто не обернулся."},

{n:5,date:"Пятница, 17 декабря 2004",title:"Rhubarb · Ревень",
 pager:["Впереди выходные, народ хлынул за подарками. Новое от начальства: кассир выкладывает крупные купюры в лоток охраны. Если чек больше 1000 р., сначала проверь деньги — по центру пошли фальшивки.","Абсолют всё ещё кружит по третьему этажу. Он перебирает серии, словно ищет ту, в которой нет тупиков."],
 rules:["Чек больше 1000 р.: проверь купюру в лотке, иначе решение не принять.","Сверяй номера сверху и снизу, водяной знак, нить и краску.","Тени. Время чека. Серия подряд. Походка по маршруту.","Два признака — звони. Один — просто человек."],
 plan:["normal","normal","thief","underage","abs","decoySeries","decoyNoscan","forger","counterfeit","normal"],
 tv:"Ведущий новостей зачитывает сводку погоды. За окном замерзает стекло, хотя диктор обещает оттепель.",
 inc:"В 19:18 в отделе музыки разом выключились все прослушки. Покупатели ещё пять минут стояли в наушниках и кивали в такт тишине."},

{n:6,date:"Суббота, 18 декабря 2004",title:"Stone in Focus · Камень в фокусе",
 pager:["Суббота. В атриуме не протолкнуться. Прохождение ускоряется: он снова путает время чеков и скупает серии целиком, но вокруг полно обычных нервных покупателей, похожих на него как две капли воды.","Не перепутай усталого человека с пустой оболочкой."],
 rules:["Документ и крупные купюры — обязательно.","Ложных совпадений сегодня больше: проверяй каждый признак дважды.","Лишние нарушения сегодня бьют по карману и по доверию ВОЗР."],
 plan:["normal","thief","underage","abs","decoyShadow","decoySeries","decoyTime","decoyNoscan","forger","counterfeit"],
 tv:"Старый советский фильм оборвался на середине фразы. До конца вечера на экране висит настроечная таблица.",
 inc:"В 18:55 на фуд-корте сорок человек одновременно отложили вилки и повернули головы к выходу из «Дисковода»."},

{n:7,date:"Воскресенье, 19 декабря 2004",title:"Ventolin · Вентолин",
 pager:["Последний день акции. Центр забит. Если он ударит сегодня — получим Вашингтон в миниатюре. Ты знаешь, что такое ожидание, когда на него отвечают.","Мне нужен результат. Любой. Бесплатных нарушений больше нет: решение принимаю не я, а протокол."],
 rules:["Тени. Время чека. Серия подряд. Походка по маршруту.","Документ и деньги — обязательно.","Два признака — звони. Один — просто человек.","Бесплатных нарушений нет. Каждая ошибка стоит дорого."],
 plan:["normal","thief","underage","abs","decoyShadow","decoySeries","decoyTime","decoyNoscan","forger","counterfeit","thief"],
 tv:"Телевизор молчит. В тёмном экране отражается комната с одной лампой.",
 inc:"В 19:30 в атриуме все остановились. Не было ни тревоги, ни объявления. Они ждали. Двенадцать минут."}
];

const ABS_CFG={
  2:{shadows:1,noscan:true,age:63,range:[55,95]},
  3:{shadows:2,time:true,noscan:true,age:22,range:[18,28]},
  4:{shadows:2,series:true,noscan:true,age:35,range:[28,45]},
  5:{shadows:2,series:true,noscan:true,age:41,range:[35,55]},
  6:{shadows:2,time:true,series:true,age:29,range:[24,40]},
  7:{shadows:2,time:true,series:true,age:47,range:[38,60]}
};

/* ---------- документы ---------- */
function mkDoc(r,c,fake,age){
  let type;
  if(age<14)type='Школьный дневник';
  else if(age<18)type=pickR(r,['Паспорт','Школьный дневник']);
  else type=(age<=26&&r()<.3)?'Студенческий билет':'Паспорт';
  if(fake)type=(c.role==='forger'&&age<=26&&r()<.5)?'Студенческий билет':'Паспорт';
  const by=2004-age,bm=1+Math.floor(r()*11),bd=1+Math.floor(r()*27);
  const d={type,name:c.name,by,bm,bd,age,defects:[],stamp:type==='Паспорт'?'ГУВД Санкт-Петербурга, оттиск чёткий':'печать деканата, оттиск чёткий',
    title:type==='Паспорт'?'ПАСПОРТ РФ':type==='Студенческий билет'?'СТУДЕНЧЕСКИЙ БИЛЕТ':'ДНЕВНИК',
    school:'Школа № '+(100+Math.floor(r()*400)),cls:(5+Math.floor(r()*6))+pickR(r,['А','Б','В']),
    num:'40 0'+(1+Math.floor(r()*4))+' № '+(100000+Math.floor(r()*899999)),until:'06.2005',im:1+Math.floor(r()*11),id:1+Math.floor(r()*27),iy:0};
  if(type==='Паспорт'){let iy=by+14;if(age>=20&&r()<.4)iy=Math.min(2004,by+20);d.iy=iy}
  if(fake){
    const pool=type==='Паспорт'?['issued','stamp','typo']:['expired','stamp','typo'];
    const n=1+(r()<.4?1:0);d.defects=shuffle(r,pool).slice(0,n);
    if(d.defects.includes('issued'))d.iy=by+8+Math.floor(r()*4);
    if(d.defects.includes('stamp'))d.stamp='оттиск смазан, прочесть нельзя';
    if(d.defects.includes('typo'))d.title=type==='Паспорт'?'ПАСПОРГ РФ':'СТУДЕНЧЕКИЙ БИЛЕТ';
    if(d.defects.includes('expired'))d.until='06.2003';
  }
  return d;
}
function docHTML(d){
  const bdate=`${p2(d.bd)}.${p2(d.bm)}.${d.by}`;
  if(d.type==='Школьный дневник')return `<div class="pd"><b>${d.title}</b><div>Ученик: ${esc(d.name)}</div><div>${d.school}, ${d.cls} класс</div><div>Год рождения: ${d.by}</div><div>Возраст: <b>${d.age}</b></div><div>Печать: школа, оттиск чёткий</div></div>`;
  if(d.type==='Студенческий билет')return `<div class="pd"><b>${d.title}</b><div>${esc(d.name)}</div><div>Дата рождения: ${bdate}</div><div>Возраст: <b>${d.age}</b></div><div>Действителен до: ${d.until}</div><div>Печать: ${d.stamp}</div></div>`;
  return `<div class="pd"><b>${d.title}</b><div>${esc(d.name)}</div><div>Дата рождения: ${bdate}</div><div>Возраст: <b>${d.age}</b></div><div>Выдан: ${p2(d.id)}.${p2(d.im)}.${d.iy}</div><div>Серия, номер: ${d.num}</div><div>Печать: ${d.stamp}</div></div>`;
}

/* ---------- купюры ---------- */
function mkBill(r,fake){
  const nom=pickR(r,[1000,1000,500]);
  const serial=pickR(r,['ХЛ','ЬЗ','АК','ТМ'])+' '+(1000000+Math.floor(r()*8999999));
  const b={nom,top:serial,bottom:serial,wm:'виден портрет',thread:'прощупывается, поблёскивает',ink:'краска чёткая, не пачкает',defects:[]};
  if(fake){
    const pool=['serial','wm','thread','ink'];b.defects=shuffle(r,pool).slice(0,1+(r()<.45?1:0));
    if(b.defects.includes('serial'))b.bottom=b.top.slice(0,-2)+String(10+Math.floor(r()*80));
    if(b.defects.includes('wm'))b.wm='на просвет не виден';
    if(b.defects.includes('thread'))b.thread='нарисована, не прощупывается';
    if(b.defects.includes('ink'))b.ink='цвет блёклый, пачкает пальцы';
  }
  return b;
}
function bigBasket(r,lim){for(let k=0;k<40;k++){const a=shuffle(r,ITEMS.filter(i=>i.r<=lim)).slice(0,3);if(a.reduce((x,i)=>x+i.p,0)>CONFIG.bigCheck)return a}return ITEMS.slice(0,3)}

/* ---------- посетители ---------- */
function pickNpc(r,role,day,used){
  let lo=18,hi=99;
  if(role==='underage'){lo=12;hi=17}
  else if(role==='normal'){lo=12}
  else if(role==='abs'){[lo,hi]=ABS_CFG[day].range}
  const ok=n=>(!n.only||n.only.includes(role));
  let pool=NPCS.filter(n=>n.age>=lo&&n.age<=hi&&ok(n));
  if(!pool.length&&role==='abs')pool=NPCS.filter(n=>n.age>=18&&ok(n));
  const fresh=pool.filter(n=>!used.has(n.file));
  const src=fresh.length?fresh:pool;
  if(!src.length)return null;
  const n=pickR(r,src);used.add(n.file);return n;
}
function mk(r,day,role,used){
  const npc=role==='anton'?ANTON:pickNpc(r,role,day,used||new Set());
  let female=r()<.42;
  let age=18+Math.floor(r()*36);
  if(role==='underage')age=12+Math.floor(r()*6);
  if(role==='abs')age=ABS_CFG[day].age;
  if(role==='anton')age=24;
  if(npc){female=role==='anton'?false:npc.gender==='f';age=typeof npc.age==='number'?npc.age:age}
  const c={role,female,age,
    name:role==='anton'?"Антон Авдеев":(npc&&npc.name)?npc.name:(female?pickR(r,FN_F)+" "+pickR(r,SN)[1]:pickR(r,FN_M)+" "+pickR(r,SN)[0]),
    coat:pickR(r,COATS),hair:pickR(r,HAIRS),skin:pickR(r,SKINS),
    hat:r()<.4,hatc:pickR(r,["#2a3a50","#6b2f2f","#3c3c3c","#4a5a3a"]),scarf:r()<.55,scarfc:pickR(r,["#a33","#348","#c93","#888"]),
    shadows:2,items:[],bag:[],note:pickR(r,NOTES),eo:10+Math.floor(r()*5),ro:3+Math.floor(r()*5),
    timeBad:false,violation:null,sprite:null,total:0,doc:null,bill:null,
    shown:{rc:false,cam:false},st:{doc:'closed',bag:'closed'},wr:{doc:0,bag:0},tp:{doc:'calm',bag:'calm'},tl:{doc:0,bag:0},
    ol:{doc:'',bag:''},dk:null,react:'',moneyChecked:false,
    calmBag:pickR(r,CALM_BAG),calmDoc:pickR(r,CALM_DOC)};
  if(npc)c.sprite=enc(npc.file);
  const plain=(role==='abs'||role==='anton');
  const aBag=role==='thief'?.6:plain?0:.35;
  const aDoc=(role==='forger'||role==='underage')?.55:plain?0:.3;
  if(r()<aBag){c.tp.bag=pickR(r,['proud','aggr','nerv']);c.tl.bag=Math.floor(r()*2)}
  if(r()<aDoc){c.tp.doc=pickR(r,['proud','aggr','nerv']);c.tl.doc=Math.floor(r()*2)}
  const lim=age>=18?18:(age>=16?16:12);
  const okItems=ITEMS.filter(i=>i.r<=lim);
  const base=()=>{const n=1+Math.floor(r()*2);return shuffle(r,okItems).slice(0,n)};
  let fakeDoc=false,shownAge=age,fakeBill=false;
  switch(role){
   case'normal':c.items=(day>=CONFIG.unlock.money&&r()<.3)?bigBasket(r,lim):base();break;
   case'thief':{c.items=base();const extra=shuffle(r,ITEMS.filter(i=>!c.items.includes(i)&&i.r<=lim))[0];c.bag=c.items.concat([extra]);c.violation='theft';c.note="Рюкзак тяжелее, чем должен быть. "+c.note;break}
   case'underage':c.items=[pickR(r,R18)].concat(r()<.5?base().slice(0,1):[]);c.violation='underage';
     if(age>=14&&r()<.45){fakeDoc=true;shownAge=18+Math.floor(r()*9)}break;
   case'forger':c.items=base();c.violation='forged';fakeDoc=true;c.note="Нервно поправляет воротник. "+c.note;break;
   case'counterfeit':c.items=bigBasket(r,18);c.violation='counterfeit';fakeBill=true;break;
   case'abs':{const a=ABS_CFG[day];c.items=(a.series&&SERIES_ABS[day])?SERIES_ABS[day].slice():base();
     if(a.shadows!=null)c.shadows=a.shadows;
     if(a.time)c.timeBad=true;
     if(a.noscan)c.note=NOSCAN;
     c.calmBag="Молча кладёт сумку на стойку и открывает. Не задаёт вопросов, не смотрит на тебя.";
     c.calmDoc="Молча протягивает документ. Рука двигается ровно, как по рельсам.";break}
   case'decoyShadow':c.items=base();c.shadows=1;c.note="Стоит у колонны, вторая лампа перекрыта. Долго выбирает диски, сравнивает цены.";break;
   case'decoySeries':c.items=SERIES_FAN.slice();c.note="Обсуждает с другом сюжет и спорит, какая часть лучше. Читает ценники.";break;
   case'decoyTime':c.items=base();c.timeBad=true;c.note="Чек из соседнего отдела сети: пробил там, пока вы не видели, и вернулся за сдачей. Нервничает.";break;
   case'decoyNoscan':c.items=base();c.note=NOSCAN+" На груди бейдж «Электроника, склад».";break;
   case'anton':c.items=[];c.bag=[HL2,{t:"Шаурма куриная в лаваше"}];c.violation='theft';
     c.note="Ничего не выбирает. Простоял двадцать минут у коробок Half-Life 2. Одна рука в кармане куртки. «Мне всё равно, я просто посмотреть».";
     c.calmBag="Пожимает плечами и открывает куртку. Спорить ему не хочется.";c.calmDoc="Протягивает паспорт, не глядя. «Берите».";break;
  }
  if(!c.bag.length&&role!=='anton')c.bag=c.items.slice();
  c.total=c.items.reduce((a,i)=>a+i.p,0);
  c.docFake=fakeDoc;
  c.doc=mkDoc(r,c,fakeDoc,shownAge);
  if(c.total>CONFIG.bigCheck)c.bill=mkBill(r,fakeBill);
  const ls=age>=18?3:1;c.look=Math.max(8,age+Math.floor(r()*(2*ls+1))-ls);
  if(npc)c.look=(typeof npc.look==='number')?npc.look:(typeof npc.age==='number'?npc.age:age);
  else if(fakeDoc&&role==='underage')c.look=age;
  return c;
}
function buildQueue(day){
  const d=DAYS[day-1],r=rng(S.seed+day*7919);
  const plan=d.plan.slice();
  if(day>=2&&r()<.55)plan.push('anton');
  let q=shuffle(r,plan);
  if(day>1){const i=q.indexOf('abs');if(i<2){const j=2+Math.floor(r()*(q.length-2));[q[i],q[j]]=[q[j],q[i]]}}
  const used=new Set();
  return q.map(role=>mk(r,day,role,used));
}

/* ---------- встроенные SVG-заглушки ---------- */
function memoryCreatureSVG(mode){
  const tilt=mode===1?-5:mode===2?6:mode===3?-2:0;
  const sc=mode===0?1:mode===1?1.08:mode===2?1.2:mode===3?1.35:mode===4?1.65:1;
  const maw=mode===4?'<ellipse cx="100" cy="78" rx="22" ry="18" fill="#180506"/><path d="M80 74 L86 84 L92 72 L98 85 L104 72 L110 84 L118 74" stroke="#d8cdb4" stroke-width="2.2" fill="none"/>'
    :'<ellipse cx="100" cy="78" rx="15" ry="9" fill="#1a0909"/><path d="M87 78 Q100 72 113 78" stroke="#c8b994" stroke-width="1.6" fill="none"/>';
  return `<svg viewBox="0 0 200 270" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Абсолют Памяти">
<defs>
 <radialGradient id="mpetal" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="#f2e4b0"/><stop offset="70%" stop-color="#c9b46e"/><stop offset="100%" stop-color="#5d5131"/></radialGradient>
 <linearGradient id="mroot" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#19211b"/><stop offset="100%" stop-color="#070908"/></linearGradient>
</defs>
<g transform="translate(100 135) scale(${sc}) rotate(${tilt}) translate(-100 -135)">
 <path d="M78 265 C74 210 76 160 88 112 L112 112 C124 160 126 210 122 265 Z" fill="url(#mroot)"/>
 <path d="M88 115 C64 132 52 162 46 210 M112 115 C136 132 148 162 154 210 M92 125 C84 175 88 220 72 260 M108 125 C116 175 112 220 128 260 M100 112 L100 265" stroke="#0d120f" stroke-width="6" stroke-linecap="round" fill="none"/>
 <path d="M84 128 C70 156 58 175 56 205 M116 128 C130 156 142 175 144 205" stroke="#2a352c" stroke-width="2" fill="none"/>
 <g>
  <ellipse cx="100" cy="48" rx="18" ry="30" fill="url(#mpetal)"/>
  <ellipse cx="68" cy="64" rx="28" ry="15" transform="rotate(-24 68 64)" fill="url(#mpetal)"/>
  <ellipse cx="132" cy="64" rx="28" ry="15" transform="rotate(24 132 64)" fill="url(#mpetal)"/>
  <ellipse cx="74" cy="96" rx="26" ry="14" transform="rotate(28 74 96)" fill="url(#mpetal)"/>
  <ellipse cx="126" cy="96" rx="26" ry="14" transform="rotate(-28 126 96)" fill="url(#mpetal)"/>
  <circle cx="100" cy="78" r="22" fill="#3a231b"/>
  ${maw}
 </g>
</g></svg>`;
}
function racismAbsSVG(angry){
  return `<svg viewBox="0 0 200 280" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Абсолют расизма">
  <defs><linearGradient id="rsuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#1d2228"/><stop offset="100%" stop-color="#0b0d10"/></linearGradient></defs>
  <path d="M68 280 L76 112 Q100 96 124 112 L132 280 Z" fill="url(#rsuit)"/>
  <path d="M92 108 L100 165 L108 108" fill="#101317" stroke="#47515e" stroke-width="2"/>
  <path d="M74 112 L52 205 L66 210 L84 135 M126 112 L148 205 L134 210 L116 135" fill="#161a1f"/>
  <path d="M78 46 Q100 32 122 46 L118 66 Q100 56 82 66 Z" fill="#dfd2b0"/>
  <path d="M80 54 L76 86 L100 104 L124 86 L120 54 Q100 46 80 54 Z" fill="#cfd3d6"/>
  <path d="M82 76 L96 73 M118 76 L104 73" stroke="#181c20" stroke-width="3.2"/>
  ${angry?'<path d="M88 94 Q100 88 112 94" stroke="#221818" stroke-width="2.5" fill="none"/>':'<line x1="90" y1="93" x2="110" y2="93" stroke="#2a2a2a" stroke-width="2"/>'}
  </svg>`;
}
function memSlideSVG(idx){
  const bg=['#070c0e','#060a0d','#05080b','#070506'][idx]||'#050809';
  return `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="450" fill="${bg}"/>
  <rect x="0" y="340" width="800" height="110" fill="#131918"/>
  <rect x="0" y="338" width="800" height="4" fill="#2e3b38"/>
  <g transform="translate(260 -15) scale(1.4)">${memoryCreatureSVG(idx)}</g>
  </svg>`;
}
function hospitalBgSVG(){
  return `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#172427"/><stop offset="100%" stop-color="#0d1517"/></linearGradient></defs>
  <rect width="800" height="450" fill="url(#hw)"/>
  <rect x="0" y="310" width="800" height="140" fill="#0b1113"/>
  <rect x="60" y="65" width="160" height="190" fill="#070c10" stroke="#2c3d42" stroke-width="6"/>
  <line x1="140" y1="65" x2="140" y2="255" stroke="#2c3d42" stroke-width="5"/>
  <line x1="60" y1="150" x2="220" y2="150" stroke="#2c3d42" stroke-width="5"/>
  <rect x="490" y="130" width="185" height="135" rx="6" fill="#1a1e20" stroke="#364144" stroke-width="4"/>
  <rect x="504" y="144" width="157" height="104" fill="#3a6b8c"/>
  <rect x="465" y="265" width="235" height="90" fill="#182122" stroke="#2d3c3e" stroke-width="3"/>
  <ellipse cx="385" cy="360" rx="140" ry="65" fill="#d3d8d5" opacity=".18"/>
  <path d="M350 325 L362 390 L422 390 L434 325 Z" fill="#b7352c"/>
  <path d="M366 325 L374 390 M392 325 L392 390 M418 325 L410 390" stroke="#ece6d4" stroke-width="8"/>
  <circle cx="372" cy="322" r="10" fill="#f1df9f"/><circle cx="392" cy="316" r="12" fill="#f6e7b2"/><circle cx="412" cy="321" r="10" fill="#ebd68d"/><circle cx="382" cy="325" r="9" fill="#f7ebbf"/><circle cx="402" cy="325" r="9" fill="#edd893"/>
  </svg>`;
}

/* ---------- портрет и кабинка ---------- */
function portrait(c,customBg){
  const k=c.age<16?.82:1;
  const f=c.female;
  const hair=f?`<path d="M74 80 Q72 46 100 46 Q128 46 126 80 L130 118 L116 112 L116 82 Q100 60 84 82 L84 112 L70 118 Z" fill="${c.hair}"/>`
            :`<path d="M76 74 Q78 48 100 48 Q122 48 124 74 Q112 60 100 60 Q88 60 76 74Z" fill="${c.hair}"/>`;
  const hat=c.hat?`<path d="M74 68 Q76 38 100 38 Q124 38 126 68 Z" fill="${c.hatc}"/><rect x="72" y="64" width="56" height="9" rx="3" fill="${c.hatc}"/>`:'';
  const scarf=c.scarf?`<rect x="80" y="98" width="40" height="13" rx="6" fill="${c.scarfc}"/>`:'';
  const body=c.sprite
   ? `<image href="${c.sprite}" x="28" y="18" width="144" height="220" preserveAspectRatio="xMidYMax meet"/>`
   : `<rect x="82" y="228" width="14" height="10" fill="#111"/><rect x="104" y="228" width="14" height="10" fill="#111"/>
<path d="M60 232 L66 120 Q100 104 134 120 L140 232 Z" fill="${c.coat}"/>
<path d="M100 112 L100 232" stroke="rgba(0,0,0,.35)" stroke-width="2"/>
<rect x="92" y="94" width="16" height="20" fill="${c.skin}"/>
<circle cx="100" cy="76" r="25" fill="${c.skin}"/>
${hair}${hat}${scarf}
<circle cx="91" cy="78" r="2.4" fill="#1a1410"/><circle cx="109" cy="78" r="2.4" fill="#1a1410"/>
<path d="M93 90 Q100 94 107 90" stroke="#4a2a20" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 200 270" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Посетитель. Теней на полу: ${c.shadows}">
<defs>
<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7a72"/><stop offset="1" stop-color="#2c3732"/></linearGradient>
</defs>
${customBg?'':'<rect width="200" height="270" fill="#0f1513"/>'}
${customBg?'':'<rect y="193" width="200" height="77" fill="url(#fl)"/><rect y="193" width="200" height="1.5" fill="#8fa198"/>'}
<g transform="translate(0 -33)"><g transform="translate(100 238) scale(${k}) translate(-100 -238)">${body}</g></g>
</svg>`;
}
function deskShade(c){
  const n=Math.max(0,Math.min(2,c.shadows|0));
  if(!n)return '';
  const T=ART.shadowTop,op=ART.shadowOpacity;
  const r=`<polygon points="46,${T} 56,${T} 97,100 66,100" fill="url(#dsg)"/>`;
  const l=`<polygon points="44,${T} 54,${T} 34,100 3,100" fill="url(#dsg)"/>`;
  return `<svg class="dshade" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="dsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="1"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient><filter id="dsb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter></defs><g filter="url(#dsb)" opacity="${op}">${r}${n>=2?l:''}</g></svg>`;
}
function boothHTML(c,plate,extraClass,customInner){
  const custom=!!ART.bg,ar=ART.view&&ART.viewRatio?ART.viewRatio:.8;
  const deskImg=(c&&c.shadows>=2&&ART.viewShadow)?ART.viewShadow:ART.view;
  return `<section class="booth ${extraClass||''}" style="--ar:${ar};--cs:${(ART.charScale||100)/100};--cy:${ART.charY||0}">
  <div class="bgimg ${custom?'custom':''}" style="background-image:url(${ART.bg||IMG.STREET})"></div>
  <div class="chars">${customInner||portrait(c,custom)}</div>
  ${deskImg?`<img class="fg" src="${deskImg}" alt="">`:'<div class="fgdesk"></div>'}
  ${ART.viewShadow?'':(c?deskShade(c):'')}
  <div class="scan"></div>${plate||''}</section>`;
}

/* ---------- состояние ---------- */
let S,sh;
function newGame(){
  clearEvTimers();
  S={seed:Math.floor(Math.random()*1e6),day:0,money:CONFIG.startMoney,trust:4,innocents:0,absCaught:0,incidents:0,
  cold:0,hungry:0,momPaid:0,momMissed:0,rentDebt:0,free:CONFIG.freeErrors[0],morn:null,antonStopped:0,antonPassed:0,
  memEventDone:false,memSurvived:false,racEventDone:false,racSurvived:false};
}
newGame();

/* ---------- заставка ---------- */
function title(){
  newGame();Snd.ambient('off');
  app.innerHTML=`<div class="screen">
  <div class="hero" style="background-image:url(${ART.bg||IMG.STREET})"><div class="in">
   <div class="sub">Декабрь 2004. Санкт-Петербург</div>
   <h1>Смена<br>в «Дисководе»</h1>
   <p style="max-width:560px">Ты Никита Корнеев. Днём охраняешь магазин дисков и игр в торговом центре. Вечером докладываешь Всемирной организации по защите разума. В толпе у выхода ходит Абсолют, который не знает, что вокруг него живые люди.</p>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="go">Начать</button><button class="btn ghost" id="mu">Звук: ${Snd.muted?'выкл':'вкл'}</button></div>
   <div class="small">7 смен · жёсткая экономика · ветки выживания. Звук включится после нажатия «Начать».</div>${PROBLEMS.length?`<div class="inc"><b>Проверьте assets.js:</b><br>${PROBLEMS.map(esc).join("<br>")}</div>`:""}
  </div></div></div>`;
  $('#go').onclick=()=>{Snd.play('door');brief(1)};
  $('#mu').onclick=()=>{Snd.toggle();DB.set('mute',Snd.muted);title()};
}
function overlay(html,wide){
  const o=document.createElement('div');o.className='ov';o.innerHTML=`<div class="box ${wide?'wide':''}"><button class="x">Закрыть</button>${html}</div>`;
  o.onclick=e=>{if(e.target===o||e.target.classList.contains('x')){o.remove();if(o._onclose)o._onclose()}};
  document.body.appendChild(o);o.querySelector('.x').focus();return o;
}

/* ---------- памятка ---------- */
function memoHTML(day){
  let h='<div class="rules memo"><h3>Памятка охранника «Дисковода»</h3>';
  h+='<h4>Люди</h4><ul><li>Гордый обижается на недоверие: говори вежливо и объясняй правила.</li><li>Наглый уважает только твёрдость: требуй без извинений.</li><li>Пугливый боится самого факта проверки: успокой и пошути.</li><li>Две неудачные попытки подряд, и человек откажется. Это жалоба и нарушение.</li></ul>';
  if(day>=2){
    h+='<h4>Абсолюты (инструкция ВОЗР)</h4><ul><li>Маскирующийся Абсолют выявляется по двум признакам (тени, время чека, серия подряд, походка).</li><li>При прямом появлении нескрытого Абсолюта (дело № 04-0612/С) запрещено первыми открывать огонь или резко доставать оружие — выдержка важнее реакции.</li></ul>';
  }
  if(day>=CONFIG.unlock.doc){
    const r=rng(5),c={name:'Сергей Орлов',role:'x'};
    h+='<h4>Как понять фальшивый документ</h4><ul><li>Паспорт выдают с 14 лет. Если дата выдачи раньше 14-летия, это подделка.</li><li>Печать должна быть чёткой. Смазанная или отсутствующая означает подделку.</li><li>Опечатка в названии («ПАСПОРГ», «СТУДЕНЧЕКИЙ») означает подделку.</li><li>Студенческий действителен до 06.2005. Просроченный не годится.</li><li>Возраст по документу должен сходиться с «на вид». Подросток не бывает 25-летним.</li></ul>';
    h+=`<div class="doc pdoc" style="max-width:300px;margin-top:6px"><h4>Образец настоящего</h4>${docHTML(mkDoc(r,c,false,30))}</div>`;
  }
  if(day>=CONFIG.unlock.money){
    h+='<h4>Как понять фальшивую купюру</h4><ul><li>Номер сверху и снизу должен совпадать.</li><li>На просвет виден водяной знак (портрет).</li><li>Защитная нить прощупывается и поблёскивает.</li><li>Краска чёткая и не пачкает пальцы.</li><li>Достаточно одного расхождения.</li></ul>';
  }
  return h+'</div>';
}

/* ---------- утро и смена ---------- */
function brief(n){
  clearEvTimers();
  S.day=n;const d=DAYS[n-1];
  Snd.ambient('off');Snd.play('pager');
  let morn='';
  if(S.morn)morn=`<div class="morn">${S.morn.img?`<div class="strip" style="background-image:url(${S.morn.img})"></div>`:''}${S.morn.lines.map(l=>`<p>${l}</p>`).join('')}<div class="free">Бесплатных нарушений сегодня: ${S.free}</div></div>`;
  app.innerHTML=`<div class="screen">
   <div class="dayhead"><div class="date">${d.date} · День ${n} из ${CONFIG.totalDays}</div><h2>${d.title}</h2></div>
   ${morn}
   <div class="brief">
    <div class="pager"><div class="hd"><span>ПЕЙДЖЕР ВОЗР</span><span>05:52</span></div>${d.pager.map(p=>`<p>${p}</p>`).join('')}<p>— О.</p></div>
    <div class="rules"><h3>Правила на смену</h3><ul>${d.rules.map(x=>`<li>${x}</li>`).join('')}</ul><p class="small" style="color:#6b5f3e;margin-top:8px">Штраф за лишнее нарушение сегодня: ${CONFIG.penalty[n-1]} р.</p></div>
   </div>
   <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="go">Выйти на смену</button><button class="btn ghost" id="memo">Памятка</button><button class="btn ghost" id="poster">Плакат ВОЗР</button></div>
  </div>`;
  $('#go').onclick=()=>startShift(n);
  $('#memo').onclick=()=>overlay(memoHTML(n));
  $('#poster').onclick=()=>overlay(`<img src="${IMG.POSTER}" alt="Плакат ВОЗР: как правильно обращаться с абсолютами">`);
}
function startShift(n){
  const r=rng(S.seed+n*3571);
  const me=CONFIG.memoryEvent;
  const re=CONFIG.racismEvent;
  let memSlot=-1,racSlot=-1;
  if(!S.memEventDone && n>=me.minDay && n<=me.maxDay && r()<me.chance){
    memSlot=3+Math.floor(r()*2);
  }
  if(!S.racEventDone && n>=re.minDay && n<=re.maxDay && r()<re.chance){
    racSlot=(memSlot>=0?6:4)+Math.floor(r()*2);
  }
  sh={day:n,q:buildQueue(n),i:0,clock:900,charges:n>=2?2:0,errors:0,innocentTodayErr:0,free:S.free,
    absMissed:false,absCaught:false,decided:false,innocentToday:false,antonStop:false,antonPass:false,
    memSlot,memTriggered:false,memSurvivedToday:false,
    racSlot,racTriggered:false};
  Snd.ambient('mall');
  nextCustomer();
}
function hud(){
  const over=sh.errors>sh.free;
  return `<div class="hud"><span>День ${sh.day}/${CONFIG.totalDays} · ${DAYS[sh.day-1].title.split(' · ')[0]}</span><span class="clock">${fmt(sh.clock)}</span>
  <span>Пейджер: ${sh.day>=2?sh.charges:'—'}</span><span class="${over?'bad':''}">Нарушения: ${sh.errors} (бесплатно ${sh.free}, потом ${CONFIG.penalty[sh.day-1]} р.)</span><span>${S.money} р.</span><span class="sp"></span>
  <button id="memo">Правила</button><button id="memo2">Памятка</button><button id="mu">Звук: ${Snd.muted?'выкл':'вкл'}</button></div>`;
}
function nextCustomer(){
  if(!sh.memTriggered && sh.memSlot>=0 && sh.i===sh.memSlot){
    sh.memTriggered=true;
    S.memEventDone=true;
    return startMemoryEvent();
  }
  if(!sh.racTriggered && sh.racSlot>=0 && sh.i===sh.racSlot){
    sh.racTriggered=true;
    S.racEventDone=true;
    return startRacismEvent();
  }
  if(sh.i>=sh.q.length||sh.clock>=CONFIG.shiftEnd){
    for(let j=sh.i;j<sh.q.length;j++)if(sh.q[j].role==='abs')sh.absMissed=true;
    return endShift(sh.i<sh.q.length,false);
  }
  sh.cur=sh.q[sh.i];sh.decided=false;sh.clock+=CONFIG.clockStep;
  const c=sh.cur;c.entry=sh.clock-c.eo;c.rt=c.timeBad?c.entry-(2+c.ro%4):c.entry+c.ro;
  c.btnSwapped=false;
  const baseBtns=['pass','stop','rep'];
  const rBtn=rng(S.seed+sh.day*131+sh.i*17);
  c.btnOrder=(S.hungry>=2)?shuffle(rBtn,baseBtns):baseBtns;
  Snd.play('door');draw();
}

/* =====================================================
   СОБЫТИЕ 1: АБСОЛЮТ ПАМЯТИ У ПРИЛАВКА
   ===================================================== */
function startMemoryEvent(){
  clearEvTimers();
  Snd.ambient('memory');
  Snd.play('sting');
  const visual=MEM.counter
    ? `<img src="${MEM.counter}" alt="Абсолют Памяти" style="width:100%;height:100%;object-fit:contain;object-position:bottom center;display:block">`
    : memoryCreatureSVG(0);
  app.innerHTML=`${hud()}
  <div class="stage">
    ${boothHTML(null,`<div class="plate danger"><span>ОБЪЕКТ № 04-0612/С</span><span class="q">БЕЗ МАСКИРОВКИ</span></div>`,'mem-cold',visual)}
    <section class="desk">
      <div class="doc alert wide">
        <h4>Внештатный контакт</h4>
        <p>Музыка в торговом центре обрывается. Воздух у стойки мгновенно леденеет, а лампы под потолком тускнеют до синюшного света.</p>
        <p>Прямо к прилавку — без маскировки, без человеческого лица — подходит трёхметровая фигура из переплетённых чёрных корней. Вместо головы у неё крупный бледный цветок.</p>
        <p>Покупатели позади будто не замечают её. Существо останавливается прямо перед тобой. Под форменной курткой тяжёлым грузом лежит табельный пистолет ВОЗР.</p>
      </div>
      <div class="doc cam wide">
        <h4>ДАТЧИКИ ЗАЛА</h4>
        <div>ТЕМПЕРАТУРА: −4.2 °C (РЕЗКОЕ ПАДЕНИЕ)</div>
        <div>КАМЕРА У ВХОДА: [НЕТ СИГНАЛА]</div>
      </div>
    </section>
  </div>
  <div class="acts two">
    <button class="gun" id="ev-gun">Достать пистолет<small>вытащить оружие немедленно</small></button>
    <button class="watch" id="ev-watch">Стоять и смотреть<small>не делать резких движений</small></button>
  </div>`;
  $('#memo').onclick=()=>{const d=DAYS[sh.day-1];overlay(`<div class="rules"><h3>Правила</h3><ul>${d.rules.map(x=>`<li>${x}</li>`).join('')}</ul></div>`)};
  $('#memo2').onclick=()=>overlay(memoHTML(sh.day));
  $('#mu').onclick=()=>{Snd.toggle();DB.set('mute',Snd.muted);startMemoryEvent()};
  $('#ev-gun').onclick=memPullFirst;
  $('#ev-watch').onclick=memWatch;
}

function memPullFirst(){
  clearEvTimers();
  Snd.play('gun');
  evLater(()=>Snd.play('crunch'),180);
  const bg=MEM.choke
    ? `<img src="${MEM.choke}" alt="Абсолют душит Никиту">`
    : `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="450" fill="#120506"/><g transform="translate(230 -35) scale(1.75)">${memoryCreatureSVG(4)}</g><path d="M0 450 C140 310 260 230 370 210 M800 450 C660 310 540 230 430 210" stroke="#080c09" stroke-width="46" stroke-linecap="round"/></svg>`;
  app.innerHTML=`<div class="screen">
    <div class="evframe shake">
      <div class="slide on">${bg}</div>
      <div class="vign"></div><div class="scan"></div>
    </div>
    <div class="evcaption">
      <p>Пальцы едва касаются рукояти — и чёрные отростки выстреливают через прилавок быстрее, чем ты успеваешь выдохнуть.</p>
      <p>Ледяная хватка смыкается на горле. Существо поднимает тебя над полом, душит до чёрных кругов перед глазами, а затем с силой отшвыривает в стеллаж с дисками. Коробки с грохотом сыплются на кафель. Пистолет отлетает к стойке.</p>
    </div>
    <div class="acts two">
      <button class="stop" id="ev-flee">Сбежать<small>бросить пост и вырваться из зала</small></button>
      <button class="gun" id="ev-fight">Драться<small>подняться и дать отпор</small></button>
    </div>
  </div>`;
  $('#ev-flee').onclick=memFlee;
  $('#ev-fight').onclick=memFight;
}

function memFlee(){
  clearEvTimers();
  Snd.ambient('off');
  Snd.play('door');
  evLater(()=>Snd.play('phone'),220);
  playScenes([{
    bg:'fff',
    text:`Ты вскакиваешь на четвереньки и, давясь кашлем, вылетаешь через служебный выход на морозный Невский.
Мобильный разрывается в кармане через три минуты.
Орлова: Никита? Где ты?
Никита: Он... там был Абсолют Памяти. Без маскировки. Он чуть не задушил меня.
Орлова: Я вижу пустой пост на резервных камерах. Ты достал оружие вопреки протоколу, а потом просто сбежал и оставил гражданских в зале.
Никита: Мне надо было сдохнуть там?!
Орлова: Тебе надо было выполнять инструкции. Это непрофессионализм, Корнеев. Завтра утром сдашь удостоверение, пистолет и пейджер. Ты уволен.`
  }],()=>ending('fired_mem'));
}

function memFight(){
  clearEvTimers();
  Snd.play('crunch');
  evLater(()=>Snd.play('crunch'),260);
  app.innerHTML=`<div class="screen">
    <div class="evframe shake">
      <div class="slide on" style="background:#0a0304"><svg viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="450" fill="#090304"/><g transform="translate(240 -20) scale(1.6)">${memoryCreatureSVG(4)}</g></svg></div>
      <div class="vign"></div><div class="scan"></div>
    </div>
    <div class="evcaption">
      <p>Ты бросаешься вперёд, пытаясь дотянуться до пистолета и ударить существо в основание стебля.</p>
      <p>Отростки перехватывают оба твоих запястья. Сухой двойной хруст заглушает шум торгового центра — Абсолют без усилия ломает тебе обе руки. Боль гасит свет в глазах...</p>
    </div>
    <button class="btn" id="ev-wake">Очнуться</button>
  </div>`;
  $('#ev-wake').onclick=memHospital;
}

function memHospital(){
  clearEvTimers();
  Snd.ambient('room');
  const lines=[
    {t:"Спустя три дня. Больничная палата на окраине Петербурга. Обе руки в тяжёлом гипсе, но жить можно.",pop:false},
    {t:"На тумбочке гудит старый телевизор. Ты приноровился подцеплять попкорн из ведёрка прямо зубами и хрумкаешь под вечернюю передачу. «Ничего... Кости срастутся. Всё уже позади. Всё будет хорошо».",pop:true},
    {t:"*Хрум... хрум...* В коридоре за дверью вдруг стихают шаги медсестёр. Воздух в палате становится ледяным.",pop:true},
    {t:"Телевизор начинает рябить. Из тёмного угла слева от кровати что-то медленно выплывает в свет экрана...",pop:false,creep:true}
  ];
  const bgStyle=MEM.hospitalBg?`background-image:url('${esc(MEM.hospitalBg)}')`:'';
  const bgSvg=MEM.hospitalBg?'':`<div style="position:absolute;inset:0;z-index:0">${hospitalBgSVG()}</div>`;
  const creepVisual=MEM.hospitalCreep
    ? `<img src="${MEM.hospitalCreep}" alt="Абсолют Памяти">`
    : memoryCreatureSVG(3);

  app.innerHTML=`<div class="screen">
    <div class="hosp" id="hosp" style="${bgStyle}">
      ${bgSvg}
      <div class="tvglow"></div>
      <div class="creep" id="creep">${creepVisual}</div>
      <div class="blackout" id="blk"></div>
      <div class="box" id="hbox">
        <div class="vt" id="hvt"></div>
        <div class="small" id="hhint" style="margin-top:8px;color:var(--lamp)">Нажми, чтобы продолжить ▶</div>
      </div>
    </div>
  </div>`;

  let step=0,creeping=false;
  const show=()=>{
    const cur=lines[step];
    $('#hvt').textContent=cur.t;
    if(cur.pop)Snd.play('popcorn');
    if(cur.creep){
      creeping=true;
      $('#hbox').classList.add('dread');
      $('#hhint').textContent='...';
      Snd.ambient('memory');
      $('#creep').classList.add('go');
      evLater(()=>{
        Snd.play('sting');
        $('#blk').classList.add('on');
        evLater(()=>ending('death_hospital'),950);
      },4900);
    }
  };
  show();
  $('#hosp').onclick=()=>{
    if(creeping)return;
    step++;
    if(step<lines.length)show();
  };
}

function memWatch(){
  clearEvTimers();
  const useCustom=MEM.slides.length>0;
  const total=useCustom?MEM.slides.length:4;
  const captions=[
    "Ты замираешь, убрав руки от куртки. Бледный цветок медленно склоняется к прилавку...",
    "Лепестки едва слышно шуршат, как сухая бумага. Существо подступает ближе, вглядываясь в твоё лицо.",
    "Внутри цветка нет глаз, но ты кожей чувствуешь тяжёлый, изучающий взгляд. Время в зале будто вязнет.",
    "Он стоит в полуметре от тебя и не отводит цветок. Ещё секунда — и нужно что-то решить."
  ];
  const slidesHTML=Array.from({length:total},(_,idx)=>{
    const inner=useCustom?`<img src="${MEM.slides[idx]}" alt="Абсолют наблюдает">`:memSlideSVG(idx);
    return `<div class="slide ${idx===0?'on':''}" data-sl="${idx}">${inner}</div>`;
  }).join('');

  app.innerHTML=`<div class="screen">
    <div class="evframe" id="watch-stage">
      ${slidesHTML}
      <div class="vign"></div><div class="scan"></div>
    </div>
    <div class="evcaption cold" id="watch-cap">${captions[0]}</div>
    <div id="watch-act"><div class="small">Он наблюдает за тобой...</div></div>
  </div>`;

  let cur=0;
  const showChoices=()=>{
    const act=$('#watch-act');
    if(!act||act.dataset.ready)return;
    act.dataset.ready='1';
    act.innerHTML=`<div class="acts two">
      <button class="watch" id="ev-keep">Продолжать смотреть<small>не двигаться вообще</small></button>
      <button class="gun" id="ev-gun2">Достать пистолет<small>медленно показать оружие ВОЗР</small></button>
    </div>`;
    $('#ev-keep').onclick=memEaten;
    $('#ev-gun2').onclick=memPullAfterWatch;
  };

  if(total===1){
    evLater(showChoices,1800);
  }else{
    evEvery(()=>{
      const prevEl=document.querySelector(`[data-sl="${cur}"]`);
      cur=(cur+1)%total;
      const nextEl=document.querySelector(`[data-sl="${cur}"]`);
      if(prevEl)prevEl.classList.remove('on');
      if(nextEl)nextEl.classList.add('on');
      const cap=$('#watch-cap');
      if(cap)cap.textContent=captions[Math.min(cur,captions.length-1)];
      if(cur>=Math.min(2,total-1))showChoices();
    },2300);
    evLater(showChoices,Math.min(2,total-1)*2300+400);
  }
}

function memEaten(){
  clearEvTimers();
  Snd.play('crunch');
  Snd.play('sting');
  const visual=MEM.eaten
    ? `<img src="${MEM.eaten}" alt="Абсолют поглощает Никиту">`
    : `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="450" fill="#0e0203"/><g transform="translate(210 -65) scale(2.1)">${memoryCreatureSVG(4)}</g></svg>`;
  app.innerHTML=`<div class="screen">
    <div class="evframe shake">
      <div class="slide on">${visual}</div>
      <div class="vign"></div><div class="scan"></div>
    </div>
    <div class="evcaption">
      <p>Ты не двигаешься слишком долго. Бледные лепестки резко выворачиваются назад, обнажая тёмную зубастую пасть в самом сердце цветка.</p>
      <p>Последнее, что ты успеваешь услышать — глухой треск корней и холод, мгновенно поглотивший весь прилавок.</p>
    </div>
    <button class="btn danger" id="ev-dead">Дальше</button>
  </div>`;
  $('#ev-dead').onclick=()=>ending('death_eaten');
}

function memPullAfterWatch(){
  clearEvTimers();
  Snd.play('gun');
  const visual=MEM.counter
    ? `<img src="${MEM.counter}" alt="Абсолют Памяти" style="width:100%;height:100%;object-fit:contain">`
    : memSlideSVG(0);
  app.innerHTML=`<div class="screen">
    <div class="evframe">
      <div class="slide on">${visual}</div>
      <div class="vign"></div><div class="scan"></div>
    </div>
    <div class="evcaption cold">
      <p>Ты медленно, без рывков расстёгиваешь куртку и достаёшь табельный пистолет ВОЗР.</p>
      <p>Абсолют замирает. Его цветок поворачивается от ствола к витринам с дисками, к синей нашивке и обратно к тебе. В голове звучит сухой, едва слышный шёпот:</p>
      <div class="whisper">«Помню...»</div>
      <p>Существо опускает корни, плавно отступает от прилавка и растворяется в полумраке коридора. Через секунду лампы в «Дисководе» вспыхивают снова, а в кармане звонит телефон.</p>
    </div>
    <button class="btn" id="ev-call">Взять трубку</button>
  </div>`;
  $('#ev-call').onclick=()=>{
    Snd.ambient('off');
    Snd.play('phone');
    sh.memSurvivedToday=true;
    S.memSurvived=true;
    playScenes([{
      bg:'fff',
      text:`Орлова: Никита! Датчики на третьем этаже только что зашкалили. Что у тебя произошло?
Никита: Абсолют Памяти. Подошёл прямо к стойке. Без маскировки.
Орлова: Ты цел? Стрелял?
Никита: Нет... Я просто стоял. Потом достал пистолет. Он осмотрелся, сказал «Помню» и ушёл.
Орлова: ...Понятно. Выдержал. На сегодня закрывай смену, администратору я уже позвонила. Иди домой, Никита. За отчёт получишь премию.`
    }],()=>endShift(false,true));
  };
}

/* =====================================================
   СОБЫТИЕ 2: АНТОН, АЗАМАТ, ЖЕЛЕЗНАЯ ДВЕРЬ И АБСОЛЮТ РАСИЗМА
   ===================================================== */
function startRacismEvent(){
  clearEvTimers();
  Snd.ambient('memory');
  Snd.play('door');
  const bg=RAC.doorEvent
    ? `<img class="bg" src="${RAC.doorEvent}" alt="Антон и Азамат у железной двери">`
    : `<svg class="bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="450" fill="#0d1210"/>
        <rect x="240" y="55" width="320" height="395" fill="#1b2226" stroke="#47555e" stroke-width="6"/>
        <rect x="265" y="180" width="270" height="24" fill="#2c373d"/>
        <g transform="translate(95 145) scale(.9)">${portrait({role:'anton',female:false,age:24,coat:'#2f3d34',hair:'#16110d',skin:'#d2a07f',hat:false,scarf:true,scarfc:'#a33',shadows:0},true)}</g>
        <g transform="translate(540 135) scale(.95)">${portrait({role:'abs',female:false,age:29,coat:'#4a5a6a',hair:'#16110d',skin:'#d2a07f',hat:false,scarf:false,shadows:0},true)}</g>
      </svg>`;

  app.innerHTML=`<div class="screen">
    <div class="evframe">
      <div class="slide on">${bg}</div>
      <div class="vign"></div><div class="scan"></div>
    </div>
    <div class="evcaption">
      <p>В зал врываются запыхавшиеся Антон Авдеев и Азамат Набиев в сером пальто с голубым галстуком. За спинами у них тяжёлая железная дверь подсобки и грохот тяжёлых ботинок в коридоре.</p>
      <p><b>Азамат:</b> «Живо задраивай железную дверь! За ними идёт Абсолют расизма и стая скинхедов — если не закроешь сейчас, не выберемся!»</p>
    </div>
    <button class="btn danger" id="qte-start">Задраить дверь!</button>
  </div>`;
  $('#qte-start').onclick=racismDoorQTE;
}

function racismDoorQTE(){
  clearEvTimers();
  const totalTime=4800;
  const started=performance.now();
  const spots=[
    {id:0,label:'[1] Верхний засов',x:24,y:28,done:false},
    {id:1,label:'[2] Боковой рычаг',x:74,y:46,done:false},
    {id:2,label:'[3] Нижний штырь',x:48,y:76,done:false}
  ];
  const bg=RAC.doorEvent
    ? `<img class="bg" src="${RAC.doorEvent}" alt="Закрытие двери">`
    : `<svg class="bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="450" fill="#0b0f0e"/><rect x="230" y="45" width="340" height="405" fill="#182024" stroke="#52626c" stroke-width="6"/></svg>`;

  app.innerHTML=`<div class="screen">
    <div class="qte-top">
      <span>ЗАКРОЙ ЖЕЛЕЗНУЮ ДВЕРЬ! (КЛИКАЙ ПО КНОПКАМ ИЛИ ЖМИ 1–3)</span>
      <div class="qte-bar"><div class="qte-fill" id="qte-fill"></div></div>
      <span id="qte-sec">4.8с</span>
    </div>
    <div class="qte-arena" id="qte-arena">
      ${bg}
      ${spots.map(s=>`<button class="qte-btn" data-q="${s.id}" style="left:${s.x}%;top:${s.y}%">${s.label}</button>`).join('')}
    </div>
  </div>`;

  const finish=(ok)=>{
    clearEvTimers();
    if(onKey)document.removeEventListener('keydown',onKey);
    if(!ok){
      Snd.play('crunch');
      Snd.play('sting');
      ending('racism_door');
    }else{
      Snd.play('stamp');
      racismWindowChoice();
    }
  };

  const hitSpot=id=>{
    const sp=spots[id];
    if(!sp||sp.done)return;
    sp.done=true;
    Snd.play('stamp');
    const el=document.querySelector(`[data-q="${id}"]`);
    if(el)el.classList.add('done');
    if(spots.every(x=>x.done))finish(true);
  };

  document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>hitSpot(+b.dataset.q));
  const onKey=e=>{
    if(e.key==='1')hitSpot(0);
    if(e.key==='2')hitSpot(1);
    if(e.key==='3')hitSpot(2);
  };
  document.addEventListener('keydown',onKey);

  evEvery(()=>{
    const left=Math.max(0,totalTime-(performance.now()-started));
    const fill=$('#qte-fill'),sec=$('#qte-sec');
    if(fill)fill.style.width=(left/totalTime*100)+'%';
    if(sec)sec.textContent=(left/1000).toFixed(1)+'с';
    if(left<=0)finish(false);
  },60);
}

function racismWindowChoice(){
  clearEvTimers();
  Snd.play('crunch');
  evLater(()=>Snd.play('glass'),160);
  const bg=RAC.windowBreak
    ? `<img src="${RAC.windowBreak}" alt="Разбитое окно и Абсолют расизма">`
    : `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="450" fill="#0d0708"/>
        <rect x="420" y="70" width="310" height="240" fill="#180c0d" stroke="#5c2824" stroke-width="5"/>
        <g transform="translate(500 95) scale(1.25)">${racismAbsSVG(true)}</g>
        <path d="M420 70 L530 190 L440 310 M730 70 L610 180 L730 310" stroke="#9ad4e6" stroke-width="2" fill="none"/>
      </svg>`;

  app.innerHTML=`<div class="screen">
    <div class="evframe shake">
      <div class="slide on">${bg}</div>
      <div class="vign"></div><div class="scan"></div>
    </div>
    <div class="evcaption">
      <p>Засов щёлкнул в последний миг, но железная дверь гудит от ударов. Снаружи слышны крики скинхедов, а в боковом окне с треском вылетает стекло — за ним возвышается двухметровый светловолосый Абсолют расизма.</p>
      <p><b>Азамат:</b> «Окно вынесли! Если не прикроешь — бери пистолет и целься в него, пока он не подошёл!»</p>
    </div>
    <div class="acts">
      <button class="pass" id="rw-flee">Сбежать через окно<small>выпрыгнуть наружу</small></button>
      <button class="watch" id="rw-watch">Смотреть<small>стоять и не двигаться</small></button>
      <button class="gun" id="rw-gun">Достать пистолет<small>взять оружие на изготовку</small></button>
    </div>
  </div>`;
  $('#rw-flee').onclick=racismFlee;
  $('#rw-watch').onclick=racismWatchCrush;
  $('#rw-gun').onclick=racismAimMinigame;
}

function racismFlee(){
  clearEvTimers();
  Snd.play('glass');
  evLater(()=>Snd.play('crunch'),280);
  const bg=RAC.fleeFall
    ? `<img src="${RAC.fleeFall}" alt="Падение при побеге через окно">`
    : `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="450" fill="#0b0e12"/><path d="M0 350 L800 310 L800 450 L0 450 Z" fill="#182028"/><g transform="translate(320 120) rotate(28)">${portrait({role:'normal',female:false,age:24,coat:'#3b4a5a',hair:'#4a3320',skin:'#e0b99a',hat:true,hatc:'#2a3a50',scarf:false,shadows:0},true)}</g></svg>`;

  app.innerHTML=`<div class="screen">
    <div class="evframe shake">
      <div class="slide on">${bg}</div>
      <div class="vign"></div><div class="scan"></div>
    </div>
    <div class="evcaption">
      <p>Ты бросаешься к разбитому окну и переваливаешься через раму — но нога цепляется за острый край стекла и проскальзывает по обледенелому карнизу.</p>
      <p>Ты спотыкаешься и с грохотом падаешь на бетон. Подняться уже не успеваешь — тяжёлые шаги и холодная хватка настигают тебя в ту же секунду.</p>
    </div>
    <button class="btn danger" id="rf-end">Дальше</button>
  </div>`;
  $('#rf-end').onclick=()=>ending('racism_flee');
}

function racismWatchCrush(){
  clearEvTimers();
  Snd.play('crunch');
  Snd.play('sting');
  const bg=RAC.headCrush
    ? `<img src="${RAC.headCrush}" alt="Абсолют расизма вплотную">`
    : `<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="450" fill="#120405"/><g transform="translate(215 -40) scale(1.9)">${racismAbsSVG(true)}</g></svg>`;

  app.innerHTML=`<div class="screen">
    <div class="evframe shake">
      <div class="slide on">${bg}</div>
      <div class="vign"></div><div class="scan"></div>
    </div>
    <div class="evcaption">
      <p>Ты просто стоишь и смотришь, как Абсолют расизма перешагивает через разбитую раму и подходит вплотную.</p>
      <p>Без слов, без единого колебания он накрывает твою голову тяжёлой рукой и с глухим хрустом просто раздавливает её.</p>
    </div>
    <button class="btn danger" id="rc-end">Дальше</button>
  </div>`;
  $('#rc-end').onclick=()=>ending('racism_crush');
}

/* Мини-игра «Поймай Абсолюта» (в духе Бон-Бона из FNaF SL) */
function racismAimMinigame(){
  clearEvTimers();
  Snd.play('gun');
  const lanes=['left','mid','right'];
  const laneNames={left:'Слева у двери',mid:'За стеллажом',right:'Справа у окна'};
  const peekSrc={left:RAC.peekLeft,mid:RAC.peekMid,right:RAC.peekRight};
  const rAim=rng(S.seed+sh.day*997+sh.i*53);

  let activeLane=pickR(rAim,lanes);
  let proximity=14; // 0..100 (при 100 — добрался до Никиты)
  let hits=0;
  const needHits=3;
  let ended=false;

  const bg=RAC.aimBg
    ? `<img class="bg" src="${RAC.aimBg}" alt="Зал при свете">`
    : `<svg class="bg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="450" fill="#0b100e"/>
        <rect x="0" y="340" width="800" height="110" fill="#151d1a"/>
        <rect x="275" y="135" width="250" height="205" fill="#1d2623" stroke="#364741" stroke-width="3"/>
        <rect x="560" y="75" width="180" height="190" fill="#121a1f" stroke="#475963" stroke-width="4"/>
      </svg>`;

  const gunHTML=RAC.gunHand
    ? `<div class="aim-gun" id="aim-gun"><img src="${RAC.gunHand}" alt="Пистолет"></div>`
    : `<div class="aim-gun" id="aim-gun"><svg viewBox="0 0 220 160" xmlns="http://www.w3.org/2000/svg"><path d="M120 160 L136 82 L172 78 L166 56 L112 62 L85 160 Z" fill="#1e2428" stroke="#5b6973" stroke-width="3"/></svg></div>`;

  app.innerHTML=`<div class="screen">
    <div class="aim-hud">
      <span>ПОПАДАНИЙ: <b id="aim-hits">0 / ${needHits}</b></span>
      <div class="prox-wrap">
        <div class="small" style="margin-bottom:3px">ПРИБЛИЖЕНИЕ АБСОЛЮТА</div>
        <div class="prox-track"><div class="prox-fill" id="prox-fill" style="width:${proximity}%"></div></div>
      </div>
      <span class="small" style="color:var(--lamp)">Стреляй только когда он выглядывает!</span>
    </div>
    <div class="aim-arena" id="aim-arena">
      ${bg}
      ${lanes.map(l=>{
        const fig=peekSrc[l]?`<img class="peek-fig" id="pf-${l}" src="${peekSrc[l]}" alt="Абсолют">`:`<div class="peek-fig" id="pf-${l}" style="width:100%;height:100%">${racismAbsSVG(true)}</div>`;
        return `<div class="peek-spot ${l}">${fig}</div>`;
      }).join('')}
      ${gunHTML}
      <div class="flash-hit" id="flash-hit"></div>
      <div class="aim-targets">
        ${lanes.map(l=>`<button class="aim-zone" data-lane="${l}"><span>Выстрел · ${laneNames[l]}</span></button>`).join('')}
      </div>
    </div>
  </div>`;

  const syncVisuals=()=>{
    lanes.forEach(l=>{
      const el=$(`#pf-${l}`);
      if(!el)return;
      const show=(l===activeLane);
      el.classList.toggle('show',show);
      if(show){
        const sc=.88+(proximity/100)*.34;
        el.style.transform=`translateY(0) scale(${sc.toFixed(2)})`;
      }
    });
    const pf=$('#prox-fill');
    if(pf)pf.style.width=Math.min(100,proximity)+'%';
    const hh=$('#aim-hits');
    if(hh)hh.textContent=`${hits} / ${needHits}`;
  };
  syncVisuals();

  const finishAim=(win)=>{
    if(ended)return;
    ended=true;
    clearEvTimers();
    if(!win){
      Snd.play('crunch');
      Snd.play('sting');
      ending('racism_aim_fail');
    }else{
      Snd.play('ok');
      S.racSurvived=true;
      $('#bottom')?.remove();
      app.innerHTML=`<div class="screen">
        <div class="evframe">
          <div class="slide on">${bg}</div>
          <div class="vign"></div><div class="scan"></div>
        </div>
        <div class="evcaption cold">
          <p>Точный выстрел отбрасывает Абсолют расизма назад к разбитому окну. За ним отступают и остальные, не решаясь лезть под огонь.</p>
          <p><b>Азамат:</b> «Держим дверь! Смена спасена — дотягивай до конца!»</p>
        </div>
        <button class="btn" id="aim-cont">Продолжить смену</button>
      </div>`;
      $('#aim-cont').onclick=()=>{Snd.ambient('mall');nextCustomer()};
    }
  };

  document.querySelectorAll('[data-lane]').forEach(btn=>{
    btn.onclick=()=>{
      if(ended)return;
      Snd.play('shot');
      const gun=$('#aim-gun');
      if(gun){gun.classList.add('shot');evLater(()=>gun.classList.remove('shot'),120)}
      const lane=btn.dataset.lane;
      if(lane===activeLane){
        hits++;
        const fl=$('#flash-hit');
        if(fl){fl.classList.add('on');evLater(()=>fl.classList.remove('on'),140)}
        proximity=Math.max(8,proximity-22);
        if(hits>=needHits)return finishAim(true);
        const others=lanes.filter(x=>x!==activeLane);
        activeLane=pickR(rAim,others);
        syncVisuals();
      }else{
        proximity=Math.min(100,proximity+12);
        syncVisuals();
        if(proximity>=100)finishAim(false);
      }
    };
  });

  // периодически меняет позицию выглядывания и подбирается ближе
  evEvery(()=>{
    if(ended)return;
    proximity=Math.min(100,proximity+11);
    if(rAim()<.65){
      const others=lanes.filter(x=>x!==activeLane);
      activeLane=pickR(rAim,others);
    }
    syncVisuals();
    if(proximity>=100)finishAim(false);
  },1150);
}

/* ---------- стандартная логика смены ---------- */
const needMoney=c=>sh.day>=CONFIG.unlock.money&&c.total>CONFIG.bigCheck;
function gate(c){
  if(sh.day>=CONFIG.mandatory.doc&&!(c.st.doc==='open'||c.st.doc==='refused'))return 'Начальство ввело правило: сначала документ.';
  if(sh.day>=CONFIG.mandatory.money){
    if(!c.shown.rc)return 'Сначала чек: нужно знать сумму.';
    if(needMoney(c)&&!c.moneyChecked)return 'Покупка больше 1000 р.: сначала проверь купюру.';
  }
  return '';
}
function ask(k){const c=sh.cur;if(c.shown[k])return;c.shown[k]=true;sh.clock+=1;Snd.play(k==='cam'?'blip':'paper');draw()}
function checkMoney(){const c=sh.cur;if(c.moneyChecked)return;c.moneyChecked=true;sh.clock+=2;Snd.play('paper');draw()}
function askItem(kind){
  const c=sh.cur;sh.clock+=kind==='doc'?1:3;
  if(c.tp[kind]==='calm'){c.st[kind]='open';c.ol[kind]=kind==='doc'?c.calmDoc:c.calmBag;Snd.play(kind==='doc'?'paper':'zip')}
  else{c.st[kind]='dialog';c.dk=kind}
  draw();
}
function approach(k){
  const c=sh.cur,kind=c.dk,T=TEMPER[c.tp[kind]];
  if(T.right===k){c.st[kind]='open';c.ol[kind]=T[kind].ok;sh.clock+=1;Snd.play('ok')}
  else{c.wr[kind]++;sh.clock+=3;c.react=T.wrong[c.wr[kind]-1]||T.wrong[0];Snd.play('buzz');
    if(c.wr[kind]>=2){c.st[kind]='refused';sh.errors++;S.errTotal=(S.errTotal||0)+1}}
  // Переключаемся на другой незавершённый диалог, если он остался.
  c.dk=['doc','bag'].find(k=>c.st[k]==='dialog')||null;
  draw();
}
function draw(){
  const c=sh.cur,now=sh.clock,U=CONFIG.unlock;
  const btn=(attrs,t,min)=>`<button class="ask" ${attrs}>${t} · ${min} мин</button>`;
  let cards='';
  if(sh.day>=U.doc){
    const s=c.st.doc;
    cards+=s==='open'?`<div class="doc pdoc"><h4>Документ</h4><div class="small" style="color:#6b5f3e">${c.ol.doc}</div>${docHTML(c.doc)}</div>`
      :s==='dialog'?`<div class="doc"><h4>Документ</h4><div>Идёт разговор.</div></div>`
      :s==='refused'?`<div class="doc"><h4>Документ</h4><div>Отказался показывать. Администратор записал жалобу.</div></div>`
      :`<div class="doc empty"><h4>Документ${sh.day>=CONFIG.mandatory.doc?' (обязательно)':''}</h4>${btn('data-doc="1"','Попросить документ',1)}</div>`;
  }
  cards+=c.shown.rc?(c.role==='anton'?`<div class="doc rc"><h4>Чек</h4><div>Чека нет.</div></div>`:
    `<div class="doc rc"><h4>Чек № ${1000+sh.i*37+sh.day*11}</h4>${c.items.map(i=>`<div class="ln"><span>${i.t}</span><span>${i.p}</span></div>`).join('')}<div class="ln tot"><span>ИТОГО</span><span>${c.total}</span></div><div class="ln"><span>Время</span><span>${fmt(c.rt)}</span></div></div>`)
    :`<div class="doc empty"><h4>Чек</h4>${btn('data-ask="rc"','Попросить чек',1)}</div>`;
  if(sh.day>=U.cam)cards+=c.shown.cam?`<div class="doc cam"><h4>Запись камеры у входа</h4><div>Вход: ${fmt(c.entry)}</div><div>Сейчас: ${fmt(now)}</div></div>`
    :`<div class="doc empty"><h4>Камера у входа</h4>${btn('data-ask="cam"','Перемотать запись',1)}</div>`;
  {const s=c.st.bag;
   cards+=s==='open'?`<div class="doc"><h4>Сумка</h4><div class="small" style="color:#6b5f3e">${c.ol.bag}</div><ul>${c.bag.map(i=>`<li>${i.t}</li>`).join('')||'<li>Пусто</li>'}</ul></div>`
    :s==='dialog'?`<div class="doc"><h4>Сумка</h4><div>Идёт разговор.</div></div>`
    :s==='refused'?`<div class="doc"><h4>Сумка</h4><div>Отказался показывать. Администратор записал жалобу.</div></div>`
    :`<div class="doc empty"><h4>Сумка</h4>${btn('data-bag="1"','Попросить показать',3)}</div>`}
  if(c.shown.rc&&needMoney(c)&&c.bill){
    cards+=c.moneyChecked?`<div class="doc bill"><h4>Купюра из лотка кассы</h4><div>Номинал: ${c.bill.nom} р.</div><div>Номер сверху: ${c.bill.top}</div><div>Номер снизу: ${c.bill.bottom}</div><div>Водяной знак: ${c.bill.wm}</div><div>Защитная нить: ${c.bill.thread}</div><div>Краска: ${c.bill.ink}</div></div>`
      :`<div class="doc empty"><h4>Оплата больше ${CONFIG.bigCheck} р.</h4>${btn('data-money="1"','Проверить купюру',2)}</div>`;
  }
  const lookTxt=`На вид около ${c.look} лет.`;
  const nameShown=(sh.day>=U.doc&&c.st.doc==='open')?c.name:'Посетитель';
  app.innerHTML=`${hud()}
  <div class="stage">
   ${boothHTML(c,`<div class="plate"><span>${esc(nameShown)}</span><span class="q">${sh.i+1} из ${sh.q.length}</span></div>`)}
   <section class="desk">
     ${cards}
     <div class="doc note wide"><h4>Что ты видишь</h4><div>${lookTxt} ${c.note}</div></div>
   </section>
  </div>
  <div id="bottom"></div>`;
  $('#memo').onclick=()=>{const d=DAYS[sh.day-1];overlay(`<div class="rules"><h3>Правила на ${d.date.split(',')[0].toLowerCase()}</h3><ul>${d.rules.map(x=>`<li>${x}</li>`).join('')}</ul></div>`)};
  $('#memo2').onclick=()=>overlay(memoHTML(sh.day));
  $('#mu').onclick=()=>{Snd.toggle();DB.set('mute',Snd.muted);draw()};
  document.querySelectorAll('[data-ask]').forEach(b=>b.onclick=()=>ask(b.dataset.ask));
  const bd=document.querySelector('[data-bag]');if(bd)bd.onclick=()=>askItem('bag');
  const dd=document.querySelector('[data-doc]');if(dd)dd.onclick=()=>askItem('doc');
  const mm=document.querySelector('[data-money]');if(mm)mm.onclick=checkMoney;
  if(c.st.doc==='dialog'||c.st.bag==='dialog')dialog();else actions();
}
function dialog(){
  const c=sh.cur,kind=c.dk,T=TEMPER[c.tp[kind]];
  const say=c.wr[kind]?c.react:T[kind].start[c.tl[kind]];
  $('#bottom').innerHTML=`<div class="dialog"><div class="say">${say}</div><div class="small">Как ты поступишь?</div>
   <div class="opts">${APPROACH.map(a=>`<button data-ap="${a[0]}">${a[1]}</button>`).join('')}</div></div>`;
  document.querySelectorAll('[data-ap]').forEach(b=>b.onclick=()=>approach(b.dataset.ap));
}
function actions(){
  const c=sh.cur,g=gate(c),off=g?'disabled':'';
  const hLvl=S.hungry||0;
  const hClass=hLvl>=3?'hungry-3':hLvl===2?'hungry-2':hLvl===1?'hungry-1':'';
  const order=c.btnOrder||['pass','stop','rep'];

  const renderBtn=code=>{
    if(code==='pass')return `<button class="pass" data-act="pass" ${off}>Пропустить</button>`;
    if(code==='stop')return `<button class="stop" data-act="stop" ${off}>Остановить<small>вызвать администратора</small></button>`;
    return `<button class="rep" data-act="report" ${off||sh.charges<1?'disabled':''}>Пейджер ВОЗР<small>${sh.day<2?'пока не нужен':'осталось '+sh.charges}</small></button>`;
  };

  const hint=hLvl>=3
    ?'<div class="gate" style="color:#ff9e80">Голод: руки дрожат — кнопки могут сдвинуться при первом нажатии.</div>'
    :(hLvl===2?'<div class="gate">Голод: в глазах плывёт, порядок кнопок сбился.</div>':'');

  $('#bottom').innerHTML=`${g?`<div class="gate">${g}</div>`:''}${hint}<div class="acts ${hClass}" id="acts-row">${order.map(renderBtn).join('')}</div>`;

  const row=$('#acts-row');
  row.querySelectorAll('button').forEach(btnEl=>{
    if(btnEl.disabled)return;
    const act=btnEl.dataset.act;
    const swapOnce=()=>{
      if(hLvl<3||c.btnSwapped||g)return;
      const btns=[...row.querySelectorAll('button')];
      const idx=btns.indexOf(btnEl);
      if(idx<0||btns.length<2)return;
      const targetIdx=idx===btns.length-1?idx-1:idx+1;
      c.btnSwapped=true;
      const nextOrd=order.slice();
      [nextOrd[idx],nextOrd[targetIdx]]=[nextOrd[targetIdx],nextOrd[idx]];
      c.btnOrder=nextOrd;
      actions();
    };
    btnEl.addEventListener('mouseenter',swapOnce,{once:true});
    btnEl.onclick=()=>{
      if(g)return;
      if(hLvl>=3&&!c.btnSwapped){
        swapOnce();
        return;
      }
      decide(act);
    };
  });
}
const VMSG={
 theft:{pass:"Через минуту кассир ловит недостачу: в сумке лежало то, чего нет в чеке. Администратор смотрит на тебя.",stop:"Администратор находит лишний диск. Покупатель мнётся, платит. Магазин доволен."},
 underage:{pass:"Школьник уходит с игрой 18+. Через час звонит чья-то мама.",stop:"Продавец отбирает игру. Школьник уходит, бурча: «Это брат сказал, что можно»."},
 forged:{pass:"Ты возвращаешь поддельный документ владельцу и пропускаешь его. К вечеру выясняется: бланк краденый, и милиция уже спрашивает про тебя.",stop:"Ты называешь администратору дефект. Тот вызывает милицию, а человек пытается уйти через склад."},
 counterfeit:{pass:"Кассир найдёт фальшивую купюру только вечером, когда не сойдётся касса. Недостачу вычтут из зарплаты охраны.",stop:"Администратор смотрит купюру на просвет и кивает. Покупателя просят пройти в кабинет. Он бледнеет."}
};
function decide(a){
  if(sh.decided)return;sh.decided=true;
  const c=sh.cur;let ok=true,txt='',neutral=false;
  const err=t=>{ok=false;sh.errors++;S.errTotal=(S.errTotal||0)+1;txt=t};
  const A=c.role==='anton',V=c.violation&&VMSG[c.violation];
  if(a==='pass'){
    if(A){S.antonPassed++;sh.antonPass=true;err("Антон уходит, и куртка у него топорщится. Через час на полке стоит пустая коробка Half-Life 2, а на кафеле рядом капля соуса.")}
    else if(V)err(V.pass);
    else if(c.role==='abs'){sh.absMissed=true;neutral=true;txt="Он проходит мимо. Ровно, без остановок. Ты не оборачиваешься."}
    else txt="Проходит. Дверь хлопает, пахнет мокрой шерстью.";
  }else if(a==='stop'){
    if(A){S.antonStopped++;sh.antonStop=true;txt="Антон молча достаёт Half-Life 2 из куртки и кладёт на стойку. «Мне он не нужен. Просто хотелось, чтобы хоть что-то хотелось». Он уходит доедать шаурму."}
    else if(V)txt=V.stop;
    else if(c.role==='abs'){sh.absMissed=true;err("Ты останавливаешь его. Он смотрит на тебя и спокойно ждёт, пока ты его отпустишь. Ты теряешь пять минут.");sh.clock+=5}
    else err("Ты останавливаешь невиновного. Он возмущённо жалуется администратору и уходит, хлопнув дверью.");
  }else{
    sh.charges--;
    if(c.role==='abs'){sh.absCaught=true;S.absCaught++;txt="Ты нажимаешь кнопку. Через две минуты у выхода двое в синих галстуках: «Гражданин, пройдёмте». Он идёт, не споря, ровно по прямой. Пейджер: «Цель подтверждена»."}
    else{S.innocents++;sh.innocentToday=true;sh.innocentTodayErr++;ok=false;txt=A?"Пейджер: «Антон Авдеев? Проверили. Чисто. Запиши, как он выглядит». Его уводят под руки, он жуёт шаурму и смотрит в одну точку. Диск остаётся у него в куртке.":"Двое в синих галстуках уводят его. Он оборачивается и смотрит на тебя. Через час его куртка висит на спинке скамейки у фуд-корта. Пейджер: «Чисто. Бывает»."}
  }
  Snd.play(a==='pass'?(ok||neutral?'door':'buzz'):a==='stop'?(ok?'stamp':'buzz'):'pager');
  if(ok&&!neutral&&a!=='pass')setTimeout(()=>Snd.play('ding'),180);
  const cls=neutral?'':(ok?'ok':'bad');
  const head=neutral?'Он прошёл.':(ok?'Верно.':(a==='report'?'Невиновный.':'Ошибка.'));
  $('#bottom').innerHTML=`<div class="verdict ${cls}"><b>${head}</b><div>${txt}</div><button class="btn" id="next">Следующий</button></div>`;
  $('#next').focus();$('#next').onclick=()=>{sh.i++;nextCustomer()};
}

/* ---------- сцены конца смены ---------- */
function condOk(k){
  switch(k){
   case'always':return true;
   case'caught':return sh.absCaught;
   case'missed':return sh.absMissed&&sh.day>=2&&!sh.memSurvivedToday;
   case'errors':return sh.errors>sh.free;
   case'noerr':return sh.errors===0;
   case'innocent':return sh.innocentToday;
   case'anton_stop':return sh.antonStop;
   case'anton_pass':return sh.antonPass;
   case'mem_survived':return sh.memSurvivedToday;
  }return false;
}
const VN=A.vn||{};
const VN_CHARS=Object.assign({},VN.characters||{});
const vnKey=n=>String(n||'').trim().toLowerCase();
function vnPortrait(name,emo){
  const v=Object.entries(VN_CHARS).find(([k])=>vnKey(k)===vnKey(name));
  if(!v)return null;
  const val=v[1];
  if(typeof val==='string')return val;
  if(val&&typeof val==='object')return (emo&&val[emo])||val.default||val.normal||Object.values(val)[0]||null;
  return null;
}
function vnBg(b){
  const m=(VN.bg&&typeof VN.bg==='object')?VN.bg:{};
  const def=(typeof VN.bg==='string'&&VN.bg)||m.default||(A.ui&&A.ui.room)||IMG.STREET;
  if(!b)return def;
  return m[b]||(A.ui&&A.ui[b])||b;
}
function parseLines(t){return String(t||'').split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{
  const i=l.indexOf(':');
  if(!(i>0&&i<30))return {who:'',emo:'',text:l};
  let who=l.slice(0,i).trim(),emo='';
  const m=who.match(/^(.*?)\s*[\[(](.+?)[\])]$/);
  if(m){who=m[1].trim();emo=m[2].trim()}
  return {who,emo,text:l.slice(i+1).trim()};
})}
function playScenes(list,done){
  if(!list||!list.length)return done();
  const lines=[];
  list.forEach((s,si)=>{
    const ls=parseLines(s.text);
    const left=ls.some(l=>vnKey(l.who)==='никита')?'Никита':'';
    const firstOther=(ls.find(l=>l.who&&vnKey(l.who)!=='никита')||{}).who||'';
    ls.forEach((l,i)=>lines.push({...l,first:i===0,si,bg:s.bg,left,firstOther}));
  });
  let k=0,timer=null,full='',typing=false,right='',lastSi=-1,onKey=null;
  const finish=()=>{if(onKey)document.removeEventListener('keydown',onKey);clearInterval(timer);done()};
  const slot=(side,name,emo,active,hasText)=>{
    if(!name)return `<div class="sl ${side} off"></div>`;
    const src=vnPortrait(name,emo);
    const body=src?`<img src="${esc(enc(src))}" alt="${esc(name)}" onerror="this.outerHTML='<div class=&quot;ph&quot;>${esc(name.charAt(0))}</div>'">`:`<div class="ph">${esc(name.charAt(0))}</div>`;
    return `<div class="sl ${side} ${active||!hasText?'':'dim'}">${body}</div>`;
  };
  const step=()=>{
    if(k>=lines.length)return finish();
    const ln=lines[k++];
    if(ln.first)Snd.play('pager');
    if(ln.si!==lastSi){lastSi=ln.si;right=ln.firstOther}
    const isN=vnKey(ln.who)==='никита';
    if(ln.who&&!isN)right=ln.who;
    const last=k>=lines.length;
    app.innerHTML=`<div class="screen"><div class="vn" id="vn" style="background-image:url('${esc(enc(vnBg(ln.bg)))}')">
      ${slot('l',ln.left,isN?ln.emo:'',isN,!!ln.who)}
      ${slot('r',right,(!isN&&ln.who)?ln.emo:'',!isN&&!!ln.who,!!ln.who)}
      <div class="box">${ln.who?`<div class="nm">${esc(ln.who)}</div>`:''}<div class="vt ${ln.who?'':'narr'}" id="vt"></div><div class="nx">${last?'Дальше ▶':'▼'}</div></div>
    </div><div class="vnhint">Клик, пробел или Enter: дальше</div></div>`;
    full=ln.text;
    const vt=$('#vt');
    let n=0;typing=true;clearInterval(timer);
    const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(reduce){vt.textContent=full;typing=false}
    else timer=setInterval(()=>{n++;vt.textContent=full.slice(0,n);if(n>=full.length){clearInterval(timer);typing=false}},22);
    $('#vn').onclick=advance;
  };
  const advance=()=>{
    if(typing){clearInterval(timer);typing=false;const vt=$('#vt');if(vt)vt.textContent=full;return}
    step();
  };
  onKey=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();advance()}};
  document.addEventListener('keydown',onKey);
  step();
}

/* ---------- конец смены, вечер и жёсткая экономика ---------- */
function endShift(cut,memEnded){
  const d=DAYS[sh.day-1],di=sh.day-1;
  const over=Math.max(0,sh.errors-sh.free);
  const pen=over*CONFIG.penalty[di];
  const bonus=((sh.absCaught&&sh.innocentTodayErr===0)?15:0)+(memEnded?20:0);
  const incPen=(!memEnded&&sh.absMissed&&sh.day>=2)?CONFIG.incident[di]:0;
  const warn=over>=CONFIG.warnOver[di];
  if(incPen){S.incidents++;S.trust--}
  if(warn)S.trust--;

  const wage=CONFIG.wage[di],rent=CONFIG.rent;
  let afterShift=S.money+wage-pen+bonus-incPen;
  let unpaidRent=false;
  if(afterShift>=rent){
    afterShift-=rent;
    S.rentDebt=0;
  }else{
    unpaidRent=true;
    S.rentDebt++;
    afterShift=Math.max(0,afterShift);
  }
  S.money=afterShift;

  Snd.ambient('off');
  const scenes=(DIALOGS||[]).filter(s=>(+s.day===0||+s.day===sh.day)&&condOk(s.cond));
  playScenes(scenes,()=>ledger(d,cut,memEnded,unpaidRent,over,pen,bonus,incPen,warn,wage,rent));
}
function ledger(d,cut,memEnded,unpaidRent,over,pen,bonus,incPen,warn,wage,rent){
  Snd.ambient('room');Snd.play('ding');
  const base=S.money;
  const heatCost=sh.day>=4?15:10;
  const momCost=S.momMissed>=2?25:15;
  const needPills=S.cold>=2;
  const pick={heat:false,food:false,mom:false,pills:false};

  app.innerHTML=`<div class="screen">
   <div class="hero" style="background-image:url(${IMG.ROOM})"><div class="in" style="min-height:300px">
    <div class="sub">${d.date.split(',')[0]}. Вечер.</div>
    <div class="news">${d.tv}</div>
   </div></div>
   ${memEnded?`<div class="news">Смена закрыта досрочно по приказу Орловой после контакта с объектом № 04-0612/С.</div>`:''}
   ${cut?`<p class="small">Смена закончилась раньше, чем ты успел посмотреть всех. Остальные ушли сами.</p>`:''}
   ${unpaidRent?`<div class="inc"><b>Долг за аренду (${S.rentDebt}/2).</b> Не хватило ${rent} р. — хозяйка потребовала закрыть долг на следующий вечер, иначе выселит.</div>`:''}
   ${incPen?`<div class="inc"><b>Происшествие.</b> ${d.inc}<br>Орлова: «Ты его видел».</div>`:(sh.day>=2&&sh.absCaught?`<div class="news">Орлова: «Сегодня чисто. Но он где-то ходит ещё».</div>`:'')}
   ${warn?`<div class="inc"><b>Выговор.</b> Слишком много нарушений за смену. Доверие ВОЗР падает.</div>`:''}
   <div class="ledger">
     <div class="ln"><span>Зарплата</span><span>+${wage}</span></div>
     ${pen?`<div class="ln"><span>Штраф (${over} × ${CONFIG.penalty[sh.day-1]})</span><span>−${pen}</span></div>`:''}
     ${bonus?`<div class="ln"><span>Премия ВОЗР</span><span>+${bonus}</span></div>`:''}
     ${incPen?`<div class="ln"><span>Премия снята</span><span>−${incPen}</span></div>`:''}
     <div class="ln"><span>Аренда</span><span>${unpaidRent?'ДОЛГ ('+rent+')':'−'+rent}</span></div>
     <div class="ln tot"><span>На руках</span><span id="mny">${base} р.</span></div>
   </div>
   <div><h3 style="margin-bottom:4px">На что потратишь вечер?</h3><div class="small">Еда, тепло и звонок маме напрямую меняют завтрашний день и финал.</div><div class="choice" id="ch"></div></div>
   <button class="btn" id="sleep">Лечь спать</button>
  </div>`;

  const opts=[
    ["heat",sh.day>=4?"Обогреватель (морозы)":"Включить обогреватель",heatCost],
    ["food","Шаурма и горячий чай",10],
    ["mom",S.momMissed>=2?"Маме на лекарства (срочно)":"Позвонить маме и на лекарства",momCost]
  ];
  if(needPills)opts.push(["pills","Таблетки от жара",15]);

  function paint(){
    const spent=opts.reduce((a,o)=>a+(pick[o[0]]?o[2]:0),0);
    $('#ch').innerHTML=opts.map(o=>`<button data-k="${o[0]}" class="${pick[o[0]]?'on':''}" ${!pick[o[0]]&&spent+o[2]>base?'disabled':''}>${o[1]} · ${o[2]} р.</button>`).join('');
    $('#mny').textContent=(base-spent)+' р.';
    $('#ch').querySelectorAll('button').forEach(b=>b.onclick=()=>{pick[b.dataset.k]=!pick[b.dataset.k];paint()});
  }
  paint();

  $('#sleep').onclick=()=>{
    const spent=opts.reduce((a,o)=>a+(pick[o[0]]?o[2]:0),0);
    S.money=base-spent;

    if(S.rentDebt>=2)return ending('evicted');
    if(S.trust<=0)return ending('fired');
    if(sh.day>=CONFIG.totalDays){
      if(S.momPaid===0)return ending('unanswered');
      return ending();
    }

    const lines=[];let img=IMG.ROOM;
    if(pick.pills){
      S.cold=Math.max(0,S.cold-2);
      lines.push("Таблетки сбили жар. Дышать стало ровнее, хотя в комнате всё равно зябко.");
    }else if(pick.heat){
      S.cold=Math.max(0,S.cold-1);
      lines.push(S.cold?"В комнате тепло, но простуда ещё сидит в костях.":"В комнате тепло, телевизор тихо шумит.");
    }else{
      S.cold++;
      lines.push(S.cold===1?"Ночью комната остыла. Утром ломит виски.":S.cold===2?"Ты спал в куртке. Горло першит, пальцы плохо слушаются.":"Ты проснулся с температурой. Всё вокруг плывёт, как на ЭЛТ-мониторе.");
    }

    if(pick.food){
      S.hungry=0;
      lines.push("Шаурма и чай со вчерашнего вечера ещё держат. Голова ясная.");
      img=IMG.FOOD;
    }else{
      S.hungry++;
      lines.push(S.hungry===1?"Желудок сводит. На голодный желудок сложнее удержать внимание.":S.hungry===2?"От голода плывёт перед глазами — руки заметно дрожат.":"В животе пусто уже несколько дней. Пальцы срываются даже на простых движениях.");
    }

    if(pick.mom){
      S.momPaid++;
      S.momMissed=0;
      lines.push("Мама позвонила в семь: «Нашла лекарства. Не волнуйся».");
    }else{
      S.momMissed++;
      lines.push(S.momMissed===1?"Телефон молчит. Мама не звонила.":S.momMissed===2?"Позвонила соседка: маме хуже, нужны лекарства подороже.":"Соседка сообщает, что маму увезли в больницу. Ждёт тебя.");
    }

    if(S.cold>=4)return ending('fever');
    if(S.momMissed>=3&&S.momPaid>0)return ending('tver');

    const good=pick.heat&&pick.food&&pick.mom;
    S.free=Math.max(0,CONFIG.freeErrors[sh.day]+(good?1:0)-(pick.heat?0:1)-(pick.food?0:1)-(S.cold>=2?1:0));
    S.morn={lines,img};
    brief(sh.day+1);
  };
}

function ending(special){
  clearEvTimers();
  Snd.ambient('off');
  const antonLine=S.antonStopped>0&&S.antonPassed===0?"<p>Парень с шаурмой больше не приходил. Ты иногда ловишь себя на мысли, что хочешь знать, что с ним.</p>":(S.antonPassed>0?"<p>Пустая коробка из-под Half-Life 2 так и осталась на полке. Ты почему-то не стал её убирать.</p>":"");
  const memLine=S.memSurvived?"<p>Иногда в толпе тебе мерещится запах мокрой земли и красных гвоздик. Но ты знаешь: он тебя запомнил.</p>":"";
  const racLine=S.racSurvived?"<p>После того вечера ты дольше обычного проверяешь замки в подсобке — но Антон с Азаматом вышли из той передряги живыми.</p>":"";
  const quote="«Мы привыкли считать Абсолютов воплощениями человеческих идей. Мы изучаем их, классифицируем, присваиваем номера и определяем уровень угрозы. Но что, если идеи не порождают Абсолютов?»";

  let key='ordinary',t,body,sub="Конец смены";

  if(special==='racism_door'){
    key='racism_door';sub="Концовка · Смерть";t="Слом";
    body=`<p>Засов не успел защёлкнуться. Железная дверь распахнулась под общим натиском, и Абсолют расизма шагнул внутрь быстрее, чем ты успел поднять руки.</p><p>В отчёте ВОЗР смена в «Дисководе» закрылась досрочно — на этаже больше никого не осталось.</p>`;
  }else if(special==='racism_flee'){
    key='racism_flee';sub="Концовка · Провал";t="Пойман";
    body=`<p>Попытка выскочить через разбитое окно сорвалась: нога поехала по ледяному краю, ты рухнул на бетон и не смог подняться до того, как тебя настигли.</p><p>Пейджер так и остался лежать на витрине в пустом зале.</p>`;
  }else if(special==='racism_crush'){
    key='racism_crush';sub="Концовка · Смерть";t="Раздавлен";
    body=`<p>Ты не стал ни бежать, ни тянуться к оружию. Абсолют расизма подошёл вплотную и без малейшего усилия раздавил тебе голову.</p><p>В тишине зала слышен только хруст битого стекла на полу.</p>`;
  }else if(special==='racism_aim_fail'){
    key='racism_aim_fail';sub="Концовка · Смерть";t="Не успел";
    body=`<p>Палец дёрнулся слишком поздно — тень за стеллажом сократила расстояние быстрее, чем ты успел нажать на спуск.</p><p>Пистолет упал на кафель у разбитого окна.</p>`;
  }else if(special==='evicted'){
    key='evicted';sub="Концовка · Долг";t="Выселение";
    body=`<p>Второй вечер подряд ты не смог закрыть аренду. Хозяйка выставляет твои вещи в коридор ещё до того, как гаснет свет в подъезде.</p><p>В кармане звенят пара монет и мигает пейджер ВОЗР. В декабрьском Петербурге у тебя больше нет даже угла, где можно отогреться после смены.</p>`;
  }else if(special==='unanswered'){
    key='unanswered';sub="Концовка · Связь потеряна";t="Абонент недоступен";
    body=`<p>Ты пережил все семь смен, не отправив маме ни рубля. Вечером на седьмой день ты всё-таки набираешь её номер из автомата.</p><p>Трубку берёт чужой голос: «Вы ошиблись квартирой, здесь недавно сменились жильцы». Ты долго держишь холодную трубку у уха, пока в ней не начинает звучать ровный гудок.</p>`;
  }else if(special==='tver'){
    key='tver';sub="Концовка · Дорога";t="Тверь";
    body=`<p>Ты не дожидаешься конца недели. Берёшь билет на ночной поезд и уезжаешь к маме. Орлова присылает на пейджер одно слово: «Понимаю».</p><p>В вагоне ты впервые за долгие дни замечаешь, что тебе нечего считать — ни теней, ни времени на чеках, ни остатка до получки.</p>`;
  }else if(special==='fired_mem'){
    key='fired_mem';sub="Концовка · Увольнение";t="Профнепригодность";
    body=`<p>На следующее утро ты кладёшь на стол Орловой удостоверение, табельный пистолет и пейджер. Она даже не поднимает глаз от бумаг.</p><p>«Ты бросил объект, Никита. В ВОЗР выживают не те, кто быстро бегает, а те, кто умеет стоять, когда рядом замерзает воздух».</p><p>Из «Дисковода» тебя рассчитывают тем же днём. На улице идёт мокрый снег, и ты впервые за неделю не считаешь чужие тени.</p>`;
  }else if(special==='death_hospital'){
    key='death_hospital';sub="Концовка · Смерть";t="Смерть";
    body=`<p>Утром санитарка находит палату пустой. Телевизор всё ещё шипит белым шумом, а на линолеуме у кровати рассыпан недоеденный попкорн.</p><p>На подоконнике, прямо на промёрзшем стекле, лежат две свежие красные гвоздики. Никто из дежурных не видел, чтобы в отделение кто-нибудь заходил.</p>`;
  }else if(special==='death_eaten'){
    key='death_eaten';sub="Концовка · Смерть";t="Поглощён";
    body=`<p>Камеры торгового центра зафиксировали только короткую помеху на двенадцать секунд. Когда изображение вернулось, стойка охраны «Дисковода» была пуста — на полу осталась лишь фуражка и пейджер с мигающим зелёным экраном.</p><p>В отчёте северо-западного подразделения ВОЗР напротив фамилии Корнеева поставили короткую пометку: «Пропал при контакте с объектом № 04-0612/С».</p>`;
  }else if(special==='fired'||S.trust<=0){
    key='fired';t="Расчёт";
    body=`<p>Администратор выдаёт тебе трудовую книжку. Орлова на другом конце пейджера молчит, а потом пишет: «Жаль. Ты не справился с маршрутом».</p><p>Ты выходишь на Невский. Фонари зажигаются по очереди, как включённые кем-то по плану.</p>`;
  }else if(special==='fever'||S.cold>=4){
    key='fever';t="Температура";
    body=`<p>Жар валит тебя с ног. Администратор отправляет тебя домой, на твоё место ставят нового. Орлова пишет: «Выздоравливай. Список наблюдения не прерывается».</p><p>Ты лежишь в комнате с телевизором. Из экрана на тебя смотрит человек в тёмном пиджаке и поднимает ладонь. Ты поднимаешь свою в ответ и засыпаешь.</p>`;
  }else if(S.absCaught>=4&&S.innocents<=1){
    key='clean_route';t="Чистый маршрут";
    body=`<p>Орлова встречает тебя у служебного входа. «Ни разу не свернул. Образцово». Она улыбается и жмёт тебе руку.</p><p>По дороге к метро ты идёшь под фонарями и замечаешь, что тень под ногами одна. Одна. Может, лампы. Может, угол. Ты не оборачиваешься, чтобы проверить.</p><p>Ты идёшь ровно, по прямой, и тебе вдруг очень спокойно.</p>`;
  }else if(S.innocents>=3){
    key='innocents';t="Лишние люди";
    body=`<p>Орлова довольна: «Протокол соблюдён». Но ты помнишь куртки на скамейках у фуд-корта: ${S.innocents} штуки.</p><p>Ты не знаешь, кто возложит цветы на тех, кого ты назвал.</p>`;
  }else if(S.absCaught<=2){
    key='oversight';t="Недосмотр";
    body=`<p>Абсолют не нашёл препятствий и ушёл по своему маршруту. В отчёте ВОЗР ты пока «слабое звено». Орлова не ругается: «Он просто был быстрее нас всех».</p><p>В атриуме по вечерам теперь странно тихо. Никто не помнит, когда это началось.</p>`;
  }else if(S.momMissed===0&&S.cold===0&&S.hungry<=1){
    key='two_shadows';t="Две тени";
    body=`<p>Ты отказываешься продлевать договор. Орлова не спорит: «Ты слишком живой для маршрута».</p><p>Вечером в тёплой комнате ты звонишь маме. На стене горит одна лампа, и у тебя на полу две тени. Ты долго на них смотришь, а потом смеёшься, сам не зная чему.</p>`;
  }else{
    key='ordinary';t="Обычный охранник";
    body=`<p>Ты нашёл не всех, но и не перегнул. Орлова коротко кивает: «Подпишешь продление».</p><p>Идёшь домой по Невскому. Под каждым фонарём у тебя по две тени, и ты нарочно задерживаешься, чтобы посчитать.</p>`;
  }

  const bg=endingImg(key);
  const extra=special?'':`${antonLine}${memLine}${racLine}`;
  app.innerHTML=`<div class="screen end">
   <div class="hero" style="background-image:url(${bg})"><div class="in" style="min-height:300px"><div class="sub">${sub}</div><h2>${t}</h2></div></div>
   <div style="max-width:640px">${body}${extra}</div>
   <div class="q">${quote}</div>
   <p class="small">Дней пройдено: ${S.day} из ${CONFIG.totalDays}. Пойманных Абсолютов: ${S.absCaught}. Невиновных: ${S.innocents}. Пропущенных инцидентов: ${S.incidents}. Ночей без тепла: ${S.cold}.</p>
   <button class="btn" id="again">Сыграть заново</button>
  </div>`;
  $('#again').onclick=title;
}

/* ---------- запуск и предзагрузка ---------- */
function preload(path){return new Promise(res=>{const im=new Image();im.onload=()=>res({ok:true,w:im.naturalWidth,h:im.naturalHeight});im.onerror=()=>res({ok:false});im.src=path})}
(async()=>{
  try{const m=await DB.get('mute');Snd.setMuted(!!m)}catch(e){}
  Snd.setCustom(SOUNDS);
  if(SKIPPED>0)PROBLEMS.push('Пропущено персонажей: '+SKIPPED+'. У каждого нужны file, gender ("m" или "f") и age (число).');
  const jobs=[];
  if(ART.bg)jobs.push(preload(ART.bg).then(r=>{if(!r.ok){PROBLEMS.push('Не найден фон: '+A.background);ART.bg=null}}));
  if(ART.view)jobs.push(preload(ART.view).then(r=>{if(!r.ok){PROBLEMS.push('Не найден стол: '+A.desk);ART.view=null}else if(!ART.viewRatio)ART.viewRatio=+(r.w/r.h).toFixed(3)}));
  if(ART.viewShadow)jobs.push(preload(ART.viewShadow).then(r=>{if(!r.ok){PROBLEMS.push('Не найден стол с тенью: '+A.deskShadow);ART.viewShadow=null}}));
  if(ANTON)jobs.push(preload(enc(ANTON.file)).then(r=>{if(!r.ok){PROBLEMS.push('Не найден Антон: '+ANTON.file);ANTON=null}}));
  NPCS.slice().forEach(n=>jobs.push(preload(enc(n.file)).then(r=>{if(!r.ok){PROBLEMS.push('Не найден персонаж: '+n.file);const k=NPCS.indexOf(n);if(k>=0)NPCS.splice(k,1)}})));
  ['counter','choke','eaten','hospitalBg','hospitalCreep'].forEach(k=>{
    if(MEM[k])jobs.push(preload(MEM[k]).then(r=>{if(!r.ok){PROBLEMS.push('Не найдена картинка события memoryAbs.'+k+': '+MEM_RAW[k]);MEM[k]=null}}));
  });
  MEM.slides.slice().forEach(p=>jobs.push(preload(p).then(r=>{if(!r.ok){PROBLEMS.push('Не найден слайд memoryAbs.slides: '+p);const idx=MEM.slides.indexOf(p);if(idx>=0)MEM.slides.splice(idx,1)}})));
  ['doorEvent','windowBreak','fleeFall','headCrush','aimBg','gunHand','peekLeft','peekMid','peekRight'].forEach(k=>{
    if(RAC[k])jobs.push(preload(RAC[k]).then(r=>{if(!r.ok){PROBLEMS.push('Не найдена картинка события racismAbs.'+k+': '+RAC_RAW[k]);RAC[k]=null}}));
  });
  Object.entries(ENDINGS).forEach(([k,p])=>{
    if(p)jobs.push(preload(p).then(r=>{if(!r.ok){PROBLEMS.push('Не найдена картинка концовки endings.'+k+': '+(A.endings||{})[k]);delete ENDINGS[k]}}));
  });
  await Promise.all(jobs);
  title();
})();
</script>
</body>
</html>
