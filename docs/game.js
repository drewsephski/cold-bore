/* Three.js
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var ue=[{name:"AR-15",tag:"Semi-auto",detail:"Precise follow-up shots",capacity:30,reserve:90,reload:1.97,interval:0.15,draw:0.34,velocity:850,damage:[100,39,27],recoil:0.023,spread:0.002,hip:0.037,fov:36,scale:0.52,ads:0.16,rate:1.23},{name:"Pistol",tag:"Sidearm",detail:"Quick draw and reload",capacity:15,reserve:45,reload:1.29,interval:0.173,draw:0.18,velocity:360,damage:[100,34,22],recoil:0.041,spread:0.0048,hip:0.031,fov:48,scale:0.7,ads:0.11,rate:1.55},{name:"M-24",tag:"Sniper",detail:"8× scope · Bolt action",capacity:5,reserve:20,reload:2.65,interval:1.55,draw:0.48,velocity:785,damage:[100,100,65],recoil:0.045,spread:0.00016,hip:0.021,fov:9.6,scale:0.145,ads:0.24,rate:1},{name:"Draco",tag:"Auto",detail:"Hold fire for a burst",capacity:30,reserve:60,reload:2.3,interval:0.1,draw:0.31,velocity:630,damage:[90,32,23],recoil:0.029,spread:0.009,hip:0.054,fov:44,scale:0.64,ads:0.15,rate:1.12,auto:!0}],qe=2,rn=(t)=>Number.isInteger(t)&&t>=0&&t<ue.length;function pc(t){let e=rn(t)?t:2;return{weapon:e,ammo:ue[e].capacity,spare:ue[e].reserve,inventory:ue.map((n)=>[n.capacity,n.reserve]),draw:0,hitAt:-10,walk:0,lean:0}}function Ra(t,e){if(!rn(e)||t.weapon===e)return;t.inventory[t.weapon]=[t.ammo,t.spare],t.weapon=e,[t.ammo,t.spare]=t.inventory[e],t.reload=t.scope=t.cool=t.kick=0,t.draw=ue[e].draw}function mc(t,e){return{scope:!!(t.Mouse2||t.Space&&!e||t.aimLatch),held:!!(t.Mouse0||t.KeyF)}}function gc(t,e,n){if(e==="Space"&&n&&!t.Space)t.aimLatch=!t.aimLatch;t[e]=!0}var Md=["M6 15H24L32 11H47V8H59V12H91L96 15H109V13H115V20H95V22H63L66 36H55L51 24H41L37 34H29L32 22H23L8 27H5Z M39 11V5H51V11Z","M29 11H34V8H38V11H80V8H84V19H59L55 24H47L43 36H28L34 20H29Z M49 19V22H54L56 19Z","M3 18H26L36 15H67V17H101V15H117V20H72L62 24H48V30H39V23H34L30 33H23L26 23L3 28Z M31 8L39 9H53L61 6V14L53 12H47V16H42V12H31Z","M15 13H48L55 10H74L76 14H90V8H94V15H106V20H75L68 23H59Q59 30 68 34L56 38Q49 34 48 23H36L31 35H22L26 22H15Z M38 14V7H51V13Z"];function Ca(){return'<fieldset id="loadout"><legend>Starting weapon</legend><div>'+ue.map((t,e)=>'<button type="button" data-slot="'+e+'"><b>'+(e+1)+"</b><span>"+t.name+'</span><svg viewBox="0 0 120 40" aria-hidden="true"><path d="'+Md[e]+'" fill-rule="evenodd"/></svg></button>').join("")+'</div><small id="spec"></small></fieldset>'}function _c(t,e){let n=document.getElementById("loadout");if(!n)return;let i=[...n.querySelectorAll("button")];function s(r){let a=ue[r];i.forEach((o,l)=>o.setAttribute("aria-pressed",String(r===l))),n.querySelector("small").textContent=a.detail+"   /   "+a.capacity+" rounds"}i.forEach((r,a)=>r.onclick=()=>{s(a),e(a)}),s(t)}var Ki={x:0,z:-26},ji={x:0,z:30},xc=[],mn=[];function pn(t,e,n,i,s,r,a){t.push({x:e,z:n,w:i,d:s,h:r,kind:a})}for(let t of[-1,1]){let e=(n,i,s,r,a,o)=>pn(xc,t*n,t*i,s,r,a,o);e(0,64,52,0.6,0.84,"parapet"),e(0,91,52,0.6,2.6,"wall");for(let n of[-25.8,25.8])e(n,77.5,0.5,27,1.2,"parapet");e(-12,72,6,5,3.8,"shed"),e(16,82,6,6,4.1,"shed"),e(6,69,3.4,2,1.96,"vent"),e(-3,76,4,2,1.08,"crate"),e(-19,82,4,3,2,"vent"),e(12,65,3,0.8,1.8,"crate"),e(-21,66,3,1,1.75,"crate"),e(2,87,4,1.5,1.95,"vent"),e(22,72,3,3,1.05,"crate");for(let n=-24;n<=24;n+=8)pn(mn,t*8,n,1.6,1.6,12,"column");for(let n of[-19,-5,12,22])pn(mn,t*13,n,3,1.4,1.85,"box");for(let n of[-13,6,17])pn(mn,t*4.8,n,5.5,1.4,1.18,"counter");pn(mn,t*10,-28,11,2,4.5,"wall"),pn(mn,t*16,0,0.5,68,12,"marble"),pn(mn,t*11,33,10,1,12,"marble")}pn(mn,0,-31,32,1,12,"marble");pn(mn,0,33,12,1,12,"glass");pn(mn,0,-29,8,2,6,"vault");pn(mn,0,0,3.3,2.2,2.5,"monument");var gn={duel:{name:"Northline",boxes:xc},heist:{name:"Meridian Bank",boxes:mn}};function ur(t,e){if(t==="heist")return[-15.3,15.3,-29.8,32];return e===0?[-25,25,64.75,90.2]:[-25,25,-90.2,-64.75]}function Ds(t,e,n,i=0.36){return t.some((s)=>Math.abs(s.x-e)<s.w/2+i&&Math.abs(s.z-n)<s.d/2+i)}function Ia(t,e,n,i=0){let s=0,r=1;for(let[a,o]of[["x","w"],["y","h"],["z","d"]]){let l=a==="y"?n.y??n.h/2:n[a],h=n[o]*0.5+i,d=l-t[a];if(Math.abs(e[a])<0.000000001){if(Math.abs(d)>h)return 1/0;continue}let u=(d-h)/e[a],c=(d+h)/e[a];if(s=Math.max(s,Math.min(u,c)),r=Math.min(r,Math.max(u,c)),s>r)return 1/0}return s}function qn(t,e,n,i=0){let s=1/0;for(let r of gn[t].boxes)s=Math.min(s,Ia(e,n,r,i));return s}var le=0.016666666666666666;var Qi=9.81,Ue=(t,e,n)=>Math.min(n,Math.max(e,t)),Fe=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z),Rn=(t)=>t.low?1.04:1.64,vc=(t,e)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z});function Cn(t={}){let e=(i)=>Number.isFinite(t?.[i])?t[i]:0,n={yaw:e("yaw")%(2*Math.PI),pitch:Ue(e("pitch"),-1.47,1.47),x:Ue(e("x"),-1,1),z:Ue(e("z"),-1,1)};for(let i of["scope","held","fire","run","low","reload","use","focus"])n[i]=!!t?.[i];if(rn(t?.slot))n.slot=t.slot;return n}function yc(t="duel",e=0,n=[qe,qe]){let i={mode:t,loadout:n.map((s)=>t==="heist"&&rn(s)?s:qe),stats:[0,1].map(()=>({shots:0,hits:0,headshots:0,extractions:0,damage:0})),robber:e,round:1,scores:[0,0],time:0,phase:"ready",timer:3,events:[]};return Sc(i),i}function Sc(t){let e=t.mode==="heist";t.players=[0,1].map((n)=>{let i=(e?t.robber===n:n===0)?1:-1;return{id:n,x:e?0:i*(t.round%2?2:-6),z:i*(e?25:82),yaw:i===1?0:Math.PI,pitch:0,low:!1,scope:0,stamina:100,hp:100,...pc(t.loadout[n]),cool:0,reload:0,speed:0,steady:!1,winded:!1,kick:0}}),Object.assign(t,{replay:null,loot:!1,progress:0,bullets:[],timer:3,phase:"ready",reason:"",winner:-1})}function La(t,e){let n=(0.00145+0.003*(1-t.stamina/100)+t.speed*0.0016)*(t.low?0.68:1)*(t.steady?0.11:1);return{yaw:t.yaw+Math.sin(1.73*e)*n,pitch:t.pitch+Math.cos(2.82*e)*n*0.64+t.kick}}function bd(t,e,n,i,s){t.yaw=e.yaw,t.pitch=e.pitch,t.low=e.low;let r=e.run&&e.z>0&&!t.low&&!e.scope&&!t.winded;if(t.steady=e.focus&&e.scope&&!t.winded&&!t.reload,t.stamina=Ue(t.stamina+s*(r?-16:t.steady?-21:10),0,100),!t.stamina)t.winded=!0;if(t.stamina>23)t.winded=!1;t.scope=e.scope&&!t.reload&&!t.draw?t.scope+s:0;let o=(r?6.1:t.low?1.55:e.scope?1.3:3.25)*(i?0.8:1)*s/Math.max(1,Math.hypot(e.x,e.z)),l=Math.cos(e.yaw),h=Math.sin(e.yaw),[d,u,c,g]=ur(n,t.id),_=Ue(t.x+(e.x*l+e.z*h)*o,d,u),x=Ue(t.z+(e.x*h-e.z*l)*o,c,g),f={x:t.x,z:t.z};if(!Ds(gn[n].boxes,_,t.z))t.x=_;if(!Ds(gn[n].boxes,t.x,x))t.z=x;t.speed=Fe(t,f)/s,t.walk+=Fe(t,f)*(t.low?6:4.4),t.lean+=(e.x-t.lean)*Math.min(1,s*10)}function wd(t,e,n){if(t.mode==="heist")Ra(e,n.slot);let i=ue[e.weapon];if(e.kick*=Math.exp(-le*(e.weapon===qe?7:14)),e.cool=Math.max(0,e.cool-le),e.draw>0){e.draw=Math.max(0,e.draw-le);return}if(e.reload>0){if(e.reload=Math.max(0,e.reload-le),!e.reload){let c=Math.min(e.spare,i.capacity-e.ammo);e.ammo+=c,e.spare-=c}return}if(e.cool>0.000001)return;if(n.reload&&e.ammo<i.capacity&&e.spare){e.reload=i.reload,e.scope=0,t.events.push({type:"reload",id:e.id,slot:e.weapon});return}if(!(n.fire||i.auto&&n.held)||!e.ammo)return;let s=La(e,t.time),r=e.scope>=i.ads?i.spread:i.hip,a=s.yaw+(Math.random()-0.5)*r,o=s.pitch+(Math.random()-0.5)*r,l=i.velocity*Math.cos(o),h=t.players[1-e.id],d={x:e.x,y:Rn(e),z:e.z},u={...d,origin:d,id:e.id,slot:e.weapon,vx:Math.sin(a)*l,vy:Math.sin(o)*i.velocity,vz:-Math.cos(a)*l,life:0,from:{x:h.x,z:h.z,yaw:h.yaw,walk:h.walk,low:h.low}};t.bullets.push(u),t.events.push({type:"fire",id:e.id,slot:e.weapon,...d}),t.stats[e.id].shots++,e.ammo--,e.cool=i.interval,e.kick=Math.min(0.1,e.kick+i.recoil)}function Pa(t,e,n){if(t.phase="result",t.timer=4,t.reason=n,t.winner=e,e>=0)t.scores[e]++}function Td(t,e){let n={x:e.vx*le,y:e.vy*le-Qi*le*le*0.5,z:e.vz*le};e.vy-=Qi*le,e.life+=le;let i=qn(t.mode,e,n),s="";if(n.y<0&&(t.mode==="heist"||Math.abs(e.z)>64)&&e.y+n.y<0)i=Math.min(i,-e.y/n.y);let r=t.players[1-e.id],a=Rn(r);if(r.hp>0)for(let[o,l,h,d]of[["Headshot",a,0.34,0.36],["Chest",a-0.46,0.54,0.56],["Leg",(a-0.74)/2,0.48,a-0.74]]){let u=Ia(e,n,{x:r.x,y:l,z:r.z,w:h,h:d,d:h});if(u<i)i=u,s=o}for(let o of["x","y","z"])e[o]+=n[o]*Math.min(i,1);if(i===1/0)return e.life<0.55;if(t.events.push({type:s?"blood":"dust",x:e.x,y:e.y,z:e.z,id:e.id}),s){let o=ue[e.slot].damage[s==="Headshot"?0:s==="Chest"?1:2],l=t.stats[e.id];if(l.hits++,l.damage+=Math.min(o,r.hp),r.hitAt=t.time,r.hp=Math.max(0,r.hp-o),!r.hp){if(s==="Headshot")l.headshots++;let h=e.life-le*(1-i),d=Math.round(Fe(e,e.origin));t.replay={id:e.id,slot:e.slot,origin:e.origin,from:e.from,impact:{x:e.x,y:e.y,z:e.z},flight:h,meters:d,zone:s},Pa(t,e.id,s+"  /  "+d+" m")}}return!1}function Mc(t,e){if(t.phase==="over")return;if(t.time+=le,t.timer-=le,t.phase==="ready"&&t.mode==="heist")for(let n of t.players)Ra(n,e[n.id]?.slot),n.draw=0;if(t.phase!=="live"){if(t.timer<=0)if(t.phase==="ready")t.phase="live",t.timer=t.mode==="duel"?120:150;else if(Math.max(...t.scores)>=3)t.phase="over";else t.round++,t.robber=1-t.robber,Sc(t);return}for(let n of t.players){let i=e[n.id];bd(n,i,t.mode,t.loot&&n.id===t.robber,le),wd(t,n,i)}if(t.bullets=t.bullets.filter((n)=>t.phase==="live"&&Td(t,n)),t.phase!=="live")return;if(t.mode==="heist"){let n=t.players[t.robber],i=t.loot?ji:Ki;if(Fe(n,i)<2.65&&e[n.id].use&&n.speed<0.3){if(t.progress+=le/(t.loot?1.5:4),t.progress>=1)if(t.loot)t.stats[t.robber].extractions++,Pa(t,t.robber,"Cash extracted");else t.progress=0,t.loot=!0,t.events.push({type:"alarm"})}else t.progress=0}if(t.phase==="live"&&t.timer<=0)Pa(t,t.mode==="heist"?1-t.robber:-1,t.mode==="heist"?"Bank secured":"Time expired")}var Qc="188";var th=0,so=1,eh=2;var Gs=1,nh=2,gs=3,_s=0,ke=1,Fn=2,Di=0,Hs=1,ro=2,ao=3,oo=4,ih=5;var xs=100,sh=101,rh=102,ah=103,oh=104,lh=200,ch=201,hh=202,uh=203,dh=204,fh=205,ph=206,mh=207,gh=208,_h=209,xh=210,vh=211,yh=212,Sh=213,Mh=214,bh=0,wh=1,Th=2,lo=3,Eh=4,Ah=5,Rh=6,Ch=7,Ih=0,Ph=1,Lh=2,On=0,co=1,ho=2,uo=3,fo=4,po=5,mo=6,go=7;var Ni=301,pi=302,Ws=303,Vs=304,Hr=1000,Wr=1001,Dh=1002,Qe=1003,Vr=1004;var _o=1005;var on=1006,Nh=1007;var vs=1008;var Sn=1009,Uh=1010,Fh=1011,Xs=1012,xo=1013,mi=1014,Bn=1015,zn=1016,vo=1017,yo=1018,Ui=1020,Oh=35902,Bh=35899,zh=1021,kh=1022,ti=1023,Fi=1026,ei=1027,Gh=1028,So=1029,Oi=1030,Mo=1031;var bo=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,wo=35840,To=35841,Eo=35842,Ao=35843,Ro=36196,Co=37492,Io=37496,Po=37488,Lo=37489,Jr=37490,Do=37491,No=37808,Uo=37809,Fo=37810,Oo=37811,Bo=37812,zo=37813,ko=37814,Go=37815,Ho=37816,Wo=37817,Vo=37818,Xo=37819,qo=37820,Yo=37821,Zo=36492,Jo=36494,$o=36495,Ko=36283,jo=36284,$r=36285,Qo=36286;var tl=0,Hh=1,Bi="",zi="srgb",el="srgb-linear",nl="linear",ie="srgb";var Wh=512,Vh=513,Xh=514,il=515,qh=516,Yh=517,sl=518,rl=519;var al="300 es",ol=2000;function Ed(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Ad={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Ad.Float16Array=Float16Array;function Rd(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ks(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Zh(){let t=ks("canvas");return t.style.display="block",t}var bc={},ms=null;function ll(...t){let e="THREE."+t.shift();if(ms)ms("log",e,...t);else console.log(e,...t)}function Jh(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Nt(...t){t=Jh(t);let e="THREE."+t.shift();if(ms)ms("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Pt(...t){t=Jh(t);let e="THREE."+t.shift();if(ms)ms("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Dn(...t){let e=t.join(" ");if(e in bc)return;bc[e]=!0,Nt(...t)}function $h(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Kh={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ni{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Da=Math.PI/180,kr=180/Math.PI;function qs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[t&255]+Oe[t>>8&255]+Oe[t>>16&255]+Oe[t>>24&255]+"-"+Oe[e&255]+Oe[e>>8&255]+"-"+Oe[e>>16&15|64]+Oe[e>>24&255]+"-"+Oe[n&63|128]+Oe[n>>8&255]+"-"+Oe[n>>16&255]+Oe[n>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Yt(t,e,n){return Math.max(e,Math.min(n,t))}function Cd(t,e){return(t%e+e)%e}function Na(t,e,n){return(1-n)*t+n*e}function Kr(t){return Math.pow(2,Math.floor(Math.log2(t)))}function cl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=cl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Pd(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=cl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class Wt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ii{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=s[r+0],c=s[r+1],g=s[r+2],_=s[r+3];if(d!==_||o!==u||l!==c||h!==g){let x=o*u+l*c+h*g+d*_;if(x<0)u=-u,c=-c,g=-g,_=-_,x=-x;let f=1-a;if(x<0.9995){let m=Math.acos(x),b=Math.sin(m);f=Math.sin(f*m)/b,a=Math.sin(a*m)/b,o=o*f+u*a,l=l*f+c*a,h=h*f+g*a,d=d*f+_*a}else{o=o*f+u*a,l=l*f+c*a,h=h*f+g*a,d=d*f+_*a;let m=1/Math.sqrt(o*o+l*l+h*h+d*d);o*=m,l*=m,h*=m,d*=m}}t[e]=o,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],h=n[i+3],d=s[r],u=s[r+1],c=s[r+2],g=s[r+3];return t[e]=a*g+h*d+o*c-l*u,t[e+1]=o*g+h*u+l*d-a*c,t[e+2]=l*g+h*c+a*u-o*d,t[e+3]=h*g-a*d-o*u-l*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,a=Math.cos,o=Math.sin,l=a(n/2),h=a(i/2),d=a(s/2),u=o(n/2),c=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=u*h*d+l*c*g,this._y=l*c*d-u*h*g,this._z=l*h*g+u*c*d,this._w=l*h*d-u*c*g;break;case"YXZ":this._x=u*h*d+l*c*g,this._y=l*c*d-u*h*g,this._z=l*h*g-u*c*d,this._w=l*h*d+u*c*g;break;case"ZXY":this._x=u*h*d-l*c*g,this._y=l*c*d+u*h*g,this._z=l*h*g+u*c*d,this._w=l*h*d-u*c*g;break;case"ZYX":this._x=u*h*d-l*c*g,this._y=l*c*d+u*h*g,this._z=l*h*g-u*c*d,this._w=l*h*d+u*c*g;break;case"YZX":this._x=u*h*d+l*c*g,this._y=l*c*d+u*h*g,this._z=l*h*g-u*c*d,this._w=l*h*d-u*c*g;break;case"XZY":this._x=u*h*d-l*c*g,this._y=l*c*d-u*h*g,this._z=l*h*g+u*c*d,this._w=l*h*d+u*c*g;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let c=0.5/Math.sqrt(u+1);this._w=0.25/c,this._x=(h-o)*c,this._y=(s-l)*c,this._z=(r-i)*c}else if(n>a&&n>d){let c=2*Math.sqrt(1+n-a-d);this._w=(h-o)/c,this._x=0.25*c,this._y=(i+r)/c,this._z=(s+l)/c}else if(a>d){let c=2*Math.sqrt(1+a-n-d);this._w=(s-l)/c,this._x=(i+r)/c,this._y=0.25*c,this._z=(o+h)/c}else{let c=2*Math.sqrt(1+d-n-a);this._w=(r-i)/c,this._x=(s+l)/c,this._y=(o+h)/c,this._z=0.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=e._x,o=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+i*l-s*o,this._y=i*h+r*o+s*a-n*l,this._z=s*h+r*l+n*o-i*a,this._w=r*h-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<0.9995){let l=Math.acos(a),h=Math.sin(l);o=Math.sin(o*l)/h,e=Math.sin(e*l)/h,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,o=t.w,l=2*(r*i-a*n),h=2*(a*e-s*i),d=2*(s*n-r*e);return this.x=e+o*l+r*d-a*h,this.y=n+o*h+a*l-s*d,this.z=i+o*d+s*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,r=e.x,a=e.y,o=e.z;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ua=new k,wc=new ii;class Ut{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],h=n[4],d=n[7],u=n[2],c=n[5],g=n[8],_=i[0],x=i[3],f=i[6],m=i[1],b=i[4],T=i[7],M=i[2],A=i[5],E=i[8];return s[0]=r*_+a*m+o*M,s[3]=r*x+a*b+o*A,s[6]=r*f+a*T+o*E,s[1]=l*_+h*m+d*M,s[4]=l*x+h*b+d*A,s[7]=l*f+h*T+d*E,s[2]=u*_+c*m+g*M,s[5]=u*x+c*b+g*A,s[8]=u*f+c*T+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*s*h+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],h=t[8],d=h*r-a*l,u=a*o-h*s,c=l*s-r*o,g=e*d+n*u+i*c;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*r)*_,t[3]=u*_,t[4]=(h*e-i*o)*_,t[5]=(i*s-a*e)*_,t[6]=c*_,t[7]=(n*o-l*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Fa=new Ut,Tc=new Ut().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Ec=new Ut().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Ld(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Tc,fromXYZ:Ec,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Tc,fromXYZ:Ec,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var qt=Ld();function Qn(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ps(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var ts;class hl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(ts===void 0)ts=ks("canvas");ts.width=t.width,ts.height=t.height;let i=ts.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Qn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Qn(e[n]/255)*255);else e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Dd=0;class Ys{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Oa(i[r].image));else s.push(Oa(i[r]))}else s=Oa(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function Oa(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return hl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Nt("Texture: Unable to serialize Texture."),{}}var Nd=0,Ba=new k;class Ie extends ni{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ie.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=qs(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=300;Ie.DEFAULT_ANISOTROPY=1;class ce{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,a=0.1,o=t.elements,l=o[0],h=o[4],d=o[8],u=o[1],c=o[5],g=o[9],_=o[2],x=o[6],f=o[10];if(Math.abs(h-u)<0.01&&Math.abs(d-_)<0.01&&Math.abs(g-x)<0.01){if(Math.abs(h+u)<0.1&&Math.abs(d+_)<0.1&&Math.abs(g+x)<0.1&&Math.abs(l+c+f-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,T=(c+1)/2,M=(f+1)/2,A=(h+u)/4,E=(d+_)/4,p=(g+x)/4;if(b>T&&b>M)if(b<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(b),i=A/n,s=E/n;else if(T>M)if(T<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(T),n=A/i,s=p/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=E/s,i=p/s;return this.set(n,i,s,e),this}let m=Math.sqrt((x-g)*(x-g)+(d-_)*(d-_)+(u-h)*(u-h));if(Math.abs(m)<0.001)m=1;return this.x=(x-g)/m,this.y=(d-_)/m,this.z=(u-h)/m,this.w=Math.acos((l+c+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ul extends ni{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ie({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=t,o.height=e,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ln extends ul{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class jr extends Ie{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dl extends Ie{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ee{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,h,d,u,c,g,_,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,h,d,u,c,g,_,x)}set(t,e,n,i,s,r,a,o,l,h,d,u,c,g,_,x){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=c,f[7]=g,f[11]=_,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/es.setFromMatrixColumn(t,0).length(),s=1/es.setFromMatrixColumn(t,1).length(),r=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=r*h,c=r*d,g=a*h,_=a*d;e[0]=o*h,e[4]=-o*d,e[8]=l,e[1]=c+g*l,e[5]=u-_*l,e[9]=-a*o,e[2]=_-u*l,e[6]=g+c*l,e[10]=r*o}else if(t.order==="YXZ"){let u=o*h,c=o*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-c,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=c*a-g,e[6]=_+u*a,e[10]=r*o}else if(t.order==="ZXY"){let u=o*h,c=o*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-r*d,e[8]=g+c*a,e[1]=c+g*a,e[5]=r*h,e[9]=_-u*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let u=r*h,c=r*d,g=a*h,_=a*d;e[0]=o*h,e[4]=g*l-c,e[8]=u*l+_,e[1]=o*d,e[5]=_*l+u,e[9]=c*l-g,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let u=r*o,c=r*l,g=a*o,_=a*l;e[0]=o*h,e[4]=_-u*d,e[8]=g*d+c,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=c*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=r*o,c=r*l,g=a*o,_=a*l;e[0]=o*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=r*h,e[9]=c*d-g,e[2]=g*d-c,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Fd)}lookAt(t,e,n){let i=this.elements;if(Ke.subVectors(t,e),Ke.lengthSq()===0)Ke.z=1;if(Ke.normalize(),hi.crossVectors(n,Ke),hi.lengthSq()===0){if(Math.abs(n.z)===1)Ke.x+=0.0001;else Ke.z+=0.0001;Ke.normalize(),hi.crossVectors(n,Ke)}return hi.normalize(),dr.crossVectors(Ke,hi),i[0]=hi.x,i[4]=dr.x,i[8]=Ke.x,i[1]=hi.y,i[5]=dr.y,i[9]=Ke.y,i[2]=hi.z,i[6]=dr.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],h=n[1],d=n[5],u=n[9],c=n[13],g=n[2],_=n[6],x=n[10],f=n[14],m=n[3],b=n[7],T=n[11],M=n[15],A=i[0],E=i[4],p=i[8],v=i[12],R=i[1],D=i[5],I=i[9],F=i[13],L=i[2],U=i[6],q=i[10],tt=i[14],z=i[3],nt=i[7],Y=i[11],Q=i[15];return s[0]=r*A+a*R+o*L+l*z,s[4]=r*E+a*D+o*U+l*nt,s[8]=r*p+a*I+o*q+l*Y,s[12]=r*v+a*F+o*tt+l*Q,s[1]=h*A+d*R+u*L+c*z,s[5]=h*E+d*D+u*U+c*nt,s[9]=h*p+d*I+u*q+c*Y,s[13]=h*v+d*F+u*tt+c*Q,s[2]=g*A+_*R+x*L+f*z,s[6]=g*E+_*D+x*U+f*nt,s[10]=g*p+_*I+x*q+f*Y,s[14]=g*v+_*F+x*tt+f*Q,s[3]=m*A+b*R+T*L+M*z,s[7]=m*E+b*D+T*U+M*nt,s[11]=m*p+b*I+T*q+M*Y,s[15]=m*v+b*F+T*tt+M*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],h=t[2],d=t[6],u=t[10],c=t[14],g=t[3],_=t[7],x=t[11],f=t[15],m=o*c-l*u,b=a*c-l*d,T=a*u-o*d,M=r*c-l*h,A=r*u-o*h,E=r*d-a*h;return e*(_*m-x*b+f*T)-n*(g*m-x*M+f*A)+i*(g*b-_*M+f*E)-s*(g*T-_*A+x*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],h=t[10];return e*(r*h-a*l)-n*(s*h-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],h=t[8],d=t[9],u=t[10],c=t[11],g=t[12],_=t[13],x=t[14],f=t[15],m=e*a-n*r,b=e*o-i*r,T=e*l-s*r,M=n*o-i*a,A=n*l-s*a,E=i*l-s*o,p=h*_-d*g,v=h*x-u*g,R=h*f-c*g,D=d*x-u*_,I=d*f-c*_,F=u*f-c*x,L=m*F-b*I+T*D+M*R-A*v+E*p;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return t[0]=(a*F-o*I+l*D)*U,t[1]=(i*I-n*F-s*D)*U,t[2]=(_*E-x*A+f*M)*U,t[3]=(u*A-d*E-c*M)*U,t[4]=(o*R-r*F-l*v)*U,t[5]=(e*F-i*R+s*v)*U,t[6]=(x*T-g*E-f*b)*U,t[7]=(h*E-u*T+c*b)*U,t[8]=(r*I-a*R+l*p)*U,t[9]=(n*R-e*I-s*p)*U,t[10]=(g*A-_*T+f*m)*U,t[11]=(d*T-h*A-c*m)*U,t[12]=(a*v-r*D-o*p)*U,t[13]=(e*D-n*v+i*p)*U,t[14]=(_*b-g*M-x*m)*U,t[15]=(h*M-d*b+u*m)*U,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,o=t.z,l=s*r,h=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,h*a+n,h*o-i*r,0,l*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,o=e._w,l=s+s,h=r+r,d=a+a,u=s*l,c=s*h,g=s*d,_=r*h,x=r*d,f=a*d,m=o*l,b=o*h,T=o*d,M=n.x,A=n.y,E=n.z;return i[0]=(1-(_+f))*M,i[1]=(c+T)*M,i[2]=(g-b)*M,i[3]=0,i[4]=(c-T)*A,i[5]=(1-(u+f))*A,i[6]=(x+m)*A,i[7]=0,i[8]=(g+b)*E,i[9]=(x-m)*E,i[10]=(1-(u+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=es.set(i[0],i[1],i[2]).length(),a=es.set(i[4],i[5],i[6]).length(),o=es.set(i[8],i[9],i[10]).length();if(s<0)r=-r;_n.copy(this);let l=1/r,h=1/a,d=1/o;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2*s/(e-t),d=2*s/(n-i),u=(e+t)/(e-t),c=(n+i)/(n-i),g,_;if(o)g=s/(r-s),_=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),_=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),c=-(n+i)/(n-i),g,_;if(o)g=1/(r-s),_=r/(r-s);else if(a===2000)g=-2/(r-s),_=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),_=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=c,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var es=new k,_n=new ee,Ud=new k(0,0,0),Fd=new k(1,1,1),hi=new k,dr=new k,Ke=new k,Ac=new ee,Rc=new ii;class Un{constructor(t=0,e=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],h=i[9],d=i[2],u=i[6],c=i[10];switch(e){case"XYZ":if(this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,c),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,c),this._z=Math.atan2(o,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-d,c),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(u,c),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Yt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,c);break;case"XZY":if(this._z=Math.asin(-Yt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,c),this._y=0;break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class Qr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Od=0,Cc=new k,ns=new ii,Yn=new ee,fr=new k,Ns=new k,Bd=new k,zd=new ii,Ic=new k(1,0,0),Pc=new k(0,1,0),Lc=new k(0,0,1),Dc={type:"added"},kd={type:"removed"},is={type:"childadded",child:null},za={type:"childremoved",child:null},ka=!0,Ga=!0;class Pe extends ni{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();let t=new k,e=new Un,n=new ii,i=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ee},normalMatrix:{value:new Ut}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=ka,this.matrixWorldAutoUpdate=Ga,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Ic,t)}rotateY(t){return this.rotateOnAxis(Pc,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ic,t)}translateY(t){return this.translateOnAxis(Pc,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)fr.copy(t);else fr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Yn.lookAt(Ns,fr,this.up);else Yn.lookAt(fr,Ns,this.up);if(this.quaternion.setFromRotationMatrix(Yn),i)Yn.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Yn),this.quaternion.premultiply(ns.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Pt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),is.child=t,this.dispatchEvent(is),is.child=null;else Pt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(kd),za.child=t,this.dispatchEvent(za),za.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld);return t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,h=o.length;l<h;l++){let d=o[l];s(t.shapes,d)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),c=r(t.animations),g=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(h.length>0)n.images=h;if(d.length>0)n.shapes=d;if(u.length>0)n.skeletons=u;if(c.length>0)n.animations=c;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let h=a[l];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ka}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ka=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ga=t}}Pe.DEFAULT_UP=new k(0,1,0);class Ae extends Pe{constructor(){super();this.isGroup=!0,this.type="Group"}}var Gd={type:"move"};class Zs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),f=this._getHandJoint(l,_);if(x!==null)f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius;f.visible=x!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),c=0.02,g=0.005;if(l.inputState.pinching&&u>c+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&u<=c-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Gd)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},Ai={h:0,s:0,l:0};function Ha(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=qt.workingColorSpace){if(t=Cd(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ha(r,s,t+0.3333333333333333),this.g=Ha(r,s,t),this.b=Ha(r,s,t-0.3333333333333333)}return qt.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=jh[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Nt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return qt.workingToColorSpace(Be.copy(this),t),Math.round(Yt(Be.r*255,0,255))*65536+Math.round(Yt(Be.g*255,0,255))*256+Math.round(Yt(Be.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(Be.copy(this),e);let{r:n,g:i,b:s}=Be,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,h=(a+r)/2;if(a===r)o=0,l=0;else{let d=r-a;switch(l=h<=0.5?d/(r+a):d/(2-r-a),r){case n:o=(i-s)/d+(i<s?6:0);break;case i:o=(s-n)/d+2;break;case s:o=(n-i)/d+4;break}o/=6}return t.h=o,t.s=l,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t="srgb"){qt.workingToColorSpace(Be.copy(this),t);let{r:e,g:n,b:i}=Be;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(xn),t.getHSL(Ai),xn.s===0)xn.h=Ai.h;if(Ai.s===0)Ai.h=xn.h;let n=Na(xn.h,Ai.h,e),i=Na(xn.s,Ai.s,e),s=Na(xn.l,Ai.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Be=new Ot;Ot.NAMES=jh;class Js{constructor(t,e=0.00025){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new Js(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ys extends Pe{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var vn=new k,Zn=new k,Wa=new k,Jn=new k,ss=new k,rs=new k,Nc=new k,Va=new k,Xa=new k,qa=new k,Ya=new ce,Za=new ce,Ja=new ce;class jn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),vn.subVectors(t,e),i.cross(vn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){vn.subVectors(i,e),Zn.subVectors(n,e),Wa.subVectors(t,e);let r=vn.dot(vn),a=vn.dot(Zn),o=vn.dot(Wa),l=Zn.dot(Zn),h=Zn.dot(Wa),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,c=(l*o-a*h)*u,g=(r*h-a*o)*u;return s.set(1-c-g,g,c)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Jn)===null)return!1;return Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,Jn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Jn.x),o.addScaledVector(r,Jn.y),o.addScaledVector(a,Jn.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return Ya.setScalar(0),Za.setScalar(0),Ja.setScalar(0),Ya.fromBufferAttribute(t,e),Za.fromBufferAttribute(t,n),Ja.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ya,s.x),r.addScaledVector(Za,s.y),r.addScaledVector(Ja,s.z),r}static isFrontFacing(t,e,n,i){return vn.subVectors(n,e),Zn.subVectors(t,e),vn.cross(Zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),vn.cross(Zn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return jn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;ss.subVectors(i,n),rs.subVectors(s,n),Va.subVectors(t,n);let o=ss.dot(Va),l=rs.dot(Va);if(o<=0&&l<=0)return e.copy(n);Xa.subVectors(t,i);let h=ss.dot(Xa),d=rs.dot(Xa);if(h>=0&&d<=h)return e.copy(i);let u=o*d-h*l;if(u<=0&&o>=0&&h<=0&&o-h>0)return r=o/(o-h),e.copy(n).addScaledVector(ss,r);qa.subVectors(t,s);let c=ss.dot(qa),g=rs.dot(qa);if(g>=0&&c<=g)return e.copy(s);let _=c*l-o*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(rs,a);let x=h*g-c*d;if(x<=0&&d-h>=0&&c-g>=0)return Nc.subVectors(s,i),a=(d-h)/(d-h+(c-g)),e.copy(i).addScaledVector(Nc,a);let f=1/(x+_+u);return r=_*f,a=u*f,e.copy(n).addScaledVector(ss,r).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class si{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yn.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,yn);else yn.fromBufferAttribute(s,r);yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();pr.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();pr.copy(n.boundingBox)}pr.applyMatrix4(t.matrixWorld),this.union(pr)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Us),mr.subVectors(this.max,Us),as.subVectors(t.a,Us),os.subVectors(t.b,Us),ls.subVectors(t.c,Us),!$a(Hd,as,os,ls,mr))return!1;ui.subVectors(os,as),di.subVectors(ls,os),Ri.subVectors(as,ls);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ri.z,Ri.y,ui.z,0,-ui.x,di.z,0,-di.x,Ri.z,0,-Ri.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ri.y,Ri.x,0];if(!$a(e,as,os,ls,mr))return!1;return gr.crossVectors(ui,di),e=[gr.x,gr.y,gr.z],$a(e,as,os,ls,mr)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(yn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return $n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var $n=[new k,new k,new k,new k,new k,new k,new k,new k],yn=new k,pr=new si,as=new k,os=new k,ls=new k,ui=new k,di=new k,Ri=new k,Us=new k,mr=new k,gr=new k,Ci=new k,Hd=[1,0,0,0,1,0,0,0,1];function $a(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Ci.fromArray(t,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),h=n.dot(Ci),d=i.dot(Ci);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>o)return!1}return!0}var ye=new k,_r=new Wt,Wd=0;class Nn extends ni{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?cl(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_r.fromBufferAttribute(this,e),_r.applyMatrix3(t),this.setXY(e,_r.x,_r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Id(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pd(t,this.array)}}class ta extends Nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class ea extends Nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Me extends Nn{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Vd=new si,Fs=new k,Ka=new k;class gi{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Vd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Fs,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Ka)),this.expandByPoint(Fs.copy(t.center).sub(Ka));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Xd=0,an=new ee,ja=new Pe,cs=new k,je=new si,Os=new si,In=new k,xr=new k,vr=new k;class tn extends ni{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Ed(t))?ea:ta)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ut().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return ja.lookAt(t),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Me(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new si;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(je.setFromBufferAttribute(s),this.morphTargetsRelative)xr.addVectors(this.boundingBox.min,je.min),vr.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(xr),this.boundingBox.expandByPoint(vr);else this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new gi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(Os.setFromBufferAttribute(a),this.morphTargetsRelative)xr.addVectors(je.min,Os.min),vr.addVectors(je.max,Os.max),je.expandByPoint(xr),je.expandByPoint(vr);else je.expandByPoint(Os.min),je.expandByPoint(Os.max)}je.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)In.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(In));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++){if(In.fromBufferAttribute(a,l),o)cs.fromBufferAttribute(t,l),In.add(cs);i=Math.max(i,n.distanceToSquared(In))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Nn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new k,o[v]=new k;let h=new k,d=new k,u=new k,c=new Wt,g=new Wt,_=new Wt,x=new k,f=new k;function m(v,R,D){l[v]=l[R]=l[D]=1,h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),c.fromBufferAttribute(s,v),g.fromBufferAttribute(s,R),_.fromBufferAttribute(s,D),d.sub(h),u.sub(h),g.sub(c),_.sub(c);let I=1/(g.x*_.y-_.x*g.y);if(!isFinite(I))return;x.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(I),f.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(I),a[v].add(x),a[R].add(x),a[D].add(x),o[v].add(f),o[R].add(f),o[D].add(f)}let b=this.groups;if(b.length===0)b=[{start:0,count:t.count}];for(let v=0,R=b.length;v<R;++v){let D=b[v],I=D.start,F=D.count;for(let L=I,U=Math.min(t.count,I+F);L<U;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let T=new k,M=new k,A=new k,E=new k;function p(v){A.fromBufferAttribute(i,v),E.copy(A);let R=a[v];if(T.copy(R),T.sub(A.multiplyScalar(A.dot(R))).normalize(),T.lengthSq()===0){if(Math.abs(E.x)<0.9)T.set(1,0,0);else T.set(0,1,0);T.crossVectors(E,T).normalize()}M.crossVectors(E,R);let I=M.dot(o[v])<0?-1:1;r.setXYZW(v,T.x,T.y,T.z,I)}for(let v=0,R=n.count;v<R;++v)if(l[v])p(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,c=n.count;u<c;u++)n.setXYZ(u,0,0,0);let i=new k,s=new k,r=new k,a=new k,o=new k,l=new k,h=new k,d=new k;if(t)for(let u=0,c=t.count;u<c;u+=3){let g=t.getX(u+0),_=t.getX(u+1),x=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),a.add(h),o.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,c=e.count;u<c;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:h,normalized:d}=a,u=new l.constructor(o.length*h),c=0,g=0;for(let _=0,x=o.length;_<x;_++){if(a.isInterleavedBufferAttribute)c=o[_]*a.data.stride+a.offset;else c=o[_]*h;for(let f=0;f<h;f++)u[g++]=l[c++]}return new Nn(u,h,d)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new tn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],c=t(u,n);o.push(c)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],h=[];for(let d=0,u=l.length;d<u;d++){let c=l[d];h.push(c.toJSON(t.data))}if(h.length>0)i[o]=h,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,c=d.length;u<c;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,h=r.length;l<h;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Qa=new k,qd=new k,Yd=new Ut;class Ln{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Qa.subVectors(n,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Qa),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yd.getNormalMatrix(t),i=this.coplanarPoint(Qa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var Zd=0;class ri extends ni{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Ot().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Ln().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Wt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Kn=new k,to=new k,yr=new k,Sr=new k;class na{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){to.copy(t).add(e).multiplyScalar(0.5),yr.copy(e).sub(t).normalize(),Sr.copy(this.origin).sub(to);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(yr),a=Sr.dot(this.direction),o=-Sr.dot(yr),l=Sr.lengthSq(),h=Math.abs(1-r*r),d,u,c,g;if(h>0)if(d=r*o-a,u=r*a-o,g=s*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,c=d*(d+r*u+2*a)+u*(r*d+u+2*o)+l}else u=s,d=Math.max(0,-(r*u+a)),c=-d*d+u*(u+2*o)+l;else u=-s,d=Math.max(0,-(r*u+a)),c=-d*d+u*(u+2*o)+l;else if(u<=-g)d=Math.max(0,-(-r*s+a)),u=d>0?-s:Math.min(Math.max(-s,-o),s),c=-d*d+u*(u+2*o)+l;else if(u<=g)d=0,u=Math.min(Math.max(-s,-o),s),c=u*(u+2*o)+l;else d=Math.max(0,-(r*s+a)),u=d>0?s:Math.min(Math.max(-s,-o),s),c=-d*d+u*(u+2*o)+l;else u=r>0?-s:s,d=Math.max(0,-(r*u+a)),c=-d*d+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(to).addScaledVector(yr,u);return c}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;if(l>=0)n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l;else n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l;if(h>=0)s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h;else s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d;else a=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,o=a.x,l=a.y,h=a.z,d=t.x-r.x,u=t.y-r.y,c=t.z-r.z,g=e.x-r.x,_=e.y-r.y,x=e.z-r.z,f=n.x-r.x,m=n.y-r.y,b=n.z-r.z,T=Math.abs(o),M=Math.abs(l),A=Math.abs(h),E,p,v,R,D,I,F,L,U,q,tt,z;if(T>=M&&T>=A)if(v=o,I=d,U=g,z=f,o>=0)E=l,p=h,R=u,D=c,F=_,L=x,q=m,tt=b;else E=h,p=l,R=c,D=u,F=x,L=_,q=b,tt=m;else if(M>=A)if(v=l,I=u,U=_,z=m,l>=0)E=h,p=o,R=c,D=d,F=x,L=g,q=b,tt=f;else E=o,p=h,R=d,D=c,F=g,L=x,q=f,tt=b;else if(v=h,I=c,U=x,z=b,h>=0)E=o,p=l,R=d,D=u,F=g,L=_,q=f,tt=m;else E=l,p=o,R=u,D=d,F=_,L=g,q=m,tt=f;if(v===0)return null;let nt=E/v,Y=p/v,Q=1/v,Mt=R-nt*I,V=D-Y*I,H=F-nt*U,K=L-Y*U,st=q-nt*z,xt=tt-Y*z,yt=st*K-xt*H,gt=Mt*xt-V*st,Zt=H*V-K*Mt;if(i){if(yt<0||gt<0||Zt<0)return null}else if((yt<0||gt<0||Zt<0)&&(yt>0||gt>0||Zt>0))return null;let Bt=yt+gt+Zt;if(Bt===0)return null;let zt=Q*(yt*I+gt*U+Zt*z);if(Bt>0?zt<0:zt>0)return null;return this.at(zt/Bt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class en extends ri{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Uc=new ee,Ii=new na,Mr=new gi,Fc=new k,br=new k,wr=new k,Tr=new k,Oc=new k,Bc=new k,zc=new k,Er=new Wt,Ar=new Wt,Rr=new Wt,eo=new ce,Cr=new ce,kc=new k,Ir=new k;class _e extends Pe{constructor(t=new tn,e=new en){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Cr.setScalar(0);for(let l=0,h=r.length;l<h;l++){let d=o[l];if(d===0)continue;if(eo.fromBufferAttribute(r[l],e),a)Cr.addScaledVector(eo,d);else Cr.addScaledVector(eo.sub(n),d)}n.add(Cr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Ii.copy(t.ray).recast(t.near),Mr.containsPoint(Ii.origin)===!1){if(Ii.intersectSphere(Mr,Fc)===null)return;if(Ii.origin.distanceToSquared(Fc)>(t.far-t.near)**2)return}if(Uc.copy(s).invert(),Ii.copy(t.ray).applyMatrix4(Uc),n.boundingBox!==null){if(Ii.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Ii)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,c=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){let x=u[g],f=r[x.materialIndex],m=Math.max(x.start,c.start),b=Math.min(a.count,Math.min(x.start+x.count,c.start+c.count));for(let T=m,M=b;T<M;T+=3){let A=a.getX(T),E=a.getX(T+1),p=a.getX(T+2);if(i=Pr(this,f,t,n,l,h,d,A,E,p),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let g=Math.max(0,c.start),_=Math.min(a.count,c.start+c.count);for(let x=g,f=_;x<f;x+=3){let m=a.getX(x),b=a.getX(x+1),T=a.getX(x+2);if(i=Pr(this,r,t,n,l,h,d,m,b,T),i)i.faceIndex=Math.floor(x/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){let x=u[g],f=r[x.materialIndex],m=Math.max(x.start,c.start),b=Math.min(o.count,Math.min(x.start+x.count,c.start+c.count));for(let T=m,M=b;T<M;T+=3){let A=T,E=T+1,p=T+2;if(i=Pr(this,f,t,n,l,h,d,A,E,p),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let g=Math.max(0,c.start),_=Math.min(o.count,c.start+c.count);for(let x=g,f=_;x<f;x+=3){let m=x,b=x+1,T=x+2;if(i=Pr(this,r,t,n,l,h,d,m,b,T),i)i.faceIndex=Math.floor(x/3),e.push(i)}}}}function Jd(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;Ir.copy(o),Ir.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(Ir);if(h<n.near||h>n.far)return null;return{distance:h,point:Ir.clone(),object:t}}function Pr(t,e,n,i,s,r,a,o,l,h){t.getVertexAttribute("position",o,br),t.getVertexAttribute("position",l,wr),t.getVertexAttribute("position",h,Tr);let d=Jd(t,e,n,i,br,wr,Tr,kc);if(d){let u=new k;if(jn.getBarycoord(kc,br,wr,Tr,u),s)t.getVertexAttribute("uv",o,Er),t.getVertexAttribute("uv",l,Ar),t.getVertexAttribute("uv",h,Rr),d.uv=new Wt().addScaledVector(Er,u.x).addScaledVector(Ar,u.y).addScaledVector(Rr,u.z);if(r)t.getVertexAttribute("uv1",o,Er),t.getVertexAttribute("uv1",l,Ar),t.getVertexAttribute("uv1",h,Rr),d.uv1=new Wt().addScaledVector(Er,u.x).addScaledVector(Ar,u.y).addScaledVector(Rr,u.z);if(a){if(t.getVertexAttribute("normal",o,Oc),t.getVertexAttribute("normal",l,Bc),t.getVertexAttribute("normal",h,zc),d.normal=new k().addScaledVector(Oc,u.x).addScaledVector(Bc,u.y).addScaledVector(zc,u.z),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let c={a:o,b:l,c:h,normal:new k,materialIndex:0};jn.getNormal(br,wr,Tr,c.normal),d.face=c,d.barycoord=u}return d}class ia extends Ie{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,h=1003,d,u){super(null,r,a,o,l,h,i,s,d,u);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gr extends Nn{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var hs=new ee,Gc=new ee,Lr=[],Hc=new si,$d=new ee,Bs=new _e,zs=new gi;class sa extends _e{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$d)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new si;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Hc.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(Hc)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new gi;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),zs.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,hs),Gc.multiplyMatrices(n,hs),Bs.matrixWorld=Gc,Bs.raycast(t,Lr);for(let r=0,a=Lr.length;r<a;r++){let o=Lr[r];o.instanceId=s,o.object=this,e.push(o)}Lr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ia(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Pi=new gi,Kd=new Wt(0.5,0.5),Dr=new k;class Li{constructor(t=new Ln,e=new Ln,n=new Ln,i=new Ln,s=new Ln,r=new Ln){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],d=s[5],u=s[6],c=s[7],g=s[8],_=s[9],x=s[10],f=s[11],m=s[12],b=s[13],T=s[14],M=s[15];if(i[0].setComponents(l-r,c-h,f-g,M-m).normalize(),i[1].setComponents(l+r,c+h,f+g,M+m).normalize(),i[2].setComponents(l+a,c+d,f+_,M+b).normalize(),i[3].setComponents(l-a,c-d,f-_,M-b).normalize(),n)i[4].setComponents(o,u,x,T).normalize(),i[5].setComponents(l-o,c-u,f-x,M-T).normalize();else if(i[4].setComponents(l-o,c-u,f-x,M-T).normalize(),e===2000)i[5].setComponents(l+o,c+u,f+x,M+T).normalize();else if(e===2001)i[5].setComponents(o,u,x,T).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){Pi.center.set(0,0,0);let e=Kd.distanceTo(t.center);return Pi.radius=0.7071067811865476+e,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Dr.x=i.normal.x>0?t.max.x:t.min.x,Dr.y=i.normal.y>0?t.max.y:t.min.y,Dr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Wc=new ee;class ra{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Wc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Li;n[i].setFromProjectionMatrix(Wc,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Li;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new ra().copy(this)}}class $s extends ri{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Vc=new ee,io=new na,Nr=new gi,Ur=new k;class aa extends Pe{constructor(t=new tn,e=new $s){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Nr.copy(n.boundingSphere),Nr.applyMatrix4(i),Nr.radius+=s,t.ray.intersectsSphere(Nr)===!1)return;Vc.copy(i).invert(),io.copy(t.ray).applyMatrix4(Vc);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),c=Math.min(l.count,r.start+r.count);for(let g=u,_=c;g<_;g++){let x=l.getX(g);Ur.fromBufferAttribute(d,x),Xc(Ur,x,o,i,t,e,this)}}else{let u=Math.max(0,r.start),c=Math.min(d.count,r.start+r.count);for(let g=u,_=c;g<_;g++)Ur.fromBufferAttribute(d,g),Xc(Ur,g,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Xc(t,e,n,i,s,r,a){let o=io.distanceSqToPoint(t);if(o<n){let l=new k;io.closestPointToPoint(t,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class oa extends Ie{constructor(t=[],e=301,n,i,s,r,a,o,l,h){super(t,e,n,i,s,r,a,o,l,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ki extends Ie{constructor(t,e,n,i,s,r,a,o,l){super(t,e,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class _i extends Ie{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,h=1026,d=1){if(h!==1026&&h!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,s,r,a,o,h,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class la extends _i{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,s,r,a,o,l);this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class ca extends Ie{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class kn extends tn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],h=[],d=[],u=0,c=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(d,2));function g(_,x,f,m,b,T,M,A,E,p,v){let R=T/E,D=M/p,I=T/2,F=M/2,L=A/2,U=E+1,q=p+1,tt=0,z=0,nt=new k;for(let Y=0;Y<q;Y++){let Q=Y*D-F;for(let Mt=0;Mt<U;Mt++){let V=Mt*R-I;nt[_]=V*m,nt[x]=Q*b,nt[f]=L,l.push(nt.x,nt.y,nt.z),nt[_]=0,nt[x]=0,nt[f]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Mt/E),d.push(1-Y/p),tt+=1}}for(let Y=0;Y<p;Y++)for(let Q=0;Q<E;Q++){let Mt=u+Q+U*Y,V=u+Q+U*(Y+1),H=u+(Q+1)+U*(Y+1),K=u+(Q+1)+U*Y;o.push(Mt,V,K),o.push(V,H,K),z+=6}a.addGroup(c,z,v),c+=z,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Gi extends tn{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],d=[],u=[],c=[],g=0,_=[],x=n/2,f=0;if(m(),r===!1){if(t>0)b(!0);if(e>0)b(!1)}this.setIndex(h),this.setAttribute("position",new Me(d,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(c,2));function m(){let T=new k,M=new k,A=0,E=(e-t)/n;for(let p=0;p<=s;p++){let v=[],R=p/s,D=R*(e-t)+t;for(let I=0;I<=i;I++){let F=I/i,L=F*o+a,U=Math.sin(L),q=Math.cos(L);M.x=D*U,M.y=-R*n+x,M.z=D*q,d.push(M.x,M.y,M.z),T.set(U,E,q).normalize(),u.push(T.x,T.y,T.z),c.push(F,1-R),v.push(g++)}_.push(v)}for(let p=0;p<i;p++)for(let v=0;v<s;v++){let R=_[v][p],D=_[v+1][p],I=_[v+1][p+1],F=_[v][p+1];if(t>0||v!==0)h.push(R,D,F),A+=3;if(e>0||v!==s-1)h.push(D,I,F),A+=3}l.addGroup(f,A,0),f+=A}function b(T){let M=g,A=new Wt,E=new k,p=0,v=T===!0?t:e,R=T===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,x*R,0),u.push(0,R,0),c.push(0.5,0.5),g++;let D=g;for(let I=0;I<=i;I++){let L=I/i*o+a,U=Math.cos(L),q=Math.sin(L);E.x=v*q,E.y=x*R,E.z=v*U,d.push(E.x,E.y,E.z),u.push(0,R,0),A.x=U*0.5+0.5,A.y=q*0.5*R+0.5,c.push(A.x,A.y),g++}for(let I=0;I<i;I++){let F=M+I,L=D+I;if(T===!0)h.push(L,L+1,F);else h.push(L+1,L,F);p+=3}l.addGroup(f,p,T===!0?1:2),f+=p}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ai extends tn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,h=o+1,d=t/a,u=e/o,c=[],g=[],_=[],x=[];for(let f=0;f<h;f++){let m=f*u-r;for(let b=0;b<l;b++){let T=b*d-s;g.push(T,-m,0),_.push(0,0,1),x.push(b/a),x.push(1-f/o)}}for(let f=0;f<o;f++)for(let m=0;m<a;m++){let b=m+l*f,T=m+l*(f+1),M=m+1+l*(f+1),A=m+1+l*f;c.push(b,T,A),c.push(T,M,A)}this.setIndex(c),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.width,t.height,t.widthSegments,t.heightSegments)}}class oi extends tn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,h=[],d=new k,u=new k,c=[],g=[],_=[],x=[];for(let f=0;f<=n;f++){let m=[],b=f/n,T=r+b*a,M=t*Math.cos(T),A=Math.sqrt(t*t-M*M),E=0;if(f===0&&r===0)E=0.5/e;else if(f===n&&o===Math.PI)E=-0.5/e;for(let p=0;p<=e;p++){let v=p/e,R=i+v*s;d.x=-A*Math.cos(R),d.y=M,d.z=A*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),x.push(v+E,1-b),m.push(l++)}h.push(m)}for(let f=0;f<n;f++)for(let m=0;m<e;m++){let b=h[f][m+1],T=h[f][m],M=h[f+1][m],A=h[f+1][m+1];if(f!==0||r>0)c.push(b,T,A);if(f!==n-1||o<Math.PI)c.push(T,M,A)}this.setIndex(c),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Hi(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(qc(s))if(s.isRenderTargetTexture)Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(qc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Ge(t){let e={};for(let n=0;n<t.length;n++){let i=Hi(t[n]);for(let s in i)e[s]=i[s]}return e}function qc(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function jd(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function fl(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return qt.workingColorSpace}var Qh={clone:Hi,merge:Ge},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends ri{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hi(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(i.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ce().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class pl extends nn{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ss extends ri{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ha extends ri{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ml extends ri{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gl extends ri{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function us(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Fr(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Wi{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class _l extends Wi{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*0.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,c=this._weightNext,g=(n-e)/(i-e),_=g*g,x=_*g,f=-u*x+2*u*_-u*g,m=(1+u)*x+(-1.5-2*u)*_+(-0.5+u)*g+1,b=(-1-c)*x+(1.5+c)*_+0.5*g,T=c*x-c*_;for(let M=0;M!==a;++M)s[M]=f*r[h+M]+m*r[l+M]+b*r[o+M]+T*r[d+M];return s}}class xl extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)s[u]=r[l+u]*d+r[o+u]*h;return s}}class vl extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class yl extends Wi{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(i-e),_=1-g;for(let x=0;x!==a;++x)s[x]=r[l+x]*_+r[o+x]*g;return s}let u=a*2,c=t-1;for(let g=0;g!==a;++g){let _=r[l+g],x=r[o+g],f=c*u+g*2,m=d[f],b=d[f+1],T=t*u+g*2,M=h[T],A=h[T+1],E=nf(n,e,m,M,i);s[g]=tu(E,_,b,A,x)}return s}}function tu(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function ef(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function nf(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=tu(r,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=ef(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class cn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=us(e,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:us(t.times,Array),values:us(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Fr(t.settings))n.settings={inTangents:us(t.settings.inTangents,Array),outTangents:us(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yl(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Fr(this.settings))Yc(this.settings.inTangents,t),Yc(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Fr(this.settings))Zc(this.settings.inTangents,t),Zc(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Pt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Pt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Pt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){Pt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(Rd(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Pt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(!i){let d=a*n,u=d-n,c=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[c+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let d=a*n,u=r*n;for(let c=0;c!==n;++c)e[u+c]=e[d+c]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Fr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Yc(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Zc(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}cn.prototype.ValueTypeName="";cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=2301;class Vi extends cn{constructor(t,e,n){super(t,e,n)}}Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=2300;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;class Sl extends cn{constructor(t,e,n,i){super(t,e,n,i)}}Sl.prototype.ValueTypeName="color";class Ml extends cn{constructor(t,e,n,i){super(t,e,n,i)}}Ml.prototype.ValueTypeName="number";class bl extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)ii.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ua extends cn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}}ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;class Xi extends cn{constructor(t,e,n){super(t,e,n)}}Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=2300;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;class wl extends cn{constructor(t,e,n,i){super(t,e,n,i)}}wl.prototype.ValueTypeName="vector";class Tl{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(h=h.normalize("NFC"),o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let c=l[d],g=l[d+1];if(c.global)c.lastIndex=0;if(c.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var eu=new Tl;class El{constructor(t){if(this.manager=t!==void 0?t:eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}El.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ks extends Pe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Ms extends Ks{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var no=new ee,Jc=new k,$c=new k;class da{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jc),$c.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($c),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){no.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(no,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);e.multiply(no)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Or=new k,Br=new ii,Pn=new k;class fa extends Pe{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Or,Br,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Or,Br,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(Or,Br,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Or,Br,Pn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var fi=new k,Kc=new Wt,jc=new Wt;class ze extends fa{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Da*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Da*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,jc),e.subVectors(jc,Kc)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Da*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class nu extends da{constructor(){super(new ze(90,1,0.5,500));this.isPointLightShadow=!0}}class pa extends Ks{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class ma extends fa{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class iu extends da{constructor(){super(new ma(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class bs extends Ks{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var ds=-90,fs=1;class js extends Pe{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(ds,fs,t,e);i.layers=this.layers,this.add(i);let s=new ze(ds,fs,t,e);s.layers=this.layers,this.add(s);let r=new ze(ds,fs,t,e);r.layers=this.layers,this.add(r);let a=new ze(ds,fs,t,e);a.layers=this.layers,this.add(a);let o=new ze(ds,fs,t,e);o.layers=this.layers,this.add(o);let l=new ze(ds,fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),c=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(t.isWebGLRenderer===!0)x=t.state.buffers.depth.getReversed();else x=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),x&&t.autoClear===!1)t.clearDepth();t.render(e,h),t.setRenderTarget(d,u,c),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Al extends ze{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Rl="\\[\\]\\.:\\/",sf=new RegExp("["+Rl+"]","g"),Cl="[^"+Rl+"]",rf="[^"+Rl.replace("\\.","")+"]",af=/((?:WC+[\/:])*)/.source.replace("WC",Cl),of=/(WCOD+)?/.source.replace("WCOD",rf),lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),hf=new RegExp("^"+af+of+lf+cf+"$"),uf=["material","materials","bones","map"],zr=["__proto__","constructor","prototype"];class su{constructor(t,e,n){let i=n||Qt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Qt{constructor(t,e,n){this.path=e,this.parsedPath=n||Qt.parseTrackName(e),this.node=Qt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new Qt(t,e,n);else return new Qt.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sf,"")}static parseTrackName(t){let e=hf.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(uf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(!t)t=Qt.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zr.includes(n)||zr.includes(e.objectIndex)||zr.includes(i)||zr.includes(s)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Pt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Qt.Composite=su;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y_=new Float32Array(1);class ru{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function Il(t,e,n,i){let s=df(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function df(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Nt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Au(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function ff(t){let e=new WeakMap;function n(l,h){let{array:d,usage:u}=l,c=d.byteLength,g=t.createBuffer();t.bindBuffer(h,g),t.bufferData(h,d,u),l.onUploadCallback();let _;if(d instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=t.HALF_FLOAT;else if(d instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=t.SHORT;else if(d instanceof Uint32Array)_=t.UNSIGNED_INT;else if(d instanceof Int32Array)_=t.INT;else if(d instanceof Int8Array)_=t.BYTE;else if(d instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,h,d){let{array:u,updateRanges:c}=h;if(t.bindBuffer(d,l),c.length===0)t.bufferSubData(d,0,u);else{c.sort(s);let g=0;for(let _=1;_<c.length;_++){let x=c[g],f=c[_];if(f.start<=x.start+x.count+1)x.count=Math.max(x.count,f.start+f.count-x.start);else++g,c[g]=f}c.length=g+1;for(let _=0,x=c.length;_<x;_++){let f=c[_];t.bufferSubData(d,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let h=e.get(l);if(h)t.deleteBuffer(h.buffer),e.delete(l)}function o(l,h){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=e.get(l);if(!u||u.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,n(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,h),d.version=l.version}}return{get:r,remove:a,update:o}}var pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Af=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Of=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,rp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,up=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,dp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ap=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,jp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ym=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Em=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Am=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Lm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Nm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Um=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,km=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:pf,alphahash_pars_fragment:mf,alphamap_fragment:gf,alphamap_pars_fragment:_f,alphatest_fragment:xf,alphatest_pars_fragment:vf,aomap_fragment:yf,aomap_pars_fragment:Sf,batching_pars_vertex:Mf,batching_vertex:bf,begin_vertex:wf,beginnormal_vertex:Tf,bsdfs:Ef,iridescence_fragment:Af,bumpmap_pars_fragment:Rf,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:Lf,color_fragment:Df,color_pars_fragment:Nf,color_pars_vertex:Uf,color_vertex:Ff,common:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:zf,displacementmap_vertex:kf,emissivemap_fragment:Gf,emissivemap_pars_fragment:Hf,colorspace_fragment:Wf,colorspace_pars_fragment:Vf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Yf,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:rp,envmap_vertex:Jf,fog_vertex:$f,fog_pars_vertex:Kf,fog_fragment:jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:dp,lights_fragment_maps:fp,lights_fragment_end:pp,lightprobes_pars_fragment:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:vp,map_fragment:yp,map_pars_fragment:Sp,map_particle_fragment:Mp,map_particle_pars_fragment:bp,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Tp,morphinstance_vertex:Ep,morphcolor_vertex:Ap,morphnormal_vertex:Rp,morphtarget_pars_vertex:Cp,morphtarget_vertex:Ip,normal_fragment_begin:Pp,normal_fragment_maps:Lp,normal_pars_fragment:Dp,normal_pars_vertex:Np,normal_vertex:Up,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:kp,opaque_fragment:Gp,packing:Hp,premultiplied_alpha_fragment:Wp,project_vertex:Vp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:$p,shadowmap_vertex:Kp,shadowmask_pars_fragment:jp,skinbase_vertex:Qp,skinning_pars_vertex:tm,skinning_vertex:em,skinnormal_vertex:nm,specularmap_fragment:im,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:hm,uv_vertex:um,worldpos_vertex:dm,background_vert:fm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:_m,cube_frag:xm,depth_vert:vm,depth_frag:ym,distance_vert:Sm,distance_frag:Mm,equirect_vert:bm,equirect_frag:wm,linedashed_vert:Tm,linedashed_frag:Em,meshbasic_vert:Am,meshbasic_frag:Rm,meshlambert_vert:Cm,meshlambert_frag:Im,meshmatcap_vert:Pm,meshmatcap_frag:Lm,meshnormal_vert:Dm,meshnormal_frag:Nm,meshphong_vert:Um,meshphong_frag:Fm,meshphysical_vert:Om,meshphysical_frag:Bm,meshtoon_vert:zm,meshtoon_frag:km,points_vert:Gm,points_frag:Hm,shadow_vert:Wm,shadow_frag:Vm,sprite_vert:Xm,sprite_frag:qm};class ya extends ln{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new oa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new kn(5,5,5),s=new nn({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Di});s.uniforms.tEquirect.value=e;let r=new _e(i,s),a=e.minFilter;if(e.minFilter===vs)e.minFilter=on;return new js(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Nl{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new js(1,10,null),this._boxMesh=new _e(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Ni||t.mapping===pi){if(this._cubemapMaterial===null)this._cubemapMaterial=ou(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=au(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=ou(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=au(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function xa(t,e,n){return new ya(t,{minFilter:vs,generateMipmaps:e,type:zn,colorSpace:el,depthBuffer:n})}function ws(t,e,n){return new nn({name:t,uniforms:e,vertexShader:Gt.cube_vert,fragmentShader:n,side:ke,blending:Di,depthTest:!1,depthWrite:!1})}function au(t){return ws(t+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ou(t){return ws(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ym=256,lu=256,Zm=512;class Ru{constructor(t){this._cubeMapGenerator=new Nl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Kr(6/s),16),Ym),a=Math.min(2*r,lu),o=2/a,l=2/r,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=xa(r,!1,!1),n.texture.minFilter=on;let d=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Jm();let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-0.5/(h*h),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ni||t.mapping===pi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Kr(i),lu),Zm);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=xa(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Jm(){return ws("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var mt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Wt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Hn={basic:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ge([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ge([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ge([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ge([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ge([mt.points,mt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ge([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ge([mt.common,mt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ge([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ge([mt.sprite,mt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Ge([mt.common,mt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Ge([mt.lights,mt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Hn.physical={uniforms:Ge([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var ga={r:0,b:0,g:0},$m=new ee,Cu=new Ut;Cu.set(-1,0,0,0,1,0,0,0,1);function Km(t,e,n,i,s,r){let a=new Ot(0),o=s===!0?0:1,l,h,d=null,u=0,c=null,g=new WeakMap,_=null;function x(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let p=E.mapping;if((p===Ni||p===pi||p===Ws||p===Vs)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=f(A);else E=e.get(E)}return E}function f(A){let E=A.background,p=g.get(A);if(p===void 0)p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},g.set(A,p);let v=A.backgroundBlurriness;if(p.texture!==E||p.version!==E.pmremVersion||p.blurriness!==v){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(_===null)_=new Ru(t);if(p.renderTarget=_.fromTexture(E,v,p.renderTarget),p.texture!==E){if(p.texture!==null)p.texture.removeEventListener("dispose",p.onTextureDispose);E.addEventListener("dispose",p.onTextureDispose),p.texture=E}p.version=E.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function m(A){let E=!1,p=x(A);if(p===null)T(a,o);else if(p&&p.isColor)T(p,1),E=!0;let v=t.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function b(A,E){let p=x(E);if(p&&p.isCubeTexture){if(h===void 0)h=new _e(new kn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Hi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h);if(h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(E.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1)h.material.uniforms.backgroundRotation.value.premultiply(Cu);if(h.material.toneMapped=qt.getTransfer(p.colorSpace)!==ie,d!==p||u!==p.version||c!==t.toneMapping)h.material.needsUpdate=!0,d=p,u=p.version,c=t.toneMapping;h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)}else if(p&&p.isTexture){if(l===void 0)l=new _e(new ai(2,2),new nn({name:"BackgroundMaterial",uniforms:Hi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=qt.getTransfer(p.colorSpace)!==ie,p.matrixAutoUpdate===!0)p.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(p.matrix),d!==p||u!==p.version||c!==t.toneMapping)l.material.needsUpdate=!0,d=p,u=p.version,c=t.toneMapping;l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)}}function T(A,E){A.getRGB(ga,fl(t)),n.buffers.color.setClear(ga.r,ga.g,ga.b,E,r)}function M(){if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,_!==null)_.dispose(),_=null}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:b,dispose:M}}function jm(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,a=!1;function o(I,F,L,U,q){let tt=!1,z=u(I,U,L,F);if(r!==z)r=z,h(r.object);if(tt=g(I,U,L,q),tt)_(I,U,L,q);if(q!==null)e.update(q,t.ELEMENT_ARRAY_BUFFER);if(tt||a){if(a=!1,M(I,F,L,U),q!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(q).buffer)}}function l(){return t.createVertexArray()}function h(I){return t.bindVertexArray(I)}function d(I){return t.deleteVertexArray(I)}function u(I,F,L,U){let q=U.wireframe===!0,tt=i[F.id];if(tt===void 0)tt={},i[F.id]=tt;let z=I.isInstancedMesh===!0?I.id:0,nt=tt[z];if(nt===void 0)nt={},tt[z]=nt;let Y=nt[L.id];if(Y===void 0)Y={},nt[L.id]=Y;let Q=Y[q];if(Q===void 0)Q=c(l()),Y[q]=Q;return Q}function c(I){let F=[],L=[],U=[];for(let q=0;q<n;q++)F[q]=0,L[q]=0,U[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:U,object:I,attributes:{},index:null}}function g(I,F,L,U){let q=r.attributes,tt=F.attributes,z=0,nt=L.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let Mt=q[Y],V=tt[Y];if(V===void 0){if(Y==="instanceMatrix"&&I.instanceMatrix)V=I.instanceMatrix;if(Y==="instanceColor"&&I.instanceColor)V=I.instanceColor}if(Mt===void 0)return!0;if(Mt.attribute!==V)return!0;if(V&&Mt.data!==V.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==U)return!0;return!1}function _(I,F,L,U){let q={},tt=F.attributes,z=0,nt=L.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let Mt=tt[Y];if(Mt===void 0){if(Y==="instanceMatrix"&&I.instanceMatrix)Mt=I.instanceMatrix;if(Y==="instanceColor"&&I.instanceColor)Mt=I.instanceColor}let V={};if(V.attribute=Mt,Mt&&Mt.data)V.data=Mt.data;q[Y]=V,z++}r.attributes=q,r.attributesNum=z,r.index=U}function x(){let I=r.newAttributes;for(let F=0,L=I.length;F<L;F++)I[F]=0}function f(I){m(I,0)}function m(I,F){let{newAttributes:L,enabledAttributes:U,attributeDivisors:q}=r;if(L[I]=1,U[I]===0)t.enableVertexAttribArray(I),U[I]=1;if(q[I]!==F)t.vertexAttribDivisor(I,F),q[I]=F}function b(){let{newAttributes:I,enabledAttributes:F}=r;for(let L=0,U=F.length;L<U;L++)if(F[L]!==I[L])t.disableVertexAttribArray(L),F[L]=0}function T(I,F,L,U,q,tt,z){if(z===!0)t.vertexAttribIPointer(I,F,L,q,tt);else t.vertexAttribPointer(I,F,L,U,q,tt)}function M(I,F,L,U){x();let q=U.attributes,tt=L.getAttributes(),z=F.defaultAttributeValues;for(let nt in tt){let Y=tt[nt];if(Y.location>=0){let Q=q[nt];if(Q===void 0){if(nt==="instanceMatrix"&&I.instanceMatrix)Q=I.instanceMatrix;if(nt==="instanceColor"&&I.instanceColor)Q=I.instanceColor}if(Q!==void 0){let{normalized:Mt,itemSize:V}=Q,H=e.get(Q);if(H===void 0)continue;let{buffer:K,type:st,bytesPerElement:xt}=H,yt=st===t.INT||st===t.UNSIGNED_INT||Q.gpuType===xo;if(Q.isInterleavedBufferAttribute){let gt=Q.data,Zt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Bt=Q.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let zt=0;zt<Y.locationSize;zt++)m(Y.location+zt,gt.meshPerAttribute);if(I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=gt.meshPerAttribute*gt.count}else for(let zt=0;zt<Y.locationSize;zt++)f(Y.location+zt);t.bindBuffer(t.ARRAY_BUFFER,K);for(let zt=0;zt<Y.locationSize;zt++)T(Y.location+zt,V/Y.locationSize,st,Mt,Zt*xt,(Bt+V/Y.locationSize*zt)*xt,yt)}else{if(Q.isInstancedBufferAttribute){for(let gt=0;gt<Y.locationSize;gt++)m(Y.location+gt,Q.meshPerAttribute);if(I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=Q.meshPerAttribute*Q.count}else for(let gt=0;gt<Y.locationSize;gt++)f(Y.location+gt);t.bindBuffer(t.ARRAY_BUFFER,K);for(let gt=0;gt<Y.locationSize;gt++)T(Y.location+gt,V/Y.locationSize,st,Mt,V*xt,V/Y.locationSize*gt*xt,yt)}}else if(z!==void 0){let Mt=z[nt];if(Mt!==void 0)switch(Mt.length){case 2:t.vertexAttrib2fv(Y.location,Mt);break;case 3:t.vertexAttrib3fv(Y.location,Mt);break;case 4:t.vertexAttrib4fv(Y.location,Mt);break;default:t.vertexAttrib1fv(Y.location,Mt)}}}}b()}function A(){R();for(let I in i){let F=i[I];for(let L in F){let U=F[L];for(let q in U){let tt=U[q];for(let z in tt)d(tt[z].object),delete tt[z];delete U[q]}}delete i[I]}}function E(I){if(i[I.id]===void 0)return;let F=i[I.id];for(let L in F){let U=F[L];for(let q in U){let tt=U[q];for(let z in tt)d(tt[z].object),delete tt[z];delete U[q]}}delete i[I.id]}function p(I){for(let F in i){let L=i[F];for(let U in L){let q=L[U];if(q[I.id]===void 0)continue;let tt=q[I.id];for(let z in tt)d(tt[z].object),delete tt[z];delete q[I.id]}}}function v(I){for(let F in i){let L=i[F],U=I.isInstancedMesh===!0?I.id:0,q=L[U];if(q===void 0)continue;for(let tt in q){let z=q[tt];for(let nt in z)d(z[nt].object),delete z[nt];delete q[tt]}if(delete L[U],Object.keys(L).length===0)delete i[F]}}function R(){if(D(),a=!0,r===s)return;r=s,h(r.object)}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:D,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:f,disableUnusedAttributes:b}}function Qm(t,e,n){let i;function s(l){i=l}function r(l,h){t.drawArrays(i,l,h),n.update(h,i,1)}function a(l,h,d){if(d===0)return;t.drawArraysInstanced(i,l,h,d),n.update(h,i,d)}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let c=0;for(let g=0;g<d;g++)c+=h[g];n.update(c,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t0(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){if(p!==ti&&i.convert(p)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(p){let v=p===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(p!==Sn&&p!==Bn&&!v&&i.convert(p)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(p){if(p==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";p="mediump"}if(p==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",d=l(h);if(d!==h)Nt("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d;let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),f=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),b=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),T=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:E}}function e0(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Ln,o=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){let g=u.length!==0||c||i!==0||s;return s=c,i=u.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,c){n=d(u,c,0)},this.setState=function(u,c,g){let{clippingPlanes:_,clipIntersection:x,clipShadows:f}=u,m=t.get(u);if(!s||_===null||_.length===0||r&&!f)if(r)d(null);else h();else{let b=r?0:i,T=b*4,M=m.clippingState||null;l.value=M,M=d(_,c,T,g);for(let A=0;A!==T;++A)M[A]=n[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function h(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function d(u,c,g,_){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,_!==!0||f===null){let m=g+x*4,b=c.matrixWorldInverse;if(o.getNormalMatrix(b),f===null||f.length<m)f=new Float32Array(m);for(let T=0,M=g;T!==x;++T,M+=4)a.copy(u[T]).applyMatrix4(b,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}var cu=256,n0=3,i0=20,Iu=256,Pu=16,s0=3,r0=new k,a0=new Ot;class va{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:a=r0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),h=this._getSourceTarget(!0);if(e>0)h.texture.mipmapsAutoUpdate=!1;let{autoClear:d,autoClearColor:u,autoClearDepth:c,autoClearStencil:g}=o,_=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null)t.background=o.getClearColor(a0);let x=new js(n,i,h);if(x.position.copy(a),x.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=c,o.autoClearStencil=g,t.background=_,e>0)h.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(cu,Kr(t))}_fromTexture(t,e){if(t.mapping===Ni||t.mapping===pi)this._setSize(t.image.length===0?cu:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xa(t,!1,!1),n=Math.log2(t)-n0;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=xa(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=o0(),this._integrationMaterial=l0();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Pu);for(let r=0;r<=n;r++){let a=va.lodToRoughness(r,n);if(r>n-s0)s.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=a>0?Math.log2(e)+0.5*Math.log2(6/(Iu*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=c0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function o0(){return ws("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Iu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function l0(){return ws("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c0(){return ws("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function h0(t){let e=new WeakMap,n=new WeakMap,i=null;function s(c,g=!1){if(c===null||c===void 0)return null;if(g)return a(c);return r(c)}function r(c){if(c&&c.isTexture){let g=c.mapping;if(g===Ws||g===Vs)if(e.has(c)){let _=e.get(c).texture;return o(_,c.mapping)}else{let _=c.image;if(_&&_.height>0){let x=new ya(_.height);return x.fromEquirectangularTexture(t,c),e.set(c,x),c.addEventListener("dispose",h),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let g=c.mapping,_=g===Ws||g===Vs,x=g===Ni||g===pi;if(_||x){let f=n.get(c),m=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m){if(i===null)i=new va(t);return f=_?i.fromEquirectangular(c,f):i.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,n.set(c,f),f.texture}else if(f!==void 0)return f.texture;else{let b=c.image;if(_&&b&&b.height>0||x&&b&&l(b)){if(i===null)i=new va(t);return f=_?i.fromEquirectangular(c):i.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,n.set(c,f),c.addEventListener("dispose",d),f.texture}else return null}}}return c}function o(c,g){if(g===Ws)c.mapping=Ni;else if(g===Vs)c.mapping=pi;return c}function l(c){let g=0,_=6;for(let x=0;x<_;x++)if(c[x]!==void 0)g++;return g===_}function h(c){let g=c.target;g.removeEventListener("dispose",h);let _=e.get(g);if(_!==void 0)e.delete(g),_.dispose()}function d(c){let g=c.target;g.removeEventListener("dispose",d);let _=n.get(g);if(_!==void 0)n.delete(g),_.dispose()}function u(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function u0(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Dn("WebGLRenderer: "+i+" extension not supported.");return s}}}function d0(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((_)=>delete s[_]);function o(_){l(_.target)}function l(_){if(_.index!==null)e.remove(_.index);for(let f in _.attributes)e.remove(_.attributes[f]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);if(x)e.remove(x),r.delete(_);if(i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0)delete _._maxInstanceCount;n.memory.geometries--}function h(_,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function d(_){let x=_.attributes;for(let f in x)e.update(x[f],t.ARRAY_BUFFER)}function u(_){let x=_.index,f=_.attributes.position,m=0;if(f===void 0)return;let b=x!==null?x.count:f.count-1,M=new(f.count>=65535?ea:ta)(Math.ceil(b/3)*6,1),A=M.array;if(x!==null){let p=x.array;m=x.version;for(let v=0,R=0;v<b;v+=3){let D=p[v+0],I=p[v+1],F=p[v+2];A[R++]=D,A[R++]=I,A[R++]=I,A[R++]=F,A[R++]=F,A[R++]=D}}else{m=f.version;for(let p=0,v=0;p<b;p+=3){let R=p+0,D=p+1,I=p+2;A[v++]=R,A[v++]=D,A[v++]=D,A[v++]=I,A[v++]=I,A[v++]=R}}M.version=m;let E=r.get(_);if(E)e.remove(E);r.set(_,M)}function c(_){let x=r.get(_);if(x){let f=_.index;if(f!==null){if(x.version<f.version)u(_)}}else u(_);return r.get(_)}function g(){for(let _ in s){let x=s[_].deref();if(x!==void 0)l(x)}}return{get:h,update:d,getWireframeAttribute:c,dispose:g}}function f0(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,c){t.drawElements(i,c,r,u*a),n.update(c,i,1)}function h(u,c,g){if(g===0)return;t.drawElementsInstanced(i,c,r,u*a,g),n.update(c,i,g)}function d(u,c,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,u,0,g);let x=0;for(let f=0;f<g;f++)x+=c[f];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=d}function p0(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function m0(t,e,n){let i=new WeakMap,s=new ce;function r(a,o,l){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,c=i.get(o);if(c===void 0||c.count!==u){let R=function(){p.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(c!==void 0)c.texture.dispose();let g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;if(g===!0)T=1;if(_===!0)T=2;if(x===!0)T=3;let M=o.attributes.position.count*T,A=1;if(M>e.maxTextureSize)A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize;let E=new Float32Array(M*A*4*u),p=new jr(E,M,A,u);p.type=Bn,p.needsUpdate=!0;let v=T*4;for(let D=0;D<u;D++){let I=f[D],F=m[D],L=b[D],U=M*A*4*D;for(let q=0;q<I.count;q++){let tt=q*v;if(g===!0)s.fromBufferAttribute(I,q),E[U+tt+0]=s.x,E[U+tt+1]=s.y,E[U+tt+2]=s.z,E[U+tt+3]=0;if(_===!0)s.fromBufferAttribute(F,q),E[U+tt+4]=s.x,E[U+tt+5]=s.y,E[U+tt+6]=s.z,E[U+tt+7]=0;if(x===!0)s.fromBufferAttribute(L,q),E[U+tt+8]=s.x,E[U+tt+9]=s.y,E[U+tt+10]=s.z,E[U+tt+11]=L.itemSize===4?s.w:1}}c={count:u,texture:p,size:new Wt(M,A)},i.set(o,c),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let g=0;for(let x=0;x<h.length;x++)g+=h[x];let _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",h)}l.getUniforms().setValue(t,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",c.size)}return{update:r}}function g0(t,e,n,i,s){let r=new WeakMap;function a(h){let d=s.render.frame,u=h.geometry,c=e.get(h,u);if(r.get(c)!==d)e.update(c),r.set(c,d);if(h.isInstancedMesh){if(h.hasEventListener("dispose",l)===!1)h.addEventListener("dispose",l);if(r.get(h)!==d){if(n.update(h.instanceMatrix,t.ARRAY_BUFFER),h.instanceColor!==null)n.update(h.instanceColor,t.ARRAY_BUFFER);r.set(h,d)}}if(h.isSkinnedMesh){let g=h.skeleton;if(r.get(g)!==d)g.update(),r.set(g,d)}return c}function o(){r=new WeakMap}function l(h){let d=h.target;if(d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null)n.remove(d.instanceColor)}return{update:a,dispose:o}}var _0={[co]:"LINEAR_TONE_MAPPING",[ho]:"REINHARD_TONE_MAPPING",[uo]:"CINEON_TONE_MAPPING",[fo]:"ACES_FILMIC_TONE_MAPPING",[mo]:"AGX_TONE_MAPPING",[go]:"NEUTRAL_TONE_MAPPING",[po]:"CUSTOM_TONE_MAPPING"};function x0(t,e,n,i,s,r){let a=new ln(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,d=new tn;d.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Me([0,2,0,0,2,0],2));let u=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new _e(d,u),g=new ma(-1,1,1,-1,0,1),_=null,x=null,f=!1,m,b=null,T=[],M=!1,A=performance.now();this.setSize=function(E,p){if(a.setSize(E,p),o!==null)o.setSize(E,p);if(l!==null)l.setSize(E,p);for(let v=0;v<T.length;v++){let R=T[v];if(R.setSize)R.setSize(E,p)}},this.setEffects=function(E){T=E,M=T.length>0&&T[0].isRenderPass===!0;let{width:p,height:v}=a;if(T.length>0&&o===null)o=new ln(p,v,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(p,v,{type:zn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&T.some((D)=>D.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&h===null){if(h=new _i(p,v),r===!0)h.format=ei,h.type=Ui}a.dispose(),a.depthTexture=R?h:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let D=0;D<T.length;D++){let I=T[D];if(I.setSize)I.setSize(p,v);if(R&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(h)}},this.begin=function(E,p){if(f)return!1;if(E.toneMapping===On&&T.length===0)return!1;if(b=p,p!==null){let{width:v,height:R}=p;if(a.width!==v||a.height!==R)this.setSize(v,R)}if(M===!1)E.setRenderTarget(a);return m=E.toneMapping,E.toneMapping=On,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=m,f=!0;let p=performance.now(),v=(p-A)/1000;A=p;let R=a,D=o;for(let I=0;I<T.length;I++){let F=T[I];if(F.enabled===!1)continue;if(F.render(E,D,R,v),F.needsSwap!==!1)R=D,D=D===o?l:o}if(_!==E.outputColorSpace||x!==E.toneMapping){if(_=E.outputColorSpace,x=E.toneMapping,u.defines={},qt.getTransfer(_)===ie)u.defines.SRGB_TRANSFER="";let I=_0[x];if(I)u.defines[I]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(b),E.render(c,g),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(h!==null)h.dispose();d.dispose(),u.dispose()}}var Lu=new Ie,Du=new _i(1,1),Nu=new la(1),Uu=new jr,Fu=new dl,Ou=new oa,hu=[],uu=[],du=new Float32Array(16),fu=new Float32Array(9),pu=new Float32Array(4);function Ts(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=hu[s];if(r===void 0)r=new Float32Array(s),hu[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function be(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function we(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Sa(t,e){let n=uu[e];if(n===void 0)n=new Int32Array(e),uu[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function v0(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function y0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(be(n,e))return;t.uniform2fv(this.addr,e),we(n,e)}}function S0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(be(n,e))return;t.uniform3fv(this.addr,e),we(n,e)}}function M0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(be(n,e))return;t.uniform4fv(this.addr,e),we(n,e)}}function b0(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(be(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),we(n,e)}else{if(be(n,i))return;pu.set(i),t.uniformMatrix2fv(this.addr,!1,pu),we(n,i)}}function w0(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(be(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),we(n,e)}else{if(be(n,i))return;fu.set(i),t.uniformMatrix3fv(this.addr,!1,fu),we(n,i)}}function T0(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(be(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),we(n,e)}else{if(be(n,i))return;du.set(i),t.uniformMatrix4fv(this.addr,!1,du),we(n,i)}}function E0(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function A0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(be(n,e))return;t.uniform2iv(this.addr,e),we(n,e)}}function R0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(be(n,e))return;t.uniform3iv(this.addr,e),we(n,e)}}function C0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(be(n,e))return;t.uniform4iv(this.addr,e),we(n,e)}}function I0(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function P0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(be(n,e))return;t.uniform2uiv(this.addr,e),we(n,e)}}function L0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(be(n,e))return;t.uniform3uiv(this.addr,e),we(n,e)}}function D0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(be(n,e))return;t.uniform4uiv(this.addr,e),we(n,e)}}function Ma(t){if(t.version===0)t.compareFunction=rl,t.needsUpdate=!0;return t}function N0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Ma(Du);else r=Lu;n.setTexture2D(e||r,s)}function U0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Fu,s)}function F0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Ma(Nu);else r=Ou;n.setTextureCube(e||r,s)}function O0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Uu,s)}function B0(t){switch(t){case 5126:return v0;case 35664:return y0;case 35665:return S0;case 35666:return M0;case 35674:return b0;case 35675:return w0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return A0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return I0;case 36294:return P0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return N0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}function z0(t,e){t.uniform1fv(this.addr,e)}function k0(t,e){let n=Ts(e,this.size,2);t.uniform2fv(this.addr,n)}function G0(t,e){let n=Ts(e,this.size,3);t.uniform3fv(this.addr,n)}function H0(t,e){let n=Ts(e,this.size,4);t.uniform4fv(this.addr,n)}function W0(t,e){let n=Ts(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function V0(t,e){let n=Ts(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function X0(t,e){let n=Ts(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function q0(t,e){t.uniform1iv(this.addr,e)}function Y0(t,e){t.uniform2iv(this.addr,e)}function Z0(t,e){t.uniform3iv(this.addr,e)}function J0(t,e){t.uniform4iv(this.addr,e)}function $0(t,e){t.uniform1uiv(this.addr,e)}function K0(t,e){t.uniform2uiv(this.addr,e)}function j0(t,e){t.uniform3uiv(this.addr,e)}function Q0(t,e){t.uniform4uiv(this.addr,e)}function tg(t,e,n){let i=this.cache,s=e.length,r=Sa(n,s);if(!be(i,r))t.uniform1iv(this.addr,r),we(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=Ma(Du);else a=Lu;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function eg(t,e,n){let i=this.cache,s=e.length,r=Sa(n,s);if(!be(i,r))t.uniform1iv(this.addr,r),we(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Fu,r[a])}function ng(t,e,n){let i=this.cache,s=e.length,r=Sa(n,s);if(!be(i,r))t.uniform1iv(this.addr,r),we(i,r);let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=Ma(Nu);else a=Ou;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function ig(t,e,n){let i=this.cache,s=e.length,r=Sa(n,s);if(!be(i,r))t.uniform1iv(this.addr,r),we(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Uu,r[a])}function sg(t){switch(t){case 5126:return z0;case 35664:return k0;case 35665:return G0;case 35666:return H0;case 35674:return W0;case 35675:return V0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return $0;case 36294:return K0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class Bu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B0(e.type)}}class zu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}}class ku{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var Pl=/(\w+)(\])?(\[|\.)?/g;function mu(t,e){t.seq.push(e),t.map[e.id]=e}function rg(t,e,n){let i=t.name,s=i.length;Pl.lastIndex=0;while(!0){let r=Pl.exec(i),a=Pl.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l)o=o|0;if(h===void 0||h==="["&&a+2===s){mu(n,h===void 0?new Bu(o,t,e):new zu(o,t,e));break}else{let u=n.map[o];if(u===void 0)u=new ku(o),mu(n,u);n=u}}}class er{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);rg(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function gu(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var ag=37297,og=0;function lg(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var _u=new Ut;function cg(t){qt._getMatrix(_u,qt.workingColorSpace,t);let e=`mat3( ${_u.elements.map((n)=>n.toFixed(4))} )`;switch(qt.getTransfer(t)){case nl:return[e,"LinearTransferOETF"];case ie:return[e,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function xu(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+lg(t.getShaderSource(e),o)}else return r}function hg(t,e){let n=cg(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ug={[co]:"Linear",[ho]:"Reinhard",[uo]:"Cineon",[fo]:"ACESFilmic",[mo]:"AgX",[go]:"Neutral",[po]:"Custom"};function dg(t,e){let n=ug[e];if(n===void 0)return Nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var _a=new k;function fg(){qt.getLuminanceCoefficients(_a);let t=_a.x.toFixed(4),e=_a.y.toFixed(4),n=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function pg(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function mg(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function gg(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function tr(t){return t!==""}function vu(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yu(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(t){return t.replace(_g,xg)}function xg(t,e){let n=Gt[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dl(n)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(t){return t.replace(vg,yg)}function yg(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var Sg={[Gs]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function Mg(t){return Sg[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bg={[pi]:"ENVMAP_MODE_REFRACTION"};function wg(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return bg[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tg={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[Ph]:"ENVMAP_BLENDING_MIX",[Lh]:"ENVMAP_BLENDING_ADD"};function Eg(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Tg[t.combine]||"ENVMAP_BLENDING_NONE"}function Ag(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=Mg(n),h=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=wg(n),u=Eg(n),c=pg(n),g=mg(r),_=s.createProgram(),x,f,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(tr).join(`
`),x.length>0)x+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(tr).join(`
`),f.length>0)f+=`
`}else x=[Mu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),f=[Mu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==On?"#define TONE_MAPPING":"",n.toneMapping!==On?Gt.tonemapping_pars_fragment:"",n.toneMapping!==On?dg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,hg("linearToOutputTexel",n.outputColorSpace),fg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(tr).join(`
`);if(a=Dl(a),a=vu(a,n),a=yu(a,n),o=Dl(o),o=vu(o,n),o=yu(o,n),a=Su(a),o=Su(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",n.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let b=m+x+a,T=m+f+o,M=gu(s,s.VERTEX_SHADER,b),A=gu(s,s.FRAGMENT_SHADER,T);if(s.attachShader(_,M),s.attachShader(_,A),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function E(D){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(A)||"",U=I.trim(),q=F.trim(),tt=L.trim(),z=!0,nt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,_,M,A);else{let Y=xu(s,M,"vertex"),Q=xu(s,A,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+Y+`
`+Q)}else if(U!=="")Nt("WebGLProgram: Program Info Log:",U);else if(q===""||tt==="")nt=!1;if(nt)D.diagnostics={runnable:z,programLog:U,vertexShader:{log:q,prefix:x},fragmentShader:{log:tt,prefix:f}}}s.deleteShader(M),s.deleteShader(A),p=new er(s,_),v=gg(s,_)}let p;this.getUniforms=function(){if(p===void 0)E(this);return p};let v;this.getAttributes=function(){if(v===void 0)E(this);return v};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(_,ag);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=og++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=A,this}var Rg=0;class Gu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Hu(t),e.set(t,n);return n}}class Hu{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}}function Cg(t){return t===Oi||t===Jr||t===$r}function Ig(t,e,n,i,s,r){let a=new Qr,o=new Gu,l=new Set,h=[],d=new Map,u=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(p){if(l.add(p),p===0)return"uv";return`uv${p}`}function _(p,v,R,D,I,F){let L=D.fog,U=I.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?D.environment:null,tt=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||q,tt),nt=c[p.type],Y=i.precision;if(p.precision!==null){if(Y=i.getMaxPrecision(p.precision),Y!==p.precision)Nt("WebGLProgram.getParameters:",p.precision,"not supported, using",Y,"instead.")}let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Mt=Q!==void 0?Q.length:0,V=0;if(U.morphAttributes.position!==void 0)V=1;if(U.morphAttributes.normal!==void 0)V=2;if(U.morphAttributes.color!==void 0)V=3;let H,K,st,xt;if(nt){let pt=Hn[nt];H=pt.vertexShader,K=pt.fragmentShader}else{H=p.vertexShader,K=p.fragmentShader;let pt=o.getVertexShaderStage(p),Ht=o.getFragmentShaderStage(p);o.update(p,pt,Ht),st=pt.id,xt=Ht.id}let yt=t.getRenderTarget(),gt=t.state.buffers.depth.getReversed(),Zt=I.isInstancedMesh===!0,Bt=I.isBatchedMesh===!0,zt=!!p.map,ae=!!p.matcap,$t=!!z,me=$t&&z.isPMREMTexture===!0,xe=!!p.aoMap,Re=!!p.lightMap,hn=!!p.bumpMap&&p.wireframe===!1,ge=!!p.normalMap,Ce=!!p.displacementMap,$e=!!p.emissiveMap,We=!!p.metalnessMap,un=!!p.roughnessMap,N=p.anisotropy>0,dn=p.clearcoat>0,te=p.diffuseRoughness>0,Te=p.dispersion>0,dt=p.retroreflectivity>0,se=p.iridescence>0,Lt=p.sheen>0,Ft=p.transmission>0,Le=N&&!!p.anisotropyMap,w=dn&&!!p.clearcoatMap,y=dn&&!!p.clearcoatNormalMap,O=dn&&!!p.clearcoatRoughnessMap,it=te&&!!p.diffuseRoughnessMap,j=se&&!!p.iridescenceMap,at=se&&!!p.iridescenceThicknessMap,ct=Lt&&!!p.sheenColorMap,X=Lt&&!!p.sheenRoughnessMap,J=!!p.specularMap,lt=!!p.specularColorMap,Ct=!!p.specularIntensityMap,C=Ft&&!!p.transmissionMap,Z=Ft&&!!p.thicknessMap,et=!!p.gradientMap,rt=!!p.alphaMap,ft=p.alphaTest>0,_t=!!p.alphaHash,St=!!p.extensions,ot=On;if(p.toneMapped){if(yt===null||yt.isXRRenderTarget===!0)ot=t.toneMapping}let kt=me?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Rt={shaderID:nt,shaderType:p.type,shaderName:p.name,vertexShader:H,fragmentShader:K,defines:p.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Y,batching:Bt,batchingColor:Bt&&I._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&I.instanceColor!==null,instancingMorph:Zt&&I.morphTexture!==null,outputColorSpace:yt===null?t.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:zt,matcap:ae,envMap:$t,envMapMode:$t&&z.mapping,envMapPMREM:me,envMapMaxLod:me?kt.length-1:null,envMapSize:me?kt[0].width:null,aoMap:xe,lightMap:Re,bumpMap:hn,normalMap:ge,displacementMap:Ce,emissiveMap:$e,normalMapObjectSpace:ge&&p.normalMapType===Hh,normalMapTangentSpace:ge&&p.normalMapType===tl,packedNormalMap:ge&&p.normalMapType===tl&&Cg(p.normalMap.format),metalnessMap:We,roughnessMap:un,anisotropy:N,anisotropyMap:Le,clearcoat:dn,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:te,diffuseRoughnessMap:it,dispersion:Te,retroreflection:dt,iridescence:se,iridescenceMap:j,iridescenceThicknessMap:at,sheen:Lt,sheenColorMap:ct,sheenRoughnessMap:X,specularMap:J,specularColorMap:lt,specularIntensityMap:Ct,transmission:Ft,transmissionMap:C,thicknessMap:Z,gradientMap:et,opaque:p.transparent===!1&&p.blending===Hs&&p.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:_t,combine:p.combine,mapUv:zt&&g(p.map.channel),aoMapUv:xe&&g(p.aoMap.channel),lightMapUv:Re&&g(p.lightMap.channel),bumpMapUv:hn&&g(p.bumpMap.channel),normalMapUv:ge&&g(p.normalMap.channel),displacementMapUv:Ce&&g(p.displacementMap.channel),emissiveMapUv:$e&&g(p.emissiveMap.channel),metalnessMapUv:We&&g(p.metalnessMap.channel),roughnessMapUv:un&&g(p.roughnessMap.channel),anisotropyMapUv:Le&&g(p.anisotropyMap.channel),clearcoatMapUv:w&&g(p.clearcoatMap.channel),clearcoatNormalMapUv:y&&g(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&g(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&g(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(p.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(p.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&g(p.sheenColorMap.channel),sheenRoughnessMapUv:X&&g(p.sheenRoughnessMap.channel),specularMapUv:J&&g(p.specularMap.channel),specularColorMapUv:lt&&g(p.specularColorMap.channel),specularIntensityMapUv:Ct&&g(p.specularIntensityMap.channel),transmissionMapUv:C&&g(p.transmissionMap.channel),thicknessMapUv:Z&&g(p.thicknessMap.channel),alphaMapUv:rt&&g(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ge||N),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(zt||rt),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&ge===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:V,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter((pt)=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:ot,decodeVideoTexture:zt&&p.map.isVideoTexture===!0&&qt.getTransfer(p.map.colorSpace)===ie,decodeVideoTextureEmissive:$e&&p.emissiveMap.isVideoTexture===!0&&qt.getTransfer(p.emissiveMap.colorSpace)===ie,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Fn,flipSided:p.side===ke,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:St&&p.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&p.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(p){let v=[];if(p.shaderID)v.push(p.shaderID);else v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID);if(p.defines!==void 0)for(let R in p.defines)v.push(R),v.push(p.defines[R]);if(p.isRawShaderMaterial===!1)f(v,p),m(v,p);return v.push(p.customProgramCacheKey),v.join()}function f(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function m(p,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(p.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);p.push(a.mask)}function b(p){let v=c[p.type],R;if(v){let D=Hn[v];R=Qh.clone(D.uniforms)}else R=p.uniforms;return R}function T(p,v){let R=d.get(v);if(R!==void 0)++R.usedTimes;else R=new Ag(t,v,p,s),h.push(R),d.set(v,R);return R}function M(p){if(--p.usedTimes===0){let v=h.indexOf(p);h[v]=h[h.length-1],h.pop(),d.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function E(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:b,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:E}}function Pg(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Lg(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function bu(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function wu(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(c){let g=0;if(c.isInstancedMesh)g+=2;if(c.isSkinnedMesh)g+=1;return g}function o(c,g,_,x,f,m){let b=t[e];if(b===void 0)b={id:c.id,object:c,geometry:g,material:_,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:f,group:m},t[e]=b;else b.id=c.id,b.object=c,b.geometry=g,b.material=_,b.materialVariant=a(c),b.groupOrder=x,b.renderOrder=c.renderOrder,b.z=f,b.group=m;return e++,b}function l(c,g,_,x,f,m,b){if(b.reversedDepth===!0)f=-f;let T=o(c,g,_,x,f,m);if(_.transmission>0)i.push(T);else if(_.transparent===!0)s.push(T);else n.push(T)}function h(c,g,_,x,f,m){let b=o(c,g,_,x,f,m);if(_.transmission>0)i.unshift(b);else if(_.transparent===!0)s.unshift(b);else n.unshift(b)}function d(c,g){if(n.length>1)n.sort(c||Lg);if(i.length>1)i.sort(g||bu);if(s.length>1)s.sort(g||bu)}function u(){for(let c=e,g=t.length;c<g;c++){let _=t[c];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:u,sort:d}}function Dg(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new wu,t.set(i,[a]);else if(s>=r.length)a=new wu,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Ng(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new Ot};break;case"SpotLight":n={position:new k,direction:new k,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":n={color:new Ot,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=n,n}}}function Ug(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var Fg=0;function Og(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Bg(t){let e=new Ng,n=Ug(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ee,a=new ee;function o(h){let d=0,u=0,c=0,g=0,_=0,x=0,f=0,m=0,b=0,T=0,M=0,A=0,E=0,p=0,v=0,R=0;h.sort(Og);for(let I=0,F=h.length;I<F;I++){let L=h[I],U=L.color,q=L.intensity,tt=L.distance,z=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===Oi)z=L.shadow.map.texture;else z=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)d+=U.r*q,u+=U.g*q,c+=U.b*q;else if(L.isSunLight){let nt=e.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[_]=Q,i.sunShadowMap[_]=z;let Mt=Y.getViewportCount();for(let V=0;V<Mt;V++)i.sunShadowMatrix[x+V]=Y.getMatrix(V),i.sunShadowCascade[x+V]=Y._cascadeData[V];x+=Mt,_++}i.sun[g]=nt,g++}else if(L.isDirectionalLight){let nt=e.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Y=L.shadow,Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.directionalShadow[f]=Q,i.directionalShadowMap[f]=z,i.directionalShadowMatrix[f]=L.shadow.matrix,A++}i.directional[f]=nt,f++}else if(L.isSpotLight){let nt=e.get(L);nt.position.setFromMatrixPosition(L.matrixWorld),nt.color.copy(U).multiplyScalar(q),nt.distance=tt,nt.coneCos=Math.cos(L.angle),nt.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),nt.decay=L.decay,i.spot[b]=nt;let Y=L.shadow;if(L.map){if(i.spotLightMap[v]=L.map,v++,Y.updateMatrices(L),L.castShadow)R++}if(i.spotLightMatrix[b]=Y.matrix,L.castShadow){let Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.spotShadow[b]=Q,i.spotShadowMap[b]=z,p++}b++}else if(L.isRectAreaLight){let nt=e.get(L);nt.color.copy(U).multiplyScalar(q),nt.halfWidth.set(L.width*0.5,0,0),nt.halfHeight.set(0,L.height*0.5,0),i.rectArea[T]=nt,T++}else if(L.isPointLight){let nt=e.get(L);if(nt.color.copy(L.color).multiplyScalar(L.intensity),nt.distance=L.distance,nt.decay=L.decay,L.castShadow){let Y=L.shadow,Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=L.shadow.matrix,E++}i.point[m]=nt,m++}else if(L.isHemisphereLight){let nt=e.get(L);nt.skyColor.copy(L.color).multiplyScalar(q),nt.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[M]=nt,M++}}if(T>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2;else i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=c;let D=i.hash;if(D.sunLength!==g||D.directionalLength!==f||D.pointLength!==m||D.spotLength!==b||D.rectAreaLength!==T||D.hemiLength!==M||D.numSunShadows!==_||D.numDirectionalShadows!==A||D.numPointShadows!==E||D.numSpotShadows!==p||D.numSpotMaps!==v)i.sun.length=g,i.directional.length=f,i.spot.length=b,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+v-R,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=R,D.sunLength=g,D.directionalLength=f,D.pointLength=m,D.spotLength=b,D.rectAreaLength=T,D.hemiLength=M,D.numSunShadows=_,D.numDirectionalShadows=A,D.numPointShadows=E,D.numSpotShadows=p,D.numSpotMaps=v,i.version=Fg++}function l(h,d){let u=0,c=0,g=0,_=0,x=0,f=0,m=d.matrixWorldInverse;for(let b=0,T=h.length;b<T;b++){let M=h[b];if(M.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let A=i.directional[c];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),c++}else if(M.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(M.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*0.5,0,0),A.halfHeight.set(0,M.height*0.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=i.point[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),g++}else if(M.isHemisphereLight){let A=i.hemi[f];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Tu(t){let e=new Bg(t),n=[],i=[],s=[];function r(u){d.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),s.sort((u,c)=>u.priority-c.priority||u.id-c.id)}function h(u){e.setupView(n,u)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function zg(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new Tu(t),e.set(s,[o]);else if(r>=a.length)o=new Tu(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hg=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Wg=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Eu=new ee,Qs=new k,Ll=new k;function Vg(t,e,n){let i=new Li,s=new Wt,r=new Wt,a=new ce,o=new ml,l=new gl,h={},d=n.maxTextureSize,u={[_s]:ke,[ke]:_s,[Fn]:Fn},c=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:kg,fragmentShader:Gg}),g=c.clone();g.defines.HORIZONTAL_PASS=1;let _=new tn;_.setAttribute("position",new Nn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new _e(_,c),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let m=this.type;this.render=function(E,p,v){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(E.length===0)return;if(this.type===nh)Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs;let R=t.getRenderTarget(),D=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),F=t.state;if(F.setBlending(Di),F.buffers.depth.getReversed()===!0)F.buffers.color.setClear(0,0,0,0);else F.buffers.color.setClear(1,1,1,1);F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;if(L)p.traverse(function(U){if(U.material)if(Array.isArray(U.material))U.material.forEach((q)=>q.needsUpdate=!0);else U.material.needsUpdate=!0});for(let U=0,q=E.length;U<q;U++){let tt=E[U],z=tt.shadow;if(z===void 0){Nt("WebGLShadowMap:",tt,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let nt=z.getFrameExtents();if(s.multiply(nt),r.copy(z.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/nt.x),s.x=r.x*nt.x,z.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/nt.y),s.y=r.y*nt.y,z.mapSize.y=r.y}let Y=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||L===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===gs){if(tt.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ln(s.x,s.y,{format:Oi,type:zn,minFilter:on,magFilter:on,generateMipmaps:!1}),z.map.texture.name=tt.name+".shadowMap",z.map.depthTexture=new _i(s.x,s.y,Bn),z.map.depthTexture.name=tt.name+".shadowMapDepth",z.map.depthTexture.format=Fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Qe,z.map.depthTexture.magFilter=Qe}else{if(tt.isPointLight)z.map=new ya(s.x),z.map.depthTexture=new la(s.x,mi);else z.map=new ln(s.x,s.y),z.map.depthTexture=new _i(s.x,s.y,mi);if(z.map.depthTexture.name=tt.name+".shadowMap",z.map.depthTexture.format=Fi,this.type===Gs)z.map.depthTexture.compareFunction=Y?sl:il,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Qe,z.map.depthTexture.magFilter=Qe}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(tt.isPointLight!==!0)z.updateMatrices(tt,v);let Mt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let V=0;V<Q;V++){let H=z.getCamera(V);if(tt.isPointLight){let{camera:K,matrix:st}=z,xt=tt.distance||K.far;if(xt!==K.far)K.far=xt,K.updateProjectionMatrix();Qs.setFromMatrixPosition(tt.matrixWorld),K.position.copy(Qs),Ll.copy(K.position),Ll.add(Hg[V]),K.up.copy(Wg[V]),K.lookAt(Ll),K.updateMatrixWorld(),st.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Eu.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Eu,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,V),t.clear();else{if(V===0)t.setRenderTarget(z.map),t.clear();let K=z.getViewport(V);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}i=z.getFrustum(V),M(p,v,H,tt,Mt,this.type)}if(z.isPointLightShadow!==!0&&this.type===gs)b(z,v);z.needsUpdate=!1}m=this.type,f.needsUpdate=!1,t.setRenderTarget(R,D,I)};function b(E,p){let v=e.update(x);if(c.defines.VSM_SAMPLES!==E.blurSamples)c.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,c.needsUpdate=!0,g.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new ln(s.x,s.y,{format:Oi,type:zn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);c.uniforms.shadow_pass.value=E.map.depthTexture,c.uniforms.resolution.value.set(E.map.width,E.map.height),c.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(p,null,v,c,x,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(p,null,v,g,x,null)}function T(E,p,v,R){let D=null,I=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)D=I;else if(D=v.isPointLight===!0?l:o,t.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=D.uuid,L=p.uuid,U=h[F];if(U===void 0)U={},h[F]=U;let q=U[L];if(q===void 0)q=D.clone(),U[L]=q,p.addEventListener("dispose",A);D=q}if(D.visible=p.visible,D.wireframe=p.wireframe,R===gs)D.side=p.shadowSide!==null?p.shadowSide:p.side;else D.side=p.shadowSide!==null?p.shadowSide:u[p.side];if(D.alphaMap=p.alphaMap,D.alphaTest=p.alphaToCoverage===!0?0.5:p.alphaTest,D.map=p.map,D.clipShadows=p.clipShadows,D.clippingPlanes=p.clippingPlanes,D.clipIntersection=p.clipIntersection,D.displacementMap=p.displacementMap,D.displacementScale=p.displacementScale,D.displacementBias=p.displacementBias,D.wireframeLinewidth=p.wireframeLinewidth,D.linewidth=p.linewidth,v.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let F=t.properties.get(D);F.light=v}return D}function M(E,p,v,R,D,I){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&I===gs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let U=e.update(E),q=E.material;if(Array.isArray(q)){let tt=U.groups;for(let z=0,nt=tt.length;z<nt;z++){let Y=tt[z],Q=q[Y.materialIndex];if(Q&&Q.visible){let Mt=T(E,Q,R,I);E.onBeforeShadow(t,E,p,v,U,Mt,Y),t.renderBufferDirect(v,null,U,Mt,E,Y),E.onAfterShadow(t,E,p,v,U,Mt,Y)}}}else if(q.visible){let tt=T(E,q,R,I);E.onBeforeShadow(t,E,p,v,U,tt,null),t.renderBufferDirect(v,null,U,tt,E,null),E.onAfterShadow(t,E,p,v,U,tt,null)}}}let L=E.children;for(let U=0,q=L.length;U<q;U++)M(L[U],p,v,R,D,I)}function A(E){E.target.removeEventListener("dispose",A);for(let v in h){let R=h[v],D=E.target.uuid;if(D in R)R[D].dispose(),delete R[D]}}}function Xg(t,e){function n(){let C=!1,Z=new ce,et=null,rt=new ce(0,0,0,0);return{setMask:function(ft){if(et!==ft&&!C)t.colorMask(ft,ft,ft,ft),et=ft},setLocked:function(ft){C=ft},setClear:function(ft,_t,St,ot,kt){if(kt===!0)ft*=ot,_t*=ot,St*=ot;if(Z.set(ft,_t,St,ot),rt.equals(Z)===!1)t.clearColor(ft,_t,St,ot),rt.copy(Z)},reset:function(){C=!1,et=null,rt.set(-1,0,0,0)}}}function i(){let C=!1,Z=!1,et=null,rt=null,ft=null;return{setReversed:function(_t){if(Z!==_t){let St=e.get("EXT_clip_control");if(_t)St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT);else St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT);Z=_t;let ot=ft;ft=null,this.setClear(ot)}},getReversed:function(){return Z},setTest:function(_t){if(_t)gt(t.DEPTH_TEST);else Zt(t.DEPTH_TEST)},setMask:function(_t){if(et!==_t&&!C)t.depthMask(_t),et=_t},setFunc:function(_t){if(Z)_t=Kh[_t];if(rt!==_t){switch(_t){case bh:t.depthFunc(t.NEVER);break;case wh:t.depthFunc(t.ALWAYS);break;case Th:t.depthFunc(t.LESS);break;case lo:t.depthFunc(t.LEQUAL);break;case Eh:t.depthFunc(t.EQUAL);break;case Ah:t.depthFunc(t.GEQUAL);break;case Rh:t.depthFunc(t.GREATER);break;case Ch:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}rt=_t}},setLocked:function(_t){C=_t},setClear:function(_t){if(ft!==_t){if(ft=_t,Z)_t=1-_t;t.clearDepth(_t)}},reset:function(){C=!1,et=null,rt=null,ft=null,Z=!1}}}function s(){let C=!1,Z=null,et=null,rt=null,ft=null,_t=null,St=null,ot=null,kt=null;return{setTest:function(Rt){if(!C)if(Rt)gt(t.STENCIL_TEST);else Zt(t.STENCIL_TEST)},setMask:function(Rt){if(Z!==Rt&&!C)t.stencilMask(Rt),Z=Rt},setFunc:function(Rt,pt,Ht){if(et!==Rt||rt!==pt||ft!==Ht)t.stencilFunc(Rt,pt,Ht),et=Rt,rt=pt,ft=Ht},setOp:function(Rt,pt,Ht){if(_t!==Rt||St!==pt||ot!==Ht)t.stencilOp(Rt,pt,Ht),_t=Rt,St=pt,ot=Ht},setLocked:function(Rt){C=Rt},setClear:function(Rt){if(kt!==Rt)t.clearStencil(Rt),kt=Rt},reset:function(){C=!1,Z=null,et=null,rt=null,ft=null,_t=null,St=null,ot=null,kt=null}}}let r=new n,a=new i,o=new s,l={},h=new WeakMap,d={},u={},c={},g=new WeakMap,_=[],x=null,f=!1,m=null,b=null,T=null,M=null,A=null,E=null,p=null,v=new Ot(0,0,0),R=0,D=!1,I=null,F=null,L=null,U=null,q=null,tt=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,nt=0,Y=t.getParameter(t.VERSION);if(Y.indexOf("WebGL")!==-1)nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=nt>=1;else if(Y.indexOf("OpenGL ES")!==-1)nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=nt>=2;let Q=null,Mt={},V=t.getParameter(t.SCISSOR_BOX),H=t.getParameter(t.VIEWPORT),K=new ce().fromArray(V),st=new ce().fromArray(H);function xt(C,Z,et,rt){let ft=new Uint8Array(4),_t=t.createTexture();t.bindTexture(C,_t),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let St=0;St<et;St++)if(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texImage3D(Z,0,t.RGBA,1,1,rt,0,t.RGBA,t.UNSIGNED_BYTE,ft);else t.texImage2D(Z+St,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ft);return _t}let yt={};yt[t.TEXTURE_2D]=xt(t.TEXTURE_2D,t.TEXTURE_2D,1),yt[t.TEXTURE_CUBE_MAP]=xt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[t.TEXTURE_2D_ARRAY]=xt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),yt[t.TEXTURE_3D]=xt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(t.DEPTH_TEST),a.setFunc(lo),ge(!1),Ce(so),gt(t.CULL_FACE),Re(Di);function gt(C){if(d[C]!==!0)t.enable(C),d[C]=!0}function Zt(C){if(d[C]!==!1)t.disable(C),d[C]=!1}function Bt(C,Z){if(C===t.FRAMEBUFFER){if(c[t.DRAW_FRAMEBUFFER]===Z&&c[t.READ_FRAMEBUFFER]===Z)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,Z),c[t.DRAW_FRAMEBUFFER]=Z,c[t.READ_FRAMEBUFFER]=Z,!0}if(c[C]===Z)return!1;return t.bindFramebuffer(C,Z),c[C]=Z,!0}function zt(C){if(C===t.FRAMEBUFFER)C=t.DRAW_FRAMEBUFFER;return c[C]||null}function ae(C,Z){let et=_,rt=!1;if(C){if(et=g.get(Z),et===void 0)et=[],g.set(Z,et);let ft=C.textures;if(et.length!==ft.length||et[0]!==t.COLOR_ATTACHMENT0){for(let _t=0,St=ft.length;_t<St;_t++)et[_t]=t.COLOR_ATTACHMENT0+_t;et.length=ft.length,rt=!0}}else if(et[0]!==t.BACK)et[0]=t.BACK,rt=!0;if(rt)t.drawBuffers(et)}function $t(C){if(x!==C)return t.useProgram(C),x=C,!0;return!1}let me={[xs]:t.FUNC_ADD,[sh]:t.FUNC_SUBTRACT,[rh]:t.FUNC_REVERSE_SUBTRACT};me[ah]=t.MIN,me[oh]=t.MAX;let xe={[lh]:t.ZERO,[ch]:t.ONE,[hh]:t.SRC_COLOR,[dh]:t.SRC_ALPHA,[xh]:t.SRC_ALPHA_SATURATE,[gh]:t.DST_COLOR,[ph]:t.DST_ALPHA,[uh]:t.ONE_MINUS_SRC_COLOR,[fh]:t.ONE_MINUS_SRC_ALPHA,[_h]:t.ONE_MINUS_DST_COLOR,[mh]:t.ONE_MINUS_DST_ALPHA,[vh]:t.CONSTANT_COLOR,[yh]:t.ONE_MINUS_CONSTANT_COLOR,[Sh]:t.CONSTANT_ALPHA,[Mh]:t.ONE_MINUS_CONSTANT_ALPHA};function Re(C,Z,et,rt,ft,_t,St,ot,kt,Rt){if(C===Di){if(f===!0)Zt(t.BLEND),f=!1;return}if(f===!1)gt(t.BLEND),f=!0;if(C!==ih){if(C!==m||Rt!==D){if(b!==xs||A!==xs)t.blendEquation(t.FUNC_ADD),b=xs,A=xs;if(Rt)switch(C){case Hs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ro:t.blendFunc(t.ONE,t.ONE);break;case ao:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case oo:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Pt("WebGLState: Invalid blending: ",C);break}else switch(C){case Hs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ro:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ao:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oo:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",C);break}T=null,M=null,E=null,p=null,v.set(0,0,0),R=0,m=C,D=Rt}return}if(ft=ft||Z,_t=_t||et,St=St||rt,Z!==b||ft!==A)t.blendEquationSeparate(me[Z],me[ft]),b=Z,A=ft;if(et!==T||rt!==M||_t!==E||St!==p)t.blendFuncSeparate(xe[et],xe[rt],xe[_t],xe[St]),T=et,M=rt,E=_t,p=St;if(ot.equals(v)===!1||kt!==R)t.blendColor(ot.r,ot.g,ot.b,kt),v.copy(ot),R=kt;m=C,D=!1}function hn(C,Z){C.side===Fn?Zt(t.CULL_FACE):gt(t.CULL_FACE);let et=C.side===ke;if(Z)et=!et;ge(et),C.blending===Hs&&C.transparent===!1?Re(Di):Re(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let rt=C.stencilWrite;if(o.setTest(rt),rt)o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);We(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?gt(t.SAMPLE_ALPHA_TO_COVERAGE):Zt(t.SAMPLE_ALPHA_TO_COVERAGE)}function ge(C){if(I!==C){if(C)t.frontFace(t.CW);else t.frontFace(t.CCW);I=C}}function Ce(C){if(C!==th){if(gt(t.CULL_FACE),C!==F)if(C===so)t.cullFace(t.BACK);else if(C===eh)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else Zt(t.CULL_FACE);F=C}function $e(C){if(C!==L){if(z)t.lineWidth(C);L=C}}function We(C,Z,et){if(C){if(gt(t.POLYGON_OFFSET_FILL),U!==Z||q!==et){if(U=Z,q=et,a.getReversed())Z=-Z,et=-et;t.polygonOffset(Z,et)}}else Zt(t.POLYGON_OFFSET_FILL)}function un(C){if(C)gt(t.SCISSOR_TEST);else Zt(t.SCISSOR_TEST)}function N(C){if(C===void 0)C=t.TEXTURE0+tt-1;if(Q!==C)t.activeTexture(C),Q=C}function dn(C,Z,et){if(et===void 0)if(Q===null)et=t.TEXTURE0+tt-1;else et=Q;let rt=Mt[et];if(rt===void 0)rt={type:void 0,texture:void 0},Mt[et]=rt;if(rt.type!==C||rt.texture!==Z){if(Q!==et)t.activeTexture(et),Q=et;t.bindTexture(C,Z||yt[C]),rt.type=C,rt.texture=Z}}function te(){let C=Mt[Q];if(C!==void 0&&C.type!==void 0)t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function Te(){try{t.compressedTexImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function dt(){try{t.compressedTexImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function se(){try{t.texSubImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function Lt(){try{t.texSubImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function Ft(){try{t.compressedTexSubImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function Le(){try{t.compressedTexSubImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function w(){try{t.texStorage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function y(){try{t.texStorage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function O(){try{t.texImage2D(...arguments)}catch(C){Pt("WebGLState:",C)}}function it(){try{t.texImage3D(...arguments)}catch(C){Pt("WebGLState:",C)}}function j(C){if(u[C]!==void 0)return u[C];else return t.getParameter(C)}function at(C,Z){if(u[C]!==Z)t.pixelStorei(C,Z),u[C]=Z}function ct(C){if(K.equals(C)===!1)t.scissor(C.x,C.y,C.z,C.w),K.copy(C)}function X(C){if(st.equals(C)===!1)t.viewport(C.x,C.y,C.z,C.w),st.copy(C)}function J(C,Z){let et=h.get(Z);if(et===void 0)et=new WeakMap,h.set(Z,et);let rt=et.get(C);if(rt===void 0)rt=t.getUniformBlockIndex(Z,C.name),t.uniformBlockBinding(Z,rt,rt),et.set(C,rt)}function lt(C,Z,et){let ft=h.get(Z).get(C);if(l[ft]!==et)t.bindBufferBase(t.UNIFORM_BUFFER,ft,et),l[ft]=et}function Ct(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},u={},Q=null,Mt={},c={},l={},g=new WeakMap,_=[],x=null,f=!1,m=null,b=null,T=null,M=null,A=null,E=null,p=null,v=new Ot(0,0,0),R=0,D=!1,I=null,F=null,L=null,U=null,q=null,K.set(0,0,t.canvas.width,t.canvas.height),st.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Zt,bindFramebuffer:Bt,getBoundFramebuffer:zt,drawBuffers:ae,useProgram:$t,setBlending:Re,setMaterial:hn,setFlipSided:ge,setCullFace:Ce,setLineWidth:$e,setPolygonOffset:We,setScissorTest:un,activeTexture:N,bindTexture:dn,unbindTexture:te,compressedTexImage2D:Te,compressedTexImage3D:dt,texImage2D:O,texImage3D:it,pixelStorei:at,getParameter:j,updateUBOMapping:J,uniformBlockBinding:lt,texStorage2D:w,texStorage3D:y,texSubImage2D:se,texSubImage3D:Lt,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Le,scissor:ct,viewport:X,reset:Ct}}function qg(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Wt,d=new WeakMap,u=new Set,c,g=new WeakMap,_=new Set,x=new FinalizationRegistry((w)=>_.delete(w)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function m(w,y){return f?new OffscreenCanvas(w,y):ks("canvas")}function b(w,y,O){let it=1,j=Le(w);if(j.width>O||j.height>O)it=O/Math.max(j.width,j.height);if(it<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let at=Math.floor(it*j.width),ct=Math.floor(it*j.height);if(c===void 0)c=m(at,ct);let X=y?m(at,ct):c;return X.width=at,X.height=ct,X.getContext("2d").drawImage(w,0,0,at,ct),Nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ct+")."),X}else{if("data"in w)Nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+").");return w}return w}function T(w){if(w.type===Bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return w.generateMipmaps}function M(w){t.generateMipmap(w)}function A(w){if(w.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(w,y,O,it,j,at=!1){if(w!==null){if(t[w]!==void 0)return t[w];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ct;if(it){if(ct=e.get("EXT_texture_norm16"),!ct)Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let X=y;if(y===t.RED){if(O===t.FLOAT)X=t.R32F;if(O===t.HALF_FLOAT)X=t.R16F;if(O===t.UNSIGNED_BYTE)X=t.R8;if(O===t.UNSIGNED_SHORT&&ct)X=ct.R16_EXT;if(O===t.SHORT&&ct)X=ct.R16_SNORM_EXT}if(y===t.RED_INTEGER){if(O===t.UNSIGNED_BYTE)X=t.R8UI;if(O===t.UNSIGNED_SHORT)X=t.R16UI;if(O===t.UNSIGNED_INT)X=t.R32UI;if(O===t.BYTE)X=t.R8I;if(O===t.SHORT)X=t.R16I;if(O===t.INT)X=t.R32I}if(y===t.RG){if(O===t.FLOAT)X=t.RG32F;if(O===t.HALF_FLOAT)X=t.RG16F;if(O===t.UNSIGNED_BYTE)X=t.RG8;if(O===t.UNSIGNED_SHORT&&ct)X=ct.RG16_EXT;if(O===t.SHORT&&ct)X=ct.RG16_SNORM_EXT}if(y===t.RG_INTEGER){if(O===t.UNSIGNED_BYTE)X=t.RG8UI;if(O===t.UNSIGNED_SHORT)X=t.RG16UI;if(O===t.UNSIGNED_INT)X=t.RG32UI;if(O===t.BYTE)X=t.RG8I;if(O===t.SHORT)X=t.RG16I;if(O===t.INT)X=t.RG32I}if(y===t.RGB_INTEGER){if(O===t.UNSIGNED_BYTE)X=t.RGB8UI;if(O===t.UNSIGNED_SHORT)X=t.RGB16UI;if(O===t.UNSIGNED_INT)X=t.RGB32UI;if(O===t.BYTE)X=t.RGB8I;if(O===t.SHORT)X=t.RGB16I;if(O===t.INT)X=t.RGB32I}if(y===t.RGBA_INTEGER){if(O===t.UNSIGNED_BYTE)X=t.RGBA8UI;if(O===t.UNSIGNED_SHORT)X=t.RGBA16UI;if(O===t.UNSIGNED_INT)X=t.RGBA32UI;if(O===t.BYTE)X=t.RGBA8I;if(O===t.SHORT)X=t.RGBA16I;if(O===t.INT)X=t.RGBA32I}if(y===t.RGB){if(O===t.UNSIGNED_SHORT&&ct)X=ct.RGB16_EXT;if(O===t.SHORT&&ct)X=ct.RGB16_SNORM_EXT;if(O===t.UNSIGNED_INT_5_9_9_9_REV)X=t.RGB9_E5;if(O===t.UNSIGNED_INT_10F_11F_11F_REV)X=t.R11F_G11F_B10F}if(y===t.RGBA){let J=at?nl:qt.getTransfer(j);if(O===t.FLOAT)X=t.RGBA32F;if(O===t.HALF_FLOAT)X=t.RGBA16F;if(O===t.UNSIGNED_BYTE)X=J===ie?t.SRGB8_ALPHA8:t.RGBA8;if(O===t.UNSIGNED_SHORT&&ct)X=ct.RGBA16_EXT;if(O===t.SHORT&&ct)X=ct.RGBA16_SNORM_EXT;if(O===t.UNSIGNED_SHORT_4_4_4_4)X=t.RGBA4;if(O===t.UNSIGNED_SHORT_5_5_5_1)X=t.RGB5_A1}if(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)e.get("EXT_color_buffer_float");return X}function p(w,y){let O;if(w){if(y===null||y===mi||y===Ui)O=t.DEPTH24_STENCIL8;else if(y===Bn)O=t.DEPTH32F_STENCIL8;else if(y===Xs)O=t.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===mi||y===Ui)O=t.DEPTH_COMPONENT24;else if(y===Bn)O=t.DEPTH_COMPONENT32F;else if(y===Xs)O=t.DEPTH_COMPONENT16;return O}function v(w,y){if(T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Qe&&w.minFilter!==on)return Math.log2(Math.max(y.width,y.height))+1;else if(w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return y.mipmaps.length;else return 1}function R(w){let y=new WeakRef(w);i.get(w).__ref=y,_.add(y),x.register(w,y,y)}function D(w){let y=i.get(w).__ref;if(y===void 0)return;_.delete(y),x.unregister(y)}function I(w){L(w.target)}function F(w){U(w.target)}function L(w){if(w.removeEventListener("dispose",I),D(w),tt(w),w.isVideoTexture)d.delete(w);if(w.isHTMLTexture)u.delete(w)}function U(w){w.removeEventListener("dispose",F),D(w),nt(w)}function q(){for(let w of _){let y=w.deref();if(y===void 0)continue;if(y.isRenderTarget===!0)U(y);else L(y)}_.clear(),u.clear()}function tt(w){let y=i.get(w);if(y.__webglInit===void 0)return;let O=w.source,it=g.get(O);if(it){let j=it[y.__cacheKey];if(j.usedTimes--,j.usedTimes===0)z(w);if(Object.keys(it).length===0)g.delete(O)}i.remove(w)}function z(w){let y=i.get(w);t.deleteTexture(y.__webglTexture);let O=w.source,it=g.get(O);delete it[y.__cacheKey],a.memory.textures--}function nt(w){let y=i.get(w);if(y.__depthDisposeCallback)y.__depthDisposeCallback();let O=w.depthTexture;if(O&&O.renderTarget===w)L(O);if(w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let at=0;at<y.__webglFramebuffer[j].length;at++)t.deleteFramebuffer(y.__webglFramebuffer[j][at]);else t.deleteFramebuffer(y.__webglFramebuffer[j]);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)t.deleteFramebuffer(y.__webglFramebuffer[j]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)t.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let j=0;j<y.__webglColorRenderbuffer.length;j++)if(y.__webglColorRenderbuffer[j])t.deleteRenderbuffer(y.__webglColorRenderbuffer[j])}if(y.__webglDepthRenderbuffer)t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let it=w.textures;for(let j=0,at=it.length;j<at;j++){let ct=i.get(it[j]);if(ct.__webglTexture)t.deleteTexture(ct.__webglTexture),a.memory.textures--;i.remove(it[j])}i.remove(w)}let Y=0;function Q(){Y=0}function Mt(){return Y}function V(w){Y=w}function H(){let w=Y;if(w>=s.maxTextures)Nt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures);return Y+=1,w}function K(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function st(w,y){let O=i.get(w);if(w.isVideoTexture)Lt(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&O.__version!==w.version){let it=w.image;if(it===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(O,w,y);return}}else if(w.isExternalTexture)O.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,O.__webglTexture,t.TEXTURE0+y)}function xt(w,y){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Re(O,w,y);return}else if(w.isExternalTexture)O.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,O.__webglTexture,t.TEXTURE0+y)}function yt(w,y){let O=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){Re(O,w,y);return}n.bindTexture(t.TEXTURE_3D,O.__webglTexture,t.TEXTURE0+y)}function gt(w,y){let O=i.get(w);if(w.version>0&&O.__version!==w.version){hn(O,w,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture,t.TEXTURE0+y)}let Zt={[Hr]:t.REPEAT,[Wr]:t.CLAMP_TO_EDGE,[Dh]:t.MIRRORED_REPEAT},Bt={[Qe]:t.NEAREST,[Vr]:t.NEAREST_MIPMAP_NEAREST,[_o]:t.NEAREST_MIPMAP_LINEAR,[on]:t.LINEAR,[Nh]:t.LINEAR_MIPMAP_NEAREST,[vs]:t.LINEAR_MIPMAP_LINEAR},zt={[Wh]:t.NEVER,[rl]:t.ALWAYS,[Vh]:t.LESS,[il]:t.LEQUAL,[Xh]:t.EQUAL,[sl]:t.GEQUAL,[qh]:t.GREATER,[Yh]:t.NOTEQUAL};function ae(w,y){let{magFilter:O,minFilter:it}=y;if(y.type===Bn&&y.format!==Fi&&y.format!==ei&&e.has("OES_texture_float_linear")===!1){if(O!==Qe||it!==Qe&&it!==Vr)Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");O=Qe,it=it!==Qe&&it!==on&&y.mipmaps.length>0?Vr:Qe}if(t.texParameteri(w,t.TEXTURE_WRAP_S,Zt[y.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,Zt[y.wrapT]),w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)t.texParameteri(w,t.TEXTURE_WRAP_R,Zt[y.wrapR]);if(t.texParameteri(w,t.TEXTURE_MAG_FILTER,Bt[O]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,Bt[it]),y.compareFunction)t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,zt[y.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qe)return;if(y.minFilter!==_o&&y.minFilter!==vs)return;if(y.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function $t(w,y){let O=!1;if(w.__webglInit===void 0)w.__webglInit=!0,y.addEventListener("dispose",I),R(y);let it=y.source,j=g.get(it);if(j===void 0)j={},g.set(it,j);let at=K(y);if(at!==w.__cacheKey){if(j[at]===void 0)j[at]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,O=!0;j[at].usedTimes++;let ct=j[w.__cacheKey];if(ct!==void 0){if(j[w.__cacheKey].usedTimes--,ct.usedTimes===0)z(y)}w.__cacheKey=at,w.__webglTexture=j[at].texture}return O}function me(w,y,O){return Math.floor(Math.floor(w/O)/y)}function xe(w,y,O,it){let at=w.updateRanges;if(at.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,O,it,y.data);else{at.sort((Ct,C)=>Ct.start-C.start);let ct=0;for(let Ct=1;Ct<at.length;Ct++){let C=at[ct],Z=at[Ct],et=C.start+C.count,rt=me(Z.start,y.width,4),ft=me(C.start,y.width,4);if(Z.start<=et+1&&rt===ft&&me(Z.start+Z.count-1,y.width,4)===rt)C.count=Math.max(C.count,Z.start+Z.count-C.start);else++ct,at[ct]=Z}at.length=ct+1;let X=n.getParameter(t.UNPACK_ROW_LENGTH),J=n.getParameter(t.UNPACK_SKIP_PIXELS),lt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let Ct=0,C=at.length;Ct<C;Ct++){let Z=at[Ct],et=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),ft=et%y.width,_t=Math.floor(et/y.width),St=rt,ot=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ft),n.pixelStorei(t.UNPACK_SKIP_ROWS,_t),n.texSubImage2D(t.TEXTURE_2D,0,ft,_t,St,1,O,it,y.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,X),n.pixelStorei(t.UNPACK_SKIP_PIXELS,J),n.pixelStorei(t.UNPACK_SKIP_ROWS,lt)}}function Re(w,y,O){let it=t.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)it=t.TEXTURE_2D_ARRAY;if(y.isData3DTexture)it=t.TEXTURE_3D;let j=$t(w,y),at=y.source;n.bindTexture(it,w.__webglTexture,t.TEXTURE0+O);let ct=i.get(at);if(at.version!==ct.__version||j===!0){if(n.activeTexture(t.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ot=qt.getPrimaries(qt.workingColorSpace),kt=y.colorSpace===Bi?null:qt.getPrimaries(y.colorSpace),Rt=y.colorSpace===Bi||ot===kt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment);let J=b(y.image,!1,s.maxTextureSize);J=Ft(y,J);let lt=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),C=E(y.internalFormat,lt,Ct,y.normalized,y.colorSpace,y.isVideoTexture);ae(it,y);let Z,et=y.mipmaps,rt=y.isVideoTexture!==!0,ft=ct.__version===void 0||j===!0,_t=at.dataReady,St=v(y,J);if(y.isDepthTexture){if(C=p(y.format===ei,y.type),ft)if(rt)n.texStorage2D(t.TEXTURE_2D,1,C,J.width,J.height);else n.texImage2D(t.TEXTURE_2D,0,C,J.width,J.height,0,lt,Ct,null)}else if(y.isDataTexture)if(et.length>0){if(rt&&ft)n.texStorage2D(t.TEXTURE_2D,St,C,et[0].width,et[0].height);for(let ot=0,kt=et.length;ot<kt;ot++)if(Z=et[ot],rt){if(_t)n.texSubImage2D(t.TEXTURE_2D,ot,0,0,Z.width,Z.height,lt,Ct,Z.data)}else n.texImage2D(t.TEXTURE_2D,ot,C,Z.width,Z.height,0,lt,Ct,Z.data);y.generateMipmaps=!1}else if(rt){if(ft)n.texStorage2D(t.TEXTURE_2D,St,C,J.width,J.height);if(_t)xe(y,J,lt,Ct)}else n.texImage2D(t.TEXTURE_2D,0,C,J.width,J.height,0,lt,Ct,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(rt&&ft)n.texStorage3D(t.TEXTURE_2D_ARRAY,St,C,et[0].width,et[0].height,J.depth);for(let ot=0,kt=et.length;ot<kt;ot++)if(Z=et[ot],y.format!==ti)if(lt!==null)if(rt){if(_t)if(y.layerUpdates.size>0){let Rt=Il(Z.width,Z.height,y.format,y.type);for(let pt of y.layerUpdates){let Ht=Z.data.subarray(pt*Rt/Z.data.BYTES_PER_ELEMENT,(pt+1)*Rt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ot,0,0,pt,Z.width,Z.height,1,lt,Ht)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,J.depth,lt,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ot,C,Z.width,Z.height,J.depth,0,Z.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(rt){if(_t)n.texSubImage3D(t.TEXTURE_2D_ARRAY,ot,0,0,0,Z.width,Z.height,J.depth,lt,Ct,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,ot,C,Z.width,Z.height,J.depth,0,lt,Ct,Z.data);if(y.layerUpdates.size>0)y.clearLayerUpdates()}else{if(rt&&ft)n.texStorage2D(t.TEXTURE_2D,St,C,et[0].width,et[0].height);for(let ot=0,kt=et.length;ot<kt;ot++)if(Z=et[ot],y.format!==ti)if(lt!==null)if(rt){if(_t)n.compressedTexSubImage2D(t.TEXTURE_2D,ot,0,0,Z.width,Z.height,lt,Z.data)}else n.compressedTexImage2D(t.TEXTURE_2D,ot,C,Z.width,Z.height,0,Z.data);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(rt){if(_t)n.texSubImage2D(t.TEXTURE_2D,ot,0,0,Z.width,Z.height,lt,Ct,Z.data)}else n.texImage2D(t.TEXTURE_2D,ot,C,Z.width,Z.height,0,lt,Ct,Z.data)}else if(y.isDataArrayTexture)if(rt){if(ft)n.texStorage3D(t.TEXTURE_2D_ARRAY,St,C,J.width,J.height,J.depth);if(_t)if(y.layerUpdates.size>0){let ot=Il(J.width,J.height,y.format,y.type);for(let kt of y.layerUpdates){let Rt=J.data.subarray(kt*ot/J.data.BYTES_PER_ELEMENT,(kt+1)*ot/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,kt,J.width,J.height,1,lt,Ct,Rt)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,Ct,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,lt,Ct,J.data);else if(y.isData3DTexture)if(rt){if(ft)n.texStorage3D(t.TEXTURE_3D,St,C,J.width,J.height,J.depth);if(_t)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,Ct,J.data)}else n.texImage3D(t.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,lt,Ct,J.data);else if(y.isFramebufferTexture){if(ft)if(rt)n.texStorage2D(t.TEXTURE_2D,St,C,J.width,J.height);else{let{width:ot,height:kt}=J;for(let Rt=0;Rt<St;Rt++)n.texImage2D(t.TEXTURE_2D,Rt,C,ot,kt,0,lt,Ct,null),ot>>=1,kt>>=1}}else if(y.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let ot=t.canvas;if(ot.getAttribute("content")!=="drawable")ot.setAttribute("content","drawable");if(!J.hasAttribute("drawable"))J.setAttribute("drawable","");if(J.parentNode!==ot){ot.appendChild(J),u.add(y),ot.onpaint=(Ht)=>{let ve=Ht.changedElements;for(let sn of u)if(ve.includes(sn.image))sn.needsUpdate=!0},ot.requestPaint();return}let kt;try{kt=ot.getElementImageDefaultSize(J)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;ot.requestPaint();return}let Rt=Math.ceil(kt.width),pt=Math.ceil(kt.height);if(Rt===0||pt===0)return;if(ft||w.__width!==Rt||w.__height!==pt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Rt,pt,0,t.RGBA,t.UNSIGNED_BYTE,null),w.__width=Rt,w.__height=pt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,J,{width:Rt,height:pt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&ft){let ot=Le(et[0]);n.texStorage2D(t.TEXTURE_2D,St,C,ot.width,ot.height)}for(let ot=0,kt=et.length;ot<kt;ot++)if(Z=et[ot],rt){if(_t)n.texSubImage2D(t.TEXTURE_2D,ot,0,0,lt,Ct,Z)}else n.texImage2D(t.TEXTURE_2D,ot,C,lt,Ct,Z);y.generateMipmaps=!1}else if(rt){if(ft){let ot=Le(J);n.texStorage2D(t.TEXTURE_2D,St,C,ot.width,ot.height)}if(_t)n.texSubImage2D(t.TEXTURE_2D,0,0,0,lt,Ct,J)}else n.texImage2D(t.TEXTURE_2D,0,C,lt,Ct,J);if(T(y)&&y.mipmapsAutoUpdate===!0)M(it);if(ct.__version=at.version,y.onUpdate)y.onUpdate(y)}w.__version=y.version}function hn(w,y,O){if(y.image.length!==6)return;let it=$t(w,y),j=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+O);let at=i.get(j);if(j.version!==at.__version||it===!0){n.activeTexture(t.TEXTURE0+O);let ct=qt.getPrimaries(qt.workingColorSpace),X=y.colorSpace===Bi?null:qt.getPrimaries(y.colorSpace),J=y.colorSpace===Bi||ct===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,Ct=y.image[0]&&y.image[0].isDataTexture,C=[];for(let pt=0;pt<6;pt++){if(!lt&&!Ct)C[pt]=b(y.image[pt],!0,s.maxCubemapSize);else C[pt]=Ct?y.image[pt].image:y.image[pt];C[pt]=Ft(y,C[pt])}let Z=C[0],et=r.convert(y.format,y.colorSpace),rt=r.convert(y.type),ft=E(y.internalFormat,et,rt,y.normalized,y.colorSpace),_t=y.isVideoTexture!==!0,St=at.__version===void 0||it===!0,ot=j.dataReady,kt=v(y,Z);ae(t.TEXTURE_CUBE_MAP,y);let Rt;if(y.isDepthTexture){if(ft=p(y.format===ei,y.type),St)if(_t)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let pt=0;pt<6;pt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,Z.width,Z.height,0,et,rt,null)}else if(lt){if(_t&&St)n.texStorage2D(t.TEXTURE_CUBE_MAP,kt,ft,Z.width,Z.height);for(let pt=0;pt<6;pt++){Rt=C[pt].mipmaps;for(let Ht=0;Ht<Rt.length;Ht++){let ve=Rt[Ht];if(y.format!==ti)if(et!==null)if(_t){if(ot)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,0,0,ve.width,ve.height,et,ve.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,ft,ve.width,ve.height,0,ve.data);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(_t){if(ot)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,0,0,ve.width,ve.height,et,rt,ve.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht,ft,ve.width,ve.height,0,et,rt,ve.data)}}}else{if(Rt=y.mipmaps,_t&&St){if(Rt.length>0)kt++;let pt=Le(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,kt,ft,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(Ct){if(_t){if(ot)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,C[pt].width,C[pt].height,et,rt,C[pt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,C[pt].width,C[pt].height,0,et,rt,C[pt].data);for(let Ht=0;Ht<Rt.length;Ht++){let sn=Rt[Ht].image[pt].image;if(_t){if(ot)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,0,0,sn.width,sn.height,et,rt,sn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,ft,sn.width,sn.height,0,et,rt,sn.data)}}else{if(_t){if(ot)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,rt,C[pt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,et,rt,C[pt]);for(let Ht=0;Ht<Rt.length;Ht++){let ve=Rt[Ht];if(_t){if(ot)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,0,0,et,rt,ve.image[pt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Ht+1,ft,et,rt,ve.image[pt])}}}if(T(y)&&y.mipmapsAutoUpdate===!0)M(t.TEXTURE_CUBE_MAP);if(at.__version=j.version,y.onUpdate)y.onUpdate(y)}w.__version=y.version}function ge(w,y,O,it,j,at){let ct=r.convert(O.format,O.colorSpace),X=r.convert(O.type),J=E(O.internalFormat,ct,X,O.normalized,O.colorSpace),lt=i.get(y),Ct=i.get(O);if(Ct.__renderTarget=y,!lt.__hasExternalTextures){let C=Math.max(1,y.width>>at),Z=Math.max(1,y.height>>at);if(j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY)n.texImage3D(j,at,J,C,Z,y.depth,0,ct,X,null);else n.texImage2D(j,at,J,C,Z,0,ct,X,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,w),se(y))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,it,j,Ct.__webglTexture,0,dt(y));else if(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,it,j,Ct.__webglTexture,at);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ce(w,y,O){if(t.bindRenderbuffer(t.RENDERBUFFER,w),y.depthBuffer){let it=y.depthTexture,j=it&&it.isDepthTexture?it.type:null,at=p(y.stencilBuffer,j),ct=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(se(y))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,dt(y),at,y.width,y.height);else if(O)t.renderbufferStorageMultisample(t.RENDERBUFFER,dt(y),at,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,at,y.width,y.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,ct,t.RENDERBUFFER,w)}else{let it=y.textures;for(let j=0;j<it.length;j++){let at=it[j],ct=r.convert(at.format,at.colorSpace),X=r.convert(at.type),J=E(at.internalFormat,ct,X,at.normalized,at.colorSpace);if(se(y))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,dt(y),J,y.width,y.height);else if(O)t.renderbufferStorageMultisample(t.RENDERBUFFER,dt(y),J,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,J,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function $e(w,y,O){let it=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(y.depthTexture);j.__renderTarget=y;let at=it?y.depthTexture.image[0]:y.depthTexture.image;if(!j.__webglTexture||at.width!==y.width||at.height!==y.height)at.width=y.width,at.height=y.height,y.depthTexture.needsUpdate=!0;if(it)gt(y.depthTexture,0);else st(y.depthTexture,0);let ct=j.__webglTexture,X=dt(y),J=it?t.TEXTURE_CUBE_MAP_POSITIVE_X+O:t.TEXTURE_2D,lt=y.depthTexture.format===ei?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(y.depthTexture.format===Fi)if(se(y))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,lt,J,ct,0,X);else t.framebufferTexture2D(t.FRAMEBUFFER,lt,J,ct,0);else if(y.depthTexture.format===ei)if(se(y))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,lt,J,ct,0,X);else t.framebufferTexture2D(t.FRAMEBUFFER,lt,J,ct,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(w){let y=i.get(w),O=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let it=w.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(it){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=it}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let it=0;it<6;it++)$e(y.__webglFramebuffer[it],w,it);else if(w.texture.mipmaps.length>0)$e(y.__webglFramebuffer[0],w,0);else $e(y.__webglFramebuffer,w,0);else if(O){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=t.createRenderbuffer(),Ce(y.__webglDepthbuffer[it],w,!1);else{let j=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[it];t.bindRenderbuffer(t.RENDERBUFFER,at),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,at)}}else{if(w.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),Ce(y.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,at),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,at)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function un(w,y,O){let it=i.get(w);if(y!==void 0)ge(it.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(O!==void 0)We(w)}function N(w){let y=w.texture,O=i.get(w),it=i.get(y);w.addEventListener("dispose",F),R(w);let j=w.textures,at=w.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(!ct){if(it.__webglTexture===void 0)it.__webglTexture=t.createTexture();it.__version=y.version,a.memory.textures++}if(at){O.__webglFramebuffer=[];for(let X=0;X<6;X++)if(y.mipmaps.length>0){O.__webglFramebuffer[X]=[];for(let J=0;J<y.mipmaps.length;J++)O.__webglFramebuffer[X][J]=t.createFramebuffer()}else O.__webglFramebuffer[X]=t.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let X=0;X<y.mipmaps.length;X++)O.__webglFramebuffer[X]=t.createFramebuffer()}else O.__webglFramebuffer=t.createFramebuffer();if(ct)for(let X=0,J=j.length;X<J;X++){let lt=i.get(j[X]);if(lt.__webglTexture===void 0)lt.__webglTexture=t.createTexture(),a.memory.textures++}if(w.samples>0&&se(w)===!1){O.__webglMultisampledFramebuffer=t.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let X=0;X<j.length;X++){let J=j[X];O.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,O.__webglColorRenderbuffer[X]);let lt=r.convert(J.format,J.colorSpace),Ct=r.convert(J.type),C=E(J.internalFormat,lt,Ct,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),Z=dt(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,Z,C,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,O.__webglColorRenderbuffer[X])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer)O.__webglDepthRenderbuffer=t.createRenderbuffer(),Ce(O.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(at){n.bindTexture(t.TEXTURE_CUBE_MAP,it.__webglTexture),ae(t.TEXTURE_CUBE_MAP,y);for(let X=0;X<6;X++)if(y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)ge(O.__webglFramebuffer[X][J],w,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,J);else ge(O.__webglFramebuffer[X],w,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);if(T(y))M(t.TEXTURE_CUBE_MAP);else if(y.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}else if(ct){for(let X=0,J=j.length;X<J;X++){let lt=j[X],Ct=i.get(lt),C=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)C=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Ct.__webglTexture),ae(C,lt),ge(O.__webglFramebuffer,w,lt,t.COLOR_ATTACHMENT0+X,C,0),T(lt))M(C)}n.unbindTexture()}else{let X=t.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)X=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(X,it.__webglTexture),ae(X,y),y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)ge(O.__webglFramebuffer[J],w,y,t.COLOR_ATTACHMENT0,X,J);else ge(O.__webglFramebuffer,w,y,t.COLOR_ATTACHMENT0,X,0);if(T(y))M(X);else if(y.mipmaps.length>0)t.texParameteri(X,t.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}if(w.depthBuffer)We(w)}function dn(w){let y=w.textures;for(let O=0,it=y.length;O<it;O++){let j=y[O];if(T(j)&&j.mipmapsAutoUpdate===!0){let at=A(w),ct=i.get(j).__webglTexture;n.bindTexture(at,ct),M(at),n.unbindTexture()}}}let te=[];function Te(w){if(w.samples>0){if(se(w)===!1){let{textures:y,width:O,height:it}=w,j=t.COLOR_BUFFER_BIT,at=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=i.get(w),X=y.length>1;if(X)for(let lt=0;lt<y.length;lt++)n.bindFramebuffer(t.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+lt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ct.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+lt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(w.resolveDepthBuffer){if(w.depthBuffer)j|=t.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)j|=t.STENCIL_BUFFER_BIT}if(X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ct.__webglColorRenderbuffer[lt]);let Ct=i.get(y[lt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ct,0)}if(t.blitFramebuffer(0,0,O,it,0,0,O,it,j,t.NEAREST),l===!0){if(te.length=0,te.push(t.COLOR_ATTACHMENT0+lt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1)te.push(at);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,te)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let lt=0;lt<y.length;lt++){n.bindFramebuffer(t.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+lt,t.RENDERBUFFER,ct.__webglColorRenderbuffer[lt]);let Ct=i.get(y[lt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ct.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+lt,t.TEXTURE_2D,Ct,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let y=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function dt(w){return Math.min(s.maxSamples,w.samples)}function se(w){let y=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Lt(w){let y=a.render.frame;if(d.get(w)!==y)d.set(w,y),w.update()}function Ft(w,y){let{colorSpace:O,format:it,type:j}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return y;if(O!==el&&O!==Bi)if(qt.getTransfer(O)===ie){if(it!==ti||j!==Sn)Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Pt("WebGLTextures: Unsupported texture color space:",O);return y}function Le(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)h.width=w.displayWidth,h.height=w.displayHeight;else h.width=w.width,h.height=w.height;return h}this.allocateTextureUnit=H,this.resetTextureUnits=Q,this.getTextureUnits=Mt,this.setTextureUnits=V,this.setTexture2D=st,this.setTexture2DArray=xt,this.setTexture3D=yt,this.setTextureCube=gt,this.rebindTextures=un,this.setupRenderTarget=N,this.updateRenderTargetMipmap=dn,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=se,this.dispose=q}function Yg(t,e){function n(i,s=Bi){let r,a=qt.getTransfer(s);if(i===Sn)return t.UNSIGNED_BYTE;if(i===vo)return t.UNSIGNED_SHORT_4_4_4_4;if(i===yo)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Bh)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Uh)return t.BYTE;if(i===Fh)return t.SHORT;if(i===Xs)return t.UNSIGNED_SHORT;if(i===xo)return t.INT;if(i===mi)return t.UNSIGNED_INT;if(i===Bn)return t.FLOAT;if(i===zn)return t.HALF_FLOAT;if(i===zh)return t.ALPHA;if(i===kh)return t.RGB;if(i===ti)return t.RGBA;if(i===Fi)return t.DEPTH_COMPONENT;if(i===ei)return t.DEPTH_STENCIL;if(i===Gh)return t.RED;if(i===So)return t.RED_INTEGER;if(i===Oi)return t.RG;if(i===Mo)return t.RG_INTEGER;if(i===bo)return t.RGBA_INTEGER;if(i===Xr||i===qr||i===Yr||i===Zr)if(a===ie)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wo||i===To||i===Eo||i===Ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ro||i===Co||i===Io||i===Po||i===Lo||i===Jr||i===Do)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ro||i===Co)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Po)return r.COMPRESSED_R11_EAC;if(i===Lo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return r.COMPRESSED_RG11_EAC;if(i===Do)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===zo||i===ko||i===Go||i===Ho||i===Wo||i===Vo||i===Xo||i===qo||i===Yo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===No)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ko)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===qo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===Jo||i===$o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zo)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ko||i===jo||i===$r||i===Qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ko)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ui)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Wu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:Zg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new ai(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vu extends ni{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,h=null,d=null,u=null,c=null,g=null,_=typeof XRWebGLBinding<"u",x=new Wu,f={},m=e.getContextAttributes(),b=null,T=null,M=[],A=[],E=new Wt,p=null,v=null,R=new ze;R.viewport=new ce;let D=new ze;D.viewport=new ce;let I=[R,D],F=new Al,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=M[H];if(K===void 0)K=new Zs,M[H]=K;return K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=M[H];if(K===void 0)K=new Zs,M[H]=K;return K.getGripSpace()},this.getHand=function(H){let K=M[H];if(K===void 0)K=new Zs,M[H]=K;return K.getHandSpace()};function q(H){let K=A.indexOf(H.inputSource);if(K===-1)return;let st=M[K];if(st!==void 0)st.update(H.inputSource,H.frame,l||r),st.dispatchEvent({type:H.type,data:H.inputSource})}function tt(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",tt),i.removeEventListener("inputsourceschange",z);for(let H=0;H<M.length;H++){let K=A[H];if(K===null)continue;A[H]=null,M[H].disconnect(K)}L=null,U=null,x.reset();for(let H in f)delete f[H];if(t.setRenderTarget(b),c=null,u=null,d=null,i=null,T=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(p),t.setSize(E.width,E.height,!1),v!==null){let H=v.camera;H.fov=v.fov,H.zoom=v.zoom,H.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){if(s=H,n.isPresenting===!0)Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){if(a=H,n.isPresenting===!0)Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:c},this.getBinding=function(){if(d===null&&_)d=new XRWebGLBinding(i,e);return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",tt),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0)await e.makeXRCompatible();if(p=t.getPixelRatio(),t.getSize(E),!(_&&("createProjectionLayer"in XRWebGLBinding.prototype))){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};c=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:c}),t.setPixelRatio(1),t.setSize(c.framebufferWidth,c.framebufferHeight,!1),T=new ln(c.framebufferWidth,c.framebufferHeight,{format:ti,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let st=null,xt=null,yt=null;if(m.depth)yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?ei:Fi,xt=m.stencil?Ui:mi;let gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new ln(u.textureWidth,u.textureHeight,{format:ti,type:Sn,depthTexture:new _i(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),V.setContext(i),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(H){for(let K=0;K<H.removed.length;K++){let st=H.removed[K],xt=A.indexOf(st);if(xt>=0)A[xt]=null,M[xt].disconnect(st)}for(let K=0;K<H.added.length;K++){let st=H.added[K],xt=A.indexOf(st);if(xt===-1){for(let gt=0;gt<M.length;gt++)if(gt>=A.length){A.push(st),xt=gt;break}else if(A[gt]===null){A[gt]=st,xt=gt;break}if(xt===-1)break}let yt=M[xt];if(yt)yt.connect(st)}}function nt(H,K){if(K===null)H.matrixWorld.copy(H.matrix);else H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix);H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let{near:K,far:st}=H;if(x.texture!==null){if(x.depthNear>0)K=x.depthNear;if(x.depthFar>0)st=x.depthFar}if(F.near=D.near=R.near=K,F.far=D.far=R.far=st,L!==F.near||U!==F.far)i.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,U=F.far;F.layers.mask=H.layers.mask|6,R.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let xt=H.parent,yt=F.cameras;nt(F,xt);for(let gt=0;gt<yt.length;gt++)nt(yt[gt],xt);if(F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),v===null&&H.isPerspectiveCamera)v={camera:H,fov:H.fov,zoom:H.zoom};Y(H,F,xt)};function Y(H,K,st){if(st===null)H.matrix.copy(K.matrixWorld);else H.matrix.copy(st.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld);if(H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera)H.fov=kr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1}this.getCamera=function(){return F},this.getFoveation=function(){if(u===null&&c===null)return;return o},this.setFoveation=function(H){if(o=H,u!==null)u.fixedFoveation=H;if(c!==null&&c.fixedFoveation!==void 0)c.fixedFoveation=H},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(H){return f[H]};let Q=null;function Mt(H,K){if(h=K.getViewerPose(l||r),g=K,h!==null){let st=h.views;if(c!==null)t.setRenderTargetFramebuffer(T,c.framebuffer),t.setRenderTarget(T);let xt=!1;if(st.length!==F.cameras.length)F.cameras.length=0,xt=!0;for(let Bt=0;Bt<st.length;Bt++){let zt=st[Bt],ae=null;if(c!==null)ae=c.getViewport(zt);else{let me=d.getViewSubImage(u,zt);if(ae=me.viewport,Bt===0)t.setRenderTargetTextures(T,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(T)}let $t=I[Bt];if($t===void 0)$t=new ze,$t.layers.enable(Bt),$t.viewport=new ce,I[Bt]=$t;if($t.matrix.fromArray(zt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(zt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ae.x,ae.y,ae.width,ae.height),Bt===0)F.matrix.copy($t.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale);if(xt===!0)F.cameras.push($t)}let yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Bt=d.getDepthInformation(st[0]);if(Bt&&Bt.isValid&&Bt.texture)x.init(Bt,i.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<st.length;Bt++){let zt=st[Bt].camera;if(zt){let ae=f[zt];if(!ae)ae=new ca,f[zt]=ae;let $t=d.getCameraImage(zt);ae.sourceTexture=$t}}}}for(let st=0;st<M.length;st++){let xt=A[st],yt=M[st];if(xt!==null&&yt!==void 0)yt.update(xt,K,l||r)}if(Q)Q(H,K);if(K.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:K});g=null}let V=new Au;V.setAnimationLoop(Mt),this.setAnimationLoop=function(H){Q=H},this.dispose=function(){}}}var $g=new ee,Xu=new Ut;Xu.set(-1,0,0,0,1,0,0,0,1);function Kg(t,e){function n(f,m){if(f.matrixAutoUpdate===!0)f.updateMatrix();m.value.copy(f.matrix)}function i(f,m){if(m.color.getRGB(f.fogColor.value,fl(t)),m.isFog)f.fogNear.value=m.near,f.fogFar.value=m.far;else if(m.isFogExp2)f.fogDensity.value=m.density}function s(f,m,b,T,M){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(f,m);else if(m.isMeshLambertMaterial){if(r(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(f,m),u(f,m);else if(m.isMeshPhongMaterial){if(r(f,m),d(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(f,m),c(f,m),m.isMeshPhysicalMaterial)g(f,m,M)}else if(m.isMeshMatcapMaterial)r(f,m),_(f,m);else if(m.isMeshDepthMaterial)r(f,m);else if(m.isMeshDistanceMaterial)r(f,m),x(f,m);else if(m.isMeshNormalMaterial)r(f,m);else if(m.isLineBasicMaterial){if(a(f,m),m.isLineDashedMaterial)o(f,m)}else if(m.isPointsMaterial)l(f,m,b,T);else if(m.isSpriteMaterial)h(f,m);else if(m.isShadowMaterial)f.color.value.copy(m.color),f.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(f,m){if(f.opacity.value=m.opacity,m.color)f.diffuse.value.copy(m.color);if(m.emissive)f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.bumpMap){if(f.bumpMap.value=m.bumpMap,n(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===ke)f.bumpScale.value*=-1}if(m.normalMap){if(f.normalMap.value=m.normalMap,n(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===ke)f.normalScale.value.negate()}if(m.displacementMap)f.displacementMap.value=m.displacementMap,n(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias;if(m.emissiveMap)f.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,f.emissiveMapTransform);if(m.specularMap)f.specularMap.value=m.specularMap,n(m.specularMap,f.specularMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest;let b=e.get(m),T=b.envMap,M=b.envMapRotation;if(T){if(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(Xu);f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio}if(m.lightMap)f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,f.lightMapTransform);if(m.aoMap)f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,f.aoMapTransform)}function a(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map)f.map.value=m.map,n(m.map,f.mapTransform)}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,b,T){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*b,f.scale.value=T*0.5,m.map)f.map.value=m.map,n(m.map,f.uvTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function h(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function d(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,0.0001)}function u(f,m){if(m.gradientMap)f.gradientMap.value=m.gradientMap}function c(f,m){if(f.metalness.value=m.metalness,m.metalnessMap)f.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=m.roughness,m.roughnessMap)f.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,f.roughnessMapTransform);if(m.envMap)f.envMapIntensity.value=m.envMapIntensity}function g(f,m,b){if(f.ior.value=m.ior,m.diffuseRoughness>0){if(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(m.sheen>0){if(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)f.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,f.sheenColorMapTransform);if(m.sheenRoughnessMap)f.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)f.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,f.clearcoatMapTransform);if(m.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(f.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ke)f.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)f.dispersion.value=m.dispersion;if(m.retroreflectivity>0)f.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)f.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,f.iridescenceMapTransform);if(m.iridescenceThicknessMap)f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(m.transmission>0){if(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap)f.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=m.thickness,m.thicknessMap)f.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)f.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap)f.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,f.specularColorMapTransform);if(m.specularIntensityMap)f.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,f.specularIntensityMapTransform)}function _(f,m){if(m.matcap)f.matcap.value=m.matcap}function x(f,m){let b=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jg(t,e,n,i){let s={},r={};function a(b,T){let M=T.program;i.uniformBlockBinding(b,M,s[b.id])}function o(b,T){let M=s[b.id];if(M===void 0)_(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",f);let A=T.program;i.updateUBOMapping(b,A);let E=e.render.frame;if(r[b.id]!==E)h(b),r[b.id]=E}function l(b){let T=t.createBuffer(),M=b.__size,A=b.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,M,A),t.bindBuffer(t.UNIFORM_BUFFER,null),T}function h(b){let T=s[b.id],M=b.uniforms,A=b.__cache;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let E=0,p=M.length;E<p;E++){let v=M[E];if(Array.isArray(v))for(let R=0,D=v.length;R<D;R++)d(v[R],E,R,A);else d(v,E,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(b,T,M,A){if(c(b,T,M,A)===!0){let{__offset:E,value:p}=b;if(Array.isArray(p)){let v=0;for(let R=0;R<p.length;R++){let D=p[R],I=x(D,!0);u(D,b.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,b.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,b.__data)}}function u(b,T,M){if(typeof b==="number"||typeof b==="boolean")T[M]=b;else if(b.isMatrix3)T[M]=b.elements[0],T[M+1]=b.elements[1],T[M+2]=b.elements[2],T[M+3]=0,T[M+4]=b.elements[3],T[M+5]=b.elements[4],T[M+6]=b.elements[5],T[M+7]=0,T[M+8]=b.elements[6],T[M+9]=b.elements[7],T[M+10]=b.elements[8],T[M+11]=0;else if(ArrayBuffer.isView(b))T.set(b.subarray(0,T.length-M),M);else b.toArray(T,M)}function c(b,T,M,A){let E=b.value,p=T+"_"+M;if(Array.isArray(E)){if(A[p]===void 0)A[p]=[];let v=A[p],R=!1;for(let D=0;D<E.length;D++)if(g(E[D],v,D)===!0)R=!0;return R}return g(E,A,p)}function g(b,T,M){if(T[M]===void 0){if(typeof b==="number"||typeof b==="boolean")T[M]=b;else if(ArrayBuffer.isView(b))T[M]=b.slice();else T[M]=b.clone();return!0}else{let A=T[M];if(typeof b==="number"||typeof b==="boolean"){if(A!==b)return T[M]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function _(b){let T=b.uniforms,M=0,A=16;for(let p=0,v=T.length;p<v;p++){let R=Array.isArray(T[p])?T[p]:[T[p]];for(let D=0,I=R.length;D<I;D++){let F=R[D],L=Array.isArray(F.value)?F.value:[F.value],U=Array.isArray(T[p])||Array.isArray(F.value),q=M;for(let z=0,nt=L.length;z<nt;z++){let Y=L[z],Q=x(Y,U),Mt=M%A,V=Mt%Q.boundary,H=Mt+V;if(M+=V,H!==0&&A-H<Q.storage)M+=A-H;if(z===0)q=M;M+=Q.storage}let tt=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new tt((M-q)/Float32Array.BYTES_PER_ELEMENT),F.__offset=q}}let E=M%A;if(E>0)M+=A-E;return b.__size=M,b.__cache={},this}function x(b,T){let M={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")M.boundary=4,M.storage=4;else if(b.isVector2)M.boundary=8,M.storage=8;else if(b.isVector3||b.isColor)M.boundary=16,M.storage=12;else if(b.isVector4)M.boundary=16,M.storage=16;else if(b.isMatrix3)M.boundary=16,M.storage=48;else if(b.isMatrix4)M.boundary=16,M.storage=64;else if(b.isTexture)Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))M.boundary=16,M.storage=b.byteLength;else Nt("WebGLRenderer: Unsupported uniform value type.",b);if(T===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function f(b){let T=b.target;T.removeEventListener("dispose",f),t.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let b in s)t.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var Qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function t_(){if(Gn===null)Gn=new ia(Qg,16,16,Oi,zn),Gn.name="DFG_LUT",Gn.minFilter=on,Gn.magFilter=on,Gn.wrapS=Wr,Gn.wrapT=Wr,Gn.generateMipmaps=!1,Gn.needsUpdate=!0;return Gn}class Ul{constructor(t={}){let{canvas:e=Zh(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:c=Sn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let _=c,x=new Set([bo,Mo,So]),f=new Set([Sn,mi,Xs,Ui,vo,yo]),m=new Uint32Array(4),b=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,A=null,E=[],p=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,I=null,F=null,L=null,U=null;this._outputColorSpace=zi;let q=0,tt=0,z=null,nt=-1,Y=null,Q=new ce,Mt=new ce,V=null,H=new Ot(0),K=0,st=e.width,xt=e.height,yt=1,gt=null,Zt=null,Bt=new ce(0,0,st,xt),zt=new ce(0,0,st,xt),ae=!1,$t=new Li,me=new ra,xe=!1,Re=!1,hn=new ee,ge=new k,Ce=new ce,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function un(){return z===null?yt:1}let N=n;function dn(S,P){return e.getContext(S,P)}let te,Te,dt,se,Lt,Ft,Le,w,y,O,it,j,at,ct,X,J,lt,Ct,C,Z,et,rt,ft;try{let S={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${Qc}`);if(e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),N===null){if(N=dn("webgl2",S),N===null)if(dn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(S){throw e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Pt("WebGLRenderer: "+S.message),S}function _t(){if(te=new u0(N),te.init(),et=new Yg(N,te),Te=new t0(N,te,t,et),dt=new Xg(N,te),Te.reversedDepthBuffer&&u)dt.buffers.depth.setReversed(!0);F=N.createFramebuffer(),L=N.createFramebuffer(),U=N.createFramebuffer(),se=new p0(N),Lt=new Pg,Ft=new qg(N,te,dt,Lt,Te,et,se),Le=new h0(R),w=new ff(N),rt=new jm(N,w),y=new d0(N,w,se,rt),O=new g0(N,y,w,rt,se),Ct=new m0(N,Te,Ft),X=new e0(Lt),it=new Ig(R,Le,te,Te,rt,X),j=new Kg(R,Lt),at=new Dg,ct=new zg(te),lt=new Km(R,Le,dt,O,g,o),J=new Vg(R,O,Te),ft=new jg(N,se,Te,dt),C=new Qm(N,te,se),Z=new f0(N,te,se),se.programs=it.programs,R.capabilities=Te,R.extensions=te,R.properties=Lt,R.renderLists=at,R.shadowMap=J,R.state=dt,R.info=se}if(_!==Sn)v=new x0(_,e.width,e.height,a,i,s);let St=new Vu(R,N);this.xr=St,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=te.get("WEBGL_lose_context");if(S)S.loseContext()},this.forceContextRestore=function(){let S=te.get("WEBGL_lose_context");if(S)S.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(S){if(S===void 0||S===yt)return;yt=S,this.setSize(st,xt,!1)},this.getSize=function(S){return S.set(st,xt)},this.setSize=function(S,P,W=!0){if(St.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(st=S,xt=P,e.width=Math.floor(S*yt),e.height=Math.floor(P*yt),W===!0)e.style.width=S+"px",e.style.height=P+"px";if(v!==null)v.setSize(e.width,e.height);this.setViewport(0,0,S,P)},this.getDrawingBufferSize=function(S){return S.set(st*yt,xt*yt).floor()},this.setDrawingBufferSize=function(S,P,W){if(st=S,xt=P,yt=W,e.width=Math.floor(S*W),e.height=Math.floor(P*W),v!==null)v.setSize(e.width,e.height);this.setViewport(0,0,S,P)},this.setEffects=function(S){if(_===Sn){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let P=0;P<S.length;P++)if(S[P].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Q)},this.getViewport=function(S){return S.copy(Bt)},this.setViewport=function(S,P,W,B){if(S.isVector4)Bt.set(S.x,S.y,S.z,S.w);else Bt.set(S,P,W,B);dt.viewport(Q.copy(Bt).multiplyScalar(un()).round())},this.getScissor=function(S){return S.copy(zt)},this.setScissor=function(S,P,W,B){if(S.isVector4)zt.set(S.x,S.y,S.z,S.w);else zt.set(S,P,W,B);dt.scissor(Mt.copy(zt).multiplyScalar(un()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){dt.setScissorTest(ae=S)},this.setOpaqueSort=function(S){gt=S},this.setTransparentSort=function(S){Zt=S},this.getClearColor=function(S){return S.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(S=!0,P=!0,W=!0){let B=0;if(S){let G=!1;if(z!==null){let ht=z.texture.format;G=x.has(ht)}if(G){let ht=z.texture.type,bt=f.has(ht),ut=lt.getClearColor(),vt=lt.getClearAlpha(),It=ut.r,Dt=ut.g,Xt=ut.b;if(bt)m[0]=It,m[1]=Dt,m[2]=Xt,m[3]=vt,N.clearBufferuiv(N.COLOR,0,m);else b[0]=It,b[1]=Dt,b[2]=Xt,b[3]=vt,N.clearBufferiv(N.COLOR,0,b)}else B|=N.COLOR_BUFFER_BIT}if(P)B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(W)B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(B!==0)N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){if(e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),v!==null)v.dispose();lt.dispose(),at.dispose(),ct.dispose(),Ft.dispose(),Lt.dispose(),Le.dispose(),O.dispose(),y.dispose(),rt.dispose(),ft.dispose(),it.dispose(),St.dispose(),St.removeEventListener("sessionstart",sc),St.removeEventListener("sessionend",rc),wi.stop()};function ot(S){S.preventDefault(),ll("WebGLRenderer: Context Lost."),D=!0}function kt(){ll("WebGLRenderer: Context Restored."),D=!1;let S=se.autoReset,P=J.enabled,W=J.autoUpdate,B=J.needsUpdate,G=J.type;_t(),se.autoReset=S,J.enabled=P,J.autoUpdate=W,J.needsUpdate=B,J.type=G}function Rt(S){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function pt(S){let P=S.target;P.removeEventListener("dispose",pt),Ht(P)}function Ht(S){ve(S),Lt.remove(S)}function ve(S){let P=Lt.get(S).programs;if(P!==void 0){if(P.forEach(function(W){it.releaseProgram(W)}),S.isShaderMaterial||S.isNodeMaterial)it.releaseShaderCache(S)}}this.renderBufferDirect=function(S,P,W,B,G,ht){if(P===null)P=$e;let bt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ut=vd(S,P,W,B,G);dt.setMaterial(B,bt);let vt=W.index,It=1;if(B.wireframe===!0){if(vt=y.getWireframeAttribute(W),vt===void 0)return;It=2}let Dt=W.drawRange,Xt=W.attributes.position,Et=Dt.start*It,Vt=(Dt.start+Dt.count)*It;if(ht!==null)Et=Math.max(Et,ht.start*It),Vt=Math.min(Vt,(ht.start+ht.count)*It);if(vt!==null)Et=Math.max(Et,0),Vt=Math.min(Vt,vt.count);else if(Xt!==void 0&&Xt!==null)Et=Math.max(Et,0),Vt=Math.min(Vt,Xt.count);let fe=Vt-Et;if(fe<0||fe===1/0)return;rt.setup(G,B,ut,W,vt);let re,ne=C;if(vt!==null)re=w.get(vt),ne=Z,ne.setIndex(re);if(G.isMesh)if(B.wireframe===!0)dt.setLineWidth(B.wireframeLinewidth*un()),ne.setMode(N.LINES);else ne.setMode(N.TRIANGLES);else if(G.isLine){let De=B.linewidth;if(De===void 0)De=1;if(dt.setLineWidth(De*un()),G.isLineSegments)ne.setMode(N.LINES);else if(G.isLineLoop)ne.setMode(N.LINE_LOOP);else ne.setMode(N.LINE_STRIP)}else if(G.isPoints)ne.setMode(N.POINTS);else if(G.isSprite)ne.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(!te.get("WEBGL_multi_draw")){let{_multiDrawStarts:De,_multiDrawCounts:wt,_multiDrawCount:Ve}=G,Kt=vt?w.get(vt).bytesPerElement:1,Ti=Lt.get(B).currentProgram.getUniforms();for(let Ne=0;Ne<Ve;Ne++)Ti.setValue(N,"_gl_DrawID",Ne),ne.render(De[Ne]/Kt,wt[Ne])}else ne.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)ne.renderInstances(Et,fe,G.count);else if(W.isInstancedBufferGeometry){let De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,wt=Math.min(W.instanceCount,De);ne.renderInstances(Et,fe,wt)}else ne.render(Et,fe)};function sn(S,P,W,B){if(I!==null&&S.isNodeMaterial)I.setObject(B,S);if(xe===!0)X.setState(S,W,!1);if(S.transparent===!0&&S.side===Fn&&S.forceSinglePass===!1)S.side=ke,S.needsUpdate=!0,Ls(S,P,B),S.side=_s,S.needsUpdate=!0,Ls(S,P,B),S.side=Fn;else Ls(S,P,B)}this.compile=function(S,P,W=null){if(W===null)W=S;if(I!==null)I.renderStart(S,P,W);if(A=ct.get(W),A.init(P),p.push(A),W.traverseVisible(function(G){if(G.isLight&&G.layers.test(P.layers)){if(A.pushLight(G),G.castShadow)A.pushShadow(G)}}),S!==W)S.traverseVisible(function(G){if(G.isLight&&G.layers.test(P.layers)){if(A.pushLight(G),G.castShadow)A.pushShadow(G)}});if(A.setupLights(),I!==null)I.updateLights(A.state.lightsArray);if(Re=this.localClippingEnabled,xe=X.init(this.clippingPlanes,Re),xe===!0)X.setGlobalState(this.clippingPlanes,P);if(I!==null)J.render(A.state.shadowsArray,W,P);let B=new Set;if(S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ht=G.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){let ut=ht[bt];sn(ut,W,P,G),B.add(ut)}else sn(ht,W,P,G),B.add(ht)}),A=p.pop(),I!==null)I.renderEnd();return B},this.compileAsync=function(S,P,W=null){let B=this.compile(S,P,W);return new Promise((G)=>{function ht(){if(B.forEach(function(bt){let vt=Lt.get(bt).currentProgram;if(vt===void 0||vt.isReady())B.delete(bt)}),B.size===0){G(S);return}setTimeout(ht,10)}if(te.get("KHR_parallel_shader_compile")!==null)ht();else setTimeout(ht,10)})};let Ea=null;function _d(S){if(Ea)Ea(S)}function sc(){wi.stop()}function rc(){wi.start()}let wi=new Au;if(wi.setAnimationLoop(_d),typeof self<"u")wi.setContext(self);this.setAnimationLoop=function(S){Ea=S,St.setAnimationLoop(S),S===null?wi.stop():wi.start()},St.addEventListener("sessionstart",sc),St.addEventListener("sessionend",rc),this.render=function(S,P){if(P!==void 0&&P.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I!==null)I.renderStart(S,P);let W=St.enabled===!0&&St.isPresenting===!0,B=v!==null&&(z===null||W)&&v.begin(R,z);if(S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(P.parent===null&&P.matrixWorldAutoUpdate===!0)P.updateMatrixWorld();if(St.enabled===!0&&St.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(St.cameraAutoUpdate===!0)St.updateCamera(P);P=St.getCamera()}if(S.isScene===!0)S.onBeforeRender(R,S,P,z);if(A=ct.get(S,p.length),A.init(P),A.state.textureUnits=Ft.getTextureUnits(),p.push(A),hn.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera)me.setFromArrayCamera(P);else $t.setFromProjectionMatrix(hn,ol,P.reversedDepth);if(Re=this.localClippingEnabled,xe=X.init(this.clippingPlanes,Re),M=at.get(S,E.length),M.init(),E.push(M),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let bt=R.xr.getDepthSensingMesh();if(bt!==null)Aa(bt,P,-1/0,R.sortObjects)}if(Aa(S,P,0,R.sortObjects),M.finish(),I!==null)I.updateLights(A.state.lightsArray);if(R.sortObjects===!0)M.sort(gt,Zt);if(We=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,We)lt.addToRenderList(M,S);if(this.info.autoReset===!0)this.info.reset();if(xe===!0)X.beginShadows();let G=A.state.shadowsArray;if(J.render(G,S,P),xe===!0)X.endShadows();if((B&&v.hasRenderPass())===!1){let{opaque:bt,transmissive:ut}=M;if(A.setupLights(),P.isArrayCamera){let vt=P.cameras;if(ut.length>0)for(let It=0,Dt=vt.length;It<Dt;It++){let Xt=vt[It];oc(bt,ut,S,Xt)}if(We)lt.render(S);for(let It=0,Dt=vt.length;It<Dt;It++){let Xt=vt[It];ac(M,S,Xt,Xt.viewport)}}else{if(ut.length>0)oc(bt,ut,S,P);if(We)lt.render(S);ac(M,S,P)}}if(z!==null&&tt===0)Ft.updateMultisampleRenderTarget(z),Ft.updateRenderTargetMipmap(z);if(B)v.end(R);if(S.isScene===!0)S.onAfterRender(R,S,P);if(rt.resetDefaultState(),nt=-1,Y=null,p.pop(),p.length>0){if(A=p[p.length-1],Ft.setTextureUnits(A.state.textureUnits),xe===!0)X.setGlobalState(R.clippingPlanes,A.state.camera)}else A=null;if(E.pop(),E.length>0)M=E[E.length-1];else M=null;if(I!==null)I.renderEnd()};function Aa(S,P,W,B){if(S.visible===!1)return;if(S.layers.test(P.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD){if(S.autoUpdate===!0)S.update(P)}else if(S.isLight){if(A.pushLight(S),S.castShadow)A.pushShadow(S)}else if(S.isSprite){let bt=P.isArrayCamera?me:$t;if(!S.frustumCulled||S.intersectsFrustum(bt)){if(B)Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(hn);let ut=O.update(S),vt=S.material;if(vt.visible)M.push(S,ut,vt,W,Ce.z,null,P)}}else if(S.isMesh||S.isLine||S.isPoints){let bt=P.isArrayCamera?me:$t;if(!S.frustumCulled||S.intersectsFrustum(bt)){let ut=O.update(S),vt=S.material;if(B){if(S.boundingSphere!==void 0){if(S.boundingSphere===null)S.computeBoundingSphere();Ce.copy(S.boundingSphere.center)}else{if(ut.boundingSphere===null)ut.computeBoundingSphere();Ce.copy(ut.boundingSphere.center)}Ce.applyMatrix4(S.matrixWorld).applyMatrix4(hn)}if(Array.isArray(vt)){let It=ut.groups;for(let Dt=0,Xt=It.length;Dt<Xt;Dt++){let Et=It[Dt],Vt=vt[Et.materialIndex];if(Vt&&Vt.visible)M.push(S,ut,Vt,W,Ce.z,Et,P)}}else if(vt.visible)M.push(S,ut,vt,W,Ce.z,null,P)}}}let ht=S.children;for(let bt=0,ut=ht.length;bt<ut;bt++)Aa(ht[bt],P,W,B)}function ac(S,P,W,B){let{opaque:G,transmissive:ht,transparent:bt}=S;if(A.setupLightsView(W),xe===!0)X.setGlobalState(R.clippingPlanes,W);if(B)dt.viewport(Q.copy(B));if(G.length>0)cr(G,P,W);if(ht.length>0)cr(ht,P,W);if(bt.length>0)cr(bt,P,W);dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function oc(S,P,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){let Et=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new ln(1,1,{generateMipmaps:!0,type:Et?zn:Sn,minFilter:vs,samples:Math.max(4,Te.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let ht=A.state.transmissionRenderTarget[B.id],bt=B.viewport||Q;ht.setSize(bt.z*R.transmissionResolutionScale,bt.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),vt=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();if(R.setRenderTarget(ht),R.getClearColor(H),K=R.getClearAlpha(),K<1)R.setClearColor(16777215,0.5);if(R.clear(),We)lt.render(W);let Dt=R.toneMapping;R.toneMapping=On;let Xt=B.viewport;if(B.viewport!==void 0)B.viewport=void 0;if(A.setupLightsView(B),xe===!0)X.setGlobalState(R.clippingPlanes,B);if(cr(S,W,B),Ft.updateMultisampleRenderTarget(ht),Ft.updateRenderTargetMipmap(ht),te.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Vt=0,fe=P.length;Vt<fe;Vt++){let re=P[Vt],{object:ne,geometry:De,material:wt,group:Ve}=re;if(wt.side===Fn&&ne.layers.test(B.layers)){let Kt=wt.side;wt.side=ke,wt.needsUpdate=!0,lc(ne,W,B,De,wt,Ve),wt.side=Kt,wt.needsUpdate=!0,Et=!0}}if(Et===!0)Ft.updateMultisampleRenderTarget(ht),Ft.updateRenderTargetMipmap(ht)}if(R.setRenderTarget(ut,vt,It),R.setClearColor(H,K),Xt!==void 0)B.viewport=Xt;R.toneMapping=Dt}function cr(S,P,W){let B=P.isScene===!0?P.overrideMaterial:null;for(let G=0,ht=S.length;G<ht;G++){let bt=S[G],{object:ut,geometry:vt,group:It}=bt,Dt=bt.material;if(Dt.allowOverride===!0&&B!==null)Dt=B;if(ut.layers.test(W.layers))lc(ut,P,W,vt,Dt,It)}}function lc(S,P,W,B,G,ht){if(I!==null&&G.isNodeMaterial)I.setObject(S,G);if(S.onBeforeRender(R,P,W,B,G,ht),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(R,P,W,B,S,ht),G.transparent===!0&&G.side===Fn&&G.forceSinglePass===!1)G.side=ke,G.needsUpdate=!0,R.renderBufferDirect(W,P,B,G,S,ht),G.side=_s,G.needsUpdate=!0,R.renderBufferDirect(W,P,B,G,S,ht),G.side=Fn;else R.renderBufferDirect(W,P,B,G,S,ht);S.onAfterRender(R,P,W,B,G,ht)}function cc(S){let P=0;for(let W of S)if(W.texture!==null)P++;return P}function Ls(S,P,W){if(P.isScene!==!0)P=$e;let B=Lt.get(S),G=A.state.lights,ht=A.state.shadowsArray,bt=G.state.version,ut=it.getParameters(S,G.state,ht,P,W,A.state.lightProbeGridArray),vt=it.getProgramCacheKey(ut),It=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let Dt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;if(B.envMap=Le.get(S.envMap||B.environment,Dt),B.envMapRotation=B.environment!==null&&S.envMap===null?P.environmentRotation:S.envMapRotation,It===void 0)S.addEventListener("dispose",pt),It=new Map,B.programs=It,B.programVariants=new Map;let Xt=It.get(vt);if(Xt!==void 0){if(B.currentProgram===Xt&&B.lightsStateVersion===bt)return uc(S,ut),Xt}else{if(ut.uniforms=it.getUniforms(S),I!==null&&S.isNodeMaterial)I.build(S,W,ut);S.onBeforeCompile(ut,R),Xt=it.acquireProgram(ut,vt),It.set(vt,Xt),B.uniforms=ut.uniforms}let Et=B.uniforms;if(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)Et.clippingPlanes=X.uniform;if(uc(S,ut),B.needsLights=Sd(S),B.lightsStateVersion=bt,B.needsLights)Et.ambientLightColor.value=G.state.ambient,Et.sunLights.value=G.state.sun,Et.sunLightShadows.value=G.state.sunShadow,Et.directionalLights.value=G.state.directional,Et.directionalLightShadows.value=G.state.directionalShadow,Et.spotLights.value=G.state.spot,Et.spotLightShadows.value=G.state.spotShadow,Et.rectAreaLights.value=G.state.rectArea,Et.ltc_1.value=G.state.rectAreaLTC1,Et.ltc_2.value=G.state.rectAreaLTC2,Et.pointLights.value=G.state.point,Et.pointLightShadows.value=G.state.pointShadow,Et.hemisphereLights.value=G.state.hemi,Et.sunShadowMatrix.value=G.state.sunShadowMatrix,Et.sunShadowCascade.value=G.state.sunShadowCascade,Et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Et.spotLightMatrix.value=G.state.spotLightMatrix,Et.spotLightMap.value=G.state.spotLightMap,Et.pointShadowMatrix.value=G.state.pointShadowMatrix;return B.numLightProbeGrids=cc(A.state.lightProbeGridArray),B.currentProgram=Xt,B.uniformsList=null,Xt}function xd(S,P,W,B,G){let ht=Lt.get(S),bt=ht.currentProgram.id+","+B+","+G,ut=ht.programVariants.get(bt);if(ut===void 0)ut=Ls(S,P,W),ht.programVariants.set(bt,ut);else ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=B,ht.toneMapping=G;return ut}function hc(S){if(S.uniformsList===null){let P=S.currentProgram.getUniforms();S.uniformsList=er.seqWithValue(P.seq,S.uniforms)}return S.uniformsList}function uc(S,P){let W=Lt.get(S);W.outputColorSpace=P.outputColorSpace,W.batching=P.batching,W.batchingColor=P.batchingColor,W.instancing=P.instancing,W.instancingColor=P.instancingColor,W.instancingMorph=P.instancingMorph,W.skinning=P.skinning,W.morphTargets=P.morphTargets,W.morphNormals=P.morphNormals,W.morphColors=P.morphColors,W.morphTargetsCount=P.morphTargetsCount,W.numClippingPlanes=P.numClippingPlanes,W.numIntersection=P.numClipIntersection,W.vertexAlphas=P.vertexAlphas,W.vertexTangents=P.vertexTangents,W.toneMapping=P.toneMapping}function vd(S,P,W,B,G){if(P.isScene!==!0)P=$e;Ft.resetTextureUnits();let ht=P.fog,bt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,ut=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:qt.workingColorSpace,vt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,It=Le.get(B.envMap||bt,vt),Dt=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Et=!!W.morphAttributes.position,Vt=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color,re=On;if(B.toneMapped){if(z===null||z.isXRRenderTarget===!0)re=R.toneMapping}let ne=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,De=ne!==void 0?ne.length:0,wt=Lt.get(B),Ve=A.state.lights;if(xe===!0){if(Re===!0||S!==Y){let oe=S===Y&&B.id===nt;X.setState(B,S,oe)}}let Kt=!1,Ti=!1;if(B.version===wt.__version){if(wt.needsLights&&wt.lightsStateVersion!==Ve.state.version)Kt=!0;else if(G.isBatchedMesh&&wt.batching===!1)Kt=!0;else if(!G.isBatchedMesh&&wt.batching===!0)Kt=!0;else if(G.isBatchedMesh&&wt.batchingColor===!0&&G._colorsTexture===null)Kt=!0;else if(G.isBatchedMesh&&wt.batchingColor===!1&&G._colorsTexture!==null)Kt=!0;else if(G.isInstancedMesh&&wt.instancing===!1)Kt=!0;else if(!G.isInstancedMesh&&wt.instancing===!0)Kt=!0;else if(G.isSkinnedMesh&&wt.skinning===!1)Kt=!0;else if(!G.isSkinnedMesh&&wt.skinning===!0)Kt=!0;else if(G.isInstancedMesh&&wt.instancingColor===!0&&G.instanceColor===null)Kt=!0;else if(G.isInstancedMesh&&wt.instancingColor===!1&&G.instanceColor!==null)Kt=!0;else if(G.isInstancedMesh&&wt.instancingMorph===!0&&G.morphTexture===null)Kt=!0;else if(G.isInstancedMesh&&wt.instancingMorph===!1&&G.morphTexture!==null)Kt=!0;else if(wt.envMap!==It)Kt=!0;else if(B.fog===!0&&wt.fog!==ht)Kt=!0;else if(wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==X.numPlanes||wt.numIntersection!==X.numIntersection))Kt=!0;else if(wt.vertexAlphas!==Dt)Kt=!0;else if(wt.vertexTangents!==Xt)Kt=!0;else if(wt.morphTargets!==Et)Kt=!0;else if(wt.morphNormals!==Vt)Kt=!0;else if(wt.morphColors!==fe)Kt=!0;else if(wt.morphTargetsCount!==De)Kt=!0;else if(wt.numLightProbeGrids!==cc(A.state.lightProbeGridArray))Kt=!0;else if(wt.outputColorSpace!==ut||wt.toneMapping!==re)Ti=!0}else Kt=!0,wt.__version=B.version;let Ne=wt.currentProgram;if(Kt===!0||Ti===!0){if(Ne=Ti===!0?xd(B,P,G,ut,re):Ls(B,P,G),I&&B.isNodeMaterial)I.onUpdateProgram(B,Ne,wt)}let hr=!1,ci=!1,Ei=!1,Jt=Ne.getUniforms(),Ee=wt.uniforms;if(dt.useProgram(Ne.program))hr=!0,ci=!0,Ei=!0;if(B.id!==nt)nt=B.id,ci=!0;if(hr||Y!==S){if(dt.buffers.depth.getReversed()&&S.reversedDepth!==!0)S._reversedDepth=!0,S.updateProjectionMatrix();Jt.setValue(N,"projectionMatrix",S.projectionMatrix),Jt.setValue(N,"viewMatrix",S.matrixWorldInverse);let Se=Jt.map.cameraPosition;if(Se!==void 0)Se.setValue(N,ge.setFromMatrixPosition(S.matrixWorld));if(Te.logarithmicDepthBuffer)Jt.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2));if(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)Jt.setValue(N,"isOrthographic",S.isOrthographicCamera===!0);if(Y!==S)Y=S,ci=!0,Ei=!0}if(wt.needsLights){if(Ve.state.sunShadowMap.length>0)Jt.setValue(N,"sunShadowMap",Ve.state.sunShadowMap,Ft);if(Ve.state.directionalShadowMap.length>0)Jt.setValue(N,"directionalShadowMap",Ve.state.directionalShadowMap,Ft);if(Ve.state.spotShadowMap.length>0)Jt.setValue(N,"spotShadowMap",Ve.state.spotShadowMap,Ft);if(Ve.state.pointShadowMap.length>0)Jt.setValue(N,"pointShadowMap",Ve.state.pointShadowMap,Ft)}if(G.isSkinnedMesh){Jt.setOptional(N,G,"bindMatrix"),Jt.setOptional(N,G,"bindMatrixInverse");let oe=G.skeleton;if(oe){if(oe.boneTexture===null)oe.computeBoneTexture();Jt.setValue(N,"boneTexture",oe.boneTexture,Ft)}}if(G.isBatchedMesh){if(Jt.setOptional(N,G,"batchingTexture"),Jt.setValue(N,"batchingTexture",G._matricesTexture,Ft),Jt.setOptional(N,G,"batchingIdTexture"),Jt.setValue(N,"batchingIdTexture",G._indirectTexture,Ft),Jt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null)Jt.setValue(N,"batchingColorTexture",G._colorsTexture,Ft)}let fn=W.morphAttributes;if(fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)Ct.update(G,W,Ne);if(ci||wt.receiveShadow!==G.receiveShadow)wt.receiveShadow=G.receiveShadow,Jt.setValue(N,"receiveShadow",G.receiveShadow);if((B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null)Ee.envMapIntensity.value=P.environmentIntensity;if(Ee.dfgLUT!==void 0)Ee.dfgLUT.value=t_();if(ci){if(Jt.setValue(N,"toneMappingExposure",R.toneMappingExposure),wt.needsLights)yd(Ee,Ei);if(ht&&B.fog===!0)j.refreshFogUniforms(Ee,ht);if(j.refreshMaterialUniforms(Ee,B,yt,xt,A.state.transmissionRenderTarget[S.id]),wt.needsLights&&wt.numLightProbeGrids>0){let oe=T,Se=0;for(let An of A.state.lightProbeGridArray){if(An.texture===null)continue;oe.textures[Se]=An.texture,oe.min[Se]=An.boundingBox.min,oe.max[Se]=An.boundingBox.max,oe.resolution[Se]=An.resolution,oe.intensity[Se]=An.intensity,Se++}for(let An in oe)oe[An].length=Se;Ee.probesSH.value=oe.textures,Ee.probesMin.value=oe.min,Ee.probesMax.value=oe.max,Ee.probesResolution.value=oe.resolution,Ee.probesIntensity.value=oe.intensity}er.upload(N,hc(wt),Ee,Ft)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0)er.upload(N,hc(wt),Ee,Ft),B.uniformsNeedUpdate=!1;if(B.isSpriteMaterial)Jt.setValue(N,"center",G.center);if(Jt.setValue(N,"modelViewMatrix",G.modelViewMatrix),Jt.setValue(N,"normalMatrix",G.normalMatrix),Jt.setValue(N,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let oe=B.uniformsGroups;for(let Se=0,An=oe.length;Se<An;Se++){let fc=oe[Se];ft.update(fc,Ne),ft.bind(fc,Ne)}}return Ne}function yd(S,P){S.ambientLightColor.needsUpdate=P,S.sunLights.needsUpdate=P,S.sunLightShadows.needsUpdate=P,S.directionalLights.needsUpdate=P,S.directionalLightShadows.needsUpdate=P,S.pointLights.needsUpdate=P,S.pointLightShadows.needsUpdate=P,S.spotLights.needsUpdate=P,S.spotLightShadows.needsUpdate=P,S.rectAreaLights.needsUpdate=P,S.hemisphereLights.needsUpdate=P}function Sd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(S,P,W){let B=Lt.get(S);if(B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1)B.__useRenderToTexture=!1;Lt.get(S.texture).__webglTexture=P,Lt.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,P){let W=Lt.get(S);W.__webglFramebuffer=P,W.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(S,P=0,W=0){z=S,q=P,tt=W;let B=null,G=!1,ht=!1;if(S){let ut=Lt.get(S);if(ut.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(N.FRAMEBUFFER,ut.__webglFramebuffer),Q.copy(S.viewport),Mt.copy(S.scissor),V=S.scissorTest,dt.viewport(Q),dt.scissor(Mt),dt.setScissorTest(V),nt=-1;return}else if(ut.__webglFramebuffer===void 0)Ft.setupRenderTarget(S);else if(ut.__hasExternalTextures)Ft.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Dt=S.depthTexture;if(ut.__boundDepthTexture!==Dt){if(Dt!==null&&Lt.has(Dt)&&(S.width!==Dt.image.width||S.height!==Dt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(S)}}let vt=S.texture;if(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)ht=!0;let It=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget){if(Array.isArray(It[P]))B=It[P][W];else B=It[P];G=!0}else if(S.samples>0&&Ft.useMultisampledRTT(S)===!1)B=Lt.get(S).__webglMultisampledFramebuffer;else if(Array.isArray(It))B=It[W];else B=It;Q.copy(S.viewport),Mt.copy(S.scissor),V=S.scissorTest}else Q.copy(Bt).multiplyScalar(yt).round(),Mt.copy(zt).multiplyScalar(yt).round(),V=ae;if(W!==0)B=F;if(dt.bindFramebuffer(N.FRAMEBUFFER,B))dt.drawBuffers(S,B);if(dt.viewport(Q),dt.scissor(Mt),dt.setScissorTest(V),G){let ut=Lt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,ut.__webglTexture,W)}else if(ht){let ut=P;for(let vt=0;vt<S.textures.length;vt++){let It=Lt.get(S.textures[vt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+vt,It.__webglTexture,W,ut)}}else if(S!==null&&W!==0){let ut=Lt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ut.__webglTexture,W)}nt=-1};function dc(S){let P=Lt.get(S);if(P.__readFormat!==S.format||P.__readType!==S.type)P.__readFormat=S.format,P.__readType=S.type,P.__formatReadable=Te.textureFormatReadable(S.format),P.__typeReadable=Te.textureTypeReadable(S.type);return P}if(this.readRenderTargetPixels=function(S,P,W,B,G,ht,bt,ut=0){if(!(S&&S.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0)vt=vt[bt];if(Array.isArray(vt))vt=vt[0];if(vt){let It=dt.getBoundFramebuffer(N.READ_FRAMEBUFFER);dt.bindFramebuffer(N.READ_FRAMEBUFFER,vt);try{let Dt=S.textures[ut],Xt=Dt.format,Et=Dt.type;if(S.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+ut);let Vt=dc(Dt);if(Vt.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(P>=0&&P<=S.width-B&&(W>=0&&W<=S.height-G))N.readPixels(P,W,B,G,et.convert(Xt),et.convert(Et),ht)}finally{dt.bindFramebuffer(N.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,P,W,B,G,ht,bt,ut=0){if(!(S&&S.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0)vt=vt[bt];if(Array.isArray(vt))vt=vt[0];if(vt)if(P>=0&&P<=S.width-B&&(W>=0&&W<=S.height-G)){let It=dt.getBoundFramebuffer(N.READ_FRAMEBUFFER);dt.bindFramebuffer(N.READ_FRAMEBUFFER,vt);let Dt=S.textures[ut],Xt=Dt.format,Et=Dt.type;if(S.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+ut);let Vt=dc(Dt);if(Vt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.bufferData(N.PIXEL_PACK_BUFFER,ht.byteLength,N.STREAM_READ),N.readPixels(P,W,B,G,et.convert(Xt),et.convert(Et),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(N.READ_FRAMEBUFFER,It);let re=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $h(N,re,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,fe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ht),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(fe),N.deleteSync(re),ht}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,P=null,W=0){let B=Math.pow(2,-W),G=Math.floor(S.image.width*B),ht=Math.floor(S.image.height*B),bt=P!==null?P.x:0,ut=P!==null?P.y:0;Ft.setTexture2D(S,0),dt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,bt,ut,G,ht),dt.unbindTexture()},this.copyTextureToTexture=function(S,P,W=null,B=null,G=0,ht=0){let bt,ut,vt,It,Dt,Xt,Et,Vt,fe,re=S.isCompressedTexture?S.mipmaps[ht]:S.image;if(W!==null)bt=W.max.x-W.min.x,ut=W.max.y-W.min.y,vt=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Dt=W.min.y,Xt=W.isBox3?W.min.z:0;else{let Jt=Math.pow(2,-G);if(bt=Math.floor(S.width*Jt),ut=Math.floor(S.height*Jt),S.isDataArrayTexture)vt=re.depth;else if(S.isData3DTexture)vt=Math.floor(re.depth*Jt);else vt=1;It=0,Dt=0,Xt=0}if(B!==null)Et=B.x,Vt=B.y,fe=B.z;else Et=0,Vt=0,fe=0;let ne=et.convert(P.format),De=et.convert(P.type),wt;if(P.isData3DTexture)Ft.setTexture3D(P,0),wt=N.TEXTURE_3D;else if(P.isDataArrayTexture||P.isCompressedArrayTexture)Ft.setTexture2DArray(P,0),wt=N.TEXTURE_2D_ARRAY;else Ft.setTexture2D(P,0),wt=N.TEXTURE_2D;dt.activeTexture(N.TEXTURE0),dt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),dt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),dt.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let Ve=dt.getParameter(N.UNPACK_ROW_LENGTH),Kt=dt.getParameter(N.UNPACK_IMAGE_HEIGHT),Ti=dt.getParameter(N.UNPACK_SKIP_PIXELS),Ne=dt.getParameter(N.UNPACK_SKIP_ROWS),hr=dt.getParameter(N.UNPACK_SKIP_IMAGES);dt.pixelStorei(N.UNPACK_ROW_LENGTH,re.width),dt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,re.height),dt.pixelStorei(N.UNPACK_SKIP_PIXELS,It),dt.pixelStorei(N.UNPACK_SKIP_ROWS,Dt),dt.pixelStorei(N.UNPACK_SKIP_IMAGES,Xt);let ci=S.isDataArrayTexture||S.isData3DTexture,Ei=P.isDataArrayTexture||P.isData3DTexture;if(S.isDepthTexture){let Jt=Lt.get(S),Ee=Lt.get(P),fn=Lt.get(Jt.__renderTarget),oe=Lt.get(Ee.__renderTarget);dt.bindFramebuffer(N.READ_FRAMEBUFFER,fn.__webglFramebuffer),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let Se=0;Se<vt;Se++){if(ci)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,G,Xt+Se),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(P).__webglTexture,ht,fe+Se);N.blitFramebuffer(It,Dt,It+bt,Dt+ut,Et,Vt,Et+bt,Vt+ut,N.DEPTH_BUFFER_BIT,N.NEAREST)}dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Lt.has(S)){let Jt=Lt.get(S),Ee=Lt.get(P);dt.bindFramebuffer(N.READ_FRAMEBUFFER,L),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,U);for(let fn=0;fn<vt;fn++){if(ci)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,G,Xt+fn);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,G);if(Ei)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.__webglTexture,ht,fe+fn);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ee.__webglTexture,ht);if(G!==0)N.blitFramebuffer(It,Dt,It+bt,Dt+ut,Et,Vt,Et+bt,Vt+ut,N.COLOR_BUFFER_BIT,N.NEAREST);else if(Ei)N.copyTexSubImage3D(wt,ht,Et,Vt,fe+fn,It,Dt,bt,ut);else N.copyTexSubImage2D(wt,ht,Et,Vt,It,Dt,bt,ut)}dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Ei)if(S.isDataTexture||S.isData3DTexture)N.texSubImage3D(wt,ht,Et,Vt,fe,bt,ut,vt,ne,De,re.data);else if(P.isCompressedArrayTexture)N.compressedTexSubImage3D(wt,ht,Et,Vt,fe,re.width,re.height,vt,ne,re.data);else N.texSubImage3D(wt,ht,Et,Vt,fe,bt,ut,vt,ne,De,re);else if(S.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,ht,Et,Vt,bt,ut,ne,De,re.data);else if(S.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,ht,Et,Vt,re.width,re.height,ne,re.data);else N.texSubImage2D(N.TEXTURE_2D,ht,Et,Vt,bt,ut,ne,De,re);if(dt.pixelStorei(N.UNPACK_ROW_LENGTH,Ve),dt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt),dt.pixelStorei(N.UNPACK_SKIP_PIXELS,Ti),dt.pixelStorei(N.UNPACK_SKIP_ROWS,Ne),dt.pixelStorei(N.UNPACK_SKIP_IMAGES,hr),ht===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0)N.generateMipmap(wt);dt.unbindTexture()},this.initRenderTarget=function(S){if(Lt.get(S).__webglFramebuffer===void 0)Ft.setupRenderTarget(S)},this.initTexture=function(S){if(S.isCubeTexture)Ft.setTextureCube(S,0);else if(S.isData3DTexture)Ft.setTexture3D(S,0);else if(S.isDataArrayTexture||S.isCompressedArrayTexture)Ft.setTexture2DArray(S,0);else Ft.setTexture2D(S,0);dt.unbindTexture()},this.resetState=function(){q=0,tt=0,z=null,dt.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ol}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}function Fl(t,e){let{origin:n,impact:i,flight:s}=t;return new k(n.x+(i.x-n.x)*e,n.y+(i.y-n.y)*e+Qi*0.5*s*s*e*(1-e),n.z+(i.z-n.z)*e)}function qu(t){let e=t.replay,n=4-t.timer-0.38;if(!e||t.phase!=="result"||n<0||n>2.48)return null;let i=n/2.48,s=1-(1-Math.min(1,n/1.74))**1.8,r=t.players[1-e.id],a=e.from,o=(d)=>a[d]+(r[d]-a[d])*s,l={...r,x:o("x"),z:o("z"),walk:o("walk"),hp:s<1?100:0,hitAt:s<1?-10:1.74,low:s<0.5?a.low:r.low},h=Ue((n-1.74)/0.68,0,1);return{time:i,elapsed:n,u:s,target:l,fall:h*h*(3-2*h),point:Fl(e,s)}}class Ol{constructor(){this.trail=new _e(new Gi(0.008,0.001,1,7),new en({color:16761946,transparent:!0,opacity:0.87})),this.round=new _e(new oi(1,14,10),new Ss({color:15707495,metalness:0.63,roughness:0.23,emissive:6628352}))}stage(t,e,n,i){let s=n.replay,r=Fl(s,1).sub(Fl(s,0)),a=r.length();r.normalize();let o=new k(-r.z,0,r.x).normalize(),l=i.point,h=Math.min(1.6,a*i.u);this.trail.visible=this.round.visible=i.u<1,this.trail.position.copy(l).addScaledVector(r,-h/2),this.trail.scale.y=h,this.trail.quaternion.setFromUnitVectors(new k(0,1,0),r),this.round.position.copy(l),this.round.scale.set(0.017,0.017,0.052),this.round.quaternion.setFromUnitVectors(new k(0,0,1),r),t.add(this.trail,this.round);let d=Ue(1-(1-i.u)*a/5,0,1),u=new k().copy(r).multiplyScalar(-0.66-1.9*d);u.addScaledVector(o,0.21+0.56*d+0.47*i.fall),u.y+=0.105+0.36*d+0.29*i.fall;let c=qn(n.mode,l,u);e.position.copy(l).addScaledVector(u,Math.min(1,c*0.88)),e.position.y=Math.max(0.24,e.position.y);let g=l.clone().addScaledVector(r,1.55*(1-d));g.y-=d*(0.15+0.66*i.fall),e.fov=39,e.lookAt(g),e.rotateZ(-0.065*(1-i.time)),e.updateProjectionMatrix(),e.updateMatrixWorld()}clear(){this.round.removeFromParent(),this.trail.removeFromParent()}caption(t,e,n,i,s,r){let a=i.replay,o=n*0.098;t.fillStyle="#060b10",t.fillRect(0,0,e,o),t.fillRect(0,n-o,e,o),t.textAlign="left",t.fillStyle="#ff7841",t.font="bold 13px monospace",t.fillText("●  SHOT REPLAY     /     "+(a.id===r?"YOUR SHOT":"OPPONENT"),e*0.05,o*0.6),t.fillStyle="white",t.font="bold 16px monospace",t.fillText(ue[a.slot].name.toUpperCase()+"    /    "+a.zone.toUpperCase()+"    /    "+a.meters+" m    /    "+Math.round(a.flight*1000)+" ms",e*0.05,n-o*0.4),t.textAlign="right",t.font="bold 12px monospace",t.fillText("ENTER   SKIP",e*0.95,o*0.6),t.fillStyle="#ff7841",t.fillRect(0,n-o,e*s.time,2)}}var e_=new kn,xi=new oi(1,16,12),n_=new Gi(1,1,1,24),Yu=new Map;function de(t,e,n,i,s,r,a,o,l=e_){let h=Yu.get(e);if(!h)h=new Ss({color:e,roughness:0.72,metalness:0.16}),Yu.set(e,h);let d=new _e(l,h);return d.position.set(n,i,s),d.scale.set(r,a,o),t.add(d),d}function vi(t,e,n,i,s,r,a,o=!0){let l=de(t,e,n,i,s,r,a,r,n_);if(o)l.rotation.x=Math.PI/2;return l}function i_(t=!0){let e=new Ae,n=5396299,i=1646114,s=3357761,r=5726046,a=(...u)=>de(e,...u),o=(...u)=>vi(e,...u);a(5396299,0,0,-0.45,0.088,0.12,0.84),a(1646114,0,0.062,-0.42,0.073,0.028,0.7),a(5396299,0,-0.02,-0.03,0.106,0.17,0.29),a(1646114,0,-0.11,-0.35,0.074,0.16,0.12),o(3357761,0,0.02,-1.02,0.025,0.5),o(1646114,0,0.02,-1.31,0.045,0.28);for(let u=0;u<8;u++)o(3357761,0,0.02,-1.245-u*0.018,0.046,0.005);for(let u=0;u<22;u++)a(3357761,0,0.082,-0.15-u*0.028,0.086,0.012,0.015);for(let u of[-1,1]){for(let c=0;c<9;c++)a(1646114,0.044*u,0.008,-0.51-c*0.04,0.004,0.032,0.027);for(let c of[-0.18,-0.39])a(1646114,u*0.022,0.118,c,0.026,0.088,0.05),a(5726046,u*0.035,0.109,c,0.015,0.015,0.015)}let l=0.16;o(1646114,0,l,-0.32,0.052,0.5),o(3357761,0,l,-0.53,0.081,0.17);for(let u of[-0.61,-0.5,-0.4,-0.19,-0.12,-0.1,-0.065])o(1646114,0,l,u,u<-0.49?0.084:0.069,0.019);o(1646114,0,l,-0.098,0.08,0.12),o(5726046,0,l,-0.04,0.078,0.008),o(1646114,0,l,-0.036,0.071,0.009);let h=o(1587011,0,l,-0.03,0.063,0.005);h.material=new nn({vertexShader:`varying vec3 v;
      void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 v;
      void main(){
        vec2 p=vec2(v.x,-v.z);
        float r=length(p);
        float a=smoothstep(.03,.41,p.y+p.x*.23);
        vec3 c=mix(vec3(.003,.008,.011),vec3(.047,.095,.108),a);
        c+=vec3(.31,.18,.073)*pow(max(0.,1.-length(p-vec2(-.51,.4))),5.);
        c+=vec3(.06,.12,.16)*smoothstep(.64,.96,r);
        c+=vec3(.3,.25,.16)*smoothstep(.95,.99,r);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});for(let u=0;u<44;u++){let c=u*2*Math.PI/44;a(3357761,0.08*Math.sin(c),l+0.08*Math.cos(c),-0.12,0.006,0.006,0.048)}o(3357761,0,0.222,-0.28,0.046,0.095,!1),o(1646114,0,0.258,-0.28,0.053,0.039,!1),o(1646114,0.056,l,-0.28,0.043,0.08).rotation.z=Math.PI/2;for(let u=0;u<25;u++){let c=u*2*Math.PI/25;a(u%5===0?16116683:5726046,0.053*Math.sin(c),0.254,-0.28+0.053*Math.cos(c),0.003,u%5===0?0.018:0.009,0.003)}let d=new Ae;if(e.add(d),de(d,3357761,0.078,0.054,-0.2,0.12,0.018,0.018),de(d,1646114,0.132,0.054,-0.2,0.033,0.03,0.03,xi),e.userData.bolt=d,t){a(5001284,-0.19,-0.23,-0.39,0.129,0.142,0.5).rotation.set(0.69,-0.67,0.2),a(1646114,-0.075,-0.117,-0.528,0.13,0.13,0.14,xi);for(let c=0;c<4;c++)a(2567981,0.048,-0.038,-0.51-c*0.033,0.026,0.069,0.017,xi);a(1646114,0.09,-0.117,-0.12,0.092,0.115,0.16,xi);for(let c=0;c<3;c++)a(3423286,0.134,-0.115,-0.15+c*0.043,0.05,0.055,0.021,xi)}return e}function Bl(t,e=!0){if(t===2)return i_(e);let n=new Ae,i=t===1,s=t===3,r=1580064,a=4015433,o=2633004,l=6777703,h=2632744,d=(..._)=>de(n,..._),u=(..._)=>vi(n,..._),c=s?6501406:4868411,g=(_,x,f,m,b,T,M,A)=>{let E=d(4870470,_,x,f,m,b,T);return E.rotation.set(M,A,0),E};if(i){let _=new Ae;n.add(_),n.userData.slide=_;let x=(...f)=>de(_,...f);x(a,0,0.02,-0.14,0.062,0.059,0.28),x(r,0,0.051,-0.135,0.056,0.012,0.265),x(o,0,0.018,0.002,0.054,0.046,0.013),x(r,0,0.048,-0.18,0.038,0.021,0.046);for(let f of[-1,1]){for(let m=0;m<8;m++)x(r,f*0.031,0.018,-0.02-m*0.006,0.003,0.043,0.0025).rotation.x=0.17;x(r,f*0.019,0.064,-0.026,0.02,0.022,0.024),x(13041651,f*0.016,0.066,-0.013,0.006,0.006,0.002)}x(r,0,0.064,-0.256,0.01,0.02,0.014),x(16742957,0,0.069,-0.247,0.005,0.009,0.004),d(o,0,-0.027,-0.126,0.061,0.04,0.23),d(r,0,-0.112,-0.038,0.065,0.168,0.081).rotation.x=-0.25,d(a,0,-0.083,-0.098,0.024,0.016,0.082),d(o,0,-0.067,-0.136,0.023,0.044,0.012),u(r,0,0.019,-0.273,0.019,0.041)}else{let _=s?-0.62:-0.83;if(d(a,0,-0.006,-0.173,0.086,0.101,0.35),d(r,0,0.045,-0.167,0.09,0.031,0.34),d(o,0,-0.098,-0.08,0.069,0.16,0.087).rotation.x=-0.32,d(c,0,0.012,-0.42,0.087,0.095,s?0.22:0.38),u(r,0,0.013,_+0.125,0.024,0.33),u(a,0,0.013,_-0.027,0.034,0.09),s){u(a,0,0.065,-0.402,0.026,0.3);for(let x of[-0.33,-0.46,-0.516])d(r,0,0.024,x,0.091,0.126,0.02);for(let x=0;x<9;x++){let f=x/9;d(o,0,-0.07-0.171*f,-0.237-0.093*f*f,0.066,0.041,0.113).rotation.x=0.75*f}for(let x=0;x<8;x++)d(9062948,0,-0.021,-0.34-x*0.02,0.089,0.032,0.017);d(r,0,0.059,-0.57,0.018,0.134,0.022)}else{for(let x=0;x<8;x++)d(r,0,0.026,-0.353-x*0.03,0.091,0.014,0.02),d(l,0,-0.002,-0.353-x*0.03,0.091,0.009,0.017);d(r,0,-0.138,-0.257,0.071,0.23,0.127).rotation.x=0.17;for(let x=0;x<7;x++)d(a,0,-0.085-x*0.024,-0.247-x*0.004,0.074,0.006,0.121)}for(let x=0;x<25;x++)d(a,0,0.065,-0.015-x*0.018,0.086,0.01,0.011);for(let x of[-1,1]){for(let f=0;f<4;f++)d(l,x*0.044,-0.01,-0.05-f*0.073,0.006,0.011,0.012);d(r,x*0.026,0.087,-0.127,0.017,0.045,0.065)}if(d(r,0,0.094,-0.129,0.106,0.026,0.075),s){for(let x of[-1,1])d(a,x*0.048,0.145,-0.127,0.012,0.088,0.047);d(a,0,0.187,-0.127,0.095,0.013,0.047)}else{for(let x=0;x<20;x++){let f=x*Math.PI/10;d(x%2?r:o,0.055*Math.cos(f),0.154+0.055*Math.sin(f),-0.132,0.012,0.021,0.099).rotation.z=f}d(r,0.064,0.151,-0.13,0.038,0.044,0.049),u(a,0,0.215,-0.129,0.024,0.02,!1)}}if(e)for(let _ of[-1,1]){let x=!i&&_<0,f=x?-0.425:-0.052,m=x?-0.057:_*0.044,b=x?-0.068:-0.119;g(_*0.147,-0.265,f+0.177,0.129,0.13,0.46,0.65,_*0.48),d(h,m,b,f,0.079,0.085,0.104,xi);for(let T=0;T<4;T++)d(T%2?3291701:h,x?0.022:m*0.8,b+0.046-T*0.027,f-0.055,0.055,0.021,0.041,xi);d(r,m,b-0.046,f+0.063,0.134,0.052,0.071).rotation.x=0.56}return n}function Ye(t,e,n,i,s,r,a,o=r){return de(t,e,n,i,s,r,a,o,xi)}function Zu(){let t=new Ae,e=new Ae,n=new Ae;t.add(e),e.add(n),n.position.set(0,1.43,0);let i=3751217,s=5462348,r=2369834,a=1448730,o=15226659,l=[];for(let c of[-1,1]){let g=new Ae,_=new Ae;t.add(g),g.position.set(c*0.125,0.86,0),g.add(_),_.position.y=-0.41,l.push({leg:g,calf:_}),Ye(g,s,0,-0.204,0,0.116,0.28,0.128),de(g,i,c*0.084,-0.203,0.005,0.1,0.161,0.17),Ye(_,i,0,-0.178,0.012,0.101,0.234,0.108),Ye(_,r,0,-0.023,-0.084,0.094,0.104,0.055),Ye(_,a,0,-0.359,-0.046,0.11,0.105,0.182),de(_,a,0,-0.422,-0.051,0.181,0.041,0.281),Ye(n,s,c*0.237,-0.083,-0.092,0.091,0.209,0.11).rotation.x=0.48,vi(n,o,c*0.237,-0.104,-0.096,0.1,0.062,!1).rotation.x=0.48,Ye(n,i,c*0.183,-0.09,-0.311,0.075,0.088,0.229).rotation.x=0.54,Ye(n,a,c*0.122,0.046,-0.468,0.081,0.076,0.112),Ye(e,r,c*0.16,1.363,-0.132,0.051,0.15,0.09)}Ye(e,s,0,1.14,0,0.26,0.399,0.21),de(e,r,0,1.212,0,0.449,0.416,0.403),de(e,i,0,1.225,0.224,0.4,0.5,0.124);for(let c=-1;c<=1;c++)de(e,s,c*0.141,1.121,-0.21,0.131,0.218,0.092),de(e,i,c*0.141,1.19,-0.263,0.134,0.058,0.023);for(let c=0;c<3;c++)de(e,4409407,0,1.3+c*0.032,-0.205,0.354,0.015,0.019);Ye(e,a,0,1.61,-0.047,0.157,0.201,0.164),Ye(e,10121814,0,1.648,-0.189,0.114,0.038,0.022),de(e,1318434,0,1.651,-0.206,0.193,0.035,0.022),Ye(e,i,0,1.756,-0.03,0.191,0.142,0.191),de(e,r,0,1.714,-0.058,0.35,0.045,0.377);for(let c of[-1,1])Ye(e,r,0.154*c,1.64,-0.018,0.052,0.085,0.065);de(e,i,0,1.755,-0.234,0.127,0.065,0.054);let h=[0,1,2,3].map((c)=>{let g=Bl(c,!1);return g.scale.setScalar(0.8),g.position.set(0.058,0.06,-0.258),n.add(g),g}),d=Ye(n,16777215,0.066,0.12,-0.8,0.055,0.055,0.055);d.material=new en({color:16767878});let u=de(e,12286258,0,1.15,0.36,0.5,0.47,0.21);return t.userData={upper:e,legs:l,flame:d,bag:u,rig:n,guns:h},t}function zl(t,e,n,i,s=0){let{upper:r,legs:a,flame:o,bag:l,rig:h,guns:d}=t.userData,u=Math.min(1,e.speed/3),c=e.walk,g=e.low?1:0,_=Math.max(0,1-(n-e.hitAt)/0.24);t.position.set(e.x,0.22*s,e.z),t.rotation.set(-0.18*s,-e.yaw,s*1.46,"YXZ"),r.position.y=-0.59*g+Math.cos(c*2)*0.021*u+Math.sin(n*3)*0.006,r.rotation.set(-0.038*u+0.112*_,0.062*Math.sin(c)*u,-e.lean*0.048+0.22*_+0.24*s),a.forEach(({leg:x,calf:f},m)=>{let b=c+m*Math.PI,T=0.09+Math.max(0,Math.cos(b))*0.86*u+g*1.71+0.45*s;x.position.y=0.855-g*0.39,x.rotation.x=T*0.5+Math.sin(b)*u*(g?0.29:0.53),f.rotation.x=-T}),l.visible=i,h.rotation.x=e.pitch+e.kick*2-(e.reload?0.64:e.draw?0.53:e.scope?0.005:0.19)-u*0.085-0.53*s,h.rotation.z=(e.reload?0.65:0)+Math.cos(c)*u*0.074,d.forEach((x,f)=>x.visible=f===e.weapon),o.visible=e.hp>0&&e.kick>0.017,o.position.z=[-0.99,-0.515,-1.43,-0.795][e.weapon],o.scale.setScalar(0.088)}function Ju(t,e,n,i){let s=e?32:51.6,r=e?63:26,a=document.createElement("canvas");a.width=e?768:1536,a.height=e?1536:768;let o=a.getContext("2d");if(o.scale(a.width/s,a.height/r),o.translate(s/2,r/2-n),o.fillStyle=e?"#100d16a6":"#1a33451a",o.fillRect(-s/2,n-r/2,s,r),e){o.save(),o.transform(1,-0.19,0.12,1,-1.7,0),o.shadowBlur=24,o.shadowColor="#ffe3aa9c";for(let d=-10;d<=10;d++)for(let u=-3;u<=3;u++)o.fillStyle="rgba(255,228,180,"+(0.24+i()*0.085)+")",o.fillRect(u*2,d*4,1.84,3.68);o.restore();for(let d of[-1,1])for(let u=-26;u<30;u+=4){let c=d*7.1,g=o.createRadialGradient(c,u,0,c,u,3);g.addColorStop(0,"#ffc4654a"),g.addColorStop(1,"#ffbf6000"),o.fillStyle=g,o.fillRect(c-3,u-3,6,6)}}else{for(let d=0;d<3100;d++)o.fillStyle=i()>0.6?"#f2fdff37":"#22333f11",o.fillRect(i()*s-s/2,n+(i()-0.5)*r,i()*0.52,0.012+i()*0.03);for(let d of[-23,-9,9,23])for(let u=0;u<26;u++)o.fillStyle="#233f4d20",o.fillRect(d+u%2*0.24+i()*0.08,n-10+u*0.77,0.16,0.315)}for(let d of gn[e?"heist":"duel"].boxes){if(Math.abs(d.z-n)>r/2+1)continue;let u=-d.h*(e?0.29:1.16),c=d.h*(e?0.15:0.63),g=d.x-d.w/2,_=g+d.w,x=d.z-d.d/2,f=x+d.d;o.shadowBlur=e?9:4,o.shadowColor="#12182698",o.beginPath(),o.moveTo(g,x),o.lineTo(_,x),o.lineTo(_,f),o.lineTo(_+u,f+c),o.lineTo(g+u,f+c),o.lineTo(g+u,x+c),o.closePath(),o.fillStyle=e?"#16131661":"#23354976",o.fill(),o.shadowBlur=18,o.fillStyle="#0f1a2299",o.fillRect(g,x,d.w,d.d)}if(o.shadowBlur=0,e)for(let d=0;d<144;d++){let u=(i()-0.5)*25,c=i()*55-26;o.save(),o.translate(u,c),o.rotate(i()*3),o.fillStyle=i()<0.37?"#a2ae8fdd":"#ede6d8db",o.fillRect(0,0,0.145,0.215),o.fillStyle="#493e343f",o.fillRect(0.02,0.034,0.1,0.04),o.restore()}let l=new ki(a);l.colorSpace=zi,l.anisotropy=4;let h=new _e(new ai(s,r),new en({map:l,transparent:!0,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.set(0,e?0.037:0.016,n),h.renderOrder=-2,t.add(h)}function $u(t,e,n,i,s,r){if(!e){for(let u of[-1,1]){Ju(t,!1,u*77.5,r);let c=-u*49,g=-u*115;for(let _ of[-0.86,0.86])n(c+_,5,g,0.26,68,0.3,8474683),n(c+6,32+_,g,46,0.24,0.32,9327680);for(let _=0;_<24;_++)n(c-17+_*2,32,g,0.16,1.8,0.25,7622981),n(c,-28+_*2.55,g,1.8,0.18,0.26,7622981);n(c-15,31,g,4,3.4,2.2,2437945),n(c+3,32,g,2.6,2.4,2.4,9591346),n(c+23,24,g,0.087,16,0.08,2437945),n(c+23,16,g,0.54,0.74,0.51,12745017),i(c,39.2,g,0.37,0.37,0.37,16738870);for(let _=0;_<2;_++){let x=u*(24.5+_*0.32);n(x,0.15,u*78,0.2,0.21,21,7174004);for(let f=0;f<6;f++)n(x,0.15,u*(68+f*3.8),0.26,0.24,0.14,2437945)}for(let _=0;_<17;_++)n(u*(_*3-24),0.46,u*64.33,0.021,0.75,0.05,4609372),n(u*(_*3-24),0.71,u*64.36,0.33,0.066,0.055,13661224);for(let _ of gn.duel.boxes.filter((x)=>Math.sign(x.z)===u&&x.kind==="shed")){n(_.x,_.h+0.24,_.z,2.7,0.43,1.8,2437945),n(_.x,_.h+0.48,_.z,2.77,0.06,1.85,13951201);for(let x=0;x<6;x++)n(_.x-1.1+x*0.45,_.h+0.26,_.z,0.064,0.27,1.87,8949392)}}return}Ju(t,!0,1,r);let l=[];for(let u of[-1,1]){for(let c=-24;c<=24;c+=8){let g=8*u;for(let _=0;_<7;_++)n(g-0.68+0.225*_,4.88,c,0.045,7.19,1.62,9931895);for(let _ of[1.11,7.34,7.61])n(g,_,c,1.68,0.063,1.68,12096606);if(c%16===0){let _=5.96*u;n(_,6.51,c,2,3.74,0.07,931640);for(let x of[-0.94,0.94])n(_+x,6.51,c,0.04,3.74,0.08,12096606);for(let x of[-1.76,1.76])n(_,6.51+x,c,2,0.04,0.08,12096606);for(let x of[-1,1])s(t,"M",_,6.81,c+x*0.06,8.8,1.6,x<0,"#ebca92");for(let x=-1;x<=1;x++)n(_,5.72+x*0.083,c,0.77-0.1*Math.abs(x),0.019,0.088,12096606)}}for(let c=-28;c<=28;c+=4){for(let g=-2;g<=2;g++)n(15.49*u,4.8,c+g*0.64,0.11,5.64,0.033,12096606);for(let g of[2.28,4.83,6.98])n(15.45*u,g,c,0.09,0.06,3.6,12096606);for(let g of[6.04,7.74])n(7.1*u,g,c,0.46,0.11,0.46,12096606)}for(let[c,g]of[-13,6,17].entries()){let _=4.8*u;for(let x=-2;x<=2;x++)n(_+x,0.595,g,0.041,0.78,1.435,12096606),n(_+x,0.62,g,0.84,0.62,1.418,4796714);for(let x of[-1.72,1.72])n(_+x,1.222,g,0.62,0.036,0.36,2437945),n(_+x,1.302,g,0.21,0.14,0.14,2437945),n(_+x,1.437,g,0.59,0.28,0.056,1581607),i(_+x,1.437,g+0.031,0.525,0.227,0.009,2643297),i(_+x-0.083,1.477,g+0.041,0.2,0.022,0.006,10938596);for(let x=0;x<3;x++)n(_,1.221+x*0.049,g,0.33,0.047,0.157,9741432),n(_,1.224+x*0.049,g,0.05,0.048,0.163,15261622)}for(let c=-3;c<=3;c++)for(let g=0;g<5;g++){let _=10*u+c*1.3;n(_,1.12+g*0.54,-26.966,1.25,0.51,0.088,5593941),n(_+0.12,1.12+g*0.54,-26.915,0.23,0.041,0.033,12096606)}for(let c of[-18,18]){let g=vi(t,16726307,u*7.08,3.13,c===18?16:-16,0.14,0.24,!1);g.material=new en({color:13255465}),l.push(g)}}for(let u of[-1,1])s(t,"M",0,1.66,u*1.108,7,1.13,u<0);let h=new Ae;h.position.set(0,2.86,-27.39);for(let u=0;u<4;u++)de(h,15384704,0,0,0,0.09,2.33,0.13).rotation.z=u*Math.PI/4;t.add(h);let d=new pa(16725271,0,17,1.55);d.position.set(0,4.7,-23),t.add(d),t.userData.animate=(u)=>{let c=u.loot?0.55+0.45*Math.sin(u.time*9):u.progress;h.rotation.z=(u.loot?1:u.progress)*Math.PI*1.5,d.intensity=c*43,l.forEach((g)=>g.material.color.setScalar(0.12).setRGB(0.23+c,0.022+c*0.08,0.017))}}function s_(t){return()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296}function r_(t){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.fillStyle="#e5e5e5",n.fillRect(0,0,512,512);for(let s=0;s<48000;s++)n.fillStyle=t()>0.5?"#0001":"#fff6",n.fillRect(t()*512,t()*512,t()*2+1,t()*3+1);for(let s=0;s<330;s++)n.fillStyle="#342c2a0a",n.fillRect(t()*512,t()*512,t()*7,t()*120);let i=new ki(e);return i.colorSpace=zi,i.wrapS=i.wrapT=Hr,i}function ba(t,e,n,i,s,r,a,o=!1,l="#fff3c3"){let h=document.createElement("canvas");h.width=1024,h.height=160;let d=h.getContext("2d");d.fillStyle=l,d.font="bold 118px Arial",d.textBaseline="middle",d.textAlign="center",d.fillText(e,512,82,1000);let u=new ki(h);u.colorSpace=zi;let c=new _e(new ai(r,a),new en({map:u,transparent:!0,depthWrite:!1}));if(c.position.set(n,i,s),o)c.rotation.y=Math.PI;t.add(c)}function Ku(t){let e=t==="heist",n=new ys,i=s_(7281);n.background=new Ot(e?11646904:12177108),n.fog=new Js(e?10851189:11782092,e?0.008:0.0032);let d=[],u=[],c=(f,m,b,T,M,A,E,p=!1)=>{(p?u:d).push([f,m,b,T,M,A,E])},g=(...f)=>c(...f,!0),_=new bs(e?16768423:16772040,e?1.55:2.3);_.position.set(e?18:54,52,e?-12:-28),n.add(new Ms(e?16774370:14873855,e?10849139:8426912,e?1.75:1.7),_);let x=(f,m,b,T)=>{c(f,-0.26,m,b,0.5,T,8949385),c(f,-0.012,m,b,0.023,T,15068652)};if(!e){let f=new _e(new oi(540,32,16),new nn({side:ke,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec3 dir;
 void main(){
 vec3 ray=normalize(dir);float s=max(0.,dot(ray,normalize(vec3(.39,.19,-1.))));
 vec3 color=mix(vec3(.75,.83,.82),vec3(.112,.24,.34),smoothstep(-.05,.62,ray.y));
 vec2 uv=ray.xz/(.12+max(0.,ray.y));
 float vapor=sin(uv.x*3.+cos(uv.y*2.))*.5+sin(uv.y*6.+sin(uv.x*4.))*.25+sin(uv.y*12.+uv.x*2.)*.125;
 color+=.11*vapor*smoothstep(0.,.24,ray.y);
 color+=vec3(.65,.38,.16)*pow(s,18.)+vec3(1.,.85,.58)*pow(s,950.);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`}));n.add(f);for(let M=0;M<94;M++){let A=i()*Math.PI*2,E=125+i()*200,p=Math.cos(A)*E,v=Math.sin(A)*E,R=10+i()*24,D=i()*70-16,I=[4741988,6518139,7701640,3755094][M%4];if(c(p,D/2-40,v,R,80+D,18,I),c(p,D+1,v,R*0.72,2,12,I),M%3===0)c(p,D+6,v,0.28,12,0.28,2634295),g(p,D+12,v,0.55,0.55,0.55,16731175);for(let F=1;F<=14;F++)if(c(p,D-3.35*F,v,R+0.06,1.75,18.09,2702663),i()<0.45)c(p+R*(i()-0.5)*0.78,D-3.35*F,v,2.5,1.65,18.16,16763780,!0);for(let F=-5;F<=5;F++)c(p+F*R*0.088,D-24,v,0.45,48,18.21,I)}for(let M of[-1,1]){x(0,M*77.5,52,28),c(0,-40,M*77.5,51.8,79.8,27.7,8949385);for(let p=1;p<=11;p++)c(0,-3.5*p,M*77.5,51.9,2.2,27.9,3690331);for(let p=-25;p<26;p+=3.5)c(p,-23,M*77.5,0.26,45,28.15,8949385);for(let p=-24;p<=24;p+=4)c(p,0.003,M*77.5,0.022,0.008,26,10003622);for(let p=65;p<=90;p+=4)c(0,0.003,M*p,51,0.008,0.025,10200225);for(let p=0;p<65;p++)c((i()-0.5)*50,0.002,M*(65+i()*24),i()*2,0.003,i()*0.45,12766671);for(let p=0;p<7;p++)c((p-3)*9,-15,-49+p*15,24,i()*14+4,13,6385522);let A=M*22,E=M*86;for(let p=-1;p<=1;p++){c(A+p*0.4,7,E,0.065,14,0.07,4410960);for(let v=0;v<10;v++)c(A,1.36*v,E,0.93,0.055,0.08,4410960)}for(let p=0;p<3;p++)c(A-0.48,9+p*1.4,E,0.28,1.1,0.44,8949385);g(A,14,E,0.23,0.24,0.2,16729893)}let m=new tn,b=[];for(let M=0;M<3400;M++)b.push((i()-0.5)*84,i()*35,(i()-0.5)*185);m.setAttribute("position",new Me(b,3));let T=new aa(m,new $s({size:0.045,color:16777215,transparent:!0,opacity:0.75}));n.add(T),n.userData.snow=T}else{c(0,-0.13,1,32,0.25,68,12301734);for(let f=-7;f<=7;f++)for(let m=-15;m<=16;m++)c(f*2,0,m*2,1.975,0.02,1.975,(f+m)%2?11840149:15130053);c(0,0.014,0,4,0.01,56,7616556);for(let f of[-1,1]){c(1.84*f,0.023,0,0.055,0.014,56,12423237),c(8*f,9,1,1.98,0.9,65,2634295),c(8*f,8.5,1,2,0.12,65,12423237);for(let m=-28;m<=28;m+=4)c(15.65*f,5.3,m,0.15,6.8,3.6,3556933),c(15.46*f,6,m,0.2,5,0.086,12423237),c(15.6*f,1,m,0.21,2,3.67,2634295),g(7.1*f,6.9,m,0.3,1.64,0.3,16768921),c(7.1*f,9,m,0.05,3,0.05,12423237)}for(let f=-30;f<34;f+=4)c(0,11.8,f,32,0.64,0.32,2634295),g(0,12.1,f,13,0.05,4,15003374);for(let f=-16;f<=16;f+=2)c(f,11.9,0,0.18,0.32,67,2634295);c(0,12.23,0,32,0.1,68,5589823),ba(n,"M E R I D I A N",0,8,-30.39,17,2.3),ba(n,"E X I T",0,5.6,32.25,5,1.05,!0,"#91ffd3");for(let f=-6;f<=6;f+=2)c(f,4,32.39,0.11,8,0.13,12423237);for(let f=0;f<5;f++)c(0,1+f*2,32.39,12,0.1,0.12,12423237);for(let f of[-1,1])g(2.85*f,0.03,30,0.09,0.03,4.8,6225865);for(let[f,m,b]of[[2.8,-27.96,12423237],[2.63,-27.84,2634295],[2.42,-27.74,4410960],[1.31,-27.64,12423237],[1.15,-27.6,2634295],[0.39,-27.51,12423237]])vi(n,b,0,2.86,m,f,0.14);for(let f=0;f<16;f++){let m=f*Math.PI/8;vi(n,12423237,2.17*Math.sin(m),2.86+2.17*Math.cos(m),-27.59,0.105,0.22)}}for(let{x:f,z:m,w:b,d:T,h:M,kind:A}of gn[t].boxes){let E={marble:12301734,monument:2634295,vault:2634295,column:12301734,box:7297345,counter:6637112,glass:7705755,crate:6511686,vent:6451832,shed:7765370};c(f,M/2,m,b,M,T,E[A]??8949385);let p=(v,R,D,I=0.04)=>c(f,v,m,b+I,R,T+I,D);if(!e){p(M,0.068,15068652,0.13),p(0.09,0.16,4410960);for(let v=0;v<3;v++)c(f-0.11+v*0.035,0.007+v*0.002,m+0.06,b+0.47-v*0.15,0.002,T+0.38-v*0.12,[12504016,10333878,8952742][v])}if(A==="column"||A==="monument")p(0.39,0.8,2634295,0.24),p(0.8,0.09,12423237,0.28),p(M-0.2,0.4,12423237,0.28),p(M-0.52,0.18,2634295,0.17);if(A==="counter"||A==="box")p(0.12,0.2,2634295),p(M-0.15,0.08,12423237),p(M,0.06,12301734,0.17);if(A==="crate"||A==="box"){for(let v of[-1,1])c(f+v*b*0.365,M*0.51,m,0.095,M*1.02,T+0.055,2634295);p(0.18,0.06,4410960),p(M-0.17,0.06,4410960)}if(A==="vent"){for(let v=0;v<10;v++)p(0.45+v*0.129,0.065,2570043);p(M-0.12,0.12,4410960);for(let v of[-1,0,1])c(f+b*v*0.42,M/2,m,0.116,M,T+0.15,4410960)}if(A==="shed"){for(let v=-2.9;v<3;v+=0.32)c(f+v,M/2,m,0.045,M,T+0.04,10067606);for(let v of[-1,1])c(f-1,1.31,m+v*(T/2+0.04),1.56,2.62,0.065,4410960),g(f-1,2.95,m+v*(T/2+0.13),1.1,0.09,0.16,16762224),c(f+1,1.9,m+v*(T/2+0.045),1.48,1.45,0.08,12077088),ba(n,m>0?"01":"02",f+1,1.9,m+v*(T/2+0.094),6,1.2,v<0)}if(A==="parapet"&&b>10)for(let v=-24;v<=24;v+=4)c(v,M/2,m,0.04,M,T+0.03,4410960)}$u(n,e,c,g,ba,i);for(let[f,m]of[[d,new ha({map:r_(i)})],[u,new en]]){let b=new sa(new kn,m,f.length),T=new Pe;f.forEach(([M,A,E,p,v,R,D],I)=>{T.position.set(M,A,E),T.scale.set(p,v,R),T.updateMatrix(),b.setMatrixAt(I,T.matrix),b.setColorAt(I,new Ot(D))}),n.add(b)}return n}var Xe="#ff793d",ju="#c5f6fc",Mn="#f6f6ed",kl=(t,e,n)=>t+(e-t)*n;class Gl{constructor(){this.renderer=new Ul({canvas:document.querySelector("#world"),antialias:!0,powerPreference:"high-performance"}),this.renderer.autoClear=!1,this.slow=0,this.limit=2050,this.cam=new ze(68,1,0.04,630),this.hud=document.querySelector("#hud"),this.ctx=this.hud.getContext("2d"),this.overlay=new ys,this.gunCam=new ze(58,1,0.01,8),this.guns=ue.map((e,n)=>Bl(n)),this.director=new Ol;let t=new bs(16773073,2.5);t.position.set(-2,4,-2),this.overlay.add(...this.guns,new Ms(15070975,8161677,1.75),t),this.levels={},this.actor=Zu(),this.flying=[],this.zoom=0,this.hurt=0,this.hit=0,this.flash=0,this.resize()}resize(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio,1.6,2050/t);this.renderer.setPixelRatio(Math.min(n,this.limit/t)),this.renderer.setSize(t,e,!1),this.hud.width=t*n,this.hud.height=e*n,this.ctx.setTransform(n,0,0,n,0,0);for(let i of[this.cam,this.gunCam])i.aspect=t/e,i.updateProjectionMatrix()}load(t){for(let e of this.flying)e.removeFromParent();this.scene=this.levels[t]??=Ku(t),this.flying=[],this.scene.add(this.actor),this.zoom=this.hit=this.hurt=this.flash=0}effect(t,e){if(t.type==="fire"){if(t.id===e)this.flash=0.075;return}if(!["dust","blood"].includes(t.type))return;let n=t.type==="blood";if(n)if(e===t.id)this.hit=0.3;else this.hurt=0.75;for(let i=0;i<22;i++){let s=Math.random()*0.064+0.018,r=de(this.scene,n?9441796:12761504,t.x,t.y,t.z,s,s*0.71,s);r.userData={v:new k(Math.random()-0.5,Math.random()-0.25,Math.random()-0.5).multiplyScalar(5),life:0.45+Math.random()*0.4},this.flying.push(r)}}draw(t,e,n,i,s=!0){let r=t.players[e],a=t.players[1-e],o=innerWidth,l=innerHeight;if(i>0.06&&this.limit>740){if(++this.slow>=5)this.slow=0,this.limit=Math.max(740,this.renderer.domElement.width*0.72),this.resize()}else this.slow=0;let h=t.phase==="live",d=t.mode==="heist",u=t.robber===e,c=t.time,g=1-Math.exp(-i*18),_=s?qu(t):null,x=ue[r.weapon],f=r.weapon===qe,m=n.scope&&!r.draw&&!r.reload&&(h||t.phase==="result"&&t.timer>3.3)&&r.hp>0;this.zoom=kl(this.zoom,m?1:0,g);let b=this.zoom,T=this.cam,M=La({...r,yaw:n.yaw,pitch:n.pitch},c);T.fov=kl(68,x.fov,b),T.updateProjectionMatrix();let A=Math.min(1,r.speed/3)*(1-b);T.position.set(r.x,Rn(r)+A*Math.sin(13*c)*0.013,r.z),T.rotation.set(M.pitch-(r.hp?0:0.18),-M.yaw,r.hp?0:0.26,"YXZ"),T.updateMatrixWorld();let E=-Math.cos(a.yaw)*(r.z-a.z)+Math.sin(a.yaw)*(r.x-a.x),p=a.weapon===qe&&a.scope>0.65&&E>Fe(r,a)*0.84&&a.hp>0;if(_)this.director.stage(this.scene,T,t,_),zl(this.actor,_.target,_.elapsed,d&&t.loot&&_.target.id===t.robber,_.fall);else this.director.clear(),zl(this.actor,a,c,d&&!u&&t.loot,a.hp?0:Ue((4-t.timer)*2.5,0,1));this.scene.userData.animate?.(t);let v=this.scene.userData.snow;if(v)v.position.y=-(c*1.24%19);if(this.flying=this.flying.filter((V)=>{let H=V.userData;if(H.v.y-=i*9.81,V.position.addScaledVector(H.v,i),V.rotation.x+=i*4,(H.life-=i)>0&&V.position.y>0)return!0;return V.removeFromParent(),!1}),this.renderer.clear(),this.renderer.render(this.scene,T),!_&&(!f||b<0.88)&&r.hp){let V=this.guns[r.weapon];this.guns.forEach((Bt)=>Bt.visible=Bt===V);let H=Math.sin(Math.PI*r.reload/x.reload),K=r.draw/x.draw,st=[0.154,0.078,0.16,0.147][r.weapon],xt=r.weapon===1?0.152:0.228,yt=r.weapon===1?0.226:0.29,gt=r.weapon===1?0.372:0.41,Zt=Math.sin(r.walk)*0.011*A;if(V.position.set(xt*(1-b)+Zt,-kl(yt,st,b)+Math.cos(r.walk*2)*A*0.009-H*0.133-K*0.39,-gt+r.kick*1.6),V.rotation.set(0.044*(1-b)+r.kick*1.15-0.26*K,0.125*(1-b)-H*0.34,-0.057*(1-b)-0.75*H-0.29*K-r.lean*0.048),V.userData.bolt)V.userData.bolt.position.z=Math.max(0,1-Math.abs(r.cool-0.83)*3)*0.11;if(V.userData.slide)V.userData.slide.position.z=Math.min(1,r.kick*26)*0.041;this.renderer.clearDepth(),this.renderer.render(this.overlay,this.gunCam)}let R=this.ctx;R.clearRect(0,0,o,l);let D=(V,H,K,st,xt)=>{R.fillStyle=xt,R.fillRect(V,H,K,st)};function I(V,H,K,st=13,xt=Mn,yt="center",gt="monospace"){R.fillStyle=xt,R.textAlign=yt,R.font="bold "+st+"px "+gt,R.fillText(V,H,K)}function F(V,H,K,st,xt,yt=1){R.beginPath(),R.moveTo(V,H),R.lineTo(K,st),R.strokeStyle=xt,R.lineWidth=yt,R.stroke()}let L=o/2,U=l/2;function q(V,H,K){let st=new k(V,H,K).project(T);return{x:L*(1+st.x),y:U*(1-st.y),ok:st.z>0&&st.z<1}}let tt=R.createRadialGradient(L,U,l*0.21,L,U,o*0.61);if(tt.addColorStop(0,"transparent"),tt.addColorStop(1,this.hurt?"#b51200ed":"#000a"),D(0,0,o,l,tt),_){this.director.caption(R,o,l,t,_,e);return}if(p){let V=q(a.x,Rn(a),a.z);if(V.ok&&qn(t.mode,T.position,{x:a.x-r.x,y:Rn(a)-Rn(r),z:a.z-r.z})===1/0){let H=(9+b*6)*(1+0.18*Math.sin(c*10)),K=R.createRadialGradient(V.x,V.y,0,V.x,V.y,H);K.addColorStop(0,"#fff"),K.addColorStop(0.17,"#ffdc85dd"),K.addColorStop(1,"#ff872300"),D(V.x-H,V.y-H,2*H,2*H,K),F(V.x-H,V.y,V.x+H,V.y,"#fff6")}}if(R.save(),R.translate(L,U),f&&b>0.68){let V=Math.min(L,U)*0.914;R.beginPath(),R.rect(-L,-U,o,l),R.arc(0,0,V,0,Math.PI*2,!0),R.fillStyle="#020406",R.fill("evenodd");let H=R.createRadialGradient(0,0,V*0.68,0,0,V);H.addColorStop(0,"#31566208"),H.addColorStop(0.85,"#0f232947"),H.addColorStop(1,"#000d"),R.beginPath(),R.arc(0,0,V,0,Math.PI*2),R.fillStyle=H,R.fill(),R.strokeStyle="#202a2c",R.lineWidth=5,R.stroke();let K=l/(2*Math.tan(T.fov*Math.PI/360))*0.001,st="#0b1113";for(let xt=0;xt<4;xt++){if(F(0,2,0,V,st,1),xt!==2)F(0,V*0.6,0,V,st,4);for(let yt=1;yt<=20;yt++){let gt=yt%5?2:5;F(-gt,yt*K,gt,yt*K,st,1)}R.rotate(Math.PI/2)}D(-1.2,-1.2,2.4,2.4,"#fd310d"),I("8×   /   MRAD",0,V*0.76,12,Mn)}else if(!f&&b>0.67)R.beginPath(),R.arc(0,0,2.15,0,Math.PI*2),R.fillStyle="#ff4525",R.shadowBlur=6,R.shadowColor="red",R.fill();else if(h)for(let V=0;V<4;V++)F(0,6,0,13,"#0008",3),F(0,6,0,13,Mn,1.4),R.rotate(Math.PI/2);if(this.hit>0){R.rotate(Math.PI/4);for(let V=0;V<4;V++)F(0,7,0,17,Xe,2.4),R.rotate(Math.PI/2)}if(R.restore(),this.flash>0&&!f&&b<0.68){let V=L+o*0.038,H=U+l*0.15,K=l*this.flash*1.67,st=R.createRadialGradient(V,H,0,V,H,K);st.addColorStop(0,"#fffbd6"),st.addColorStop(0.31,"#ffb4499c"),st.addColorStop(1,"#ff790000"),D(V-K,H-K,K*2,K*2,st)}if(this.flash>0)D(0,0,o,l,"rgba(255,211,128,"+this.flash*1.7+")");for(let V of["flash","hit","hurt"])this[V]=Math.max(0,this[V]-i);let z=Math.max(0,Math.ceil(t.timer)),nt=String(Math.floor(z/60)).padStart(2,"0")+":"+String(z%60).padStart(2,"0");R.shadowColor="#000b",R.shadowBlur=4,D(L-115,19,230,45,"#060c10ca"),I(t.scores[e],L-88,50,23,ju),I(t.scores[1-e],L+88,50,23,Xe),I(h?nt:"ROUND "+t.round,L,48,18),I("FIRST TO 3",L,82,11);let Y=d?u?"ROBBER":"HUNTER":"SNIPER DUEL",Q=d?u?t.loot?"Get to the exit":"Crack the vault":t.loot?"Stop the escape":"Defend the vault":"Eliminate the other sniper";if(I(Y,32,43,14,Xe,"left"),I(Q,32,65,15,Mn,"left","Arial"),d&&h){let V=t.loot?ji:Ki,H=q(V.x,1.45,V.z),K=Fe(V,r);if(!m&&K>2.65){let st=Ue(H.x,70,o-70),xt=Ue(H.y,110,l-115),yt=Math.atan2(V.x-r.x,r.z-V.z)-n.yaw,gt=H.ok?st:Math.sin(yt)>0?o-73:73,Zt=H.ok?Math.abs(st-L)<90&&Math.abs(xt-U)<65?U-74:xt:U;D(gt-52,Zt-15,104,25,"#081217d9"),I((t.loot?"EXIT ":"VAULT ")+Math.round(K)+" m",gt,Zt+2,12,Xe),I(H.ok&&gt===H.x?"◇":Math.sin(yt)>0?"›":"‹",gt,Zt-18,22,Xe)}else if(u&&K<=2.65)D(L-132,U+50,264,35,"#0c1216ce"),I(t.loot?"HOLD E  /  EXTRACT":"HOLD E  /  OPEN VAULT",L,U+72,14),D(L-132,U+85,264*t.progress,4,Xe);if(!u&&t.progress)I(t.loot?"EXTRACTION IN PROGRESS":"VAULT BREACH",L,112,15,Xe)}if(I("+ "+r.hp,32,l-55,23,Mn,"left"),I(r.winded?"EXHAUSTED":r.steady?"BREATH HELD":"STAMINA",32,l-33,11,r.winded?Xe:Mn,"left"),D(32,l-24,140,4,"#ffffff44"),D(32,l-24,r.stamina*1.4,4,r.winded?Xe:ju),d){let V=Math.min(114,(o-64)/4);for(let[H,K]of ue.entries()){let st=o-32-V*(4-H),xt=H===r.weapon;D(st,o<1120?91:26,V-4,35,xt?"#101a1fef":"#0d1319aa"),D(st,o<1120?126:61,V-4,xt?3:1,xt?Xe:"#ffffff51"),I(H+1,st+10,o<1120?113:48,12,xt?Xe:"#b9c4c9","left"),I(K.name.toUpperCase(),st+V*0.56,o<1120?113:48,12,xt?Mn:"#bbc7c9")}}I(x.name.toUpperCase()+"   /   "+x.tag.toUpperCase(),o-32,l-65,12,Mn,"right");let Mt=Math.min(6,148/x.capacity);for(let V=0;V<x.capacity;V++)D(o-32-(x.capacity-V)*Mt,l-20,Mt-1,5,V<r.ammo?r.ammo<=x.capacity*0.2?Xe:Mn:"#ffffff40");if(r.draw||r.reload)D(L-72,l-24,144*(1-(r.draw?r.draw/x.draw:r.reload/x.reload)),3,Xe);if(I(String(r.ammo).padStart(2,"0")+"  /  "+String(r.spare).padStart(2,"0"),o-32,l-30,24,r.ammo?Mn:Xe,"right"),h){let V=r.draw?"DRAWING":r.reload?"RELOADING":!r.ammo?r.spare?"R   RELOAD":d?"EMPTY   /   SWITCH WEAPON":"EMPTY":r.cool&&f?"CYCLING BOLT":m&&!r.steady?"SHIFT   STEADY":!m&&t.timer>(d?142:112)?"SPACE / RMB   AIM      F / LMB   FIRE":"";I(V,L,l-33,12)}else if(t.phase==="ready"||t.phase==="result"&&t.timer<3.3)D(0,U-72,o,144,"#050e13ba"),I(t.phase==="ready"?Y+"    /    "+Math.max(1,z):t.winner===-1?"DRAW":t.winner===e?"ROUND WON":"ROUND LOST",L,U+3,Math.min(40,o*0.052),Mn,"center","Arial"),I(t.phase==="ready"?Q:t.reason.toUpperCase(),L,U+35,16,Xe);R.shadowBlur=0}}function a_(t,e,n){let[i,s,r,a]=ur(t,1),o=(d,u)=>qn(t,{...d,y:0.5},{x:u.x-d.x,y:0,z:u.z-d.z},0.41)===1/0;if(o(e,n))return[n];let l=[{x:e.x,z:e.z}],h=new Set;for(let d=0;d<l.length;d++){let u=l[d];if(Fe(u,n)<3&&o(u,n)){let c=[n];while(u.parent)c.unshift(u),u=u.parent;while(c.length>1&&o(e,c[1]))c.shift();return c}for(let[c,g]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let _=Math.round(u.x)+c,x=Math.round(u.z)+g,f=_*1000+x;if(h.has(f)||_<i||_>s||x<r||x>a||Ds(gn[t].boxes,_,x,0.46))continue;if(!o(u,{x:_,z:x}))continue;l.push({x:_,z:x,parent:u}),h.add(f)}}return[n]}function Qu(t=1){let e=0,n=0,i=[],s=0,r=0,a=0,o=0,l,h=0,d,u,c=[3.5,2.25,1.25][t];return(g)=>{let[_,x]=g.players,f=Cn();if(s!==g.round)e=0,s=g.round,i=[],r=a=o=0,d=l=null,h=Math.random()>0.5?0:2;if(g.phase!=="live")return f;let m=g.mode==="heist",b=m&&g.robber===1,T=ue[x.weapon];if(m&&x.ammo===0&&!x.spare)return f.slot=(x.weapon+1)%4,f;let M={x:x.x,y:Rn(x),z:x.z},A={x:_.x,y:Rn(_)-0.23,z:_.z},E=vc(M,A),p=Fe(x,_),v=qn(g.mode,M,E)===1/0,R=d?(_.x-d.x)/le:0,D=d?(_.z-d.z)/le:0;d={x:_.x,z:_.z},f.reload=x.ammo===0,a-=le,o-=le;let I=g.loot?ji:Ki;if(b&&Fe(x,I)<2.2&&(!v||g.progress>0.55))return f.use=!0,f;if(v&&x.cool<0.6&&!f.reload&&!x.reload&&a<=0){r+=le,f.scope=!0,f.focus=!0;let L=p/T.velocity,U=[0.2,0.55,0.91][t];f.yaw=Math.atan2(E.x+R*L*U,-E.z-D*L*U),f.pitch=Math.atan2(E.y+Qi*L*L/2,p);let q=x.weapon===qe;if(!e&&r>c*(q?1:0.68)*(_.scope>1?0.85:1))e=q?1:x.weapon===3?6:4,n=Math.random()>[0.31,0.61,0.84][t]?(Math.random()<0.5?-1:1)*0.82:0;if(e&&!x.draw&&x.cool<0.00001){if(f.fire=!0,f.yaw+=(n+(q?0:(Math.random()-0.5)*0.48))/Math.max(1,p),f.pitch-=x.kick*0.78,--e===0)r=0,a=q?1.6:1.02,l=null}return f}if(r=0,e=0,!l||Fe(x,l)<0.75||u!==g.loot||o<-4){u=g.loot;let L=m?[[5,-17],[11,-10],[-5,-17],[-11,-6]]:[[14,-73],[-9,-77],[-17,-68],[2,-79]],[U,q]=L[h++%L.length];l=b?I:m&&g.loot?{x:0,z:27}:{x:U,z:q},o=0}if(o<=0)i=a_(g.mode,x,l),o=1.3;while(i.length>1&&Fe(x,i[0])<0.48)i.shift();let F=i[0]||l;if(f.yaw=Math.atan2(F.x-x.x,x.z-F.z),f.z=Fe(x,F)>0.2?1:0,f.run=m&&Fe(x,l)>6,m&&a>0&&v)f.yaw=Math.atan2(E.x,-E.z),f.z=0,f.x=h%2?-1:1,f.run=!1;if(!m&&x.cool>0.55)f.low=!0;if(b&&Fe(x,I)<2.2)f.z=0,f.use=!0;return f}}function td(t,e,n,i,s,r){let a=new WebSocket(t),o=!1;function l(c){if(!o)d(),r(c)}let h=setTimeout(()=>l("Room server timed out."),12000);function d(){o=!0,clearTimeout(h),a.close()}function u(c){if(a.readyState===1)a.send(JSON.stringify(c))}return a.onopen=()=>u({room:e}),a.onmessage=({data:c})=>{let g=JSON.parse(c);if(g.roomStatus==="waiting")clearTimeout(h),n(g.key);else if(g.roomStatus==="connected")clearTimeout(h),i();else if(g.roomStatus==="unavailable")l("Room unavailable. Check your code.");else s(g)},a.onclose=()=>l("Connection closed. Host a new match to play again."),a.onerror=()=>l("Room server unavailable."),{send:u,close:d}}var o_="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",ed=()=>[...crypto.getRandomValues(new Uint8Array(8))].map((t)=>o_[t%32]).join("");function nd(t,e,n,i,s,r=()=>{}){if(document.body.dataset.rooms==="lan")return td((location.protocol==="https:"?"wss://":"ws://")+location.host+"/rooms",t,e,n,i,s);let a=!1,o,l,h=!1,d,u=!t,c="coldbore-v2-"+(t||ed());function g(m){if(!h)_(),s(m)}function _(){h=!0,clearTimeout(d),l?.close(),o?.destroy()}function x(m){if(l||h){m.close();return}l=m;let b=!1;r(u?"Friend joining. Establishing direct connection…":"Connecting directly to the host…"),clearTimeout(d);let T=()=>{if(h||l!==m)return;if(l=null,clearTimeout(d),m.close(),b){g("Your opponent left the room.");return}if(u)r("Connection failed. This code is still valid. Your friend can try again.");else if(!a)a=!0,r("Retrying direct connection…"),d=setTimeout(()=>{if(!h)x(o.connect(c,{reliable:!0,serialization:"json"}))},1500);else g("Direct connection failed. Ask your friend to host or try the LAN server.")};d=setTimeout(T,11500),m.on("open",()=>{if(h||l!==m)return;b=!0,clearTimeout(d),n()}),m.on("data",(M)=>{if(!h&&l===m&&M&&typeof M==="object")i(M)}),m.on("close",T),m.on("error",T)}function f(){if(h)return;if(!window.Peer||!window.RTCPeerConnection)return g("WebRTC unavailable. Open the game in a desktop browser.");o=new window.Peer(u?c:"cb-guest-"+ed(),{debug:0}),o.on("open",()=>{if(u)clearTimeout(d),e(c.slice(12));else r("Looking up the room…"),x(o.connect(c,{reliable:!0,serialization:"json"}))}),o.on("disconnected",()=>{if(h||l?.open||o.destroyed)return;if(r("Reconnecting to room service…"),o.disconnected)o.reconnect()}),o.on("connection",(m)=>u?x(m):m.close()),o.on("error",(m)=>{if(!l?.open&&!h)g(m.type==="peer-unavailable"?"Room not found. Check your code.":"Room service unavailable. Try again on another network.")})}if(d=setTimeout(()=>g("Connection timed out. Check your network or ask your friend to host."),20000),window.Peer)queueMicrotask(f);else{let m=document.createElement("script");m.src="https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js",m.onload=f,m.onerror=()=>g("Online play requires a connection to PeerJS. Bot matches work offline."),document.head.append(m)}return{send(m){if(!l?.open)return;if(l.dataChannel?.bufferedAmount>65536&&(m.type==="state"&&m.g.phase==="live"&&!m.g.events.length||m.type==="input"&&!m.input.fire))return;l.send(m)},close:_}}var Zl=!1,Jl=!1,Ta=0,ir=!1,Tn=0,Hl=0,Mi=!0,Es=!0,$l=!1,Kl=0,Tt=(t)=>document.getElementById(t),Ji=Tt("ui"),Si=Tt("panel"),od=Tt("world"),As,At,rr,En=!1,he,pe=0,He={},jt=Cn(),yi=Cn(),Wl=0,Je=!1,Ze="duel",Vn=0,Vl=1,jl=!1,Ql=!1,$i=!1,bi=!1,Rs=1,Zi=0.65,Cs=0,Is=0,li,Xl,id,wa=0,sd=0,qi=0,ql=0,ld=0;try{({mute:bi,sense:Rs,volume:Zi,wins:Cs,losses:Is,chosen:Tn,toggle:Mi,replays:Es}={mute:bi,sense:Rs,volume:Zi,wins:Cs,losses:Is,chosen:Tn,toggle:Mi,replays:Es,...JSON.parse(localStorage.getItem("cb1")||"{}")})}catch{}if(!rn(Tn))Tn=0;function cd(){_c(Tn,(t)=>{Tn=t,Yi()})}function Yi(){try{localStorage.setItem("cb1",JSON.stringify({mute:bi,sense:Rs,volume:Zi,wins:Cs,losses:Is,chosen:Tn,toggle:Mi,replays:Es}))}catch{}}function tc(){Tt("audio").innerHTML='<svg><use href="#'+(bi?"muted":"sound")+'"/></svg>'}function ec(){if(!window.AudioContext)return;if(!li)li=new AudioContext,fetch("field.mp3").then((t)=>t.arrayBuffer()).then((t)=>li.decodeAudioData(t)).then((t)=>Xl=t).catch(()=>bn("Audio could not load."));if(li.state==="suspended")li.resume()}function sr(t,e,n=1,i=1,s=0){if(!Xl||bi)return;let r=li.createBufferSource(),a=li.createGain();r.buffer=Xl,r.playbackRate.value=i,a.gain.value=Zi*n,r.connect(a).connect(li.destination),r.start(li.currentTime+s,t,e)}function hd(t){for(let e of t){if(As.effect(e,pe),e.type==="fire"){let n=ue[e.slot];if(sr(0.175,e.slot===qe?2.8:0.64,(e.id===pe?1:0.55)*(n.auto?0.55:0.83),n.rate*(e.id===pe?1:0.87)),e.id===pe&&e.slot===qe)sr(4.21,0.61,1.3,1,0.63)}if(e.type==="reload"&&e.id===pe)sr(4.15,0.75,1.4,0.84),sr(4.15,0.7,1.4,0.93,ue[e.slot].reload*0.73);if(e.type==="alarm")bn("Vault breached   /   Cash in transit")}}function bn(t){Tt("notice").textContent=t,clearTimeout(id),id=setTimeout(()=>Tt("notice").textContent="",3400)}function Wn(t,e,n=Xn,i="Cold Bore"){if(Tt("settingsBtn").disabled=!!(Je||he&&!At),Tt("help").disabled=!!(he&&!At),Ji.hidden=!1,Ji.classList.toggle("ingame",!!At),Tt("home").hidden=!0,Si.hidden=!1,Si.innerHTML='<div class="eyebrow">'+i+"</div><h2>"+t+"</h2>"+e+(n?'<button class="back" id="back">← Back</button>':""),n)Tt("back").onclick=n;Si.scrollTop=0}function Xn(){if(he?.close(),he=null,At=null,Je=!1,En=!1,pe=0,document.exitPointerLock?.(),Ji.hidden=!1,Tt("settingsBtn").disabled=Tt("help").disabled=!1,Ji.className="",Si.hidden=!0,Tt("home").hidden=!1,Tt("record").textContent=Cs+Is?Cs+" W   /   "+Is+" L":"",location.hash)try{history.replaceState(null,"",location.pathname+location.search)}catch{}}var wn=(t,e="go",n="act")=>'<button class="'+n+'" id="'+e+'">'+t+"</button>",Ps=(t,e,n,i)=>"<label>"+e+'<select id="'+t+'">'+n.map((s,r)=>"<option "+(r===i?"selected":"")+">"+s+"</option>").join("")+"</select></label>";function l_(t){Ze=t;let e=Ze==="heist";if(Wn(e?"Bank heist":"Sniper duel","<p>"+(e?"Rob the vault and extract with E, or stop the robber. Eliminations win the round. Switch weapons with 1–4.":"Find the glint on the opposite roof. Stay scoped to line up a shot, but your lens can give you away. First to three wins.")+"</p>"+(e?Ps("role","Open as",["Robber","Hunter"],Vn):"")+Ps("difficulty","Bot difficulty",["Recruit","Veteran","Elite"],Vl)+(e?Ca():"")+wn("Start match →"),Xn,e?"Meridian Bank   /   vs bot":"Northline    /    vs bot"),e)cd();if(e)Tt("role").onchange=(n)=>Vn=n.target.selectedIndex;Tt("difficulty").onchange=(n)=>Vl=n.target.selectedIndex,Tt("go").onclick=()=>{if(!fd())return;ar(),or()}}function nc(t=""){Wn("Private match",(document.body.dataset.rooms==="lan"?"<p>Both players must open this LAN server. Share the host’s network address and room code.</p>":"<p>Share a room code with one friend. Your browsers connect directly, so only play with people you trust.</p>")+Ps("mode","Mode",["Sniper duel","Bank heist"],Ze==="heist"?1:0)+'<div id="side"></div>'+wn("Host match")+'<input type="text" id="code" placeholder="Room code" aria-label="Room code" maxlength="8" autocomplete="off">'+wn("Join match","join","alt"));let e=()=>{if(Ze=Tt("mode").selectedIndex?"heist":"duel",Tt("side").innerHTML=Ze==="heist"?Ps("role","Open as",["Robber","Hunter"],Vn):"",Tt("role"))Tt("role").onchange=(n)=>Vn=n.target.selectedIndex};if(Tt("mode").onchange=e,e(),Tt("go").onclick=()=>rd(""),Tt("code").value=t,t)Tt("go").hidden=!0,Tt("mode").parentElement.hidden=!0,Tt("side").hidden=!0,Si.querySelector("p").textContent="Your friend sent you an invite. Join to see the mode and role. Connect only to people you trust.";Tt("join").onclick=()=>{let n=Tt("code").value.trim().toUpperCase();if(!/^[A-Z2-9]{8}$/.test(n)){bn("Enter the eight-character room code.");return}rd(n)},Tt("code").onkeydown=(n)=>{if(n.code==="Enter")Tt("join").click()}}function rd(t){if(!fd())return;pe=t?1:0,jl=Ql=!1,Tt("settingsBtn").disabled=Tt("help").disabled=!0,Wn("Connecting","<p>Contacting the room service…</p>"),he=nd(t,(e)=>{Wn("Room open",'<p>Send this code to your friend and keep this tab open.</p><input id="invite" readonly type="text">'+wn("Copy invite link")+"<p>Waiting for opponent…</p>"),Tt("invite").value=e,Tt("go").onclick=async()=>{try{await navigator.clipboard.writeText((location.protocol==="file:"?"https://drewsephski.github.io/cold-bore/":location.href.split("#")[0])+"#"+e),bn("Invite link copied")}catch{Tt("invite").select(),bn("Copy the selected room code.")}}},()=>{if(!pe)he.send({type:"setup",mode:Ze,role:Vn}),ud()},c_,(e)=>{Xn(),Wn("Disconnected",'<p id="connectionIssue"></p>'+wn("Private match"),Xn),Tt("connectionIssue").textContent=e,Tt("go").onclick=()=>nc(t)},(e)=>{let n=Si.querySelector("p");if(n)n.textContent=e})}function ud(){Wn("Opponent found","<p>"+(Ze==="heist"?"Bank heist. You start as the "+(Vn===pe?"robber":"hunter")+". Roles switch each round.":"Northline rooftop duel. First to three wins.")+"</p>"+(Ze==="heist"?Ca():"")+wn("Ready up")),cd(),Tt("go").onclick=()=>{if(or(),Tt("loadout"))Tt("loadout").disabled=!0;if(Tt("go").disabled=!0,Tt("go").textContent="Waiting for opponent",pe)he.send({type:"ready",slot:Tn});else jl=!0,dd()}}function dd(){if(jl&&Ql)he.send({type:"begin",slot:Tn}),ar()}function c_(t){if(Ta=performance.now(),t.type==="rematch"&&At?.phase==="over"){Jl=!0,pd();return}if(pe===1){if(t.type==="setup"&&!At)Ze=t.mode==="heist"?"heist":"duel",Vn=t.role===1?1:0,ud();if(t.type==="begin"&&!At)Hl=rn(t.slot)?t.slot:0,ar();if(t.type==="state"&&At&&!Je&&Array.isArray(t.g?.players)&&t.g.players.length===2&&t.g.mode===Ze&&t.g.players.every((e)=>rn(e?.weapon))&&Array.isArray(t.g.scores)&&t.g.scores.length===2&&t.g.scores.every(Number.isInteger)&&Array.isArray(t.g.stats)&&t.g.stats.length===2&&Array.isArray(t.g.events)&&t.g.events.every((e)=>!["fire","reload"].includes(e.type)||rn(e.slot))&&(!t.g.replay||rn(t.g.replay.slot)))At=t.g,ic(),hd(At.events),At.events=[]}else{if(t.type==="ready"&&!At)Hl=rn(t.slot)?t.slot:0,Ql=!0,dd();if(t.type==="input"&&At&&t.round===At.round){let e=Cn(t.input);e.fire||=yi.fire,yi=e,ld=performance.now()+500}}}function fd(){ec();try{return As??=new Gl,As.load(Ze),!0}catch(t){return console.error(t),bn("WebGL 2 is required. Enable hardware acceleration or try another browser."),!1}}function ic(){if(Wl===At.round)return;if(Wl=At.round,$l=!1,rr&&At.mode==="heist")At.loadout[1]=[0,3,1,2][(At.round-1)%4];He={},jt=Cn(At.players[pe]),jt.z=0,jt.x=0,yi=Cn({yaw:At.players[1-pe].yaw})}function ar(){As.load(Ze),Ta=performance.now(),ir=Zl=Jl=!1,Kl=Ze==="heist"?Tn:qe;let t=[Tn,he?Hl:0];At=yc(Ze,Vn,pe?t.reverse():t),rr=he?null:Qu(Vl),Wl=0,Je=!1,En=!1,wa=0,qi=0,ql=0,ic(),Ji.hidden=!0}function Yl(){if($i)return;$i=!0,bn("Mouse capture unavailable. Move to aim, use arrow keys to turn.")}function or(){ec(),$i=!1;try{od.requestPointerLock()?.catch(Yl)}catch{Yl()}}document.onpointerlockerror=Yl;function lr(){if(!At||Je)return;En=!0,He={},jt=Cn({yaw:jt.yaw,pitch:jt.pitch}),Wn(he?"Match live":"Paused","<p>"+(he?"The online round continues while this menu is open.":"Take a breath. The round clock is stopped.")+"</p>"+wn("Resume")+wn("Controls","guide","alt")+wn("Leave match","quit","alt"),null),Tt("go").onclick=()=>{En=!1,Ji.hidden=!0,or()},Tt("guide").onclick=md,Tt("quit").onclick=Xn}function pd(){if(!Zl||!Jl)return;Vn=1-Vn,ar()}function h_(){Je=!0,document.exitPointerLock?.();let t=At.scores[pe]>=3;if(t)Cs++;else Is++;Yi();let e=At.stats[pe],i=[["Accuracy",(e.shots?Math.round(100*e.hits/e.shots):0)+"%"],["Shots landed",e.hits+" / "+e.shots],["Headshots",e.headshots],["Damage",e.damage],...At.mode==="heist"?[["Extractions",e.extractions]]:[]].map(([s,r])=>'<div class="row">'+s+"<kbd>"+String(r).replace(/[^0-9% /]/g,"")+"</kbd></div>").join("");Wn(t?"Victory":"Defeat","<p>Final score &nbsp; "+At.scores[pe]+" – "+At.scores[1-pe]+"</p>"+i+wn(he?"Request rematch":"Play again")+wn("Main menu","quit","alt"),null,"Match complete"),Tt("go").onclick=()=>{if(or(),!he){ar();return}Zl=!0,he.send({type:"rematch"}),Tt("go").disabled=!0,Tt("go").textContent="Waiting for rematch",pd()},Tt("quit").onclick=Xn}function md(){if(he&&!At)return;Wn("Controls",[["Move / Look","WASD / Mouse"],["Aim",(Mi?"Tap":"Hold")+" Space / Hold RMB"],["Fire","F / Left click"],["Heist weapons","1  2  3  4"],["Skip shot replay","Enter"],["Sprint / Steady scope","Hold Shift"],["Crouch","Hold C"],["Reload","R"],["Vault / Extract","Hold E"],["Pause / Release mouse","Esc"]].map(([t,e])=>'<div class="row">'+t+"<kbd>"+e+"</kbd></div>").join("")+"<p>At 160 m a round takes about 0.2 s and drops 20 cm. Lead moving targets. An M-24 hit to the head or chest is lethal.</p>",At?lr:Xn)}function u_(){if(Je||he&&!At)return;Wn("Settings",'<label>Mouse speed <input id="sensitivity" type="range" min=".15" max="3" step=".05" value="'+Rs+'"></label><label>Volume<input id="volume" type="range" min="0" max="1" step=".05" value="'+Zi+'"></label>'+Ps("aimMode","Space to aim",["Toggle","Hold"],Mi?0:1)+Ps("replays","Shot replays",["On","Off"],Es?0:1),At?lr:Xn),Tt("aimMode").onchange=(t)=>{Mi=t.target.selectedIndex===0,He.aimLatch=!1,Yi()},Tt("replays").onchange=(t)=>{Es=t.target.selectedIndex===0,Yi()},Tt("sensitivity").oninput=(t)=>{Rs=+t.target.value,Yi()},Tt("volume").oninput=(t)=>{Zi=+t.target.value,bi=!Zi,tc(),Yi()}}document.querySelectorAll("[data-go]").forEach((t)=>t.onclick=()=>t.dataset.go==="online"?nc():l_(t.dataset.go));Tt("help").onclick=md;Tt("settingsBtn").onclick=u_;Tt("audio").onclick=()=>{bi=!bi,tc(),ec(),Yi()};Tt("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{bn("Fullscreen unavailable")}};window.onresize=()=>As?.resize();document.oncontextmenu=(t)=>{if(At)t.preventDefault()};document.onpointerlockchange=()=>{if(document.pointerLockElement)$i=!1;else if(At&&!Je&&!$i)lr()};window.onblur=()=>{if(At&&!En&&!Je)document.exitPointerLock?.(),lr()};document.onkeydown=(t)=>{if(t.code==="Escape"){if(At&&!En&&!Je)document.exitPointerLock?.(),lr();else if(!Ji.hidden&&!Si.hidden&&Tt("back"))Tt("back").click()}let e=/^(Digit|Numpad)[1-4]$/.test(t.code)?Number(t.code.at(-1))-1:-1;if(!At&&!Si.hidden&&Tt("loadout")&&!Tt("loadout").disabled&&e>=0){Tt("loadout").querySelectorAll("button")[e].click();return}if(At&&!En&&!Je){if(!t.metaKey&&!t.ctrlKey&&!t.altKey&&t.code!=="Tab")t.preventDefault();if(t.code==="Enter"&&At.phase==="result")$l=!0;if(t.repeat)return;if(e>=0&&At.mode==="heist")Kl=e,He.aimLatch=!1;if(t.code==="KeyF")jt.fire=!0;gc(He,t.code,Mi)}};document.onkeyup=(t)=>He[t.code]=!1;document.onmousemove=(t)=>{if(!At||En||Je||!$i&&!document.pointerLockElement)return;let e=0.002*Rs*(jt.scope?ue[At.players[pe].weapon].scale:1);jt.yaw+=t.movementX*e,jt.pitch=Ue(jt.pitch-t.movementY*e,-1.47,1.47)};od.onmousedown=(t)=>{if(!At||En||Je)return;if(!document.pointerLockElement&&!$i){or();return}if(He["Mouse"+t.button]=!0,t.button===0)jt.fire=!0};document.onmouseup=(t)=>{He["Mouse"+t.button]=!1};function d_(){let t=(e)=>Number(!!He["Key"+e]);Object.assign(jt,mc(He,Mi)),jt.slot=Kl,jt.z=t("W")-t("S"),jt.x=t("D")-t("A"),jt.run=jt.focus=!!(He.ShiftLeft||He.ShiftRight),jt.low=!!t("C"),jt.reload=!!t("R"),jt.use=!!t("E")}function gd(t){requestAnimationFrame(gd);let e=Math.min((t-sd)/1000,0.16);if(sd=t,!At||Je||En&&!he)return;if(d_(),!En){let i=e*(jt.scope?0.27:1.9);jt.yaw+=i*((He.ArrowRight?1:0)-(He.ArrowLeft?1:0)),jt.pitch=Ue(jt.pitch+i*((He.ArrowUp?1:0)-(He.ArrowDown?1:0)),-1.47,1.47)}if(he&&t-Ta>2500){if(!ir)bn("Waiting for opponent…"),ir=!0;if(t-Ta>15000){Xn(),bn("Connection lost. Return to Private match to reconnect.");return}if(t-qi>500)he.send({type:"heartbeat"}),qi=t;return}if(ir)ir=!1,bn("Opponent connected");if(pe===0){wa+=e;while(wa>=le){if(he&&t>ld)yi=Cn({yaw:yi.yaw,pitch:yi.pitch});let i=rr?rr(At):yi;if(rr&&At.mode==="heist")i.slot=At.loadout[1];Mc(At,[jt,i]),wa-=le,jt.fire=yi.fire=!1,ic()}if(he&&(t-qi>32||At.events.length||At.phase==="over"))he.send({type:"state",g:At}),qi=t;hd(At.events),At.events=[]}else if(t-qi>28||jt.fire)he.send({type:"input",input:jt,round:At.round}),qi=t,jt.fire=!1;let n=At.players[pe];if(n.speed>0.1&&At.time>ql&&At.phase==="live")sr(5.2,0.42,0.43,0.84+Math.random()*0.25),ql=At.time+(n.speed>4?0.29:0.5);if(As.draw(At,pe,jt,e,Es&&!$l),At.phase==="over")h_()}tc();var ad=location.hash.slice(1).toUpperCase();if(/^[A-Z2-9]{8}$/.test(ad))nc(ad);else Xn();requestAnimationFrame(gd);})();
