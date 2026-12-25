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
(()=>{var Vt=(e)=>String(e??"").replace(/[^a-zA-Z0-9 _-]/g,"").trim().slice(0,16)||"Rookie";function du(e,t){let n=0,i=0,s=0;return{tick(r){if(r-i>1400)i=r,e({type:"ping",n:++s})},accept(r,a){if(r.type==="ping")return e({type:"pong",n:r.n}),!0;if(r.type!=="pong")return!1;if(r.n===s){let o=Math.max(1,Math.min(2500,a-i));n=Math.round(n?n*0.65+o*0.35:o),t(n)}return!0}}}class ll{reset(){this.serial=0,this.pending=null}constructor(){this.reset()}packet(e,t,n){if(e.fire)this.pending={shot:++this.serial,ray:e.ray,until:n+1250,slot:e.slot};let i=this.pending;if(!i||i.shot<=t||i.until<n||i.slot!==e.slot||e.camera)return this.pending=null,{...e,fire:!1};return{...e,shot:i.shot,fire:!0,ray:i.ray}}}function cl(e,t){if(!t.fire||!Number.isSafeInteger(t.shot))return t;if(t.shot<=(e.ack||0))return{...t,fire:!1};return e.ack=t.shot,t}var fu=new TextEncoder,Ra=(e)=>{let t=fu.encode(e);return[t.length>>8,t.length&255,...t]};function Ca(e,t,n,i,s,r){let a=t+(n?"/h":"/g"),o=t+(n?"/g":"/h"),l=(h,d=[])=>{let u=d.length,_=[h];do _.push(u&127|(u>127?128:0)),u>>=7;while(u);e.send(Uint8Array.from([..._,...d]))};e.binaryType="arraybuffer",e.onopen=()=>l(16,[...Ra("MQTT"),4,2,0,30,...Ra("cb3"+i)]);let c=new Uint8Array;return e.onmessage=(h)=>{let d=new Uint8Array(h.data);if(d.length+c.length>131072)return e.close();let u=new Uint8Array(c.length+d.length);u.set(c),u.set(d,c.length),c=u;while(c.length>=2){let _=0,p=1;do{if(p>=c.length)return;if(p>4)return e.close();_+=(c[p]&127)*128**(p-1)}while(c[p++]&128);if(_>65536)return e.close();if(p+_>c.length)return;let x=c[0],f=c.subarray(p,p+_);if(c=c.slice(p+_),x===32){if(f[1]!==0)return e.close();l(130,[0,1,...Ra(a),0])}else if(x===144){if(f[2]!==0)return e.close();s()}else if(x===48){let m=f[0]*256+f[1],v=new TextDecoder;if(v.decode(f.subarray(2,2+m))===a)r(v.decode(f.subarray(2+m)))}}},{publish:(h)=>l(48,[...Ra(o),...fu.encode(h)]),ping:()=>l(192)}}function Ia(e,t,n,i,s,r){return e.onopen=s,e.onmessage=(a)=>r(a.data),{publish:(a)=>e.send(a),ping:()=>{}}}var pu=new TextEncoder,em=new TextDecoder,tm="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",mu=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),(e)=>tm[e%32]).join("");async function hl(e){let t=(s)=>crypto.subtle.digest("SHA-256",pu.encode(s+e)),n="realtime:cb3-"+Array.from(new Uint8Array(await t("topic")),(s)=>s.toString(16).padStart(2,"0")).join(""),i=await crypto.subtle.importKey("raw",await t("match"),"AES-GCM",!1,["encrypt","decrypt"]);return{topic:n,async seal(s){let r=crypto.getRandomValues(new Uint8Array(12)),a=await crypto.subtle.encrypt({name:"AES-GCM",iv:r},i,pu.encode(JSON.stringify(s)));return btoa(String.fromCharCode(...r,...new Uint8Array(a)))},async read(s){if(typeof s!=="string"||s.length>64000)throw Error("frame");let r=Uint8Array.from(atob(s),(a)=>a.charCodeAt(0));return JSON.parse(em.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:r.slice(0,12)},i,r.slice(12))))}}}function ul(e,t,n,i,s,r,a,o){let l=t||o||mu(),c=mu(),h=!t,d,u,_,p=!1,x=!1,f,m=0,v=0,A=0,E=!1,w,T,g,y,M=0,I=Promise.resolve(),R=Promise.resolve(),B=new Map,P=new Set,D=0,q=setInterval(()=>{for(let N of B.values())V(N)},840);function ne(){x=!0,clearInterval(q),clearInterval(g),clearInterval(y),clearTimeout(T),clearTimeout(w),u?.close()}function G(N){if(!x)ne(),r(N)}function ie(N){if(N.type==="input"||N.type==="state")N=structuredClone(N);if(["name","setup","begin","ready","rematch"].includes(N.type)||N.type==="state"&&N.g.phase==="over")N={...N,packet:++D},B.set(D,N);V(N)}function V(N){if(!p||x||u.readyState!==1)return;let Z=u,ee={from:c,to:f,n:++v,m:N};I=I.then(async()=>{let O=await _.seal(ee);if(!x&&Z===u&&Z.readyState===1)d.publish(O)}).catch(()=>Z.close())}let Q=()=>ie({type:"knock"});function Me({from:N,to:Z,n:ee,m:O}){if(x||N===c||Z&&Z!==c||f&&N!==f||ee<=A||!O)return;if(!f){if(O.type!==(h?"knock":"welcome"))return;f=N}if(A=ee,M=Date.now(),h&&O.type==="knock")ie({type:"welcome"});if(!E)E=!0,clearTimeout(T),clearInterval(y),i();if(O.type==="ack"){B.delete(O.ack);return}if(O.packet){if(ie({type:"ack",ack:O.packet}),P.has(O.packet))return;P.add(O.packet)}if(!["knock","welcome","pulse"].includes(O.type))s(O)}function F(){if(x)return;let N,Z=e.endsWith(".workers.dev");try{N=u=Z?new WebSocket(e+"/"+_.topic.split(":")[1]+"/"+(h?"h":"g")):new WebSocket(e,"mqtt")}catch{return G("Unable to reach the room service.")}let ee=setTimeout(()=>N.close(),6500);d=(Z?Ia:Ca)(N,_.topic,h,c,()=>{if(!p&&!x&&u===N){if(p=!0,m=0,clearTimeout(ee),clearTimeout(T),!E)if(h)n(l);else Q(),y=setInterval(Q,1100),T=setTimeout(()=>G("Room not found or already full."),o?90000:13500);else ie({type:"pulse"}),a("Room connection restored.");g=setInterval(()=>{if(N.readyState!==1)return;if(d.ping(),E){if(Date.now()-M>24000)return G("Opponent disconnected.");ie({type:"pulse"})}},4000)}},(O)=>{R=R.then(()=>_.read(O)).then(Me).catch(()=>{})}),N.onclose=()=>{if(clearTimeout(ee),clearInterval(y),clearInterval(g),x||N!==u)return;if(p=!1,++m>4)return G("Room service unreachable. Try Direct mode.");a("Reconnecting to the room…"),w=setTimeout(F,400*2**m)},N.onerror=()=>N.close()}return T=setTimeout(()=>G("Room service unavailable. Try Direct mode."),17000),hl(l).then((N)=>{_=N,F()}).catch(()=>G("Online rooms require HTTPS.")),{send:ie,close:ne,reconnect:()=>u?.close(),kind:"relay"}}function gu(e,t,n,i,s,r){let a=new WebSocket(e),o=!1;function l(u){if(!o)h(),r(u)}let c=setTimeout(()=>l("Room server timed out."),12000);function h(){o=!0,clearTimeout(c),a.close()}function d(u){if(a.readyState===1)a.send(JSON.stringify(u))}return a.onopen=()=>d({room:t}),a.onmessage=({data:u})=>{let _=JSON.parse(u);if(_.roomStatus==="waiting")clearTimeout(c),n(_.key);else if(_.roomStatus==="connected")clearTimeout(c),i();else if(_.roomStatus==="unavailable")l("Room unavailable. Check your code.");else s(_)},a.onclose=()=>l("Connection closed. Host a new match to play again."),a.onerror=()=>l("Room server unavailable."),{send:d,close:h}}var nm="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Hi=()=>[...crypto.getRandomValues(new Uint8Array(8))].map((e)=>nm[e%32]).join("");function _u(e,t,n,i,s,r=()=>{}){if(document.body.dataset.rooms==="lan")return gu((location.protocol==="https:"?"wss://":"ws://")+location.host+"/rooms",e,t,n,i,s);let a=!1,o,l,c=!1,h,d=!e,u="coldbore-v3-"+(e||Hi());function _(m){if(!c)p(),s(m)}function p(){c=!0,clearTimeout(h),l?.close(),o?.destroy()}function x(m){if(l||c){m.close();return}l=m;let v=!1;r(d?"Friend joining. Establishing direct connection…":"Connecting directly to the host…"),clearTimeout(h);let A=()=>{if(c||l!==m)return;if(l=null,clearTimeout(h),m.close(),v){_("Your opponent left the room.");return}if(d)r("Connection failed. This code is still valid. Your friend can try again.");else if(!a)a=!0,r("Retrying direct connection…"),h=setTimeout(()=>{if(!c)x(o.connect(u,{reliable:!0,serialization:"json"}))},1500);else _("Direct connection failed. Ask your friend to host or try the LAN server.")};h=setTimeout(A,11500),m.on("open",()=>{if(c||l!==m)return;v=!0,clearTimeout(h),n()}),m.on("data",(E)=>{if(!c&&l===m&&E&&typeof E==="object")i(E)}),m.on("close",A),m.on("error",A)}function f(){if(c)return;if(!window.Peer||!window.RTCPeerConnection)return _("WebRTC unavailable. Open the game in a desktop browser.");o=new window.Peer(d?u:"cb-guest-"+Hi(),{debug:0}),o.on("open",()=>{if(d)clearTimeout(h),t(u.slice(12));else r("Looking up the room…"),x(o.connect(u,{reliable:!0,serialization:"json"}))}),o.on("disconnected",()=>{if(c||l?.open||o.destroyed)return;if(r("Reconnecting to room service…"),o.disconnected)o.reconnect()}),o.on("connection",(m)=>d?x(m):m.close()),o.on("error",(m)=>{if(!l?.open&&!c)_(m.type==="peer-unavailable"?"Room not found. Check your code.":"Room service unavailable. Try again on another network.")})}if(h=setTimeout(()=>_("Connection timed out. Check your network or ask your friend to host."),20000),window.Peer)queueMicrotask(f);else{let m=document.createElement("script");m.src="https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js",m.onload=f,m.onerror=()=>_("Online play requires a connection to PeerJS. Bot matches work offline."),document.head.append(m)}return{send(m){if(!l?.open)return;if(l.dataChannel?.bufferedAmount>65536&&(m.type==="state"&&m.g.phase==="live"&&!m.g.events.length||m.type==="input"&&!m.input.fire))return;l.send(m)},close:p}}var Gs=["1v1","2v2","Free-for-all"],ls=["Northline","Blackridge","Afterhours"],dl=["Elimination · first to 5","Respawn · first to 15","Hardcore · first to 3"],Ir=(e)=>e===0?2:4,Pr=(e)=>e===1?4:2,Wi=(e)=>Number.isInteger(e)&&e>=0&&e<=2,Xt=(e,t)=>e.format===1?t%2:t,Lr=(e,t)=>Math.max(...e.scores.filter((n,i)=>Xt(e,i)!==Xt(e,t))),xu=(e,t)=>e.scores[t]>=e.goal;function Hn(e,t,n,i){if(![e,t,n].every(Wi)||i.length<Pr(e)||i.length>Ir(e))throw Error("Invalid match setup");return{format:e,rule:t,map:n,names:i,goal:[5,15,3][t]}}var cs="wss://broker.emqx.io:8084/mqtt";function fl(e,t){let n=[0,0,0];for(let i of e)if(Wi(i.vote))n[i.vote]++;return n[t]===Math.max(...n)?t:n.indexOf(Math.max(...n))}function yu(e,t,n,i){let s=!e,r=e||Hi()+Hi()+Hi().slice(0,4),a=Hi()+Hi(),o={uid:a,name:Vt(t),ready:!1,vote:s?n.map:null},l=[o],c=null,h=0,d="",u=new Map,_=0,p=Promise.resolve(),x=Promise.resolve(),f,m,v,A=!1,E=!1,w,T=0,g=Date.now()+21000,y=null,M="",I=new Map,R=0,B=()=>f?.readyState===1&&E&&!A;function P(O){if(!B()||f.bufferedAmount>160000)return;let oe=f,ce=structuredClone({uid:a,n:++_,epoch:h,...O});x=x.then(async()=>{let ke=await v.seal(ce);if(f===oe&&B())m.publish(ke)}).catch(()=>oe.close())}function D(){let O=l.findIndex((ce)=>ce.uid===a);if(O<0||c)return;let oe=JSON.stringify([l,n,h]);if(M!==oe)M=oe,i.lobby({seats:l,settings:n,id:O,key:r,host:s})}function q(){if(!B())return;if(s){if(P({kind:"list",seats:l,settings:n,config:c}),!c)D();if(y?.phase==="over")P({kind:"world",g:y})}else P({kind:"hello",name:o.name,ready:o.ready,vote:o.vote,echo:Date.now()})}function ne(){h++,c=null,y=null;for(let O of l)O.ready=!1,delete O.again;o.ready=!1,M="",i.reset(),q()}function G(){if(c||!s)return;if(l.length>=Pr(n.format)&&l.every((O)=>O.ready))c=Hn(n.format,n.rule,fl(l,n.map),l.map((O,oe)=>O.name==="Rookie"?"Rookie "+(oe+1):O.name)),q(),i.begin(c,0);else q()}function ie(O){let[oe]=l.splice(O,1);if(I.delete(oe.uid),c)ne();else{for(let ce of l)ce.ready=!1,delete ce.again;h++,q()}}function V(O){if(A||!O||O.uid===a||typeof O.uid!=="string"||!Number.isSafeInteger(O.n)||O.n<=(u.get(O.uid)||0))return;if(!s&&d&&O.uid!==d)return;if(u.set(O.uid,O.n),s){let oe=l.findIndex((ce)=>ce.uid===O.uid);if(oe<0){if(O.kind!=="hello")return;if(c||l.length>=Ir(n.format)){P({kind:"full",to:O.uid});return}oe=l.push({uid:O.uid,name:Vt(O.name),ready:!1,vote:null})-1}if(I.set(O.uid,Date.now()),O.kind==="leave"){ie(oe);return}if(O.kind==="hello"){if(P({kind:"echo",to:O.uid,t:O.echo}),!c&&h===O.epoch)l[oe].ready=O.ready===!0,l[oe].vote=Wi(O.vote)?O.vote:null;G()}if(O.epoch!==h||!c)return;if(O.kind==="controls")i.input(oe,O);if(O.kind==="again"&&y?.phase==="over")l[oe].again=!0,Q();return}if(O.to&&O.to!==a)return;if(O.kind==="full")return N("This room is full or already playing.");if(O.kind==="ended")return N("Host left the room.");if(O.kind==="list"){if(!Array.isArray(O.seats)||!O.seats.some((ce)=>ce.uid===a)||O.seats.length>4||O.epoch<h)return;if(![O.settings?.rule,O.settings?.format,O.settings?.map].every(Wi))return;if(d=O.uid,O.epoch!==h)h=O.epoch,c=null,ee=!1,o.ready=!1,M="",i.reset();n=O.settings,l=O.seats;let oe=l.findIndex((ce)=>ce.uid===a);if(O.config&&!c)c=Hn(n.format,n.rule,O.config.map,l.map((ce,ke)=>Vt(ce.name)==="Rookie"?"Rookie "+(ke+1):Vt(ce.name))),i.begin(c,oe);else if(!c)D()}if(!d||O.epoch!==h)return;if(g=Date.now()+21000,O.kind==="echo")R=Math.max(1,Math.min(1500,Date.now()-O.t));if(O.kind==="world"&&c)i.state(O.g)}function Q(){if(!l.every((O)=>O.again))return;for(let O of l)delete O.again;ne()}function Me(){if(A)return;let O=cs.endsWith(".workers.dev"),oe=f=O?new WebSocket(cs+"/"+v.topic.split(":")[1]+"/squad/"+(s?"h":"g")):new WebSocket(cs,"mqtt"),ce=setTimeout(()=>oe.close(),6500);m=(O?Ia:Ca)(oe,v.topic,s,a,()=>{if(oe!==f||A)return;clearTimeout(ce),E=!0,T=0,q()},(ke)=>{p=p.then(()=>v.read(ke)).then(V).catch(()=>{})}),oe.onerror=()=>oe.close(),oe.onclose=()=>{if(clearTimeout(ce),A||oe!==f)return;if(E=!1,++T>4)return N("Relay unavailable. Try Direct for 1v1.");w=setTimeout(Me,Math.min(3500,450*2**T))}}function F(){if(A)return;if(B()){let O=f,oe=m;v.seal({uid:a,n:++_,epoch:h,kind:s?"ended":"leave"}).then((ce)=>{if(O.readyState===1)oe.publish(ce)}).finally(()=>O.close())}else f?.close();A=!0,clearTimeout(w),clearInterval(Z)}function N(O){if(!A)F(),i.error(O)}let Z=setInterval(()=>{if(!s&&Date.now()>g)return N(d?"Host disconnected.":"No open room found. Check the link.");if(s){for(let O=l.length-1;O>0;O--)if(Date.now()-I.get(l[O].uid)>20000)ie(O)}if(q(),!s&&ee)P({kind:"again"})},1100),ee=!1;return hl("cb04-"+r).then((O)=>{v=O,Me()}).catch(()=>N("Use the HTTPS game link to join.")),{kind:"party",refresh(){M="",D()},close:F,get ping(){return R},vote(O){if(o.vote=O,s)G();else q()},ready(){if(o.ready=!o.ready,s)G();else q()},rematch(){if(s)o.again=!0,Q();else ee=!0,P({kind:"again"})},send(O){if(O.type==="state"&&s)y=O.g,P({kind:"world",g:O.g});else if(O.type==="input"&&!s)P({kind:"controls",...O,ping:R})}}}function vu(e,t,n,i,s,r){let a=(o)=>Math.tan(o*Math.PI/360);return(n===1?0.00108:0.00142)*i*a(e)/a(t)*(1+(r-1)*s)}class pl{reset(){this.last=null,this.credit=72}constructor(){this.reset()}turn(e,t,n,i,s){if(![t,n,i,s].every(Number.isFinite))return;let r=Math.hypot(t,n);if(!r)return;let a=this.last===null?1/0:Math.max(0,i-this.last);if(this.last=i,r>520||a>180&&r>128)return;this.credit=Math.min(155,this.credit+a*13);let o=Math.min(this.credit,r)/r;this.credit-=r*o;let l=e.yaw+t*o*s;e.yaw=Math.atan2(Math.sin(l),Math.cos(l)),e.pitch=Math.max(-1.47,Math.min(1.47,e.pitch-n*o*s))}}var ld="188";var cd=0,Gl=1,hd=2;var gs=1,ud=2,or=3,lr=0,en=1,ci=2,_s=0,Vr=1,Hl=2,Wl=3,Vl=4,dd=5;var cr=100,fd=101,pd=102,md=103,gd=104,_d=200,xd=201,yd=202,vd=203,Md=204,Sd=205,bd=206,wd=207,Td=208,Ad=209,Ed=210,Rd=211,Cd=212,Id=213,Pd=214,Ld=0,Dd=1,Nd=2,Xl=3,Ud=4,Fd=5,Od=6,Bd=7,zd=0,kd=1,Gd=2,hi=0,ql=1,Yl=2,Zl=3,Jl=4,$l=5,Kl=6,jl=7;var xs=301,Zi=302,Xr=303,qr=304,Ji=1000,fo=1001,po=1002,Mn=1003,mo=1004;var Ql=1005;var un=1006,Hd=1007;var hr=1008,ec=1008,Yn=1009,Wd=1010,Vd=1011,Yr=1012,tc=1013,$i=1014,ui=1015,di=1016,nc=1017,ic=1018,ys=1020,Xd=35902,qd=35899,Yd=1021,Zd=1022,Ci=1023,vs=1026,Ii=1027,Jd=1028,sc=1029,Ms=1030,rc=1031;var ac=1033,go=33776,_o=33777,xo=33778,yo=33779,oc=35840,lc=35841,cc=35842,hc=35843,uc=36196,dc=37492,fc=37496,pc=37488,mc=37489,vo=37490,gc=37491,_c=37808,xc=37809,yc=37810,vc=37811,Mc=37812,Sc=37813,bc=37814,wc=37815,Tc=37816,Ac=37817,Ec=37818,Rc=37819,Cc=37820,Ic=37821,Pc=36492,Lc=36494,Dc=36495,Nc=36283,Uc=36284,Mo=36285,Fc=36286;var Oc=0,$d=1,Ss="",Cn="srgb",Bc="srgb-linear",zc="linear",ft="srgb";var Kd=512,jd=513,Qd=514,kc=515,ef=516,tf=517,Gc=518,Hc=519;var Wc="300 es",Vc=2000;function im(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var sm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")sm.Float16Array=Float16Array;function rm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function sr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function nf(){let e=sr("canvas");return e.style.display="block",e}var Mu={},rr=null;function Xc(...e){let t="THREE."+e.shift();if(rr)rr("log",t,...e);else console.log(t,...e)}function sf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Pe(...e){e=sf(e);let t="THREE."+e.shift();if(rr)rr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ne(...e){e=sf(e);let t="THREE."+e.shift();if(rr)rr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function ai(...e){let t=e.join(" ");if(t in Mu)return;Mu[t]=!0,Pe(...e)}function rf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var af={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Pi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Su=1234567,Hr=Math.PI/180,ar=180/Math.PI;function bs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[e&255]+jt[e>>8&255]+jt[e>>16&255]+jt[e>>24&255]+"-"+jt[t&255]+jt[t>>8&255]+"-"+jt[t>>16&15|64]+jt[t>>24&255]+"-"+jt[n&63|128]+jt[n>>8&255]+"-"+jt[n>>16&255]+jt[n>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function Qe(e,t,n){return Math.max(t,Math.min(n,e))}function qc(e,t){return(e%t+t)%t}function am(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function om(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Wr(e,t,n){return(1-n)*e+n*t}function lm(e,t,n,i){return Wr(e,t,1-Math.exp(-n*i))}function cm(e,t=1){return t-Math.abs(qc(e,t*2)-t)}function hm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function um(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function dm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function fm(e,t){return e+Math.random()*(t-e)}function pm(e){return e*(0.5-Math.random())}function mm(e){if(e!==void 0)Su=e;let t=Su+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gm(e){return e*Hr}function _m(e){return e*ar}function xm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function ym(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Zr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function vm(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),_=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*p,l*_,o*c);break;case"YXY":e.set(l*_,o*h,l*p,o*c);break;case"ZYZ":e.set(l*p,l*_,o*h,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function of(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Yc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function lf(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Yc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Zc={DEG2RAD:Hr,RAD2DEG:ar,generateUUID:bs,clamp:Qe,euclideanModulo:qc,mapLinear:am,inverseLerp:om,lerp:Wr,damp:lm,pingpong:cm,smoothstep:hm,smootherstep:um,randInt:dm,randFloat:fm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:_m,isPowerOfTwo:xm,ceilPowerOfTwo:ym,floorPowerOfTwo:Zr,setQuaternionFromProperEuler:vm,normalize:lf,denormalize:of};class Ye{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Li{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],_=s[r+2],p=s[r+3];if(h!==p||o!==d||l!==u||c!==_){let x=o*d+l*u+c*_+h*p;if(x<0)d=-d,u=-u,_=-_,p=-p,x=-x;let f=1-a;if(x<0.9995){let m=Math.acos(x),v=Math.sin(m);f=Math.sin(f*m)/v,a=Math.sin(a*m)/v,o=o*f+d*a,l=l*f+u*a,c=c*f+_*a,h=h*f+p*a}else{o=o*f+d*a,l=l*f+u*a,c=c*f+_*a,h=h*f+p*a;let m=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=m,l*=m,c*=m,h*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],_=s[r+3];return e[t]=a*_+c*h+o*u-l*d,e[t+1]=o*_+c*d+l*h-a*u,e[t+2]=l*_+c*u+a*d-o*h,e[t+3]=c*_-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,a=Math.cos,o=Math.sin,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),_=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h-d*u*_;break;case"YXZ":this._x=d*c*h+l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h+d*u*_;break;case"ZXY":this._x=d*c*h-l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h-d*u*_;break;case"ZYX":this._x=d*c*h-l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h+d*u*_;break;case"YZX":this._x=d*c*h+l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h-d*u*_;break;case"XZY":this._x=d*c*h-l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h+d*u*_;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=t._x,o=t._y,l=t._z,c=t._w;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,a=e.z,o=e.w,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,r=t.x,a=t.y,o=t.z;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ml.copy(this).projectOnVector(e),this.sub(ml)}reflect(e){return this.sub(ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ml=new k,bu=new Li;class Be{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],_=n[8],p=i[0],x=i[3],f=i[6],m=i[1],v=i[4],A=i[7],E=i[2],w=i[5],T=i[8];return s[0]=r*p+a*m+o*E,s[3]=r*x+a*v+o*w,s[6]=r*f+a*A+o*T,s[1]=l*p+c*m+h*E,s[4]=l*x+c*v+h*w,s[7]=l*f+c*A+h*T,s[2]=d*p+u*m+_*E,s[5]=d*x+u*v+_*w,s[8]=d*f+u*A+_*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,_=t*h+n*d+i*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/_;return e[0]=h*p,e[1]=(i*l-c*n)*p,e[2]=(a*n-i*r)*p,e[3]=d*p,e[4]=(c*t-i*o)*p,e[5]=(i*s-a*t)*p,e[6]=u*p,e[7]=(n*o-l*t)*p,e[8]=(r*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gl.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gl.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var gl=new Be,wu=new Be().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Tu=new Be().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Mm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:wu,fromXYZ:Tu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var tt=Mm();function Ri(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function ir(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Hs;class Jc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Hs===void 0)Hs=sr("canvas");Hs.width=e.width,Hs.height=e.height;let i=Hs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ri(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ri(t[n]/255)*255);else t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Sm=0;class Jr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(_l(i[r].image));else s.push(_l(i[r]))}else s=_l(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function _l(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Jc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Pe("Texture: Unable to serialize Texture."),{}}var bm=0,xl=new k;class Bt extends Pi{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Bt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=bs(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=300;Bt.DEFAULT_ANISOTROPY=1;class rt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],_=o[9],p=o[2],x=o[6],f=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-p)<0.01&&Math.abs(_-x)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+p)<0.1&&Math.abs(_+x)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,A=(u+1)/2,E=(f+1)/2,w=(c+d)/4,T=(h+p)/4,g=(_+x)/4;if(v>A&&v>E)if(v<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(v),i=w/n,s=T/n;else if(A>E)if(A<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(A),n=w/i,s=g/i;else if(E<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(E),n=T/s,i=g/s;return this.set(n,i,s,t),this}let m=Math.sqrt((x-_)*(x-_)+(h-p)*(h-p)+(d-c)*(d-c));if(Math.abs(m)<0.001)m=1;return this.x=(x-_)/m,this.y=(h-p)/m,this.z=(d-c)/m,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $c extends Pi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Bt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends $c{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class So extends Bt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kc extends Bt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Xe{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,_,p,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,_,p,x)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,_,p,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=h,f[14]=d,f[3]=u,f[7]=_,f[11]=p,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ws.setFromMatrixColumn(e,0).length(),s=1/Ws.setFromMatrixColumn(e,1).length(),r=1/Ws.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,_=a*c,p=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+_*l,t[5]=d-p*l,t[9]=-a*o,t[2]=p-d*l,t[6]=_+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,_=l*c,p=l*h;t[0]=d+p*a,t[4]=_*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-_,t[6]=p+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,_=l*c,p=l*h;t[0]=d-p*a,t[4]=-r*h,t[8]=_+u*a,t[1]=u+_*a,t[5]=r*c,t[9]=p-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,_=a*c,p=a*h;t[0]=o*c,t[4]=_*l-u,t[8]=d*l+p,t[1]=o*h,t[5]=p*l+d,t[9]=u*l-_,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,_=a*o,p=a*l;t[0]=o*c,t[4]=p-d*h,t[8]=_*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+_,t[10]=d-p*h}else if(e.order==="XZY"){let d=r*o,u=r*l,_=a*o,p=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+p,t[5]=r*c,t[9]=u*h-_,t[2]=_*h-u,t[6]=a*c,t[10]=p*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wm,e,Tm)}lookAt(e,t,n){let i=this.elements;if(yn.subVectors(e,t),yn.lengthSq()===0)yn.z=1;if(yn.normalize(),Vi.crossVectors(n,yn),Vi.lengthSq()===0){if(Math.abs(n.z)===1)yn.x+=0.0001;else yn.z+=0.0001;yn.normalize(),Vi.crossVectors(n,yn)}return Vi.normalize(),Pa.crossVectors(yn,Vi),i[0]=Vi.x,i[4]=Pa.x,i[8]=yn.x,i[1]=Vi.y,i[5]=Pa.y,i[9]=yn.y,i[2]=Vi.z,i[6]=Pa.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],_=n[2],p=n[6],x=n[10],f=n[14],m=n[3],v=n[7],A=n[11],E=n[15],w=i[0],T=i[4],g=i[8],y=i[12],M=i[1],I=i[5],R=i[9],B=i[13],P=i[2],D=i[6],q=i[10],ne=i[14],G=i[3],ie=i[7],V=i[11],Q=i[15];return s[0]=r*w+a*M+o*P+l*G,s[4]=r*T+a*I+o*D+l*ie,s[8]=r*g+a*R+o*q+l*V,s[12]=r*y+a*B+o*ne+l*Q,s[1]=c*w+h*M+d*P+u*G,s[5]=c*T+h*I+d*D+u*ie,s[9]=c*g+h*R+d*q+u*V,s[13]=c*y+h*B+d*ne+u*Q,s[2]=_*w+p*M+x*P+f*G,s[6]=_*T+p*I+x*D+f*ie,s[10]=_*g+p*R+x*q+f*V,s[14]=_*y+p*B+x*ne+f*Q,s[3]=m*w+v*M+A*P+E*G,s[7]=m*T+v*I+A*D+E*ie,s[11]=m*g+v*R+A*q+E*V,s[15]=m*y+v*B+A*ne+E*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],_=e[3],p=e[7],x=e[11],f=e[15],m=o*u-l*d,v=a*u-l*h,A=a*d-o*h,E=r*u-l*c,w=r*d-o*c,T=r*h-a*c;return t*(p*m-x*v+f*A)-n*(_*m-x*E+f*w)+i*(_*v-p*E+f*T)-s*(_*A-p*w+x*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],_=e[12],p=e[13],x=e[14],f=e[15],m=t*a-n*r,v=t*o-i*r,A=t*l-s*r,E=n*o-i*a,w=n*l-s*a,T=i*l-s*o,g=c*p-h*_,y=c*x-d*_,M=c*f-u*_,I=h*x-d*p,R=h*f-u*p,B=d*f-u*x,P=m*B-v*R+A*I+E*M-w*y+T*g;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=(a*B-o*R+l*I)*D,e[1]=(i*R-n*B-s*I)*D,e[2]=(p*T-x*w+f*E)*D,e[3]=(d*w-h*T-u*E)*D,e[4]=(o*M-r*B-l*y)*D,e[5]=(t*B-i*M+s*y)*D,e[6]=(x*A-_*T-f*v)*D,e[7]=(c*T-d*A+u*v)*D,e[8]=(r*R-a*M+l*g)*D,e[9]=(n*M-t*R-s*g)*D,e[10]=(_*w-p*A+f*m)*D,e[11]=(h*A-c*w-u*m)*D,e[12]=(a*y-r*I-o*g)*D,e[13]=(t*I-n*y+i*g)*D,e[14]=(p*v-_*E-x*m)*D,e[15]=(c*E-h*v+d*m)*D,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,a=e.y,o=e.z,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,a=t._z,o=t._w,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,_=s*h,p=r*c,x=r*h,f=a*h,m=o*l,v=o*c,A=o*h,E=n.x,w=n.y,T=n.z;return i[0]=(1-(p+f))*E,i[1]=(u+A)*E,i[2]=(_-v)*E,i[3]=0,i[4]=(u-A)*w,i[5]=(1-(d+f))*w,i[6]=(x+m)*w,i[7]=0,i[8]=(_+v)*T,i[9]=(x-m)*T,i[10]=(1-(d+p))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ws.set(i[0],i[1],i[2]).length(),a=Ws.set(i[4],i[5],i[6]).length(),o=Ws.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Wn.copy(this);let l=1/r,c=1/a,h=1/o;return Wn.elements[0]*=l,Wn.elements[1]*=l,Wn.elements[2]*=l,Wn.elements[4]*=c,Wn.elements[5]*=c,Wn.elements[6]*=c,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,t.setFromRotationMatrix(Wn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),_,p;if(o)_=s/(r-s),p=r*s/(r-s);else if(a===2000)_=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===2001)_=-r/(r-s),p=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),_,p;if(o)_=1/(r-s),p=r/(r-s);else if(a===2000)_=-2/(r-s),p=-(r+s)/(r-s);else if(a===2001)_=-1/(r-s),p=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=_,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ws=new k,Wn=new Xe,wm=new k(0,0,0),Tm=new k(1,1,1),Vi=new k,Pa=new k,yn=new k,Au=new Xe,Eu=new Li;class li{constructor(e=0,t=0,n=0,i=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Qe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class bo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Am=0,Ru=new k,Vs=new Li,Si=new Xe,La=new k,Dr=new k,Em=new k,Rm=new Li,Cu=new k(1,0,0),Iu=new k(0,1,0),Pu=new k(0,0,1),Lu={type:"added"},Cm={type:"removed"},Xs={type:"childadded",child:null},yl={type:"childremoved",child:null},vl=!0,Ml=!0;class Pt extends Pi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();let e=new k,t=new li,n=new Li,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Be}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=Ml,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Cu,e)}rotateY(e){return this.rotateOnAxis(Iu,e)}rotateZ(e){return this.rotateOnAxis(Pu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cu,e)}translateY(e){return this.translateOnAxis(Iu,e)}translateZ(e){return this.translateOnAxis(Pu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)La.copy(e);else La.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Si.lookAt(Dr,La,this.up);else Si.lookAt(La,Dr,this.up);if(this.quaternion.setFromRotationMatrix(Si),i)Si.extractRotation(i.matrixWorld),Vs.setFromRotationMatrix(Si),this.quaternion.premultiply(Vs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ne("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null;else Ne("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cm),yl.child=e,this.dispatchEvent(yl),yl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld);return e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),_=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(_.length>0)n.nodes=_}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ml=e}}Pt.DEFAULT_UP=new k(0,1,0);class _t extends Pt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Im={type:"move"};class $r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let p of e.hand.values()){let x=t.getJointPose(p,n),f=this._getHandJoint(l,p);if(x!==null)f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius;f.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,_=0.005;if(l.inputState.pinching&&d>u+_)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-_)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Im)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Sl(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=qc(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Sl(r,s,e+0.3333333333333333),this.g=Sl(r,s,e),this.b=Sl(r,s,e-0.3333333333333333)}return tt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Pe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=cf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Pe("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return tt.workingToColorSpace(Qt.copy(this),e),Math.round(Qe(Qt.r*255,0,255))*65536+Math.round(Qe(Qt.g*255,0,255))*256+Math.round(Qe(Qt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Qt.copy(this),t);let{r:n,g:i,b:s}=Qt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e="srgb"){tt.workingToColorSpace(Qt.copy(this),e);let{r:t,g:n,b:i}=Qt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Vn),e.getHSL(hs),Vn.s===0)Vn.h=hs.h;if(hs.s===0)hs.h=Vn.h;let n=Wr(Vn.h,hs.h,t),i=Wr(Vn.s,hs.s,t),s=Wr(Vn.l,hs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Qt=new De;De.NAMES=cf;class Kr{constructor(e,t=0.00025){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new Kr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ki extends Pt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Xn=new k,bi=new k,bl=new k,wi=new k,qs=new k,Ys=new k,Du=new k,wl=new k,Tl=new k,Al=new k,El=new rt,Rl=new rt,Cl=new rt;class Ei{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Xn.subVectors(e,t),i.cross(Xn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Xn.subVectors(i,t),bi.subVectors(n,t),bl.subVectors(e,t);let r=Xn.dot(Xn),a=Xn.dot(bi),o=Xn.dot(bl),l=bi.dot(bi),c=bi.dot(bl),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,_=(r*c-a*o)*d;return s.set(1-u-_,_,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,wi)===null)return!1;return wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,wi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,wi.x),o.addScaledVector(r,wi.y),o.addScaledVector(a,wi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return El.setScalar(0),Rl.setScalar(0),Cl.setScalar(0),El.fromBufferAttribute(e,t),Rl.fromBufferAttribute(e,n),Cl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(El,s.x),r.addScaledVector(Rl,s.y),r.addScaledVector(Cl,s.z),r}static isFrontFacing(e,t,n,i){return Xn.subVectors(n,t),bi.subVectors(e,t),Xn.cross(bi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Xn.cross(bi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Ei.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;qs.subVectors(i,n),Ys.subVectors(s,n),wl.subVectors(e,n);let o=qs.dot(wl),l=Ys.dot(wl);if(o<=0&&l<=0)return t.copy(n);Tl.subVectors(e,i);let c=qs.dot(Tl),h=Ys.dot(Tl);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(qs,r);Al.subVectors(e,s);let u=qs.dot(Al),_=Ys.dot(Al);if(_>=0&&u<=_)return t.copy(s);let p=u*l-o*_;if(p<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Ys,a);let x=c*_-u*h;if(x<=0&&h-c>=0&&u-_>=0)return Du.subVectors(s,i),a=(h-c)/(h-c+(u-_)),t.copy(i).addScaledVector(Du,a);let f=1/(x+p+d);return r=p*f,a=d*f,t.copy(n).addScaledVector(qs,r).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fi{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,qn);else qn.fromBufferAttribute(s,r);qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Da.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Da.copy(n.boundingBox)}Da.applyMatrix4(e.matrixWorld),this.union(Da)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Nr),Na.subVectors(this.max,Nr),Zs.subVectors(e.a,Nr),Js.subVectors(e.b,Nr),$s.subVectors(e.c,Nr),!Il(Pm,Zs,Js,$s,Na))return!1;Xi.subVectors(Js,Zs),qi.subVectors($s,Js),us.subVectors(Zs,$s);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-us.z,us.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,us.z,0,-us.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-us.y,us.x,0];if(!Il(t,Zs,Js,$s,Na))return!1;return Ua.crossVectors(Xi,qi),t=[Ua.x,Ua.y,Ua.z],Il(t,Zs,Js,$s,Na)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(qn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Ti=[new k,new k,new k,new k,new k,new k,new k,new k],qn=new k,Da=new fi,Zs=new k,Js=new k,$s=new k,Xi=new k,qi=new k,us=new k,Nr=new k,Na=new k,Ua=new k,ds=new k,Pm=[1,0,0,0,1,0,0,0,1];function Il(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ds.fromArray(e,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=n.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rt=new k,Fa=new Ye,Lm=0;class oi extends Pi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fa.fromBufferAttribute(this,t),Fa.applyMatrix3(e),this.setXY(t,Fa.x,Fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):of(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):lf(e,this.array)}}class ur extends oi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class wo extends oi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class at extends oi{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Dm=new fi,Ur=new k,Pl=new k;class Zn{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Dm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Ur,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add(Pl)),this.expandByPoint(Ur.copy(e.center).sub(Pl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Nm=0,Rn=new Xe,Ll=new Pt,Ks=new k,vn=new fi,Fr=new fi,ii=new k,Oa=new k,Ba=new k;class wt extends Pi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((im(e))?wo:ur)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Ll.lookAt(e),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new at(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new fi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(vn.setFromBufferAttribute(s),this.morphTargetsRelative)Oa.addVectors(this.boundingBox.min,vn.min),Ba.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Oa),this.boundingBox.expandByPoint(Ba);else this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Zn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Fr.setFromBufferAttribute(a),this.morphTargetsRelative)Oa.addVectors(vn.min,Fr.min),Ba.addVectors(vn.max,Fr.max),vn.expandByPoint(Oa),vn.expandByPoint(Ba);else vn.expandByPoint(Fr.min),vn.expandByPoint(Fr.max)}vn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ii.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ii));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(ii.fromBufferAttribute(a,l),o)Ks.fromBufferAttribute(e,l),ii.add(Ks);i=Math.max(i,n.distanceToSquared(ii))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new k,o[y]=new k;let c=new k,h=new k,d=new k,u=new Ye,_=new Ye,p=new Ye,x=new k,f=new k;function m(y,M,I){l[y]=l[M]=l[I]=1,c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,I),u.fromBufferAttribute(s,y),_.fromBufferAttribute(s,M),p.fromBufferAttribute(s,I),h.sub(c),d.sub(c),_.sub(u),p.sub(u);let R=1/(_.x*p.y-p.x*_.y);if(!isFinite(R))return;x.copy(h).multiplyScalar(p.y).addScaledVector(d,-_.y).multiplyScalar(R),f.copy(d).multiplyScalar(_.x).addScaledVector(h,-p.x).multiplyScalar(R),a[y].add(x),a[M].add(x),a[I].add(x),o[y].add(f),o[M].add(f),o[I].add(f)}let v=this.groups;if(v.length===0)v=[{start:0,count:e.count}];for(let y=0,M=v.length;y<M;++y){let I=v[y],R=I.start,B=I.count;for(let P=R,D=Math.min(e.count,R+B);P<D;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let A=new k,E=new k,w=new k,T=new k;function g(y){w.fromBufferAttribute(i,y),T.copy(w);let M=a[y];if(A.copy(M),A.sub(w.multiplyScalar(w.dot(M))).normalize(),A.lengthSq()===0){if(Math.abs(T.x)<0.9)A.set(1,0,0);else A.set(0,1,0);A.crossVectors(T,A).normalize()}E.crossVectors(T,M);let R=E.dot(o[y])<0?-1:1;r.setXYZW(y,A.x,A.y,A.z,R)}for(let y=0,M=n.count;y<M;++y)if(l[y])g(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new oi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new k,s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k;if(e)for(let d=0,u=e.count;d<u;d+=3){let _=e.getX(d+0),p=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,_),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),a.add(c),o.add(c),l.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,_=0;for(let p=0,x=o.length;p<x;p++){if(a.isInterleavedBufferAttribute)u=o[p]*a.data.stride+a.offset;else u=o[p]*c;for(let f=0;f<c;f++)d[_++]=l[u++]}return new oi(d,c,h)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new wt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Dl=new k,Um=new k,Fm=new Be;class ri{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Dl.subVectors(n,t).cross(Um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Dl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fm.getNormalMatrix(e),i=this.coplanarPoint(Dl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Om=0;class Jn extends Pi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new De().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new ri().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ye().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Ai=new k,Nl=new k,za=new k,ka=new k;class dr{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Nl.copy(e).add(t).multiplyScalar(0.5),za.copy(t).sub(e).normalize(),ka.copy(this.origin).sub(Nl);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(za),a=ka.dot(this.direction),o=-ka.dot(za),l=ka.lengthSq(),c=Math.abs(1-r*r),h,d,u,_;if(c>0)if(h=r*o-a,d=r*a-o,_=s*c,h>=0)if(d>=-_)if(d<=_){let p=1/c;h*=p,d*=p,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-_)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=_)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Nl).addScaledVector(za,d);return u}intersectSphere(e,t){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),i=Ai.dot(Ai)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,o=a.x,l=a.y,c=a.z,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,_=t.x-r.x,p=t.y-r.y,x=t.z-r.z,f=n.x-r.x,m=n.y-r.y,v=n.z-r.z,A=Math.abs(o),E=Math.abs(l),w=Math.abs(c),T,g,y,M,I,R,B,P,D,q,ne,G;if(A>=E&&A>=w)if(y=o,R=h,D=_,G=f,o>=0)T=l,g=c,M=d,I=u,B=p,P=x,q=m,ne=v;else T=c,g=l,M=u,I=d,B=x,P=p,q=v,ne=m;else if(E>=w)if(y=l,R=d,D=p,G=m,l>=0)T=c,g=o,M=u,I=h,B=x,P=_,q=v,ne=f;else T=o,g=c,M=h,I=u,B=_,P=x,q=f,ne=v;else if(y=c,R=u,D=x,G=v,c>=0)T=o,g=l,M=h,I=d,B=_,P=p,q=f,ne=m;else T=l,g=o,M=d,I=h,B=p,P=_,q=m,ne=f;if(y===0)return null;let ie=T/y,V=g/y,Q=1/y,Me=M-ie*R,F=I-V*R,N=B-ie*D,Z=P-V*D,ee=q-ie*G,O=ne-V*G,oe=ee*Z-O*N,ce=Me*O-F*ee,ke=N*F-Z*Me;if(i){if(oe<0||ce<0||ke<0)return null}else if((oe<0||ce<0||ke<0)&&(oe>0||ce>0||ke>0))return null;let qe=oe+ce+ke;if(qe===0)return null;let He=Q*(oe*R+ce*D+ke*G);if(qe>0?He<0:He>0)return null;return this.at(He/qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt extends Jn{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Nu=new Xe,fs=new dr,Ga=new Zn,Uu=new k,Ha=new k,Wa=new k,Va=new k,Fu=new k,Ou=new k,Bu=new k,Xa=new Ye,qa=new Ye,Ya=new Ye,Ul=new rt,Za=new rt,zu=new k,Ja=new k;class pt extends Pt{constructor(e=new wt,t=new qt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Za.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(Ul.fromBufferAttribute(r[l],t),a)Za.addScaledVector(Ul,h);else Za.addScaledVector(Ul.sub(n),h)}n.add(Za)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),fs.copy(e.ray).recast(e.near),Ga.containsPoint(fs.origin)===!1){if(fs.intersectSphere(Ga,Uu)===null)return;if(fs.origin.distanceToSquared(Uu)>(e.far-e.near)**2)return}if(Nu.copy(s).invert(),fs.copy(e.ray).applyMatrix4(Nu),n.boundingBox!==null){if(fs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,fs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,p=d.length;_<p;_++){let x=d[_],f=r[x.materialIndex],m=Math.max(x.start,u.start),v=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let A=m,E=v;A<E;A+=3){let w=a.getX(A),T=a.getX(A+1),g=a.getX(A+2);if(i=$a(this,f,e,n,l,c,h,w,T,g),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let _=Math.max(0,u.start),p=Math.min(a.count,u.start+u.count);for(let x=_,f=p;x<f;x+=3){let m=a.getX(x),v=a.getX(x+1),A=a.getX(x+2);if(i=$a(this,r,e,n,l,c,h,m,v,A),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let _=0,p=d.length;_<p;_++){let x=d[_],f=r[x.materialIndex],m=Math.max(x.start,u.start),v=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let A=m,E=v;A<E;A+=3){let w=A,T=A+1,g=A+2;if(i=$a(this,f,e,n,l,c,h,w,T,g),i)i.faceIndex=Math.floor(A/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let _=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let x=_,f=p;x<f;x+=3){let m=x,v=x+1,A=x+2;if(i=$a(this,r,e,n,l,c,h,m,v,A),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function Bm(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Ja.copy(o),Ja.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ja);if(c<n.near||c>n.far)return null;return{distance:c,point:Ja.clone(),object:e}}function $a(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Ha),e.getVertexAttribute("position",l,Wa),e.getVertexAttribute("position",c,Va);let h=Bm(e,t,n,i,Ha,Wa,Va,zu);if(h){let d=new k;if(Ei.getBarycoord(zu,Ha,Wa,Va,d),s)e.getVertexAttribute("uv",o,Xa),e.getVertexAttribute("uv",l,qa),e.getVertexAttribute("uv",c,Ya),h.uv=new Ye().addScaledVector(Xa,d.x).addScaledVector(qa,d.y).addScaledVector(Ya,d.z);if(r)e.getVertexAttribute("uv1",o,Xa),e.getVertexAttribute("uv1",l,qa),e.getVertexAttribute("uv1",c,Ya),h.uv1=new Ye().addScaledVector(Xa,d.x).addScaledVector(qa,d.y).addScaledVector(Ya,d.z);if(a){if(e.getVertexAttribute("normal",o,Fu),e.getVertexAttribute("normal",l,Ou),e.getVertexAttribute("normal",c,Bu),h.normal=new k().addScaledVector(Fu,d.x).addScaledVector(Ou,d.y).addScaledVector(Bu,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new k,materialIndex:0};Ei.getNormal(Ha,Wa,Va,u.normal),h.face=u,h.barycoord=d}return h}var Or=new rt,ku=new rt,Gu=new rt,Hu=new rt,Br=new rt,Ka=new k,Fl=new Zn,Wu=new Xe,Ol=new dr;class To extends pt{constructor(e,t){super(e,t);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new fi;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ka),this.boundingBox.expandByPoint(Ka)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new Zn;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ka),this.boundingSphere.expandByPoint(Ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Fl.copy(this.boundingSphere),Fl.applyMatrix4(i),e.ray.intersectsSphere(Fl)===!1)return;if(Wu.copy(i).invert(),Ol.copy(e.ray).applyMatrix4(Wu),this.boundingBox!==null){if(Ol.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,Ol)}getVertexAttribute(e,t,n){if(super.getVertexAttribute(e,t,n),e==="position")this.applyBoneTransform(t,n);else if(e==="normal"||e==="tangent")Br.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Br),n.x=Br.x,n.y=Br.y,n.z=Br.z;return n}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(ku.fromBufferAttribute(i.attributes.skinIndex,e),Gu.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)Or.copy(t),t.set(0,0,0,0);else Or.set(t.x,t.y,t.z,1),t.set(0,0,0);Or.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Gu.getComponent(s);if(r!==0){let a=ku.getComponent(s);Hu.copy(Or).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Hu,r)}}if(t.isVector4)t.w=Or.w;return t.applyMatrix4(this.bindMatrixInverse)}}class fr extends Pt{constructor(){super();this.isBone=!0,this.type="Bone"}}class ws extends Bt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Vu=new Xe,zm=new Xe;class jr{constructor(e=[],t=[]){this.uuid=bs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:zm;Vu.multiplyMatrices(a,t[s]),Vu.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new jr(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ws(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)Pe("Skeleton: No bone found with UUID:",s),r=new fr;this.bones.push(r),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}}class co extends oi{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var js=new Xe,Xu=new Xe,ja=[],qu=new fi,km=new Xe,zr=new pt,kr=new Zn;class pi extends pt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new co(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,km)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new fi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),qu.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Zn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),kr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,js),Xu.multiplyMatrices(n,js),zr.matrixWorld=Xu,zr.raycast(e,ja);for(let r=0,a=ja.length;r<a;r++){let o=ja[r];o.instanceId=s,o.object=this,t.push(o)}ja.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new co(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ws(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ps=new Zn,Gm=new Ye(0.5,0.5),Qa=new k;class ms{constructor(e=new ri,t=new ri,n=new ri,i=new ri,s=new ri,r=new ri){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],_=s[8],p=s[9],x=s[10],f=s[11],m=s[12],v=s[13],A=s[14],E=s[15];if(i[0].setComponents(l-r,u-c,f-_,E-m).normalize(),i[1].setComponents(l+r,u+c,f+_,E+m).normalize(),i[2].setComponents(l+a,u+h,f+p,E+v).normalize(),i[3].setComponents(l-a,u-h,f-p,E-v).normalize(),n)i[4].setComponents(o,d,x,A).normalize(),i[5].setComponents(l-o,u-d,f-x,E-A).normalize();else if(i[4].setComponents(l-o,u-d,f-x,E-A).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+x,E+A).normalize();else if(t===2001)i[5].setComponents(o,d,x,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Gm.distanceTo(e.center);return ps.radius=0.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Qa.x=i.normal.x>0?e.max.x:e.min.x,Qa.y=i.normal.y>0?e.max.y:e.min.y,Qa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Yu=new Xe;class Ao{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Yu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new ms;n[i].setFromProjectionMatrix(Yu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new ms;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Ao().copy(this)}}class Qr extends Jn{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var ho=new k,uo=new k,Zu=new Xe,Gr=new dr,eo=new Zn,Bl=new k,Ju=new k;class jc extends Pt{constructor(e=new wt,t=new Qr){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)ho.fromBufferAttribute(t,i-1),uo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ho.distanceTo(uo);e.setAttribute("lineDistance",new at(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=s,e.ray.intersectsSphere(eo)===!1)return;Zu.copy(i).invert(),Gr.copy(e.ray).applyMatrix4(Zu);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,r.start),_=Math.min(c.count,r.start+r.count);for(let p=u,x=_-1;p<x;p+=l){let f=c.getX(p),m=c.getX(p+1),v=to(this,e,Gr,o,f,m,p);if(v)t.push(v)}if(this.isLineLoop){let p=c.getX(_-1),x=c.getX(u),f=to(this,e,Gr,o,p,x,_-1);if(f)t.push(f)}}else{let u=Math.max(0,r.start),_=Math.min(d.count,r.start+r.count);for(let p=u,x=_-1;p<x;p+=l){let f=to(this,e,Gr,o,p,p+1,p);if(f)t.push(f)}if(this.isLineLoop){let p=to(this,e,Gr,o,_-1,u,_-1);if(p)t.push(p)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function to(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(ho.fromBufferAttribute(o,s),uo.fromBufferAttribute(o,r),n.distanceSqToSegment(ho,uo,Bl,Ju)>i)return;Bl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Bl);if(c<t.near||c>t.far)return;return{distance:c,point:Ju.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var $u=new k,Ku=new k;class Eo extends jc{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)$u.fromBufferAttribute(t,i),Ku.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$u.distanceTo(Ku);e.setAttribute("lineDistance",new at(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ts extends Jn{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var ju=new Xe,kl=new dr,no=new Zn,io=new k;class pr extends Pt{constructor(e=new wt,t=new Ts){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(no.copy(n.boundingSphere),no.applyMatrix4(i),no.radius+=s,e.ray.intersectsSphere(no)===!1)return;ju.copy(i).invert(),kl.copy(e.ray).applyMatrix4(ju);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let _=d,p=u;_<p;_++){let x=l.getX(_);io.fromBufferAttribute(h,x),Qu(io,x,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let _=d,p=u;_<p;_++)io.fromBufferAttribute(h,_),Qu(io,_,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Qu(e,t,n,i,s,r,a){let o=kl.distanceSqToPoint(e);if(o<n){let l=new k;kl.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ro extends Bt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Di extends Bt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ji extends Bt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Co extends ji{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Io extends Bt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class dn extends wt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,i,r,2),_("x","z","y",1,-1,e,n,-t,i,r,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(h,2));function _(p,x,f,m,v,A,E,w,T,g,y){let M=A/T,I=E/g,R=A/2,B=E/2,P=w/2,D=T+1,q=g+1,ne=0,G=0,ie=new k;for(let V=0;V<q;V++){let Q=V*I-B;for(let Me=0;Me<D;Me++){let F=Me*M-R;ie[p]=F*m,ie[x]=Q*v,ie[f]=P,l.push(ie.x,ie.y,ie.z),ie[p]=0,ie[x]=0,ie[f]=w>0?1:-1,c.push(ie.x,ie.y,ie.z),h.push(Me/T),h.push(1-V/g),ne+=1}}for(let V=0;V<g;V++)for(let Q=0;Q<T;Q++){let Me=d+Q+D*V,F=d+Q+D*(V+1),N=d+(Q+1)+D*(V+1),Z=d+(Q+1)+D*V;o.push(Me,F,Z),o.push(F,N,Z),G+=6}a.addGroup(u,G,y),u+=G,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ea extends wt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new k,c=new Ye;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ea(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Qi extends wt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],_=0,p=[],x=n/2,f=0;if(m(),r===!1){if(e>0)v(!0);if(t>0)v(!1)}this.setIndex(c),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(u,2));function m(){let A=new k,E=new k,w=0,T=(t-e)/n;for(let g=0;g<=s;g++){let y=[],M=g/s,I=M*(t-e)+e;for(let R=0;R<=i;R++){let B=R/i,P=B*o+a,D=Math.sin(P),q=Math.cos(P);E.x=I*D,E.y=-M*n+x,E.z=I*q,h.push(E.x,E.y,E.z),A.set(D,T,q).normalize(),d.push(A.x,A.y,A.z),u.push(B,1-M),y.push(_++)}p.push(y)}for(let g=0;g<i;g++)for(let y=0;y<s;y++){let M=p[y][g],I=p[y+1][g],R=p[y+1][g+1],B=p[y][g+1];if(e>0||y!==0)c.push(M,I,B),w+=3;if(t>0||y!==s-1)c.push(I,R,B),w+=3}l.addGroup(f,w,0),f+=w}function v(A){let E=_,w=new Ye,T=new k,g=0,y=A===!0?e:t,M=A===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,x*M,0),d.push(0,M,0),u.push(0.5,0.5),_++;let I=_;for(let R=0;R<=i;R++){let P=R/i*o+a,D=Math.cos(P),q=Math.sin(P);T.x=y*q,T.y=x*M,T.z=y*D,h.push(T.x,T.y,T.z),d.push(0,M,0),w.x=D*0.5+0.5,w.y=q*0.5*M+0.5,u.push(w.x,w.y),_++}for(let R=0;R<i;R++){let B=E+R,P=I+R;if(A===!0)c.push(P,P+1,B);else c.push(P+1,P,B);g+=3}l.addGroup(f,g,A===!0?1:2),f+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ta extends Qi{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new ta(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sn extends wt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],_=[],p=[],x=[];for(let f=0;f<c;f++){let m=f*d-r;for(let v=0;v<l;v++){let A=v*h-s;_.push(A,-m,0),p.push(0,0,1),x.push(v/a),x.push(1-f/o)}}for(let f=0;f<o;f++)for(let m=0;m<a;m++){let v=m+l*f,A=m+l*(f+1),E=m+1+l*(f+1),w=m+1+l*f;u.push(v,A,w),u.push(A,E,w)}this.setIndex(u),this.setAttribute("position",new at(_,3)),this.setAttribute("normal",new at(p,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ni extends wt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new k,d=new k,u=[],_=[],p=[],x=[];for(let f=0;f<=n;f++){let m=[],v=f/n,A=r+v*a,E=e*Math.cos(A),w=Math.sqrt(e*e-E*E),T=0;if(f===0&&r===0)T=0.5/t;else if(f===n&&o===Math.PI)T=-0.5/t;for(let g=0;g<=t;g++){let y=g/t,M=i+y*s;h.x=-w*Math.cos(M),h.y=E,h.z=w*Math.sin(M),_.push(h.x,h.y,h.z),d.copy(h).normalize(),p.push(d.x,d.y,d.z),x.push(y+T,1-v),m.push(l++)}c.push(m)}for(let f=0;f<n;f++)for(let m=0;m<t;m++){let v=c[f][m+1],A=c[f][m],E=c[f+1][m],w=c[f+1][m+1];if(f!==0||r>0)u.push(v,A,w);if(f!==n-1||o<Math.PI)u.push(A,E,w)}this.setIndex(u),this.setAttribute("position",new at(_,3)),this.setAttribute("normal",new at(p,3)),this.setAttribute("uv",new at(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Po extends Jn{constructor(e){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new De(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function As(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(ed(s))if(s.isRenderTargetTexture)Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(ed(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function tn(e){let t={};for(let n=0;n<e.length;n++){let i=As(e[n]);for(let s in i)t[s]=i[s]}return t}function ed(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Hm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Qc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return tt.workingColorSpace}var hf={clone:As,merge:tn},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bn extends Jn{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class eh extends bn{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $n extends Jn{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mr extends Jn{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class th extends Jn{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nh extends Jn{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Qs(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function so(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Es{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ih extends Es{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-t)/(i-t),p=_*_,x=p*_,f=-d*x+2*d*p-d*_,m=(1+d)*x+(-1.5-2*d)*p+(-0.5+d)*_+1,v=(-1-u)*x+(1.5+u)*p+0.5*_,A=u*x-u*p;for(let E=0;E!==a;++E)s[E]=f*r[c+E]+m*r[l+E]+v*r[o+E]+A*r[h+E];return s}}class sh extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class rh extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class ah extends Es{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let _=(n-t)/(i-t),p=1-_;for(let x=0;x!==a;++x)s[x]=r[l+x]*p+r[o+x]*_;return s}let d=a*2,u=e-1;for(let _=0;_!==a;++_){let p=r[l+_],x=r[o+_],f=u*d+_*2,m=h[f],v=h[f+1],A=e*d+_*2,E=c[A],w=c[A+1],T=qm(n,t,m,E,i);s[_]=uf(T,p,v,w,x)}return s}}function uf(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Xm(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function qm(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=uf(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=Xm(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Pn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qs(t,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qs(e.times,Array),values:Qs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(so(e.settings))n.settings={inTangents:Qs(e.settings.inTangents,Array),outTangents:Qs(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ah(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(so(this.settings))td(this.settings.inTangents,e),td(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(so(this.settings))nd(this.settings.inTangents,e),nd(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ne("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ne("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Ne("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Ne("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(rm(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let _=0;_!==n;++_){let p=t[h+_];if(p!==t[d+_]||p!==t[u+_]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,so(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function td(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function nd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=2301;class Rs extends Pn{constructor(e,t,n){super(e,t,n)}}Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=2300;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class oh extends Pn{constructor(e,t,n,i){super(e,t,n,i)}}oh.prototype.ValueTypeName="color";class lh extends Pn{constructor(e,t,n,i){super(e,t,n,i)}}lh.prototype.ValueTypeName="number";class ch extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Li.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Lo extends Pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}}Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;class Cs extends Pn{constructor(e,t,n){super(e,t,n)}}Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=2300;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class hh extends Pn{constructor(e,t,n,i){super(e,t,n,i)}}hh.prototype.ValueTypeName="vector";var lo={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(id(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(id(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function id(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class uh{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],_=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var df=new uh;class na{constructor(e){if(this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}na.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=new WeakMap;class dh extends na{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=lo.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=er.get(r);if(h===void 0)h=[],er.set(r,h);h.push({onLoad:t,onError:i})}return r}let a=sr("img");function o(){if(c(),t)t(this);let h=er.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];if(u.onLoad)u.onLoad(this)}er.delete(this),s.manager.itemEnd(e)}function l(h){if(c(),i)i(h);lo.remove(`image:${e}`);let d=er.get(this)||[];for(let u=0;u<d.length;u++){let _=d[u];if(_.onError)_.onError(h)}er.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return lo.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class ia extends na{constructor(e){super(e)}load(e,t,n,i){let s=new Bt,r=new dh(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class sa extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class es extends sa{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var zl=new Xe,sd=new k,rd=new k;class Do{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(sd),rd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ro=new k,ao=new Li,si=new k;class No extends Pt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ro,ao,si),si.x===1&&si.y===1&&si.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ro,ao,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(ro,ao,si),si.x===1&&si.y===1&&si.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ro,ao,si.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Yi=new k,ad=new Ye,od=new Ye;class It extends No{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Hr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,ad,od),t.subVectors(od,ad)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ff extends Do{constructor(){super(new It(90,1,0.5,500));this.isPointLightShadow=!0}}class gr extends sa{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ff}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Uo extends No{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class pf extends Do{constructor(){super(new Uo(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class mi extends sa{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var tr=-90,nr=1;class ra extends Pt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new It(tr,nr,e,t);i.layers=this.layers,this.add(i);let s=new It(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new It(tr,nr,e,t);r.layers=this.layers,this.add(r);let a=new It(tr,nr,e,t);a.layers=this.layers,this.add(a);let o=new It(tr,nr,e,t);o.layers=this.layers,this.add(o);let l=new It(tr,nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=p,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class fh extends It{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var ph="\\[\\]\\.:\\/",Ym=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Zm="[^"+ph.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",mh),$m=/(WCOD+)?/.source.replace("WCOD",Zm),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Qm=new RegExp("^"+Jm+$m+Km+jm+"$"),e0=["material","materials","bones","map"],oo=["__proto__","constructor","prototype"];class mf{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class lt{constructor(e,t,n){this.path=t,this.parsedPath=n||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new lt(e,t,n);else return new lt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){let t=Qm.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(e0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(!e)e=lt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(oo.includes(n)||oo.includes(t.objectIndex)||oo.includes(i)||oo.includes(s)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=mf;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iv=new Float32Array(1);class gf{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function gh(e,t,n,i){let s=t0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function t0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Pe("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Bf(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function n0(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,_=e.createBuffer();e.bindBuffer(c,_),e.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let _=0;for(let p=1;p<u.length;p++){let x=u[_],f=u[p];if(f.start<=x.start+x.count+1)x.count=Math.max(x.count,f.start+f.count-x.start);else++_,u[_]=f}u.length=_+1;for(let p=0,x=u.length;p<x;p++){let f=u[p];e.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ANISOTROPY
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,eg=`uniform sampler2D dfgLUT;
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
}`,tg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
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
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform float backgroundBlurriness;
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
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
}`,c_=`#if DEPTH_PACKING == 3200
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
}`,h_=`#define DISTANCE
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
}`,u_=`#define DISTANCE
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,x_=`#define LAMBERT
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
}`,y_=`#define LAMBERT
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
}`,v_=`#define MATCAP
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
}`,M_=`#define MATCAP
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
}`,S_=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,w_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,A_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,R_=`#define TOON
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
}`,C_=`#define TOON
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
}`,I_=`uniform float size;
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,D_=`uniform vec3 color;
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
}`,N_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:a0,alphatest_fragment:o0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:_0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:M0,color_fragment:S0,color_pars_fragment:b0,color_pars_vertex:w0,color_vertex:T0,common:A0,defaultnormal_vertex:E0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:I0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:N0,envmap_common_pars_fragment:U0,envmap_pars_fragment:F0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Z0,envmap_vertex:B0,fog_vertex:z0,fog_pars_vertex:k0,fog_fragment:G0,fog_pars_fragment:H0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:V0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:J0,lights_toon_pars_fragment:$0,lights_phong_fragment:K0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:eg,lights_fragment_begin:tg,lights_fragment_maps:ng,lights_fragment_end:ig,lightprobes_pars_fragment:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:lg,map_fragment:cg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:dg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:_g,morphtarget_pars_vertex:xg,morphtarget_vertex:yg,normal_fragment_begin:vg,normal_fragment_maps:Mg,normal_pars_fragment:Sg,normal_pars_vertex:bg,normal_vertex:wg,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Ig,packing:Pg,premultiplied_alpha_fragment:Lg,project_vertex:Dg,dithering_fragment:Ng,dithering_pars_fragment:Ug,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:zg,shadowmap_vertex:kg,shadowmask_pars_fragment:Gg,skinbase_vertex:Hg,skinning_pars_vertex:Wg,skinning_vertex:Vg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:Zg,tonemapping_pars_fragment:Jg,transmission_fragment:$g,transmission_pars_fragment:Kg,uv_pars_fragment:jg,uv_pars_vertex:Qg,uv_vertex:e_,worldpos_vertex:t_,background_vert:n_,background_frag:i_,backgroundCube_vert:s_,backgroundCube_frag:r_,cube_vert:a_,cube_frag:o_,depth_vert:l_,depth_frag:c_,distance_vert:h_,distance_frag:u_,equirect_vert:d_,equirect_frag:f_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:__,meshlambert_vert:x_,meshlambert_frag:y_,meshmatcap_vert:v_,meshmatcap_frag:M_,meshnormal_vert:S_,meshnormal_frag:b_,meshphong_vert:w_,meshphong_frag:T_,meshphysical_vert:A_,meshphysical_frag:E_,meshtoon_vert:R_,meshtoon_frag:C_,points_vert:I_,points_frag:P_,shadow_vert:L_,shadow_frag:D_,sprite_vert:N_,sprite_frag:U_};class ko extends In{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ro(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dn(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:_s});s.uniforms.tEquirect.value=t;let r=new pt(i,s),a=t.minFilter;if(t.minFilter===hr)t.minFilter=un;return new ra(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class vh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ra(1,10,null),this._boxMesh=new pt(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===xs||e.mapping===Zi){if(this._cubemapMaterial===null)this._cubemapMaterial=xf(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=_f(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xf(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=_f(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Bo(e,t,n){return new ko(e,{minFilter:hr,generateMipmaps:t,type:di,colorSpace:Bc,depthBuffer:n})}function _r(e,t,n){return new bn({name:e,uniforms:t,vertexShader:Ze.cube_vert,fragmentShader:n,side:en,blending:_s,depthTest:!1,depthWrite:!1})}function _f(e){return _r(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xf(e){return _r(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var F_=256,yf=256,O_=512;class zf{constructor(e){this._cubeMapGenerator=new vh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Zr(6/s),16),F_),a=Math.min(2*r,yf),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Bo(r,!1,!1),n.texture.minFilter=un;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=B_();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===xs||e.mapping===Zi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Zr(i),yf),O_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Bo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function B_(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ve={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ye(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},_i={basic:{uniforms:tn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:tn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:tn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:tn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:tn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new De(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:tn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:tn([ve.points,ve.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:tn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:tn([ve.common,ve.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:tn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:tn([ve.sprite,ve.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:tn([ve.common,ve.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:tn([ve.lights,ve.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};_i.physical={uniforms:tn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Fo={r:0,b:0,g:0},z_=new Xe,kf=new Be;kf.set(-1,0,0,0,1,0,0,0,1);function k_(e,t,n,i,s,r){let a=new De(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,_=new WeakMap,p=null;function x(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let g=T.mapping;if((g===xs||g===Zi||g===Xr||g===qr)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=f(w);else T=t.get(T)}return T}function f(w){let T=w.background,g=_.get(w);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},_.set(w,g);let y=w.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==y){let M=T.image;if(!(M&&(T.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;if(p===null)p=new zf(e);if(g.renderTarget=p.fromTexture(T,y,g.renderTarget),g.texture!==T){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);T.addEventListener("dispose",g.onTextureDispose),g.texture=T}g.version=T.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function m(w){let T=!1,g=x(w);if(g===null)A(a,o);else if(g&&g.isColor)A(g,1),T=!0;let y=e.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function v(w,T){let g=x(T);if(g&&g.isCubeTexture){if(c===void 0)c=new pt(new dn(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:As(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,M,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(kf);if(c.material.toneMapped=tt.getTransfer(g.colorSpace)!==ft,h!==g||d!==g.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new pt(new Sn(2,2),new bn({name:"BackgroundMaterial",uniforms:As(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=tt.getTransfer(g.colorSpace)!==ft,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||d!==g.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)}}function A(w,T){w.getRGB(Fo,Qc(e)),n.buffers.color.setClear(Fo.r,Fo.g,Fo.b,T,r)}function E(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(_=new WeakMap,p!==null)p.dispose(),p=null}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,A(a,o)},render:m,addToRenderList:v,dispose:E}}function G_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(R,B,P,D,q){let ne=!1,G=d(R,D,P,B);if(r!==G)r=G,c(r.object);if(ne=_(R,D,P,q),ne)p(R,D,P,q);if(q!==null)t.update(q,e.ELEMENT_ARRAY_BUFFER);if(ne||a){if(a=!1,E(R,B,P,D),q!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer)}}function l(){return e.createVertexArray()}function c(R){return e.bindVertexArray(R)}function h(R){return e.deleteVertexArray(R)}function d(R,B,P,D){let q=D.wireframe===!0,ne=i[B.id];if(ne===void 0)ne={},i[B.id]=ne;let G=R.isInstancedMesh===!0?R.id:0,ie=ne[G];if(ie===void 0)ie={},ne[G]=ie;let V=ie[P.id];if(V===void 0)V={},ie[P.id]=V;let Q=V[q];if(Q===void 0)Q=u(l()),V[q]=Q;return Q}function u(R){let B=[],P=[],D=[];for(let q=0;q<n;q++)B[q]=0,P[q]=0,D[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:P,attributeDivisors:D,object:R,attributes:{},index:null}}function _(R,B,P,D){let q=r.attributes,ne=B.attributes,G=0,ie=P.getAttributes();for(let V in ie)if(ie[V].location>=0){let Me=q[V],F=ne[V];if(F===void 0){if(V==="instanceMatrix"&&R.instanceMatrix)F=R.instanceMatrix;if(V==="instanceColor"&&R.instanceColor)F=R.instanceColor}if(Me===void 0)return!0;if(Me.attribute!==F)return!0;if(F&&Me.data!==F.data)return!0;G++}if(r.attributesNum!==G)return!0;if(r.index!==D)return!0;return!1}function p(R,B,P,D){let q={},ne=B.attributes,G=0,ie=P.getAttributes();for(let V in ie)if(ie[V].location>=0){let Me=ne[V];if(Me===void 0){if(V==="instanceMatrix"&&R.instanceMatrix)Me=R.instanceMatrix;if(V==="instanceColor"&&R.instanceColor)Me=R.instanceColor}let F={};if(F.attribute=Me,Me&&Me.data)F.data=Me.data;q[V]=F,G++}r.attributes=q,r.attributesNum=G,r.index=D}function x(){let R=r.newAttributes;for(let B=0,P=R.length;B<P;B++)R[B]=0}function f(R){m(R,0)}function m(R,B){let{newAttributes:P,enabledAttributes:D,attributeDivisors:q}=r;if(P[R]=1,D[R]===0)e.enableVertexAttribArray(R),D[R]=1;if(q[R]!==B)e.vertexAttribDivisor(R,B),q[R]=B}function v(){let{newAttributes:R,enabledAttributes:B}=r;for(let P=0,D=B.length;P<D;P++)if(B[P]!==R[P])e.disableVertexAttribArray(P),B[P]=0}function A(R,B,P,D,q,ne,G){if(G===!0)e.vertexAttribIPointer(R,B,P,q,ne);else e.vertexAttribPointer(R,B,P,D,q,ne)}function E(R,B,P,D){x();let q=D.attributes,ne=P.getAttributes(),G=B.defaultAttributeValues;for(let ie in ne){let V=ne[ie];if(V.location>=0){let Q=q[ie];if(Q===void 0){if(ie==="instanceMatrix"&&R.instanceMatrix)Q=R.instanceMatrix;if(ie==="instanceColor"&&R.instanceColor)Q=R.instanceColor}if(Q!==void 0){let{normalized:Me,itemSize:F}=Q,N=t.get(Q);if(N===void 0)continue;let{buffer:Z,type:ee,bytesPerElement:O}=N,oe=ee===e.INT||ee===e.UNSIGNED_INT||Q.gpuType===tc;if(Q.isInterleavedBufferAttribute){let ce=Q.data,ke=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,qe=Q.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let He=0;He<V.locationSize;He++)m(V.location+He,ce.meshPerAttribute);if(R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=ce.meshPerAttribute*ce.count}else for(let He=0;He<V.locationSize;He++)f(V.location+He);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let He=0;He<V.locationSize;He++)A(V.location+He,F/V.locationSize,ee,Me,ke*O,(qe+F/V.locationSize*He)*O,oe)}else{if(Q.isInstancedBufferAttribute){for(let ce=0;ce<V.locationSize;ce++)m(V.location+ce,Q.meshPerAttribute);if(R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=Q.meshPerAttribute*Q.count}else for(let ce=0;ce<V.locationSize;ce++)f(V.location+ce);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let ce=0;ce<V.locationSize;ce++)A(V.location+ce,F/V.locationSize,ee,Me,F*O,F/V.locationSize*ce*O,oe)}}else if(G!==void 0){let Me=G[ie];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(V.location,Me);break;case 3:e.vertexAttrib3fv(V.location,Me);break;case 4:e.vertexAttrib4fv(V.location,Me);break;default:e.vertexAttrib1fv(V.location,Me)}}}}v()}function w(){M();for(let R in i){let B=i[R];for(let P in B){let D=B[P];for(let q in D){let ne=D[q];for(let G in ne)h(ne[G].object),delete ne[G];delete D[q]}}delete i[R]}}function T(R){if(i[R.id]===void 0)return;let B=i[R.id];for(let P in B){let D=B[P];for(let q in D){let ne=D[q];for(let G in ne)h(ne[G].object),delete ne[G];delete D[q]}}delete i[R.id]}function g(R){for(let B in i){let P=i[B];for(let D in P){let q=P[D];if(q[R.id]===void 0)continue;let ne=q[R.id];for(let G in ne)h(ne[G].object),delete ne[G];delete q[R.id]}}}function y(R){for(let B in i){let P=i[B],D=R.isInstancedMesh===!0?R.id:0,q=P[D];if(q===void 0)continue;for(let ne in q){let G=q[ne];for(let ie in G)h(G[ie].object),delete G[ie];delete q[ne]}if(delete P[D],Object.keys(P).length===0)delete i[B]}}function M(){if(I(),a=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:f,disableUnusedAttributes:v}}function H_(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let _=0;_<h;_++)u+=c[_];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function W_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==Ci&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let y=g===di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==Yn&&g!==ui&&!y&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:v,maxVaryings:A,maxFragmentUniforms:E,maxSamples:w,samples:T}}function V_(e){let t=this,n=null,i=0,s=!1,r=!1,a=new ri,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let _=d.length!==0||u||i!==0||s;return s=u,i=d.length,_},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,_){let{clippingPlanes:p,clipIntersection:x,clipShadows:f}=d,m=e.get(d);if(!s||p===null||p.length===0||r&&!f)if(r)h(null);else c();else{let v=r?0:i,A=v*4,E=m.clippingState||null;l.value=E,E=h(p,u,A,_);for(let w=0;w!==A;++w)E[w]=n[w];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,_,p){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,p!==!0||f===null){let m=_+x*4,v=u.matrixWorldInverse;if(o.getNormalMatrix(v),f===null||f.length<m)f=new Float32Array(m);for(let A=0,E=_;A!==x;++A,E+=4)a.copy(d[A]).applyMatrix4(v,o),a.normal.toArray(f,E),f[E+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var vf=256,X_=3,q_=20,Gf=256,Hf=16,Y_=3,Z_=new k,J_=new De;class zo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Z_}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:_}=o,p=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,p===null)e.background=o.getClearColor(J_);let x=new ra(n,i,c);if(x.position.copy(a),x.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=_,e.background=p,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vf,Zr(e))}_fromTexture(e,t){if(e.mapping===xs||e.mapping===Zi)this._setSize(e.image.length===0?vf:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bo(e,!1,!1),n=Math.log2(e)-X_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Bo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=$_(),this._integrationMaterial=K_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Hf);for(let r=0;r<=n;r++){let a=zo.lodToRoughness(r,n);if(r>n-Y_)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Gf*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=j_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function $_(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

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
	`)}function K_(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hf}},`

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
	`)}function j_(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q_}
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
	`)}function Q_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,_=!1){if(u===null||u===void 0)return null;if(_)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let _=u.mapping;if(_===Xr||_===qr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new ko(p.height);return x.fromEquirectangularTexture(e,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let _=u.mapping,p=_===Xr||_===qr,x=_===xs||_===Zi;if(p||x){let f=n.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new zo(e);return f=p?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,n.set(u,f),f.texture}else if(f!==void 0)return f.texture;else{let v=u.image;if(p&&v&&v.height>0||x&&v&&l(v)){if(i===null)i=new zo(e);return f=p?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,n.set(u,f),u.addEventListener("dispose",h),f.texture}else return null}}}return u}function o(u,_){if(_===Xr)u.mapping=xs;else if(_===qr)u.mapping=Zi;return u}function l(u){let _=0,p=6;for(let x=0;x<p;x++)if(u[x]!==void 0)_++;return _===p}function c(u){let _=u.target;_.removeEventListener("dispose",c);let p=t.get(_);if(p!==void 0)t.delete(_),p.dispose()}function h(u){let _=u.target;_.removeEventListener("dispose",h);let p=n.get(_);if(p!==void 0)n.delete(_),p.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function ex(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ai("WebGLRenderer: "+i+" extension not supported.");return s}}}function tx(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((p)=>delete s[p]);function o(p){l(p.target)}function l(p){if(p.index!==null)t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);if(x)t.remove(x),r.delete(p);if(i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;n.memory.geometries--}function c(p,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function h(p){let x=p.attributes;for(let f in x)t.update(x[f],e.ARRAY_BUFFER)}function d(p){let x=p.index,f=p.attributes.position,m=0;if(f===void 0)return;let v=x!==null?x.count:f.count-1,E=new(f.count>=65535?wo:ur)(Math.ceil(v/3)*6,1),w=E.array;if(x!==null){let g=x.array;m=x.version;for(let y=0,M=0;y<v;y+=3){let I=g[y+0],R=g[y+1],B=g[y+2];w[M++]=I,w[M++]=R,w[M++]=R,w[M++]=B,w[M++]=B,w[M++]=I}}else{m=f.version;for(let g=0,y=0;g<v;g+=3){let M=g+0,I=g+1,R=g+2;w[y++]=M,w[y++]=I,w[y++]=I,w[y++]=R,w[y++]=R,w[y++]=M}}E.version=m;let T=r.get(p);if(T)t.remove(T);r.set(p,E)}function u(p){let x=r.get(p);if(x){let f=p.index;if(f!==null){if(x.version<f.version)d(p)}}else d(p);return r.get(p)}function _(){for(let p in s){let x=s[p].deref();if(x!==void 0)l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:_}}function nx(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,_){if(_===0)return;e.drawElementsInstanced(i,u,r,d*a,_),n.update(u,i,_)}function h(d,u,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,_);let x=0;for(let f=0;f<_;f++)x+=u[f];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ix(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function sx(e,t,n){let i=new WeakMap,s=new rt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let M=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",M)};if(u!==void 0)u.texture.dispose();let _=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],A=0;if(_===!0)A=1;if(p===!0)A=2;if(x===!0)A=3;let E=o.attributes.position.count*A,w=1;if(E>t.maxTextureSize)w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize;let T=new Float32Array(E*w*4*d),g=new So(T,E,w,d);g.type=ui,g.needsUpdate=!0;let y=A*4;for(let I=0;I<d;I++){let R=f[I],B=m[I],P=v[I],D=E*w*4*I;for(let q=0;q<R.count;q++){let ne=q*y;if(_===!0)s.fromBufferAttribute(R,q),T[D+ne+0]=s.x,T[D+ne+1]=s.y,T[D+ne+2]=s.z,T[D+ne+3]=0;if(p===!0)s.fromBufferAttribute(B,q),T[D+ne+4]=s.x,T[D+ne+5]=s.y,T[D+ne+6]=s.z,T[D+ne+7]=0;if(x===!0)s.fromBufferAttribute(P,q),T[D+ne+8]=s.x,T[D+ne+9]=s.y,T[D+ne+10]=s.z,T[D+ne+11]=P.itemSize===4?s.w:1}}u={count:d,texture:g,size:new Ye(E,w)},i.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let p=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function rx(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let _=c.skeleton;if(r.get(_)!==h)_.update(),r.set(_,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var ax={[ql]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[Jl]:"ACES_FILMIC_TONE_MAPPING",[Kl]:"AGX_TONE_MAPPING",[jl]:"NEUTRAL_TONE_MAPPING",[$l]:"CUSTOM_TONE_MAPPING"};function ox(e,t,n,i,s,r){let a=new In(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new wt;h.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new at([0,2,0,0,2,0],2));let d=new eh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new pt(h,d),_=new Uo(-1,1,1,-1,0,1),p=null,x=null,f=!1,m,v=null,A=[],E=!1,w=performance.now();this.setSize=function(T,g){if(a.setSize(T,g),o!==null)o.setSize(T,g);if(l!==null)l.setSize(T,g);for(let y=0;y<A.length;y++){let M=A[y];if(M.setSize)M.setSize(T,g)}},this.setEffects=function(T){A=T,E=A.length>0&&A[0].isRenderPass===!0;let{width:g,height:y}=a;if(A.length>0&&o===null)o=new In(g,y,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new In(g,y,{type:di,depthBuffer:!1,stencilBuffer:!1});let M=s===!0&&A.some((I)=>I.needsDepthTexture===!0);if(M!==(a.depthTexture!==null)){if(M===!0&&c===null){if(c=new ji(g,y),r===!0)c.format=Ii,c.type=ys}a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M}for(let I=0;I<A.length;I++){let R=A[I];if(R.setSize)R.setSize(g,y);if(M&&R.needsDepthTexture===!0&&R.setDepthTexture)R.setDepthTexture(c)}},this.begin=function(T,g){if(f)return!1;if(T.toneMapping===hi&&A.length===0)return!1;if(v=g,g!==null){let{width:y,height:M}=g;if(a.width!==y||a.height!==M)this.setSize(y,M)}if(E===!1)T.setRenderTarget(a);return m=T.toneMapping,T.toneMapping=hi,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=m,f=!0;let g=performance.now(),y=(g-w)/1000;w=g;let M=a,I=o;for(let R=0;R<A.length;R++){let B=A[R];if(B.enabled===!1)continue;if(B.render(T,I,M,y),B.needsSwap!==!1)M=I,I=I===o?l:o}if(p!==T.outputColorSpace||x!==T.toneMapping){if(p=T.outputColorSpace,x=T.toneMapping,d.defines={},tt.getTransfer(p)===ft)d.defines.SRGB_TRANSFER="";let R=ax[x];if(R)d.defines[R]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=M.texture,T.setRenderTarget(v),T.render(u,_),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Wf=new Bt,Vf=new ji(1,1),Xf=new Co(1),qf=new So,Yf=new Kc,Zf=new Ro,Mf=[],Sf=[],bf=new Float32Array(16),wf=new Float32Array(9),Tf=new Float32Array(4);function xr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Mf[s];if(r===void 0)r=new Float32Array(s),Mf[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Lt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Dt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Go(e,t){let n=Sf[t];if(n===void 0)n=new Int32Array(t),Sf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function lx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function cx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Lt(n,t))return;e.uniform2fv(this.addr,t),Dt(n,t)}}function hx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Lt(n,t))return;e.uniform3fv(this.addr,t),Dt(n,t)}}function ux(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Lt(n,t))return;e.uniform4fv(this.addr,t),Dt(n,t)}}function dx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Dt(n,t)}else{if(Lt(n,i))return;Tf.set(i),e.uniformMatrix2fv(this.addr,!1,Tf),Dt(n,i)}}function fx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Dt(n,t)}else{if(Lt(n,i))return;wf.set(i),e.uniformMatrix3fv(this.addr,!1,wf),Dt(n,i)}}function px(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Dt(n,t)}else{if(Lt(n,i))return;bf.set(i),e.uniformMatrix4fv(this.addr,!1,bf),Dt(n,i)}}function mx(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function gx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Lt(n,t))return;e.uniform2iv(this.addr,t),Dt(n,t)}}function _x(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Lt(n,t))return;e.uniform3iv(this.addr,t),Dt(n,t)}}function xx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Lt(n,t))return;e.uniform4iv(this.addr,t),Dt(n,t)}}function yx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function vx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Lt(n,t))return;e.uniform2uiv(this.addr,t),Dt(n,t)}}function Mx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Lt(n,t))return;e.uniform3uiv(this.addr,t),Dt(n,t)}}function Sx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Lt(n,t))return;e.uniform4uiv(this.addr,t),Dt(n,t)}}function Ho(e){if(e.version===0)e.compareFunction=Hc,e.needsUpdate=!0;return e}function bx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ho(Vf);else r=Wf;n.setTexture2D(t||r,s)}function wx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Yf,s)}function Tx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ho(Xf);else r=Zf;n.setTextureCube(t||r,s)}function Ax(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||qf,s)}function Ex(e){switch(e){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return _x;case 35669:case 35673:return xx;case 5125:return yx;case 36294:return vx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}function Rx(e,t){e.uniform1fv(this.addr,t)}function Cx(e,t){let n=xr(t,this.size,2);e.uniform2fv(this.addr,n)}function Ix(e,t){let n=xr(t,this.size,3);e.uniform3fv(this.addr,n)}function Px(e,t){let n=xr(t,this.size,4);e.uniform4fv(this.addr,n)}function Lx(e,t){let n=xr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Dx(e,t){let n=xr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Nx(e,t){let n=xr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ux(e,t){e.uniform1iv(this.addr,t)}function Fx(e,t){e.uniform2iv(this.addr,t)}function Ox(e,t){e.uniform3iv(this.addr,t)}function Bx(e,t){e.uniform4iv(this.addr,t)}function zx(e,t){e.uniform1uiv(this.addr,t)}function kx(e,t){e.uniform2uiv(this.addr,t)}function Gx(e,t){e.uniform3uiv(this.addr,t)}function Hx(e,t){e.uniform4uiv(this.addr,t)}function Wx(e,t,n){let i=this.cache,s=t.length,r=Go(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Dt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Ho(Vf);else a=Wf;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Vx(e,t,n){let i=this.cache,s=t.length,r=Go(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Dt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Yf,r[a])}function Xx(e,t,n){let i=this.cache,s=t.length,r=Go(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Dt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Ho(Xf);else a=Zf;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function qx(e,t,n){let i=this.cache,s=t.length,r=Go(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Dt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||qf,r[a])}function Yx(e){switch(e){case 5126:return Rx;case 35664:return Cx;case 35665:return Ix;case 35666:return Px;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return kx;case 36295:return Gx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}class Jf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ex(t.type)}}class $f{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yx(t.type)}}class Kf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var _h=/(\w+)(\])?(\[|\.)?/g;function Af(e,t){e.seq.push(t),e.map[t.id]=t}function Zx(e,t,n){let i=e.name,s=i.length;_h.lastIndex=0;while(!0){let r=_h.exec(i),a=_h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Af(n,c===void 0?new Jf(o,e,t):new $f(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Kf(o),Af(n,d);n=d}}}class la{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Zx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Ef(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Jx=37297,$x=0;function Kx(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Rf=new Be;function jx(e){tt._getMatrix(Rf,tt.workingColorSpace,e);let t=`mat3( ${Rf.elements.map((n)=>n.toFixed(4))} )`;switch(tt.getTransfer(e)){case zc:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Cf(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Kx(e.getShaderSource(t),o)}else return r}function Qx(e,t){let n=jx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ey={[ql]:"Linear",[Yl]:"Reinhard",[Zl]:"Cineon",[Jl]:"ACESFilmic",[Kl]:"AgX",[jl]:"Neutral",[$l]:"Custom"};function ty(e,t){let n=ey[t];if(n===void 0)return Pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Oo=new k;function ny(){tt.getLuminanceCoefficients(Oo);let e=Oo.x.toFixed(4),t=Oo.y.toFixed(4),n=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function iy(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function sy(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function ry(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function oa(e){return e!==""}function If(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(e){return e.replace(ay,oy)}function oy(e,t){let n=Ze[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yh(n)}var ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(e){return e.replace(ly,cy)}function cy(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var hy={[gs]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function uy(e){return hy[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dy={[Zi]:"ENVMAP_MODE_REFRACTION"};function fy(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return dy[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var py={[zd]:"ENVMAP_BLENDING_MULTIPLY",[kd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};function my(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return py[e.combine]||"ENVMAP_BLENDING_NONE"}function gy(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=uy(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fy(n),d=my(n),u=iy(n),_=sy(r),p=s.createProgram(),x,f,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(oa).join(`
`),x.length>0)x+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(oa).join(`
`),f.length>0)f+=`
`}else x=[Df(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),f=[Df(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hi?"#define TONE_MAPPING":"",n.toneMapping!==hi?Ze.tonemapping_pars_fragment:"",n.toneMapping!==hi?ty("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Qx("linearToOutputTexel",n.outputColorSpace),ny(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(oa).join(`
`);if(a=yh(a),a=If(a,n),a=Pf(a,n),o=yh(o),o=If(o,n),o=Pf(o,n),a=Lf(a),o=Lf(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",n.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let v=m+x+a,A=m+f+o,E=Ef(s,s.VERTEX_SHADER,v),w=Ef(s,s.FRAGMENT_SHADER,A);if(s.attachShader(p,E),s.attachShader(p,w),n.index0AttributeName!==void 0)s.bindAttribLocation(p,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(p,0,"position");s.linkProgram(p);function T(I){if(e.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(w)||"",D=R.trim(),q=B.trim(),ne=P.trim(),G=!0,ie=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,p,E,w);else{let V=Cf(s,E,"vertex"),Q=Cf(s,w,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+V+`
`+Q)}else if(D!=="")Pe("WebGLProgram: Program Info Log:",D);else if(q===""||ne==="")ie=!1;if(ie)I.diagnostics={runnable:G,programLog:D,vertexShader:{log:q,prefix:x},fragmentShader:{log:ne,prefix:f}}}s.deleteShader(E),s.deleteShader(w),g=new la(s,p),y=ry(s,p)}let g;this.getUniforms=function(){if(g===void 0)T(this);return g};let y;this.getAttributes=function(){if(y===void 0)T(this);return y};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=s.getProgramParameter(p,Jx);return M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$x++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=w,this}var _y=0;class jf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Qf(e),t.set(e,n);return n}}class Qf{constructor(e){this.id=_y++,this.code=e,this.usedTimes=0}}function xy(e){return e===Ms||e===vo||e===Mo}function yy(e,t,n,i,s,r){let a=new bo,o=new jf,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function p(g,y,M,I,R,B){let P=I.fog,D=R.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,ne=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=t.get(g.envMap||q,ne),ie=u[g.type],V=i.precision;if(g.precision!==null){if(V=i.getMaxPrecision(g.precision),V!==g.precision)Pe("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead.")}let Q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Me=Q!==void 0?Q.length:0,F=0;if(D.morphAttributes.position!==void 0)F=1;if(D.morphAttributes.normal!==void 0)F=2;if(D.morphAttributes.color!==void 0)F=3;let N,Z,ee,O;if(ie){let ye=_i[ie];N=ye.vertexShader,Z=ye.fragmentShader}else{N=g.vertexShader,Z=g.fragmentShader;let ye=o.getVertexShaderStage(g),$e=o.getFragmentShaderStage(g);o.update(g,ye,$e),ee=ye.id,O=$e.id}let oe=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),ke=R.isInstancedMesh===!0,qe=R.isBatchedMesh===!0,He=!!g.map,ut=!!g.matcap,nt=!!G,vt=nt&&G.isPMREMTexture===!0,At=!!g.aoMap,Ht=!!g.lightMap,Bn=!!g.bumpMap&&g.wireframe===!1,bt=!!g.normalMap,Wt=!!g.displacementMap,xn=!!g.emissiveMap,sn=!!g.metalnessMap,zn=!!g.roughnessMap,z=g.anisotropy>0,kn=g.clearcoat>0,ct=g.diffuseRoughness>0,Ft=g.dispersion>0,_e=g.retroreflectivity>0,mt=g.iridescence>0,Fe=g.sheen>0,Ge=g.transmission>0,Jt=z&&!!g.anisotropyMap,C=kn&&!!g.clearcoatMap,S=kn&&!!g.clearcoatNormalMap,H=kn&&!!g.clearcoatRoughnessMap,le=ct&&!!g.diffuseRoughnessMap,re=mt&&!!g.iridescenceMap,ue=mt&&!!g.iridescenceThicknessMap,pe=Fe&&!!g.sheenColorMap,J=Fe&&!!g.sheenRoughnessMap,te=!!g.specularMap,fe=!!g.specularColorMap,Ce=!!g.specularIntensityMap,L=Ge&&!!g.transmissionMap,j=Ge&&!!g.thicknessMap,ae=!!g.gradientMap,he=!!g.alphaMap,xe=g.alphaTest>0,Se=!!g.alphaHash,we=!!g.extensions,de=hi;if(g.toneMapped){if(oe===null||oe.isXRRenderTarget===!0)de=e.toneMapping}let Ve=vt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Re={shaderID:ie,shaderType:g.type,shaderName:g.name,vertexShader:N,fragmentShader:Z,defines:g.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:qe,batchingColor:qe&&R._colorsTexture!==null,instancing:ke,instancingColor:ke&&R.instanceColor!==null,instancingMorph:ke&&R.morphTexture!==null,outputColorSpace:oe===null?e.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:He,matcap:ut,envMap:nt,envMapMode:nt&&G.mapping,envMapPMREM:vt,envMapMaxLod:vt?Ve.length-1:null,envMapSize:vt?Ve[0].width:null,aoMap:At,lightMap:Ht,bumpMap:Bn,normalMap:bt,displacementMap:Wt,emissiveMap:xn,normalMapObjectSpace:bt&&g.normalMapType===$d,normalMapTangentSpace:bt&&g.normalMapType===Oc,packedNormalMap:bt&&g.normalMapType===Oc&&xy(g.normalMap.format),metalnessMap:sn,roughnessMap:zn,anisotropy:z,anisotropyMap:Jt,clearcoat:kn,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:ct,diffuseRoughnessMap:le,dispersion:Ft,retroreflection:_e,iridescence:mt,iridescenceMap:re,iridescenceThicknessMap:ue,sheen:Fe,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:te,specularColorMap:fe,specularIntensityMap:Ce,transmission:Ge,transmissionMap:L,thicknessMap:j,gradientMap:ae,opaque:g.transparent===!1&&g.blending===Vr&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:xe,alphaHash:Se,combine:g.combine,mapUv:He&&_(g.map.channel),aoMapUv:At&&_(g.aoMap.channel),lightMapUv:Ht&&_(g.lightMap.channel),bumpMapUv:Bn&&_(g.bumpMap.channel),normalMapUv:bt&&_(g.normalMap.channel),displacementMapUv:Wt&&_(g.displacementMap.channel),emissiveMapUv:xn&&_(g.emissiveMap.channel),metalnessMapUv:sn&&_(g.metalnessMap.channel),roughnessMapUv:zn&&_(g.roughnessMap.channel),anisotropyMapUv:Jt&&_(g.anisotropyMap.channel),clearcoatMapUv:C&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:re&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:J&&_(g.sheenRoughnessMap.channel),specularMapUv:te&&_(g.specularMap.channel),specularColorMapUv:fe&&_(g.specularColorMap.channel),specularIntensityMapUv:Ce&&_(g.specularIntensityMap.channel),transmissionMapUv:L&&_(g.transmissionMap.channel),thicknessMapUv:j&&_(g.thicknessMap.channel),alphaMapUv:he&&_(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(bt||z),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(He||he),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&bt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:F,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter((ye)=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&M.length>0,shadowMapType:e.shadowMap.type,toneMapping:de,decodeVideoTexture:He&&g.map.isVideoTexture===!0&&tt.getTransfer(g.map.colorSpace)===ft,decodeVideoTextureEmissive:xn&&g.emissiveMap.isVideoTexture===!0&&tt.getTransfer(g.emissiveMap.colorSpace)===ft,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===ci,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:we&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&g.extensions.multiDraw===!0||qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function x(g){let y=[];if(g.shaderID)y.push(g.shaderID);else y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let M in g.defines)y.push(M),y.push(g.defines[M]);if(g.isRawShaderMaterial===!1)f(y,g),m(y,g);return y.push(g.customProgramCacheKey),y.join()}function f(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);g.push(a.mask)}function v(g){let y=u[g.type],M;if(y){let I=_i[y];M=hf.clone(I.uniforms)}else M=g.uniforms;return M}function A(g,y){let M=h.get(y);if(M!==void 0)++M.usedTimes;else M=new gy(e,y,g,s),c.push(M),h.set(y,M);return M}function E(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:A,releaseProgram:E,releaseShaderCache:w,programs:c,dispose:T}}function vy(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function My(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Nf(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Uf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let _=0;if(u.isInstancedMesh)_+=2;if(u.isSkinnedMesh)_+=1;return _}function o(u,_,p,x,f,m){let v=e[t];if(v===void 0)v={id:u.id,object:u,geometry:_,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:m},e[t]=v;else v.id=u.id,v.object=u,v.geometry=_,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=f,v.group=m;return t++,v}function l(u,_,p,x,f,m,v){if(v.reversedDepth===!0)f=-f;let A=o(u,_,p,x,f,m);if(p.transmission>0)i.push(A);else if(p.transparent===!0)s.push(A);else n.push(A)}function c(u,_,p,x,f,m){let v=o(u,_,p,x,f,m);if(p.transmission>0)i.unshift(v);else if(p.transparent===!0)s.unshift(v);else n.unshift(v)}function h(u,_){if(n.length>1)n.sort(u||My);if(i.length>1)i.sort(_||Nf);if(s.length>1)s.sort(_||Nf)}function d(){for(let u=t,_=e.length;u<_;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Sy(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Uf,e.set(i,[a]);else if(s>=r.length)a=new Uf,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function by(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new De};break;case"SpotLight":n={position:new k,direction:new k,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new De,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new De,groundColor:new De};break;case"RectAreaLight":n={color:new De,position:new k,halfWidth:new k,halfHeight:new k};break}return e[t.id]=n,n}}}function wy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Ty=0;function Ay(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ey(e){let t=new by,n=wy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Xe,a=new Xe;function o(c){let h=0,d=0,u=0,_=0,p=0,x=0,f=0,m=0,v=0,A=0,E=0,w=0,T=0,g=0,y=0,M=0;c.sort(Ay);for(let R=0,B=c.length;R<B;R++){let P=c[R],D=P.color,q=P.intensity,ne=P.distance,G=null;if(P.shadow&&P.shadow.map)if(P.shadow.map.texture.format===Ms)G=P.shadow.map.texture;else G=P.shadow.map.depthTexture||P.shadow.map.texture;if(P.isAmbientLight)h+=D.r*q,d+=D.g*q,u+=D.b*q;else if(P.isSunLight){let ie=t.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Q=n.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=Q,i.sunShadowMap[p]=G;let Me=V.getViewportCount();for(let F=0;F<Me;F++)i.sunShadowMatrix[x+F]=V.getMatrix(F),i.sunShadowCascade[x+F]=V._cascadeData[F];x+=Me,p++}i.sun[_]=ie,_++}else if(P.isDirectionalLight){let ie=t.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,Q=n.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.directionalShadow[f]=Q,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=P.shadow.matrix,w++}i.directional[f]=ie,f++}else if(P.isSpotLight){let ie=t.get(P);ie.position.setFromMatrixPosition(P.matrixWorld),ie.color.copy(D).multiplyScalar(q),ie.distance=ne,ie.coneCos=Math.cos(P.angle),ie.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ie.decay=P.decay,i.spot[v]=ie;let V=P.shadow;if(P.map){if(i.spotLightMap[y]=P.map,y++,V.updateMatrices(P),P.castShadow)M++}if(i.spotLightMatrix[v]=V.matrix,P.castShadow){let Q=n.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,i.spotShadow[v]=Q,i.spotShadowMap[v]=G,g++}v++}else if(P.isRectAreaLight){let ie=t.get(P);ie.color.copy(D).multiplyScalar(q),ie.halfWidth.set(P.width*0.5,0,0),ie.halfHeight.set(0,P.height*0.5,0),i.rectArea[A]=ie,A++}else if(P.isPointLight){let ie=t.get(P);if(ie.color.copy(P.color).multiplyScalar(P.intensity),ie.distance=P.distance,ie.decay=P.decay,P.castShadow){let V=P.shadow,Q=n.get(P);Q.shadowIntensity=V.intensity,Q.shadowBias=V.bias,Q.shadowNormalBias=V.normalBias,Q.shadowRadius=V.radius,Q.shadowMapSize=V.mapSize,Q.shadowCameraNear=V.camera.near,Q.shadowCameraFar=V.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=P.shadow.matrix,T++}i.point[m]=ie,m++}else if(P.isHemisphereLight){let ie=t.get(P);ie.skyColor.copy(P.color).multiplyScalar(q),ie.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[E]=ie,E++}}if(A>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2;else i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;if(I.sunLength!==_||I.directionalLength!==f||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==A||I.hemiLength!==E||I.numSunShadows!==p||I.numDirectionalShadows!==w||I.numPointShadows!==T||I.numSpotShadows!==g||I.numSpotMaps!==y)i.sun.length=_,i.directional.length=f,i.spot.length=v,i.rectArea.length=A,i.point.length=m,i.hemi.length=E,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+y-M,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=M,I.sunLength=_,I.directionalLength=f,I.pointLength=m,I.spotLength=v,I.rectAreaLength=A,I.hemiLength=E,I.numSunShadows=p,I.numDirectionalShadows=w,I.numPointShadows=T,I.numSpotShadows=g,I.numSpotMaps=y,i.version=Ty++}function l(c,h){let d=0,u=0,_=0,p=0,x=0,f=0,m=h.matrixWorldInverse;for(let v=0,A=c.length;v<A;v++){let E=c[v];if(E.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),d++}else if(E.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(E.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(E.width*0.5,0,0),w.halfHeight.set(0,E.height*0.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let w=i.point[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(m),_++}else if(E.isHemisphereLight){let w=i.hemi[f];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function Ff(e){let t=new Ey(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ry(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Ff(e),t.set(s,[o]);else if(r>=a.length)o=new Ff(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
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
}`,Py=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Ly=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Of=new Xe,aa=new k,xh=new k;function Dy(e,t,n){let i=new ms,s=new Ye,r=new Ye,a=new rt,o=new th,l=new nh,c={},h=n.maxTextureSize,d={[lr]:en,[en]:lr,[ci]:ci},u=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:Cy,fragmentShader:Iy}),_=u.clone();_.defines.HORIZONTAL_PASS=1;let p=new wt;p.setAttribute("position",new oi(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new pt(p,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let m=this.type;this.render=function(T,g,y){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(T.length===0)return;if(this.type===ud)Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs;let M=e.getRenderTarget(),I=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),B=e.state;if(B.setBlending(_s),B.buffers.depth.getReversed()===!0)B.buffers.color.setClear(0,0,0,0);else B.buffers.color.setClear(1,1,1,1);B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=m!==this.type;if(P)g.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((q)=>q.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,q=T.length;D<q;D++){let ne=T[D],G=ne.shadow;if(G===void 0){Pe("WebGLShadowMap:",ne,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ie=G.getFrameExtents();if(s.multiply(ie),r.copy(G.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,G.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,G.mapSize.y=r.y}let V=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||P===!0){if(G.map!==null){if(G.map.depthTexture!==null)G.map.depthTexture.dispose(),G.map.depthTexture=null;G.map.dispose()}if(this.type===or){if(ne.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new In(s.x,s.y,{format:Ms,type:di,minFilter:un,magFilter:un,generateMipmaps:!1}),G.map.texture.name=ne.name+".shadowMap",G.map.depthTexture=new ji(s.x,s.y,ui),G.map.depthTexture.name=ne.name+".shadowMapDepth",G.map.depthTexture.format=vs,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn}else{if(ne.isPointLight)G.map=new ko(s.x),G.map.depthTexture=new Co(s.x,$i);else G.map=new In(s.x,s.y),G.map.depthTexture=new ji(s.x,s.y,$i);if(G.map.depthTexture.name=ne.name+".shadowMap",G.map.depthTexture.format=vs,this.type===gs)G.map.depthTexture.compareFunction=V?Gc:kc,G.map.depthTexture.minFilter=un,G.map.depthTexture.magFilter=un;else G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mn,G.map.depthTexture.magFilter=Mn}G.camera.updateProjectionMatrix()}if(G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y))G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();if(ne.isPointLight!==!0)G.updateMatrices(ne,y);let Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:y.layers;for(let F=0;F<Q;F++){let N=G.getCamera(F);if(ne.isPointLight){let{camera:Z,matrix:ee}=G,O=ne.distance||Z.far;if(O!==Z.far)Z.far=O,Z.updateProjectionMatrix();aa.setFromMatrixPosition(ne.matrixWorld),Z.position.copy(aa),xh.copy(Z.position),xh.add(Py[F]),Z.up.copy(Ly[F]),Z.lookAt(xh),Z.updateMatrixWorld(),ee.makeTranslation(-aa.x,-aa.y,-aa.z),Of.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Of,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,F),e.clear();else{if(F===0)e.setRenderTarget(G.map),e.clear();let Z=G.getViewport(F);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}i=G.getFrustum(F),E(g,y,N,ne,Me,this.type)}if(G.isPointLightShadow!==!0&&this.type===or)v(G,y);G.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(M,I,R)};function v(T,g){let y=t.update(x);if(u.defines.VSM_SAMPLES!==T.blurSamples)u.defines.VSM_SAMPLES=T.blurSamples,_.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,_.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new In(s.x,s.y,{format:Ms,type:di});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(g,null,y,u,x,null),_.uniforms.shadow_pass.value=T.mapPass.texture,_.uniforms.resolution.value.set(T.map.width,T.map.height),_.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(g,null,y,_,x,null)}function A(T,g,y,M){let I=null,R=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)I=R;else if(I=y.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=I.uuid,P=g.uuid,D=c[B];if(D===void 0)D={},c[B]=D;let q=D[P];if(q===void 0)q=I.clone(),D[P]=q,g.addEventListener("dispose",w);I=q}if(I.visible=g.visible,I.wireframe=g.wireframe,M===or)I.side=g.shadowSide!==null?g.shadowSide:g.side;else I.side=g.shadowSide!==null?g.shadowSide:d[g.side];if(I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=e.properties.get(I);B.light=y}return I}function E(T,g,y,M,I,R){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&R===or)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let D=t.update(T),q=T.material;if(Array.isArray(q)){let ne=D.groups;for(let G=0,ie=ne.length;G<ie;G++){let V=ne[G],Q=q[V.materialIndex];if(Q&&Q.visible){let Me=A(T,Q,M,R);T.onBeforeShadow(e,T,g,y,D,Me,V),e.renderBufferDirect(y,null,D,Me,T,V),T.onAfterShadow(e,T,g,y,D,Me,V)}}}else if(q.visible){let ne=A(T,q,M,R);T.onBeforeShadow(e,T,g,y,D,ne,null),e.renderBufferDirect(y,null,D,ne,T,null),T.onAfterShadow(e,T,g,y,D,ne,null)}}}let P=T.children;for(let D=0,q=P.length;D<q;D++)E(P[D],g,y,M,I,R)}function w(T){T.target.removeEventListener("dispose",w);for(let y in c){let M=c[y],I=T.target.uuid;if(I in M)M[I].dispose(),delete M[I]}}}function Ny(e,t){function n(){let L=!1,j=new rt,ae=null,he=new rt(0,0,0,0);return{setMask:function(xe){if(ae!==xe&&!L)e.colorMask(xe,xe,xe,xe),ae=xe},setLocked:function(xe){L=xe},setClear:function(xe,Se,we,de,Ve){if(Ve===!0)xe*=de,Se*=de,we*=de;if(j.set(xe,Se,we,de),he.equals(j)===!1)e.clearColor(xe,Se,we,de),he.copy(j)},reset:function(){L=!1,ae=null,he.set(-1,0,0,0)}}}function i(){let L=!1,j=!1,ae=null,he=null,xe=null;return{setReversed:function(Se){if(j!==Se){let we=t.get("EXT_clip_control");if(Se)we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT);else we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);j=Se;let de=xe;xe=null,this.setClear(de)}},getReversed:function(){return j},setTest:function(Se){if(Se)ce(e.DEPTH_TEST);else ke(e.DEPTH_TEST)},setMask:function(Se){if(ae!==Se&&!L)e.depthMask(Se),ae=Se},setFunc:function(Se){if(j)Se=af[Se];if(he!==Se){switch(Se){case Ld:e.depthFunc(e.NEVER);break;case Dd:e.depthFunc(e.ALWAYS);break;case Nd:e.depthFunc(e.LESS);break;case Xl:e.depthFunc(e.LEQUAL);break;case Ud:e.depthFunc(e.EQUAL);break;case Fd:e.depthFunc(e.GEQUAL);break;case Od:e.depthFunc(e.GREATER);break;case Bd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=Se}},setLocked:function(Se){L=Se},setClear:function(Se){if(xe!==Se){if(xe=Se,j)Se=1-Se;e.clearDepth(Se)}},reset:function(){L=!1,ae=null,he=null,xe=null,j=!1}}}function s(){let L=!1,j=null,ae=null,he=null,xe=null,Se=null,we=null,de=null,Ve=null;return{setTest:function(Re){if(!L)if(Re)ce(e.STENCIL_TEST);else ke(e.STENCIL_TEST)},setMask:function(Re){if(j!==Re&&!L)e.stencilMask(Re),j=Re},setFunc:function(Re,ye,$e){if(ae!==Re||he!==ye||xe!==$e)e.stencilFunc(Re,ye,$e),ae=Re,he=ye,xe=$e},setOp:function(Re,ye,$e){if(Se!==Re||we!==ye||de!==$e)e.stencilOp(Re,ye,$e),Se=Re,we=ye,de=$e},setLocked:function(Re){L=Re},setClear:function(Re){if(Ve!==Re)e.clearStencil(Re),Ve=Re},reset:function(){L=!1,j=null,ae=null,he=null,xe=null,Se=null,we=null,de=null,Ve=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},_=new WeakMap,p=[],x=null,f=!1,m=null,v=null,A=null,E=null,w=null,T=null,g=null,y=new De(0,0,0),M=0,I=!1,R=null,B=null,P=null,D=null,q=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ie=0,V=e.getParameter(e.VERSION);if(V.indexOf("WebGL")!==-1)ie=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=ie>=1;else if(V.indexOf("OpenGL ES")!==-1)ie=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=ie>=2;let Q=null,Me={},F=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),Z=new rt().fromArray(F),ee=new rt().fromArray(N);function O(L,j,ae,he){let xe=new Uint8Array(4),Se=e.createTexture();e.bindTexture(L,Se),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<ae;we++)if(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texImage3D(j,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,xe);else e.texImage2D(j+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return Se}let oe={};oe[e.TEXTURE_2D]=O(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=O(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=O(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=O(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(e.DEPTH_TEST),a.setFunc(Xl),bt(!1),Wt(Gl),ce(e.CULL_FACE),Ht(_s);function ce(L){if(h[L]!==!0)e.enable(L),h[L]=!0}function ke(L){if(h[L]!==!1)e.disable(L),h[L]=!1}function qe(L,j){if(L===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===j&&u[e.READ_FRAMEBUFFER]===j)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,j),u[e.DRAW_FRAMEBUFFER]=j,u[e.READ_FRAMEBUFFER]=j,!0}if(u[L]===j)return!1;return e.bindFramebuffer(L,j),u[L]=j,!0}function He(L){if(L===e.FRAMEBUFFER)L=e.DRAW_FRAMEBUFFER;return u[L]||null}function ut(L,j){let ae=p,he=!1;if(L){if(ae=_.get(j),ae===void 0)ae=[],_.set(j,ae);let xe=L.textures;if(ae.length!==xe.length||ae[0]!==e.COLOR_ATTACHMENT0){for(let Se=0,we=xe.length;Se<we;Se++)ae[Se]=e.COLOR_ATTACHMENT0+Se;ae.length=xe.length,he=!0}}else if(ae[0]!==e.BACK)ae[0]=e.BACK,he=!0;if(he)e.drawBuffers(ae)}function nt(L){if(x!==L)return e.useProgram(L),x=L,!0;return!1}let vt={[cr]:e.FUNC_ADD,[fd]:e.FUNC_SUBTRACT,[pd]:e.FUNC_REVERSE_SUBTRACT};vt[md]=e.MIN,vt[gd]=e.MAX;let At={[_d]:e.ZERO,[xd]:e.ONE,[yd]:e.SRC_COLOR,[Md]:e.SRC_ALPHA,[Ed]:e.SRC_ALPHA_SATURATE,[Td]:e.DST_COLOR,[bd]:e.DST_ALPHA,[vd]:e.ONE_MINUS_SRC_COLOR,[Sd]:e.ONE_MINUS_SRC_ALPHA,[Ad]:e.ONE_MINUS_DST_COLOR,[wd]:e.ONE_MINUS_DST_ALPHA,[Rd]:e.CONSTANT_COLOR,[Cd]:e.ONE_MINUS_CONSTANT_COLOR,[Id]:e.CONSTANT_ALPHA,[Pd]:e.ONE_MINUS_CONSTANT_ALPHA};function Ht(L,j,ae,he,xe,Se,we,de,Ve,Re){if(L===_s){if(f===!0)ke(e.BLEND),f=!1;return}if(f===!1)ce(e.BLEND),f=!0;if(L!==dd){if(L!==m||Re!==I){if(v!==cr||w!==cr)e.blendEquation(e.FUNC_ADD),v=cr,w=cr;if(Re)switch(L){case Vr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hl:e.blendFunc(e.ONE,e.ONE);break;case Wl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Vl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ne("WebGLState: Invalid blending: ",L);break}else switch(L){case Vr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Hl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Wl:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",L);break}A=null,E=null,T=null,g=null,y.set(0,0,0),M=0,m=L,I=Re}return}if(xe=xe||j,Se=Se||ae,we=we||he,j!==v||xe!==w)e.blendEquationSeparate(vt[j],vt[xe]),v=j,w=xe;if(ae!==A||he!==E||Se!==T||we!==g)e.blendFuncSeparate(At[ae],At[he],At[Se],At[we]),A=ae,E=he,T=Se,g=we;if(de.equals(y)===!1||Ve!==M)e.blendColor(de.r,de.g,de.b,Ve),y.copy(de),M=Ve;m=L,I=!1}function Bn(L,j){L.side===ci?ke(e.CULL_FACE):ce(e.CULL_FACE);let ae=L.side===en;if(j)ae=!ae;bt(ae),L.blending===Vr&&L.transparent===!1?Ht(_s):Ht(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let he=L.stencilWrite;if(o.setTest(he),he)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);sn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):ke(e.SAMPLE_ALPHA_TO_COVERAGE)}function bt(L){if(R!==L){if(L)e.frontFace(e.CW);else e.frontFace(e.CCW);R=L}}function Wt(L){if(L!==cd){if(ce(e.CULL_FACE),L!==B)if(L===Gl)e.cullFace(e.BACK);else if(L===hd)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ke(e.CULL_FACE);B=L}function xn(L){if(L!==P){if(G)e.lineWidth(L);P=L}}function sn(L,j,ae){if(L){if(ce(e.POLYGON_OFFSET_FILL),D!==j||q!==ae){if(D=j,q=ae,a.getReversed())j=-j,ae=-ae;e.polygonOffset(j,ae)}}else ke(e.POLYGON_OFFSET_FILL)}function zn(L){if(L)ce(e.SCISSOR_TEST);else ke(e.SCISSOR_TEST)}function z(L){if(L===void 0)L=e.TEXTURE0+ne-1;if(Q!==L)e.activeTexture(L),Q=L}function kn(L,j,ae){if(ae===void 0)if(Q===null)ae=e.TEXTURE0+ne-1;else ae=Q;let he=Me[ae];if(he===void 0)he={type:void 0,texture:void 0},Me[ae]=he;if(he.type!==L||he.texture!==j){if(Q!==ae)e.activeTexture(ae),Q=ae;e.bindTexture(L,j||oe[L]),he.type=L,he.texture=j}}function ct(){let L=Me[Q];if(L!==void 0&&L.type!==void 0)e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function Ft(){try{e.compressedTexImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function mt(){try{e.texSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Fe(){try{e.texSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Ge(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function Jt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function C(){try{e.texStorage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function S(){try{e.texStorage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function H(){try{e.texImage2D(...arguments)}catch(L){Ne("WebGLState:",L)}}function le(){try{e.texImage3D(...arguments)}catch(L){Ne("WebGLState:",L)}}function re(L){if(d[L]!==void 0)return d[L];else return e.getParameter(L)}function ue(L,j){if(d[L]!==j)e.pixelStorei(L,j),d[L]=j}function pe(L){if(Z.equals(L)===!1)e.scissor(L.x,L.y,L.z,L.w),Z.copy(L)}function J(L){if(ee.equals(L)===!1)e.viewport(L.x,L.y,L.z,L.w),ee.copy(L)}function te(L,j){let ae=c.get(j);if(ae===void 0)ae=new WeakMap,c.set(j,ae);let he=ae.get(L);if(he===void 0)he=e.getUniformBlockIndex(j,L.name),e.uniformBlockBinding(j,he,he),ae.set(L,he)}function fe(L,j,ae){let xe=c.get(j).get(L);if(l[xe]!==ae)e.bindBufferBase(e.UNIFORM_BUFFER,xe,ae),l[xe]=ae}function Ce(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,Me={},u={},l={},_=new WeakMap,p=[],x=null,f=!1,m=null,v=null,A=null,E=null,w=null,T=null,g=null,y=new De(0,0,0),M=0,I=!1,R=null,B=null,P=null,D=null,q=null,Z.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:ke,bindFramebuffer:qe,getBoundFramebuffer:He,drawBuffers:ut,useProgram:nt,setBlending:Ht,setMaterial:Bn,setFlipSided:bt,setCullFace:Wt,setLineWidth:xn,setPolygonOffset:sn,setScissorTest:zn,activeTexture:z,bindTexture:kn,unbindTexture:ct,compressedTexImage2D:Ft,compressedTexImage3D:_e,texImage2D:H,texImage3D:le,pixelStorei:ue,getParameter:re,updateUBOMapping:te,uniformBlockBinding:fe,texStorage2D:C,texStorage3D:S,texSubImage2D:mt,texSubImage3D:Fe,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Jt,scissor:pe,viewport:J,reset:Ce}}function Uy(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,h=new WeakMap,d=new Set,u,_=new WeakMap,p=new Set,x=new FinalizationRegistry((C)=>p.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function m(C,S){return f?new OffscreenCanvas(C,S):sr("canvas")}function v(C,S,H){let le=1,re=Jt(C);if(re.width>H||re.height>H)le=H/Math.max(re.width,re.height);if(le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ue=Math.floor(le*re.width),pe=Math.floor(le*re.height);if(u===void 0)u=m(ue,pe);let J=S?m(ue,pe):u;return J.width=ue,J.height=pe,J.getContext("2d").drawImage(C,0,0,ue,pe),Pe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ue+"x"+pe+")."),J}else{if("data"in C)Pe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+").");return C}return C}function A(C){if(C.type===ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function E(C){e.generateMipmap(C)}function w(C){if(C.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(C,S,H,le,re,ue=!1){if(C!==null){if(e[C]!==void 0)return e[C];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pe;if(le){if(pe=t.get("EXT_texture_norm16"),!pe)Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let J=S;if(S===e.RED){if(H===e.FLOAT)J=e.R32F;if(H===e.HALF_FLOAT)J=e.R16F;if(H===e.UNSIGNED_BYTE)J=e.R8;if(H===e.UNSIGNED_SHORT&&pe)J=pe.R16_EXT;if(H===e.SHORT&&pe)J=pe.R16_SNORM_EXT}if(S===e.RED_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.R8UI;if(H===e.UNSIGNED_SHORT)J=e.R16UI;if(H===e.UNSIGNED_INT)J=e.R32UI;if(H===e.BYTE)J=e.R8I;if(H===e.SHORT)J=e.R16I;if(H===e.INT)J=e.R32I}if(S===e.RG){if(H===e.FLOAT)J=e.RG32F;if(H===e.HALF_FLOAT)J=e.RG16F;if(H===e.UNSIGNED_BYTE)J=e.RG8;if(H===e.UNSIGNED_SHORT&&pe)J=pe.RG16_EXT;if(H===e.SHORT&&pe)J=pe.RG16_SNORM_EXT}if(S===e.RG_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RG8UI;if(H===e.UNSIGNED_SHORT)J=e.RG16UI;if(H===e.UNSIGNED_INT)J=e.RG32UI;if(H===e.BYTE)J=e.RG8I;if(H===e.SHORT)J=e.RG16I;if(H===e.INT)J=e.RG32I}if(S===e.RGB_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RGB8UI;if(H===e.UNSIGNED_SHORT)J=e.RGB16UI;if(H===e.UNSIGNED_INT)J=e.RGB32UI;if(H===e.BYTE)J=e.RGB8I;if(H===e.SHORT)J=e.RGB16I;if(H===e.INT)J=e.RGB32I}if(S===e.RGBA_INTEGER){if(H===e.UNSIGNED_BYTE)J=e.RGBA8UI;if(H===e.UNSIGNED_SHORT)J=e.RGBA16UI;if(H===e.UNSIGNED_INT)J=e.RGBA32UI;if(H===e.BYTE)J=e.RGBA8I;if(H===e.SHORT)J=e.RGBA16I;if(H===e.INT)J=e.RGBA32I}if(S===e.RGB){if(H===e.UNSIGNED_SHORT&&pe)J=pe.RGB16_EXT;if(H===e.SHORT&&pe)J=pe.RGB16_SNORM_EXT;if(H===e.UNSIGNED_INT_5_9_9_9_REV)J=e.RGB9_E5;if(H===e.UNSIGNED_INT_10F_11F_11F_REV)J=e.R11F_G11F_B10F}if(S===e.RGBA){let te=ue?zc:tt.getTransfer(re);if(H===e.FLOAT)J=e.RGBA32F;if(H===e.HALF_FLOAT)J=e.RGBA16F;if(H===e.UNSIGNED_BYTE)J=te===ft?e.SRGB8_ALPHA8:e.RGBA8;if(H===e.UNSIGNED_SHORT&&pe)J=pe.RGBA16_EXT;if(H===e.SHORT&&pe)J=pe.RGBA16_SNORM_EXT;if(H===e.UNSIGNED_SHORT_4_4_4_4)J=e.RGBA4;if(H===e.UNSIGNED_SHORT_5_5_5_1)J=e.RGB5_A1}if(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)t.get("EXT_color_buffer_float");return J}function g(C,S){let H;if(C){if(S===null||S===$i||S===ys)H=e.DEPTH24_STENCIL8;else if(S===ui)H=e.DEPTH32F_STENCIL8;else if(S===Yr)H=e.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===$i||S===ys)H=e.DEPTH_COMPONENT24;else if(S===ui)H=e.DEPTH_COMPONENT32F;else if(S===Yr)H=e.DEPTH_COMPONENT16;return H}function y(C,S){if(A(C)===!0||C.isFramebufferTexture&&C.minFilter!==Mn&&C.minFilter!==un)return Math.log2(Math.max(S.width,S.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return S.mipmaps.length;else return 1}function M(C){let S=new WeakRef(C);i.get(C).__ref=S,p.add(S),x.register(C,S,S)}function I(C){let S=i.get(C).__ref;if(S===void 0)return;p.delete(S),x.unregister(S)}function R(C){P(C.target)}function B(C){D(C.target)}function P(C){if(C.removeEventListener("dispose",R),I(C),ne(C),C.isVideoTexture)h.delete(C);if(C.isHTMLTexture)d.delete(C)}function D(C){C.removeEventListener("dispose",B),I(C),ie(C)}function q(){for(let C of p){let S=C.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)D(S);else P(S)}p.clear(),d.clear()}function ne(C){let S=i.get(C);if(S.__webglInit===void 0)return;let H=C.source,le=_.get(H);if(le){let re=le[S.__cacheKey];if(re.usedTimes--,re.usedTimes===0)G(C);if(Object.keys(le).length===0)_.delete(H)}i.remove(C)}function G(C){let S=i.get(C);e.deleteTexture(S.__webglTexture);let H=C.source,le=_.get(H);delete le[S.__cacheKey],a.memory.textures--}function ie(C){let S=i.get(C);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C)P(H);if(C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(S.__webglFramebuffer[re]))for(let ue=0;ue<S.__webglFramebuffer[re].length;ue++)e.deleteFramebuffer(S.__webglFramebuffer[re][ue]);else e.deleteFramebuffer(S.__webglFramebuffer[re]);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer[re])}else{if(Array.isArray(S.__webglFramebuffer))for(let re=0;re<S.__webglFramebuffer.length;re++)e.deleteFramebuffer(S.__webglFramebuffer[re]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)e.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)e.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let re=0;re<S.__webglColorRenderbuffer.length;re++)if(S.__webglColorRenderbuffer[re])e.deleteRenderbuffer(S.__webglColorRenderbuffer[re])}if(S.__webglDepthRenderbuffer)e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let le=C.textures;for(let re=0,ue=le.length;re<ue;re++){let pe=i.get(le[re]);if(pe.__webglTexture)e.deleteTexture(pe.__webglTexture),a.memory.textures--;i.remove(le[re])}i.remove(C)}let V=0;function Q(){V=0}function Me(){return V}function F(C){V=C}function N(){let C=V;if(C>=s.maxTextures)Pe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return V+=1,C}function Z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function ee(C,S){let H=i.get(C);if(C.isVideoTexture)Fe(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let le=C.image;if(le===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(H,C,S);return}}else if(C.isExternalTexture)H.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+S)}function O(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ht(H,C,S);return}else if(C.isExternalTexture)H.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+S)}function oe(C,S){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ht(H,C,S);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+S)}function ce(C,S){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Bn(H,C,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+S)}let ke={[Ji]:e.REPEAT,[fo]:e.CLAMP_TO_EDGE,[po]:e.MIRRORED_REPEAT},qe={[Mn]:e.NEAREST,[mo]:e.NEAREST_MIPMAP_NEAREST,[Ql]:e.NEAREST_MIPMAP_LINEAR,[un]:e.LINEAR,[Hd]:e.LINEAR_MIPMAP_NEAREST,[hr]:e.LINEAR_MIPMAP_LINEAR},He={[Kd]:e.NEVER,[Hc]:e.ALWAYS,[jd]:e.LESS,[kc]:e.LEQUAL,[Qd]:e.EQUAL,[Gc]:e.GEQUAL,[ef]:e.GREATER,[tf]:e.NOTEQUAL};function ut(C,S){let{magFilter:H,minFilter:le}=S;if(S.type===ui&&S.format!==vs&&S.format!==Ii&&t.has("OES_texture_float_linear")===!1){if(H!==Mn||le!==Mn&&le!==mo)ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");H=Mn,le=le!==Mn&&le!==un&&S.mipmaps.length>0?mo:Mn}if(e.texParameteri(C,e.TEXTURE_WRAP_S,ke[S.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,ke[S.wrapT]),C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texParameteri(C,e.TEXTURE_WRAP_R,ke[S.wrapR]);if(e.texParameteri(C,e.TEXTURE_MAG_FILTER,qe[H]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,qe[le]),S.compareFunction)e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,He[S.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mn)return;if(S.minFilter!==Ql&&S.minFilter!==hr)return;if(S.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let re=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function nt(C,S){let H=!1;if(C.__webglInit===void 0)C.__webglInit=!0,S.addEventListener("dispose",R),M(S);let le=S.source,re=_.get(le);if(re===void 0)re={},_.set(le,re);let ue=Z(S);if(ue!==C.__cacheKey){if(re[ue]===void 0)re[ue]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,H=!0;re[ue].usedTimes++;let pe=re[C.__cacheKey];if(pe!==void 0){if(re[C.__cacheKey].usedTimes--,pe.usedTimes===0)G(S)}C.__cacheKey=ue,C.__webglTexture=re[ue].texture}return H}function vt(C,S,H){return Math.floor(Math.floor(C/H)/S)}function At(C,S,H,le){let ue=C.updateRanges;if(ue.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,H,le,S.data);else{ue.sort((Ce,L)=>Ce.start-L.start);let pe=0;for(let Ce=1;Ce<ue.length;Ce++){let L=ue[pe],j=ue[Ce],ae=L.start+L.count,he=vt(j.start,S.width,4),xe=vt(L.start,S.width,4);if(j.start<=ae+1&&he===xe&&vt(j.start+j.count-1,S.width,4)===he)L.count=Math.max(L.count,j.start+j.count-L.start);else++pe,ue[pe]=j}ue.length=pe+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),te=n.getParameter(e.UNPACK_SKIP_PIXELS),fe=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let Ce=0,L=ue.length;Ce<L;Ce++){let j=ue[Ce],ae=Math.floor(j.start/4),he=Math.ceil(j.count/4),xe=ae%S.width,Se=Math.floor(ae/S.width),we=he,de=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(e.UNPACK_SKIP_ROWS,Se),n.texSubImage2D(e.TEXTURE_2D,0,xe,Se,we,1,H,le,S.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,te),n.pixelStorei(e.UNPACK_SKIP_ROWS,fe)}}function Ht(C,S,H){let le=e.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)le=e.TEXTURE_2D_ARRAY;if(S.isData3DTexture)le=e.TEXTURE_3D;let re=nt(C,S),ue=S.source;n.bindTexture(le,C.__webglTexture,e.TEXTURE0+H);let pe=i.get(ue);if(ue.version!==pe.__version||re===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let de=tt.getPrimaries(tt.workingColorSpace),Ve=S.colorSpace===Ss?null:tt.getPrimaries(S.colorSpace),Re=S.colorSpace===Ss||de===Ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let te=v(S.image,!1,s.maxTextureSize);te=Ge(S,te);let fe=r.convert(S.format,S.colorSpace),Ce=r.convert(S.type),L=T(S.internalFormat,fe,Ce,S.normalized,S.colorSpace,S.isVideoTexture);ut(le,S);let j,ae=S.mipmaps,he=S.isVideoTexture!==!0,xe=pe.__version===void 0||re===!0,Se=ue.dataReady,we=y(S,te);if(S.isDepthTexture){if(L=g(S.format===Ii,S.type),xe)if(he)n.texStorage2D(e.TEXTURE_2D,1,L,te.width,te.height);else n.texImage2D(e.TEXTURE_2D,0,L,te.width,te.height,0,fe,Ce,null)}else if(S.isDataTexture)if(ae.length>0){if(he&&xe)n.texStorage2D(e.TEXTURE_2D,we,L,ae[0].width,ae[0].height);for(let de=0,Ve=ae.length;de<Ve;de++)if(j=ae[de],he){if(Se)n.texSubImage2D(e.TEXTURE_2D,de,0,0,j.width,j.height,fe,Ce,j.data)}else n.texImage2D(e.TEXTURE_2D,de,L,j.width,j.height,0,fe,Ce,j.data);S.generateMipmaps=!1}else if(he){if(xe)n.texStorage2D(e.TEXTURE_2D,we,L,te.width,te.height);if(Se)At(S,te,fe,Ce)}else n.texImage2D(e.TEXTURE_2D,0,L,te.width,te.height,0,fe,Ce,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(he&&xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,L,ae[0].width,ae[0].height,te.depth);for(let de=0,Ve=ae.length;de<Ve;de++)if(j=ae[de],S.format!==Ci)if(fe!==null)if(he){if(Se)if(S.layerUpdates.size>0){let Re=gh(j.width,j.height,S.format,S.type);for(let ye of S.layerUpdates){let $e=j.data.subarray(ye*Re/j.data.BYTES_PER_ELEMENT,(ye+1)*Re/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,ye,j.width,j.height,1,fe,$e)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,j.width,j.height,te.depth,fe,j.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,L,j.width,j.height,te.depth,0,j.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(he){if(Se)n.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,j.width,j.height,te.depth,fe,Ce,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,de,L,j.width,j.height,te.depth,0,fe,Ce,j.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(he&&xe)n.texStorage2D(e.TEXTURE_2D,we,L,ae[0].width,ae[0].height);for(let de=0,Ve=ae.length;de<Ve;de++)if(j=ae[de],S.format!==Ci)if(fe!==null)if(he){if(Se)n.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,j.width,j.height,fe,j.data)}else n.compressedTexImage2D(e.TEXTURE_2D,de,L,j.width,j.height,0,j.data);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(he){if(Se)n.texSubImage2D(e.TEXTURE_2D,de,0,0,j.width,j.height,fe,Ce,j.data)}else n.texImage2D(e.TEXTURE_2D,de,L,j.width,j.height,0,fe,Ce,j.data)}else if(S.isDataArrayTexture)if(he){if(xe)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,L,te.width,te.height,te.depth);if(Se)if(S.layerUpdates.size>0){let de=gh(te.width,te.height,S.format,S.type);for(let Ve of S.layerUpdates){let Re=te.data.subarray(Ve*de/te.data.BYTES_PER_ELEMENT,(Ve+1)*de/te.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ve,te.width,te.height,1,fe,Ce,Re)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Ce,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,L,te.width,te.height,te.depth,0,fe,Ce,te.data);else if(S.isData3DTexture)if(he){if(xe)n.texStorage3D(e.TEXTURE_3D,we,L,te.width,te.height,te.depth);if(Se)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Ce,te.data)}else n.texImage3D(e.TEXTURE_3D,0,L,te.width,te.height,te.depth,0,fe,Ce,te.data);else if(S.isFramebufferTexture){if(xe)if(he)n.texStorage2D(e.TEXTURE_2D,we,L,te.width,te.height);else{let{width:de,height:Ve}=te;for(let Re=0;Re<we;Re++)n.texImage2D(e.TEXTURE_2D,Re,L,de,Ve,0,fe,Ce,null),de>>=1,Ve>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let de=e.canvas;if(de.getAttribute("content")!=="drawable")de.setAttribute("content","drawable");if(!te.hasAttribute("drawable"))te.setAttribute("drawable","");if(te.parentNode!==de){de.appendChild(te),d.add(S),de.onpaint=($e)=>{let Et=$e.changedElements;for(let En of d)if(Et.includes(En.image))En.needsUpdate=!0},de.requestPaint();return}let Ve;try{Ve=de.getElementImageDefaultSize(te)}catch($e){if($e.name!=="InvalidStateError")throw $e;de.requestPaint();return}let Re=Math.ceil(Ve.width),ye=Math.ceil(Ve.height);if(Re===0||ye===0)return;if(xe||C.__width!==Re||C.__height!==ye)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Re,ye,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=Re,C.__height=ye;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,te,{width:Re,height:ye}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ae.length>0){if(he&&xe){let de=Jt(ae[0]);n.texStorage2D(e.TEXTURE_2D,we,L,de.width,de.height)}for(let de=0,Ve=ae.length;de<Ve;de++)if(j=ae[de],he){if(Se)n.texSubImage2D(e.TEXTURE_2D,de,0,0,fe,Ce,j)}else n.texImage2D(e.TEXTURE_2D,de,L,fe,Ce,j);S.generateMipmaps=!1}else if(he){if(xe){let de=Jt(te);n.texStorage2D(e.TEXTURE_2D,we,L,de.width,de.height)}if(Se)n.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,Ce,te)}else n.texImage2D(e.TEXTURE_2D,0,L,fe,Ce,te);if(A(S)&&S.mipmapsAutoUpdate===!0)E(le);if(pe.__version=ue.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function Bn(C,S,H){if(S.image.length!==6)return;let le=nt(C,S),re=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+H);let ue=i.get(re);if(re.version!==ue.__version||le===!0){n.activeTexture(e.TEXTURE0+H);let pe=tt.getPrimaries(tt.workingColorSpace),J=S.colorSpace===Ss?null:tt.getPrimaries(S.colorSpace),te=S.colorSpace===Ss||pe===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=S.isCompressedTexture||S.image[0].isCompressedTexture,Ce=S.image[0]&&S.image[0].isDataTexture,L=[];for(let ye=0;ye<6;ye++){if(!fe&&!Ce)L[ye]=v(S.image[ye],!0,s.maxCubemapSize);else L[ye]=Ce?S.image[ye].image:S.image[ye];L[ye]=Ge(S,L[ye])}let j=L[0],ae=r.convert(S.format,S.colorSpace),he=r.convert(S.type),xe=T(S.internalFormat,ae,he,S.normalized,S.colorSpace),Se=S.isVideoTexture!==!0,we=ue.__version===void 0||le===!0,de=re.dataReady,Ve=y(S,j);ut(e.TEXTURE_CUBE_MAP,S);let Re;if(S.isDepthTexture){if(xe=g(S.format===Ii,S.type),we)if(Se)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,xe,j.width,j.height);else for(let ye=0;ye<6;ye++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,j.width,j.height,0,ae,he,null)}else if(fe){if(Se&&we)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,xe,j.width,j.height);for(let ye=0;ye<6;ye++){Re=L[ye].mipmaps;for(let $e=0;$e<Re.length;$e++){let Et=Re[$e];if(S.format!==Ci)if(ae!==null)if(Se){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Et.width,Et.height,ae,Et.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,xe,Et.width,Et.height,0,Et.data);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Et.width,Et.height,ae,he,Et.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,xe,Et.width,Et.height,0,ae,he,Et.data)}}}else{if(Re=S.mipmaps,Se&&we){if(Re.length>0)Ve++;let ye=Jt(L[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ce){if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,L[ye].width,L[ye].height,ae,he,L[ye].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,L[ye].width,L[ye].height,0,ae,he,L[ye].data);for(let $e=0;$e<Re.length;$e++){let En=Re[$e].image[ye].image;if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,En.width,En.height,ae,he,En.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,xe,En.width,En.height,0,ae,he,En.data)}}else{if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ae,he,L[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,ae,he,L[ye]);for(let $e=0;$e<Re.length;$e++){let Et=Re[$e];if(Se){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,ae,he,Et.image[ye])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,xe,ae,he,Et.image[ye])}}}if(A(S)&&S.mipmapsAutoUpdate===!0)E(e.TEXTURE_CUBE_MAP);if(ue.__version=re.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function bt(C,S,H,le,re,ue){let pe=r.convert(H.format,H.colorSpace),J=r.convert(H.type),te=T(H.internalFormat,pe,J,H.normalized,H.colorSpace),fe=i.get(S),Ce=i.get(H);if(Ce.__renderTarget=S,!fe.__hasExternalTextures){let L=Math.max(1,S.width>>ue),j=Math.max(1,S.height>>ue);if(re===e.TEXTURE_3D||re===e.TEXTURE_2D_ARRAY)n.texImage3D(re,ue,te,L,j,S.depth,0,pe,J,null);else n.texImage2D(re,ue,te,L,j,0,pe,J,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,C),mt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,re,Ce.__webglTexture,0,_e(S));else if(re===e.TEXTURE_2D||re>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,le,re,Ce.__webglTexture,ue);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Wt(C,S,H){if(e.bindRenderbuffer(e.RENDERBUFFER,C),S.depthBuffer){let le=S.depthTexture,re=le&&le.isDepthTexture?le.type:null,ue=g(S.stencilBuffer,re),pe=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(mt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(S),ue,S.width,S.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(S),ue,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,ue,S.width,S.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,pe,e.RENDERBUFFER,C)}else{let le=S.textures;for(let re=0;re<le.length;re++){let ue=le[re],pe=r.convert(ue.format,ue.colorSpace),J=r.convert(ue.type),te=T(ue.internalFormat,pe,J,ue.normalized,ue.colorSpace);if(mt(S))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(S),te,S.width,S.height);else if(H)e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(S),te,S.width,S.height);else e.renderbufferStorage(e.RENDERBUFFER,te,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xn(C,S,H){let le=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(S.depthTexture);re.__renderTarget=S;let ue=le?S.depthTexture.image[0]:S.depthTexture.image;if(!re.__webglTexture||ue.width!==S.width||ue.height!==S.height)ue.width=S.width,ue.height=S.height,S.depthTexture.needsUpdate=!0;if(le)ce(S.depthTexture,0);else ee(S.depthTexture,0);let pe=re.__webglTexture,J=_e(S),te=le?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,fe=S.depthTexture.format===Ii?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===vs)if(mt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,te,pe,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,te,pe,0);else if(S.depthTexture.format===Ii)if(mt(S))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,te,pe,0,J);else e.framebufferTexture2D(e.FRAMEBUFFER,fe,te,pe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(C){let S=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(le){let re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=le}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let le=0;le<6;le++)xn(S.__webglFramebuffer[le],C,le);else if(C.texture.mipmaps.length>0)xn(S.__webglFramebuffer[0],C,0);else xn(S.__webglFramebuffer,C,0);else if(H){S.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[le]),S.__webglDepthbuffer[le]===void 0)S.__webglDepthbuffer[le]=e.createRenderbuffer(),Wt(S.__webglDepthbuffer[le],C,!1);else{let re=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer[le];e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,ue)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Wt(S.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,ue)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function zn(C,S,H){let le=i.get(C);if(S!==void 0)bt(le.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(H!==void 0)sn(C)}function z(C){let S=C.texture,H=i.get(C),le=i.get(S);C.addEventListener("dispose",B),M(C);let re=C.textures,ue=C.isWebGLCubeRenderTarget===!0,pe=re.length>1;if(!pe){if(le.__webglTexture===void 0)le.__webglTexture=e.createTexture();le.__version=S.version,a.memory.textures++}if(ue){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let te=0;te<S.mipmaps.length;te++)H.__webglFramebuffer[J][te]=e.createFramebuffer()}else H.__webglFramebuffer[J]=e.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)H.__webglFramebuffer[J]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(pe)for(let J=0,te=re.length;J<te;J++){let fe=i.get(re[J]);if(fe.__webglTexture===void 0)fe.__webglTexture=e.createTexture(),a.memory.textures++}if(C.samples>0&&mt(C)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<re.length;J++){let te=re[J];H.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let fe=r.convert(te.format,te.colorSpace),Ce=r.convert(te.type),L=T(te.internalFormat,fe,Ce,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),j=_e(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,L,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,H.__webglColorRenderbuffer[J])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer)H.__webglDepthRenderbuffer=e.createRenderbuffer(),Wt(H.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ue){n.bindTexture(e.TEXTURE_CUBE_MAP,le.__webglTexture),ut(e.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)bt(H.__webglFramebuffer[J][te],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,te);else bt(H.__webglFramebuffer[J],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);if(A(S))E(e.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(pe){for(let J=0,te=re.length;J<te;J++){let fe=re[J],Ce=i.get(fe),L=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)L=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(L,Ce.__webglTexture),ut(L,fe),bt(H.__webglFramebuffer,C,fe,e.COLOR_ATTACHMENT0+J,L,0),A(fe))E(L)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)J=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(J,le.__webglTexture),ut(J,S),S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)bt(H.__webglFramebuffer[te],C,S,e.COLOR_ATTACHMENT0,J,te);else bt(H.__webglFramebuffer,C,S,e.COLOR_ATTACHMENT0,J,0);if(A(S))E(J);else if(S.mipmaps.length>0)e.texParameteri(J,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)sn(C)}function kn(C){let S=C.textures;for(let H=0,le=S.length;H<le;H++){let re=S[H];if(A(re)&&re.mipmapsAutoUpdate===!0){let ue=w(C),pe=i.get(re).__webglTexture;n.bindTexture(ue,pe),E(ue),n.unbindTexture()}}}let ct=[];function Ft(C){if(C.samples>0){if(mt(C)===!1){let{textures:S,width:H,height:le}=C,re=e.COLOR_BUFFER_BIT,ue=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=i.get(C),J=S.length>1;if(J)for(let fe=0;fe<S.length;fe++)n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let fe=0;fe<S.length;fe++){if(C.resolveDepthBuffer){if(C.depthBuffer)re|=e.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)re|=e.STENCIL_BUFFER_BIT}if(J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Ce=i.get(S[fe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ce,0)}if(e.blitFramebuffer(0,0,H,le,0,0,H,le,re,e.NEAREST),l===!0){if(ct.length=0,ct.push(e.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)ct.push(ue);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ct)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<S.length;fe++){n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.RENDERBUFFER,pe.__webglColorRenderbuffer[fe]);let Ce=i.get(S[fe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,pe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+fe,e.TEXTURE_2D,Ce,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function _e(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(C){let S=a.render.frame;if(h.get(C)!==S)h.set(C,S),C.update()}function Ge(C,S){let{colorSpace:H,format:le,type:re}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return S;if(H!==Bc&&H!==Ss)if(tt.getTransfer(H)===ft){if(le!==Ci||re!==Yn)Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ne("WebGLTextures: Unsupported texture color space:",H);return S}function Jt(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=N,this.resetTextureUnits=Q,this.getTextureUnits=Me,this.setTextureUnits=F,this.setTexture2D=ee,this.setTexture2DArray=O,this.setTexture3D=oe,this.setTextureCube=ce,this.rebindTextures=zn,this.setupRenderTarget=z,this.updateRenderTargetMipmap=kn,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=mt,this.dispose=q}function Fy(e,t){function n(i,s=Ss){let r,a=tt.getTransfer(s);if(i===Yn)return e.UNSIGNED_BYTE;if(i===nc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ic)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Xd)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===qd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wd)return e.BYTE;if(i===Vd)return e.SHORT;if(i===Yr)return e.UNSIGNED_SHORT;if(i===tc)return e.INT;if(i===$i)return e.UNSIGNED_INT;if(i===ui)return e.FLOAT;if(i===di)return e.HALF_FLOAT;if(i===Yd)return e.ALPHA;if(i===Zd)return e.RGB;if(i===Ci)return e.RGBA;if(i===vs)return e.DEPTH_COMPONENT;if(i===Ii)return e.DEPTH_STENCIL;if(i===Jd)return e.RED;if(i===sc)return e.RED_INTEGER;if(i===Ms)return e.RG;if(i===rc)return e.RG_INTEGER;if(i===ac)return e.RGBA_INTEGER;if(i===go||i===_o||i===xo||i===yo)if(a===ft)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oc||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===dc||i===fc||i===pc||i===mc||i===vo||i===gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===dc)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pc)return r.COMPRESSED_R11_EAC;if(i===mc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===vo)return r.COMPRESSED_RG11_EAC;if(i===gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_c||i===xc||i===yc||i===vc||i===Mc||i===Sc||i===bc||i===wc||i===Tc||i===Ac||i===Ec||i===Rc||i===Cc||i===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_c)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ac)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cc)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pc||i===Lc||i===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Pc)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Uc||i===Mo||i===Fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ys)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`;class ep{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:Oy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Sn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tp extends Pi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,_=null,p=typeof XRWebGLBinding<"u",x=new ep,f={},m=t.getContextAttributes(),v=null,A=null,E=[],w=[],T=new Ye,g=null,y=null,M=new It;M.viewport=new rt;let I=new It;I.viewport=new rt;let R=[M,I],B=new fh,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let Z=E[N];if(Z===void 0)Z=new $r,E[N]=Z;return Z.getTargetRaySpace()},this.getControllerGrip=function(N){let Z=E[N];if(Z===void 0)Z=new $r,E[N]=Z;return Z.getGripSpace()},this.getHand=function(N){let Z=E[N];if(Z===void 0)Z=new $r,E[N]=Z;return Z.getHandSpace()};function q(N){let Z=w.indexOf(N.inputSource);if(Z===-1)return;let ee=E[Z];if(ee!==void 0)ee.update(N.inputSource,N.frame,l||r),ee.dispatchEvent({type:N.type,data:N.inputSource})}function ne(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",G);for(let N=0;N<E.length;N++){let Z=w[N];if(Z===null)continue;w[N]=null,E[N].disconnect(Z)}P=null,D=null,x.reset();for(let N in f)delete f[N];if(e.setRenderTarget(v),u=null,d=null,h=null,i=null,A=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(T.width,T.height,!1),y!==null){let N=y.camera;N.fov=y.fov,N.zoom=y.zoom,N.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){if(s=N,n.isPresenting===!0)Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){if(a=N,n.isPresenting===!0)Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&p)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(T),!(p&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),A=new In(u.framebufferWidth,u.framebufferHeight,{format:Ci,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ee=null,O=null,oe=null;if(m.depth)oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Ii:vs,O=m.stencil?ys:$i;let ce={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(ce),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new In(d.textureWidth,d.textureHeight,{format:Ci,type:Yn,depthTexture:new ji(d.textureWidth,d.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),F.setContext(i),F.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(N){for(let Z=0;Z<N.removed.length;Z++){let ee=N.removed[Z],O=w.indexOf(ee);if(O>=0)w[O]=null,E[O].disconnect(ee)}for(let Z=0;Z<N.added.length;Z++){let ee=N.added[Z],O=w.indexOf(ee);if(O===-1){for(let ce=0;ce<E.length;ce++)if(ce>=w.length){w.push(ee),O=ce;break}else if(w[ce]===null){w[ce]=ee,O=ce;break}if(O===-1)break}let oe=E[O];if(oe)oe.connect(ee)}}function ie(N,Z){if(Z===null)N.matrixWorld.copy(N.matrix);else N.matrixWorld.multiplyMatrices(Z.matrixWorld,N.matrix);N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let{near:Z,far:ee}=N;if(x.texture!==null){if(x.depthNear>0)Z=x.depthNear;if(x.depthFar>0)ee=x.depthFar}if(B.near=I.near=M.near=Z,B.far=I.far=M.far=ee,P!==B.near||D!==B.far)i.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,D=B.far;B.layers.mask=N.layers.mask|6,M.layers.mask=B.layers.mask&-5,I.layers.mask=B.layers.mask&-3;let O=N.parent,oe=B.cameras;ie(B,O);for(let ce=0;ce<oe.length;ce++)ie(oe[ce],O);if(B.projectionMatrix.copy(M.projectionMatrix),B.projectionMatrixInverse.copy(M.projectionMatrixInverse),y===null&&N.isPerspectiveCamera)y={camera:N,fov:N.fov,zoom:N.zoom};V(N,B,O)};function V(N,Z,ee){if(ee===null)N.matrix.copy(Z.matrixWorld);else N.matrix.copy(ee.matrixWorld),N.matrix.invert(),N.matrix.multiply(Z.matrixWorld);if(N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(Z.projectionMatrix),N.projectionMatrixInverse.copy(Z.projectionMatrixInverse),N.isPerspectiveCamera)N.fov=ar*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1}this.getCamera=function(){return B},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(N){if(o=N,d!==null)d.fixedFoveation=N;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=N},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(N){return f[N]};let Q=null;function Me(N,Z){if(c=Z.getViewerPose(l||r),_=Z,c!==null){let ee=c.views;if(u!==null)e.setRenderTargetFramebuffer(A,u.framebuffer),e.setRenderTarget(A);let O=!1;if(ee.length!==B.cameras.length)B.cameras.length=0,O=!0;for(let qe=0;qe<ee.length;qe++){let He=ee[qe],ut=null;if(u!==null)ut=u.getViewport(He);else{let vt=h.getViewSubImage(d,He);if(ut=vt.viewport,qe===0)e.setRenderTargetTextures(A,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(A)}let nt=R[qe];if(nt===void 0)nt=new It,nt.layers.enable(qe),nt.viewport=new rt,R[qe]=nt;if(nt.matrix.fromArray(He.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(He.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ut.x,ut.y,ut.width,ut.height),qe===0)B.matrix.copy(nt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale);if(O===!0)B.cameras.push(nt)}let oe=i.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){h=n.getBinding();let qe=h.getDepthInformation(ee[0]);if(qe&&qe.isValid&&qe.texture)x.init(qe,i.renderState)}if(oe&&oe.includes("camera-access")&&p){e.state.unbindTexture(),h=n.getBinding();for(let qe=0;qe<ee.length;qe++){let He=ee[qe].camera;if(He){let ut=f[He];if(!ut)ut=new Io,f[He]=ut;let nt=h.getCameraImage(He);ut.sourceTexture=nt}}}}for(let ee=0;ee<E.length;ee++){let O=w[ee],oe=E[ee];if(O!==null&&oe!==void 0)oe.update(O,Z,l||r)}if(Q)Q(N,Z);if(Z.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:Z});_=null}let F=new Bf;F.setAnimationLoop(Me),this.setAnimationLoop=function(N){Q=N},this.dispose=function(){}}}var zy=new Xe,np=new Be;np.set(-1,0,0,0,1,0,0,0,1);function ky(e,t){function n(f,m){if(f.matrixAutoUpdate===!0)f.updateMatrix();m.value.copy(f.matrix)}function i(f,m){if(m.color.getRGB(f.fogColor.value,Qc(e)),m.isFog)f.fogNear.value=m.near,f.fogFar.value=m.far;else if(m.isFogExp2)f.fogDensity.value=m.density}function s(f,m,v,A,E){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(f,m);else if(m.isMeshLambertMaterial){if(r(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(f,m),d(f,m);else if(m.isMeshPhongMaterial){if(r(f,m),h(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(f,m),u(f,m),m.isMeshPhysicalMaterial)_(f,m,E)}else if(m.isMeshMatcapMaterial)r(f,m),p(f,m);else if(m.isMeshDepthMaterial)r(f,m);else if(m.isMeshDistanceMaterial)r(f,m),x(f,m);else if(m.isMeshNormalMaterial)r(f,m);else if(m.isLineBasicMaterial){if(a(f,m),m.isLineDashedMaterial)o(f,m)}else if(m.isPointsMaterial)l(f,m,v,A);else if(m.isSpriteMaterial)c(f,m);else if(m.isShadowMaterial)f.color.value.copy(m.color),f.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(f,m){if(f.opacity.value=m.opacity,m.color)f.diffuse.value.copy(m.color);if(m.emissive)f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.bumpMap){if(f.bumpMap.value=m.bumpMap,n(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===en)f.bumpScale.value*=-1}if(m.normalMap){if(f.normalMap.value=m.normalMap,n(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===en)f.normalScale.value.negate()}if(m.displacementMap)f.displacementMap.value=m.displacementMap,n(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias;if(m.emissiveMap)f.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,f.emissiveMapTransform);if(m.specularMap)f.specularMap.value=m.specularMap,n(m.specularMap,f.specularMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest;let v=t.get(m),A=v.envMap,E=v.envMapRotation;if(A){if(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(np);f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio}if(m.lightMap)f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,f.lightMapTransform);if(m.aoMap)f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,f.aoMapTransform)}function a(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map)f.map.value=m.map,n(m.map,f.mapTransform)}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,v,A){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*v,f.scale.value=A*0.5,m.map)f.map.value=m.map,n(m.map,f.uvTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function c(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,0.0001)}function d(f,m){if(m.gradientMap)f.gradientMap.value=m.gradientMap}function u(f,m){if(f.metalness.value=m.metalness,m.metalnessMap)f.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=m.roughness,m.roughnessMap)f.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,f.roughnessMapTransform);if(m.envMap)f.envMapIntensity.value=m.envMapIntensity}function _(f,m,v){if(f.ior.value=m.ior,m.diffuseRoughness>0){if(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(m.sheen>0){if(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)f.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,f.sheenColorMapTransform);if(m.sheenRoughnessMap)f.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)f.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,f.clearcoatMapTransform);if(m.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(f.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en)f.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)f.dispersion.value=m.dispersion;if(m.retroreflectivity>0)f.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)f.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,f.iridescenceMapTransform);if(m.iridescenceThicknessMap)f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(m.transmission>0){if(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap)f.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=m.thickness,m.thicknessMap)f.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)f.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap)f.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,f.specularColorMapTransform);if(m.specularIntensityMap)f.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,f.specularIntensityMapTransform)}function p(f,m){if(m.matcap)f.matcap.value=m.matcap}function x(f,m){let v=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(e,t,n,i){let s={},r={};function a(v,A){let E=A.program;i.uniformBlockBinding(v,E,s[v.id])}function o(v,A){let E=s[v.id];if(E===void 0)p(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",f);let w=A.program;i.updateUBOMapping(v,w);let T=t.render.frame;if(r[v.id]!==T)c(v),r[v.id]=T}function l(v){let A=e.createBuffer(),E=v.__size,w=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,E,w),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function c(v){let A=s[v.id],E=v.uniforms,w=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let T=0,g=E.length;T<g;T++){let y=E[T];if(Array.isArray(y))for(let M=0,I=y.length;M<I;M++)h(y[M],T,M,w);else h(y,T,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(v,A,E,w){if(u(v,A,E,w)===!0){let{__offset:T,value:g}=v;if(Array.isArray(g)){let y=0;for(let M=0;M<g.length;M++){let I=g[M],R=x(I,!0);d(I,v.__data,y),y+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,v.__data)}}function d(v,A,E){if(typeof v==="number"||typeof v==="boolean")A[E]=v;else if(v.isMatrix3)A[E]=v.elements[0],A[E+1]=v.elements[1],A[E+2]=v.elements[2],A[E+3]=0,A[E+4]=v.elements[3],A[E+5]=v.elements[4],A[E+6]=v.elements[5],A[E+7]=0,A[E+8]=v.elements[6],A[E+9]=v.elements[7],A[E+10]=v.elements[8],A[E+11]=0;else if(ArrayBuffer.isView(v))A.set(v.subarray(0,A.length-E),E);else v.toArray(A,E)}function u(v,A,E,w){let T=v.value,g=A+"_"+E;if(Array.isArray(T)){if(w[g]===void 0)w[g]=[];let y=w[g],M=!1;for(let I=0;I<T.length;I++)if(_(T[I],y,I)===!0)M=!0;return M}return _(T,w,g)}function _(v,A,E){if(A[E]===void 0){if(typeof v==="number"||typeof v==="boolean")A[E]=v;else if(ArrayBuffer.isView(v))A[E]=v.slice();else A[E]=v.clone();return!0}else{let w=A[E];if(typeof v==="number"||typeof v==="boolean"){if(w!==v)return A[E]=v,!0}else if(ArrayBuffer.isView(v))return!0;else if(w.equals(v)===!1)return w.copy(v),!0}return!1}function p(v){let A=v.uniforms,E=0,w=16;for(let g=0,y=A.length;g<y;g++){let M=Array.isArray(A[g])?A[g]:[A[g]];for(let I=0,R=M.length;I<R;I++){let B=M[I],P=Array.isArray(B.value)?B.value:[B.value],D=Array.isArray(A[g])||Array.isArray(B.value),q=E;for(let G=0,ie=P.length;G<ie;G++){let V=P[G],Q=x(V,D),Me=E%w,F=Me%Q.boundary,N=Me+F;if(E+=F,N!==0&&w-N<Q.storage)E+=w-N;if(G===0)q=E;E+=Q.storage}let ne=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new ne((E-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let T=E%w;if(T>0)E+=w-T;return v.__size=E,v.__cache={},this}function x(v,A){let E={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")E.boundary=4,E.storage=4;else if(v.isVector2)E.boundary=8,E.storage=8;else if(v.isVector3||v.isColor)E.boundary=16,E.storage=12;else if(v.isVector4)E.boundary=16,E.storage=16;else if(v.isMatrix3)E.boundary=16,E.storage=48;else if(v.isMatrix4)E.boundary=16,E.storage=64;else if(v.isTexture)Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(v))E.boundary=16,E.storage=v.byteLength;else Pe("WebGLRenderer: Unsupported uniform value type.",v);if(A===!0)E.boundary=16,E.storage=Math.ceil(E.storage/16)*16;return E}function f(v){let A=v.target;A.removeEventListener("dispose",f),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let v in s)e.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Wy(){if(gi===null)gi=new ws(Hy,16,16,Ms,di),gi.name="DFG_LUT",gi.minFilter=un,gi.magFilter=un,gi.wrapS=fo,gi.wrapT=fo,gi.generateMipmaps=!1,gi.needsUpdate=!0;return gi}class ca{constructor(e={}){let{canvas:t=nf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Yn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let p=u,x=new Set([ac,rc,sc]),f=new Set([Yn,$i,Yr,ys,nc,ic]),m=new Uint32Array(4),v=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,T=[],g=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1,R=null,B=null,P=null,D=null;this._outputColorSpace=Cn;let q=0,ne=0,G=null,ie=-1,V=null,Q=new rt,Me=new rt,F=null,N=new De(0),Z=0,ee=t.width,O=t.height,oe=1,ce=null,ke=null,qe=new rt(0,0,ee,O),He=new rt(0,0,ee,O),ut=!1,nt=new ms,vt=new Ao,At=!1,Ht=!1,Bn=new Xe,bt=new k,Wt=new rt,xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},sn=!1;function zn(){return G===null?oe:1}let z=n;function kn(b,U){return t.getContext(b,U)}let ct,Ft,_e,mt,Fe,Ge,Jt,C,S,H,le,re,ue,pe,J,te,fe,Ce,L,j,ae,he,xe;try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${ld}`);if(t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Re,!1),z===null){if(z=kn("webgl2",b),z===null)if(kn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(b){throw t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ne("WebGLRenderer: "+b.message),b}function Se(){if(ct=new ex(z),ct.init(),ae=new Fy(z,ct),Ft=new W_(z,ct,e,ae),_e=new Ny(z,ct),Ft.reversedDepthBuffer&&d)_e.buffers.depth.setReversed(!0);B=z.createFramebuffer(),P=z.createFramebuffer(),D=z.createFramebuffer(),mt=new ix(z),Fe=new vy,Ge=new Uy(z,ct,_e,Fe,Ft,ae,mt),Jt=new Q_(M),C=new n0(z),he=new G_(z,C),S=new tx(z,C,mt,he),H=new rx(z,S,C,he,mt),Ce=new sx(z,Ft,Ge),J=new V_(Fe),le=new yy(M,Jt,ct,Ft,he,J),re=new ky(M,Fe),ue=new Sy,pe=new Ry(ct),fe=new k_(M,Jt,_e,H,_,o),te=new Dy(M,H,Ft),xe=new Gy(z,mt,Ft,_e),L=new H_(z,ct,mt),j=new nx(z,ct,mt),mt.programs=le.programs,M.capabilities=Ft,M.extensions=ct,M.properties=Fe,M.renderLists=ue,M.shadowMap=te,M.state=_e,M.info=mt}if(p!==Yn)y=new ox(p,t.width,t.height,a,i,s);let we=new tp(M,z);this.xr=we,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=ct.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=ct.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(b){if(b===void 0||b===oe)return;oe=b,this.setSize(ee,O,!1)},this.getSize=function(b){return b.set(ee,O)},this.setSize=function(b,U,Y=!0){if(we.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ee=b,O=U,t.width=Math.floor(b*oe),t.height=Math.floor(U*oe),Y===!0)t.style.width=b+"px",t.style.height=U+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(ee*oe,O*oe).floor()},this.setDrawingBufferSize=function(b,U,Y){if(ee=b,O=U,oe=Y,t.width=Math.floor(b*Y),t.height=Math.floor(U*Y),y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,b,U)},this.setEffects=function(b){if(p===Yn){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(qe)},this.setViewport=function(b,U,Y,W){if(b.isVector4)qe.set(b.x,b.y,b.z,b.w);else qe.set(b,U,Y,W);_e.viewport(Q.copy(qe).multiplyScalar(zn()).round())},this.getScissor=function(b){return b.copy(He)},this.setScissor=function(b,U,Y,W){if(b.isVector4)He.set(b.x,b.y,b.z,b.w);else He.set(b,U,Y,W);_e.scissor(Me.copy(He).multiplyScalar(zn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(b){_e.setScissorTest(ut=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){ke=b},this.getClearColor=function(b){return b.copy(fe.getClearColor())},this.setClearColor=function(){fe.setClearColor(...arguments)},this.getClearAlpha=function(){return fe.getClearAlpha()},this.setClearAlpha=function(){fe.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Y=!0){let W=0;if(b){let X=!1;if(G!==null){let me=G.texture.format;X=x.has(me)}if(X){let me=G.texture.type,Te=f.has(me),ge=fe.getClearColor(),be=fe.getClearAlpha(),Ie=ge.r,Oe=ge.g,et=ge.b;if(Te)m[0]=Ie,m[1]=Oe,m[2]=et,m[3]=be,z.clearBufferuiv(z.COLOR,0,m);else v[0]=Ie,v[1]=Oe,v[2]=et,v[3]=be,z.clearBufferiv(z.COLOR,0,v)}else W|=z.COLOR_BUFFER_BIT}if(U)W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),R=b},this.dispose=function(){if(t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),y!==null)y.dispose();fe.dispose(),ue.dispose(),pe.dispose(),Ge.dispose(),Fe.dispose(),Jt.dispose(),H.dispose(),S.dispose(),he.dispose(),xe.dispose(),le.dispose(),we.dispose(),we.removeEventListener("sessionstart",nu),we.removeEventListener("sessionend",iu),rs.stop()};function de(b){b.preventDefault(),Xc("WebGLRenderer: Context Lost."),I=!0}function Ve(){Xc("WebGLRenderer: Context Restored."),I=!1;let b=mt.autoReset,U=te.enabled,Y=te.autoUpdate,W=te.needsUpdate,X=te.type;Se(),mt.autoReset=b,te.enabled=U,te.autoUpdate=Y,te.needsUpdate=W,te.type=X}function Re(b){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ye(b){let U=b.target;U.removeEventListener("dispose",ye),$e(U)}function $e(b){Et(b),Fe.remove(b)}function Et(b){let U=Fe.get(b).programs;if(U!==void 0){if(U.forEach(function(Y){le.releaseProgram(Y)}),b.isShaderMaterial||b.isNodeMaterial)le.releaseShaderCache(b)}}this.renderBufferDirect=function(b,U,Y,W,X,me){if(U===null)U=xn;let Te=X.isMesh&&X.matrixWorld.determinantAffine()<0,ge=Kp(b,U,Y,W,X);_e.setMaterial(W,Te);let be=Y.index,Ie=1;if(W.wireframe===!0){if(be=S.getWireframeAttribute(Y),be===void 0)return;Ie=2}let Oe=Y.drawRange,et=Y.attributes.position,Ee=Oe.start*Ie,je=(Oe.start+Oe.count)*Ie;if(me!==null)Ee=Math.max(Ee,me.start*Ie),je=Math.min(je,(me.start+me.count)*Ie);if(be!==null)Ee=Math.max(Ee,0),je=Math.min(je,be.count);else if(et!==void 0&&et!==null)Ee=Math.max(Ee,0),je=Math.min(je,et.count);let St=je-Ee;if(St<0||St===1/0)return;he.setup(X,W,ge,Y,be);let gt,dt=L;if(be!==null)gt=C.get(be),dt=j,dt.setIndex(gt);if(X.isMesh)if(W.wireframe===!0)_e.setLineWidth(W.wireframeLinewidth*zn()),dt.setMode(z.LINES);else dt.setMode(z.TRIANGLES);else if(X.isLine){let $t=W.linewidth;if($t===void 0)$t=1;if(_e.setLineWidth($t*zn()),X.isLineSegments)dt.setMode(z.LINES);else if(X.isLineLoop)dt.setMode(z.LINE_LOOP);else dt.setMode(z.LINE_STRIP)}else if(X.isPoints)dt.setMode(z.POINTS);else if(X.isSprite)dt.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(!ct.get("WEBGL_multi_draw")){let{_multiDrawStarts:$t,_multiDrawCounts:Ae,_multiDrawCount:rn}=X,st=be?C.get(be).bytesPerElement:1,as=Fe.get(W).currentProgram.getUniforms();for(let Kt=0;Kt<rn;Kt++)as.setValue(z,"_gl_DrawID",Kt),dt.render($t[Kt]/st,Ae[Kt])}else dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)dt.renderInstances(Ee,St,X.count);else if(Y.isInstancedBufferGeometry){let $t=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ae=Math.min(Y.instanceCount,$t);dt.renderInstances(Ee,St,Ae)}else dt.render(Ee,St)};function En(b,U,Y,W){if(R!==null&&b.isNodeMaterial)R.setObject(W,b);if(At===!0)J.setState(b,Y,!1);if(b.transparent===!0&&b.side===ci&&b.forceSinglePass===!1)b.side=en,b.needsUpdate=!0,Cr(b,U,W),b.side=lr,b.needsUpdate=!0,Cr(b,U,W),b.side=ci;else Cr(b,U,W)}this.compile=function(b,U,Y=null){if(Y===null)Y=b;if(R!==null)R.renderStart(b,U,Y);if(w=pe.get(Y),w.init(U),g.push(w),Y.traverseVisible(function(X){if(X.isLight&&X.layers.test(U.layers)){if(w.pushLight(X),X.castShadow)w.pushShadow(X)}}),b!==Y)b.traverseVisible(function(X){if(X.isLight&&X.layers.test(U.layers)){if(w.pushLight(X),X.castShadow)w.pushShadow(X)}});if(w.setupLights(),R!==null)R.updateLights(w.state.lightsArray);if(Ht=this.localClippingEnabled,At=J.init(this.clippingPlanes,Ht),At===!0)J.setGlobalState(this.clippingPlanes,U);if(R!==null)te.render(w.state.shadowsArray,Y,U);let W=new Set;if(b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let ge=me[Te];En(ge,Y,U,X),W.add(ge)}else En(me,Y,U,X),W.add(me)}),w=g.pop(),R!==null)R.renderEnd();return W},this.compileAsync=function(b,U,Y=null){let W=this.compile(b,U,Y);return new Promise((X)=>{function me(){if(W.forEach(function(Te){let be=Fe.get(Te).currentProgram;if(be===void 0||be.isReady())W.delete(Te)}),W.size===0){X(b);return}setTimeout(me,10)}if(ct.get("KHR_parallel_shader_compile")!==null)me();else setTimeout(me,10)})};let al=null;function Jp(b){if(al)al(b)}function nu(){rs.stop()}function iu(){rs.start()}let rs=new Bf;if(rs.setAnimationLoop(Jp),typeof self<"u")rs.setContext(self);this.setAnimationLoop=function(b){al=b,we.setAnimationLoop(b),b===null?rs.stop():rs.start()},we.addEventListener("sessionstart",nu),we.addEventListener("sessionend",iu),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R!==null)R.renderStart(b,U);let Y=we.enabled===!0&&we.isPresenting===!0,W=y!==null&&(G===null||Y)&&y.begin(M,G);if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(we.enabled===!0&&we.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(we.cameraAutoUpdate===!0)we.updateCamera(U);U=we.getCamera()}if(b.isScene===!0)b.onBeforeRender(M,b,U,G);if(w=pe.get(b,g.length),w.init(U),w.state.textureUnits=Ge.getTextureUnits(),g.push(w),Bn.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera)vt.setFromArrayCamera(U);else nt.setFromProjectionMatrix(Bn,Vc,U.reversedDepth);if(Ht=this.localClippingEnabled,At=J.init(this.clippingPlanes,Ht),E=ue.get(b,T.length),E.init(),T.push(E),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Te=M.xr.getDepthSensingMesh();if(Te!==null)ol(Te,U,-1/0,M.sortObjects)}if(ol(b,U,0,M.sortObjects),E.finish(),R!==null)R.updateLights(w.state.lightsArray);if(M.sortObjects===!0)E.sort(ce,ke);if(sn=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,sn)fe.addToRenderList(E,b);if(this.info.autoReset===!0)this.info.reset();if(At===!0)J.beginShadows();let X=w.state.shadowsArray;if(te.render(X,b,U),At===!0)J.endShadows();if((W&&y.hasRenderPass())===!1){let{opaque:Te,transmissive:ge}=E;if(w.setupLights(),U.isArrayCamera){let be=U.cameras;if(ge.length>0)for(let Ie=0,Oe=be.length;Ie<Oe;Ie++){let et=be[Ie];ru(Te,ge,b,et)}if(sn)fe.render(b);for(let Ie=0,Oe=be.length;Ie<Oe;Ie++){let et=be[Ie];su(E,b,et,et.viewport)}}else{if(ge.length>0)ru(Te,ge,b,U);if(sn)fe.render(b);su(E,b,U)}}if(G!==null&&ne===0)Ge.updateMultisampleRenderTarget(G),Ge.updateRenderTargetMipmap(G);if(W)y.end(M);if(b.isScene===!0)b.onAfterRender(M,b,U);if(he.resetDefaultState(),ie=-1,V=null,g.pop(),g.length>0){if(w=g[g.length-1],Ge.setTextureUnits(w.state.textureUnits),At===!0)J.setGlobalState(M.clippingPlanes,w.state.camera)}else w=null;if(T.pop(),T.length>0)E=T[T.length-1];else E=null;if(R!==null)R.renderEnd()};function ol(b,U,Y,W){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(U)}else if(b.isLight){if(w.pushLight(b),b.castShadow)w.pushShadow(b)}else if(b.isSprite){let Te=U.isArrayCamera?vt:nt;if(!b.frustumCulled||b.intersectsFrustum(Te)){if(W)Wt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Bn);let ge=H.update(b),be=b.material;if(be.visible)E.push(b,ge,be,Y,Wt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Te=U.isArrayCamera?vt:nt;if(!b.frustumCulled||b.intersectsFrustum(Te)){let ge=H.update(b),be=b.material;if(W){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();Wt.copy(b.boundingSphere.center)}else{if(ge.boundingSphere===null)ge.computeBoundingSphere();Wt.copy(ge.boundingSphere.center)}Wt.applyMatrix4(b.matrixWorld).applyMatrix4(Bn)}if(Array.isArray(be)){let Ie=ge.groups;for(let Oe=0,et=Ie.length;Oe<et;Oe++){let Ee=Ie[Oe],je=be[Ee.materialIndex];if(je&&je.visible)E.push(b,ge,je,Y,Wt.z,Ee,U)}}else if(be.visible)E.push(b,ge,be,Y,Wt.z,null,U)}}}let me=b.children;for(let Te=0,ge=me.length;Te<ge;Te++)ol(me[Te],U,Y,W)}function su(b,U,Y,W){let{opaque:X,transmissive:me,transparent:Te}=b;if(w.setupLightsView(Y),At===!0)J.setGlobalState(M.clippingPlanes,Y);if(W)_e.viewport(Q.copy(W));if(X.length>0)Aa(X,U,Y);if(me.length>0)Aa(me,U,Y);if(Te.length>0)Aa(Te,U,Y);_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ru(b,U,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Ee=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new In(1,1,{generateMipmaps:!0,type:Ee?di:Yn,minFilter:hr,samples:Math.max(4,Ft.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let me=w.state.transmissionRenderTarget[W.id],Te=W.viewport||Q;me.setSize(Te.z*M.transmissionResolutionScale,Te.w*M.transmissionResolutionScale);let ge=M.getRenderTarget(),be=M.getActiveCubeFace(),Ie=M.getActiveMipmapLevel();if(M.setRenderTarget(me),M.getClearColor(N),Z=M.getClearAlpha(),Z<1)M.setClearColor(16777215,0.5);if(M.clear(),sn)fe.render(Y);let Oe=M.toneMapping;M.toneMapping=hi;let et=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(w.setupLightsView(W),At===!0)J.setGlobalState(M.clippingPlanes,W);if(Aa(b,Y,W),Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let je=0,St=U.length;je<St;je++){let gt=U[je],{object:dt,geometry:$t,material:Ae,group:rn}=gt;if(Ae.side===ci&&dt.layers.test(W.layers)){let st=Ae.side;Ae.side=en,Ae.needsUpdate=!0,au(dt,Y,W,$t,Ae,rn),Ae.side=st,Ae.needsUpdate=!0,Ee=!0}}if(Ee===!0)Ge.updateMultisampleRenderTarget(me),Ge.updateRenderTargetMipmap(me)}if(M.setRenderTarget(ge,be,Ie),M.setClearColor(N,Z),et!==void 0)W.viewport=et;M.toneMapping=Oe}function Aa(b,U,Y){let W=U.isScene===!0?U.overrideMaterial:null;for(let X=0,me=b.length;X<me;X++){let Te=b[X],{object:ge,geometry:be,group:Ie}=Te,Oe=Te.material;if(Oe.allowOverride===!0&&W!==null)Oe=W;if(ge.layers.test(Y.layers))au(ge,U,Y,be,Oe,Ie)}}function au(b,U,Y,W,X,me){if(R!==null&&X.isNodeMaterial)R.setObject(b,X);if(b.onBeforeRender(M,U,Y,W,X,me),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(M,U,Y,W,b,me),X.transparent===!0&&X.side===ci&&X.forceSinglePass===!1)X.side=en,X.needsUpdate=!0,M.renderBufferDirect(Y,U,W,X,b,me),X.side=lr,X.needsUpdate=!0,M.renderBufferDirect(Y,U,W,X,b,me),X.side=ci;else M.renderBufferDirect(Y,U,W,X,b,me);b.onAfterRender(M,U,Y,W,X,me)}function ou(b){let U=0;for(let Y of b)if(Y.texture!==null)U++;return U}function Cr(b,U,Y){if(U.isScene!==!0)U=xn;let W=Fe.get(b),X=w.state.lights,me=w.state.shadowsArray,Te=X.state.version,ge=le.getParameters(b,X.state,me,U,Y,w.state.lightProbeGridArray),be=le.getProgramCacheKey(ge),Ie=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let Oe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;if(W.envMap=Jt.get(b.envMap||W.environment,Oe),W.envMapRotation=W.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ie===void 0)b.addEventListener("dispose",ye),Ie=new Map,W.programs=Ie,W.programVariants=new Map;let et=Ie.get(be);if(et!==void 0){if(W.currentProgram===et&&W.lightsStateVersion===Te)return cu(b,ge),et}else{if(ge.uniforms=le.getUniforms(b),R!==null&&b.isNodeMaterial)R.build(b,Y,ge);b.onBeforeCompile(ge,M),et=le.acquireProgram(ge,be),Ie.set(be,et),W.uniforms=ge.uniforms}let Ee=W.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)Ee.clippingPlanes=J.uniform;if(cu(b,ge),W.needsLights=Qp(b),W.lightsStateVersion=Te,W.needsLights)Ee.ambientLightColor.value=X.state.ambient,Ee.sunLights.value=X.state.sun,Ee.sunLightShadows.value=X.state.sunShadow,Ee.directionalLights.value=X.state.directional,Ee.directionalLightShadows.value=X.state.directionalShadow,Ee.spotLights.value=X.state.spot,Ee.spotLightShadows.value=X.state.spotShadow,Ee.rectAreaLights.value=X.state.rectArea,Ee.ltc_1.value=X.state.rectAreaLTC1,Ee.ltc_2.value=X.state.rectAreaLTC2,Ee.pointLights.value=X.state.point,Ee.pointLightShadows.value=X.state.pointShadow,Ee.hemisphereLights.value=X.state.hemi,Ee.sunShadowMatrix.value=X.state.sunShadowMatrix,Ee.sunShadowCascade.value=X.state.sunShadowCascade,Ee.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ee.spotLightMatrix.value=X.state.spotLightMatrix,Ee.spotLightMap.value=X.state.spotLightMap,Ee.pointShadowMatrix.value=X.state.pointShadowMatrix;return W.numLightProbeGrids=ou(w.state.lightProbeGridArray),W.currentProgram=et,W.uniformsList=null,et}function $p(b,U,Y,W,X){let me=Fe.get(b),Te=me.currentProgram.id+","+W+","+X,ge=me.programVariants.get(Te);if(ge===void 0)ge=Cr(b,U,Y),me.programVariants.set(Te,ge);else me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=W,me.toneMapping=X;return ge}function lu(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=la.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function cu(b,U){let Y=Fe.get(b);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Kp(b,U,Y,W,X){if(U.isScene!==!0)U=xn;Ge.resetTextureUnits();let me=U.fog,Te=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,ge=G===null?M.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:tt.workingColorSpace,be=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ie=Jt.get(W.envMap||Te,be),Oe=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,et=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!Y.morphAttributes.position,je=!!Y.morphAttributes.normal,St=!!Y.morphAttributes.color,gt=hi;if(W.toneMapped){if(G===null||G.isXRRenderTarget===!0)gt=M.toneMapping}let dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,$t=dt!==void 0?dt.length:0,Ae=Fe.get(W),rn=w.state.lights;if(At===!0){if(Ht===!0||b!==V){let xt=b===V&&W.id===ie;J.setState(W,b,xt)}}let st=!1,as=!1;if(W.version===Ae.__version){if(Ae.needsLights&&Ae.lightsStateVersion!==rn.state.version)st=!0;else if(X.isBatchedMesh&&Ae.batching===!1)st=!0;else if(!X.isBatchedMesh&&Ae.batching===!0)st=!0;else if(X.isBatchedMesh&&Ae.batchingColor===!0&&X._colorsTexture===null)st=!0;else if(X.isBatchedMesh&&Ae.batchingColor===!1&&X._colorsTexture!==null)st=!0;else if(X.isInstancedMesh&&Ae.instancing===!1)st=!0;else if(!X.isInstancedMesh&&Ae.instancing===!0)st=!0;else if(X.isSkinnedMesh&&Ae.skinning===!1)st=!0;else if(!X.isSkinnedMesh&&Ae.skinning===!0)st=!0;else if(X.isInstancedMesh&&Ae.instancingColor===!0&&X.instanceColor===null)st=!0;else if(X.isInstancedMesh&&Ae.instancingColor===!1&&X.instanceColor!==null)st=!0;else if(X.isInstancedMesh&&Ae.instancingMorph===!0&&X.morphTexture===null)st=!0;else if(X.isInstancedMesh&&Ae.instancingMorph===!1&&X.morphTexture!==null)st=!0;else if(Ae.envMap!==Ie)st=!0;else if(W.fog===!0&&Ae.fog!==me)st=!0;else if(Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection))st=!0;else if(Ae.vertexAlphas!==Oe)st=!0;else if(Ae.vertexTangents!==et)st=!0;else if(Ae.morphTargets!==Ee)st=!0;else if(Ae.morphNormals!==je)st=!0;else if(Ae.morphColors!==St)st=!0;else if(Ae.morphTargetsCount!==$t)st=!0;else if(Ae.numLightProbeGrids!==ou(w.state.lightProbeGridArray))st=!0;else if(Ae.outputColorSpace!==ge||Ae.toneMapping!==gt)as=!0}else st=!0,Ae.__version=W.version;let Kt=Ae.currentProgram;if(st===!0||as===!0){if(Kt=as===!0?$p(W,U,X,ge,gt):Cr(W,U,X),R&&W.isNodeMaterial)R.onUpdateProgram(W,Kt,Ae)}let Ea=!1,Gi=!1,os=!1,it=Kt.getUniforms(),Ot=Ae.uniforms;if(_e.useProgram(Kt.program))Ea=!0,Gi=!0,os=!0;if(W.id!==ie)ie=W.id,Gi=!0;if(Ea||V!==b){if(_e.buffers.depth.getReversed()&&b.reversedDepth!==!0)b._reversedDepth=!0,b.updateProjectionMatrix();it.setValue(z,"projectionMatrix",b.projectionMatrix),it.setValue(z,"viewMatrix",b.matrixWorldInverse);let Ct=it.map.cameraPosition;if(Ct!==void 0)Ct.setValue(z,bt.setFromMatrixPosition(b.matrixWorld));if(Ft.logarithmicDepthBuffer)it.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)it.setValue(z,"isOrthographic",b.isOrthographicCamera===!0);if(V!==b)V=b,Gi=!0,os=!0}if(Ae.needsLights){if(rn.state.sunShadowMap.length>0)it.setValue(z,"sunShadowMap",rn.state.sunShadowMap,Ge);if(rn.state.directionalShadowMap.length>0)it.setValue(z,"directionalShadowMap",rn.state.directionalShadowMap,Ge);if(rn.state.spotShadowMap.length>0)it.setValue(z,"spotShadowMap",rn.state.spotShadowMap,Ge);if(rn.state.pointShadowMap.length>0)it.setValue(z,"pointShadowMap",rn.state.pointShadowMap,Ge)}if(X.isSkinnedMesh){it.setOptional(z,X,"bindMatrix"),it.setOptional(z,X,"bindMatrixInverse");let xt=X.skeleton;if(xt){if(xt.boneTexture===null)xt.computeBoneTexture();it.setValue(z,"boneTexture",xt.boneTexture,Ge)}}if(X.isBatchedMesh){if(it.setOptional(z,X,"batchingTexture"),it.setValue(z,"batchingTexture",X._matricesTexture,Ge),it.setOptional(z,X,"batchingIdTexture"),it.setValue(z,"batchingIdTexture",X._indirectTexture,Ge),it.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null)it.setValue(z,"batchingColorTexture",X._colorsTexture,Ge)}let Gn=Y.morphAttributes;if(Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)Ce.update(X,Y,Kt);if(Gi||Ae.receiveShadow!==X.receiveShadow)Ae.receiveShadow=X.receiveShadow,it.setValue(z,"receiveShadow",X.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null)Ot.envMapIntensity.value=U.environmentIntensity;if(Ot.dfgLUT!==void 0)Ot.dfgLUT.value=Wy();if(Gi){if(it.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ae.needsLights)jp(Ot,os);if(me&&W.fog===!0)re.refreshFogUniforms(Ot,me);if(re.refreshMaterialUniforms(Ot,W,oe,O,w.state.transmissionRenderTarget[b.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let xt=A,Ct=0;for(let ni of w.state.lightProbeGridArray){if(ni.texture===null)continue;xt.textures[Ct]=ni.texture,xt.min[Ct]=ni.boundingBox.min,xt.max[Ct]=ni.boundingBox.max,xt.resolution[Ct]=ni.resolution,xt.intensity[Ct]=ni.intensity,Ct++}for(let ni in xt)xt[ni].length=Ct;Ot.probesSH.value=xt.textures,Ot.probesMin.value=xt.min,Ot.probesMax.value=xt.max,Ot.probesResolution.value=xt.resolution,Ot.probesIntensity.value=xt.intensity}la.upload(z,lu(Ae),Ot,Ge)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)la.upload(z,lu(Ae),Ot,Ge),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)it.setValue(z,"center",X.center);if(it.setValue(z,"modelViewMatrix",X.modelViewMatrix),it.setValue(z,"normalMatrix",X.normalMatrix),it.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let xt=W.uniformsGroups;for(let Ct=0,ni=xt.length;Ct<ni;Ct++){let uu=xt[Ct];xe.update(uu,Kt),xe.bind(uu,Kt)}}return Kt}function jp(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Qp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(b,U,Y){let W=Fe.get(b);if(W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Fe.get(b.texture).__webglTexture=U,Fe.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Y=Fe.get(b);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Y=0){G=b,q=U,ne=Y;let W=null,X=!1,me=!1;if(b){let ge=Fe.get(b);if(ge.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(z.FRAMEBUFFER,ge.__webglFramebuffer),Q.copy(b.viewport),Me.copy(b.scissor),F=b.scissorTest,_e.viewport(Q),_e.scissor(Me),_e.setScissorTest(F),ie=-1;return}else if(ge.__webglFramebuffer===void 0)Ge.setupRenderTarget(b);else if(ge.__hasExternalTextures)Ge.rebindTextures(b,Fe.get(b.texture).__webglTexture,Fe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Oe=b.depthTexture;if(ge.__boundDepthTexture!==Oe){if(Oe!==null&&Fe.has(Oe)&&(b.width!==Oe.image.width||b.height!==Oe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(b)}}let be=b.texture;if(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)me=!0;let Ie=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(Ie[U]))W=Ie[U][Y];else W=Ie[U];X=!0}else if(b.samples>0&&Ge.useMultisampledRTT(b)===!1)W=Fe.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(Ie))W=Ie[Y];else W=Ie;Q.copy(b.viewport),Me.copy(b.scissor),F=b.scissorTest}else Q.copy(qe).multiplyScalar(oe).round(),Me.copy(He).multiplyScalar(oe).round(),F=ut;if(Y!==0)W=B;if(_e.bindFramebuffer(z.FRAMEBUFFER,W))_e.drawBuffers(b,W);if(_e.viewport(Q),_e.scissor(Me),_e.setScissorTest(F),X){let ge=Fe.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,Y)}else if(me){let ge=U;for(let be=0;be<b.textures.length;be++){let Ie=Fe.get(b.textures[be]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+be,Ie.__webglTexture,Y,ge)}}else if(b!==null&&Y!==0){let ge=Fe.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ge.__webglTexture,Y)}ie=-1};function hu(b){let U=Fe.get(b);if(U.__readFormat!==b.format||U.__readType!==b.type)U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=Ft.textureFormatReadable(b.format),U.__typeReadable=Ft.textureTypeReadable(b.type);return U}if(this.readRenderTargetPixels=function(b,U,Y,W,X,me,Te,ge=0){if(!(b&&b.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0)be=be[Te];if(Array.isArray(be))be=be[0];if(be){let Ie=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,be);try{let Oe=b.textures[ge],et=Oe.format,Ee=Oe.type;if(b.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+ge);let je=hu(Oe);if(je.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=b.width-W&&(Y>=0&&Y<=b.height-X))z.readPixels(U,Y,W,X,ae.convert(et),ae.convert(Ee),me)}finally{_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(b,U,Y,W,X,me,Te,ge=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Fe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0)be=be[Te];if(Array.isArray(be))be=be[0];if(be)if(U>=0&&U<=b.width-W&&(Y>=0&&Y<=b.height-X)){let Ie=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,be);let Oe=b.textures[ge],et=Oe.format,Ee=Oe.type;if(b.textures.length>1)z.readBuffer(z.COLOR_ATTACHMENT0+ge);let je=hu(Oe);if(je.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.bufferData(z.PIXEL_PACK_BUFFER,me.byteLength,z.STREAM_READ),z.readPixels(U,Y,W,X,ae.convert(et),ae.convert(Ee),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);let gt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rf(z,gt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,me),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(St),z.deleteSync(gt),me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(b.image.width*W),me=Math.floor(b.image.height*W),Te=U!==null?U.x:0,ge=U!==null?U.y:0;Ge.setTexture2D(b,0),_e.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Te,ge,X,me),_e.unbindTexture()},this.copyTextureToTexture=function(b,U,Y=null,W=null,X=0,me=0){let Te,ge,be,Ie,Oe,et,Ee,je,St,gt=b.isCompressedTexture?b.mipmaps[me]:b.image;if(Y!==null)Te=Y.max.x-Y.min.x,ge=Y.max.y-Y.min.y,be=Y.isBox3?Y.max.z-Y.min.z:1,Ie=Y.min.x,Oe=Y.min.y,et=Y.isBox3?Y.min.z:0;else{let it=Math.pow(2,-X);if(Te=Math.floor(b.width*it),ge=Math.floor(b.height*it),b.isDataArrayTexture)be=gt.depth;else if(b.isData3DTexture)be=Math.floor(gt.depth*it);else be=1;Ie=0,Oe=0,et=0}if(W!==null)Ee=W.x,je=W.y,St=W.z;else Ee=0,je=0,St=0;let dt=ae.convert(U.format),$t=ae.convert(U.type),Ae;if(U.isData3DTexture)Ge.setTexture3D(U,0),Ae=z.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)Ge.setTexture2DArray(U,0),Ae=z.TEXTURE_2D_ARRAY;else Ge.setTexture2D(U,0),Ae=z.TEXTURE_2D;_e.activeTexture(z.TEXTURE0),_e.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),_e.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),_e.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let rn=_e.getParameter(z.UNPACK_ROW_LENGTH),st=_e.getParameter(z.UNPACK_IMAGE_HEIGHT),as=_e.getParameter(z.UNPACK_SKIP_PIXELS),Kt=_e.getParameter(z.UNPACK_SKIP_ROWS),Ea=_e.getParameter(z.UNPACK_SKIP_IMAGES);_e.pixelStorei(z.UNPACK_ROW_LENGTH,gt.width),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt.height),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Ie),_e.pixelStorei(z.UNPACK_SKIP_ROWS,Oe),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,et);let Gi=b.isDataArrayTexture||b.isData3DTexture,os=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let it=Fe.get(b),Ot=Fe.get(U),Gn=Fe.get(it.__renderTarget),xt=Fe.get(Ot.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Gn.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Ct=0;Ct<be;Ct++){if(Gi)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(b).__webglTexture,X,et+Ct),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,me,St+Ct);z.blitFramebuffer(Ie,Oe,Ie+Te,Oe+ge,Ee,je,Ee+Te,je+ge,z.DEPTH_BUFFER_BIT,z.NEAREST)}_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Fe.has(b)){let it=Fe.get(b),Ot=Fe.get(U);_e.bindFramebuffer(z.READ_FRAMEBUFFER,P),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,D);for(let Gn=0;Gn<be;Gn++){if(Gi)z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,it.__webglTexture,X,et+Gn);else z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,it.__webglTexture,X);if(os)z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ot.__webglTexture,me,St+Gn);else z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ot.__webglTexture,me);if(X!==0)z.blitFramebuffer(Ie,Oe,Ie+Te,Oe+ge,Ee,je,Ee+Te,je+ge,z.COLOR_BUFFER_BIT,z.NEAREST);else if(os)z.copyTexSubImage3D(Ae,me,Ee,je,St+Gn,Ie,Oe,Te,ge);else z.copyTexSubImage2D(Ae,me,Ee,je,Ie,Oe,Te,ge)}_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(os)if(b.isDataTexture||b.isData3DTexture)z.texSubImage3D(Ae,me,Ee,je,St,Te,ge,be,dt,$t,gt.data);else if(U.isCompressedArrayTexture)z.compressedTexSubImage3D(Ae,me,Ee,je,St,gt.width,gt.height,be,dt,gt.data);else z.texSubImage3D(Ae,me,Ee,je,St,Te,ge,be,dt,$t,gt);else if(b.isDataTexture)z.texSubImage2D(z.TEXTURE_2D,me,Ee,je,Te,ge,dt,$t,gt.data);else if(b.isCompressedTexture)z.compressedTexSubImage2D(z.TEXTURE_2D,me,Ee,je,gt.width,gt.height,dt,gt.data);else z.texSubImage2D(z.TEXTURE_2D,me,Ee,je,Te,ge,dt,$t,gt);if(_e.pixelStorei(z.UNPACK_ROW_LENGTH,rn),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,st),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,as),_e.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,Ea),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0)z.generateMipmap(Ae);_e.unbindTexture()},this.initRenderTarget=function(b){if(Fe.get(b).__webglFramebuffer===void 0)Ge.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)Ge.setTextureCube(b,0);else if(b.isData3DTexture)Ge.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)Ge.setTexture2DArray(b,0);else Ge.setTexture2D(b,0);_e.unbindTexture()},this.resetState=function(){q=0,ne=0,G=null,_e.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}function ip(e,t,n){let i=[],s=[],r=[],a=[],o=[],l=[],c=[];for(let[u,{leg:_,calf:p}]of t.entries()){let x=new fr,f=new fr;x.position.copy(_.position),f.position.copy(p.position),e.add(x),x.add(f),c.push(x,f);let m=[0.126,0.133,0.13,0.123,0.122,0.112,0.108,0.096,0.092,0.101,0.099,0.094,0.087,0.085,0.081];for(let v=0;v<m.length;v++)for(let A=0;A<=16;A++){let E=A*Math.PI/8,w=v*0.053,T=m[v]+0.004*Math.cos(v*2+A*0.78),g=i.length/3;i.push(x.position.x+T*Math.cos(E),x.position.y-w,T*1.12*Math.sin(E)),s.push(Math.cos(E),0.03,Math.sin(E)),r.push(A/16,w*1.5);let y=Zc.clamp((w-0.29)/0.24,0,1);if(a.push(u*2,u*2+1,0,0),o.push(1-y,y,0,0),A&&v)l.push(g-18,g-17,g,g-18,g,g-1)}}let h=new wt;for(let[u,_,p]of[["position",i,3],["normal",s,3],["uv",r,2],["skinWeight",o,4]])h.setAttribute(u,new at(_,p));h.setAttribute("skinIndex",new ur(a,4)),h.setIndex(l);let d=new To(h,n);return d.frustumCulled=!1,e.add(d),e.updateMatrixWorld(!0),d.bind(new jr(c)),()=>t.forEach(({leg:u,calf:_},p)=>{c[p*2].position.copy(u.position),c[p*2].quaternion.copy(u.quaternion),c[p*2+1].quaternion.copy(_.quaternion)})}var ha=new k;function Ln(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ha.copy(t),ha[i]=0,ha.normalize();let c=0.5*a/(a+o),h=1-ha.angleTo(e)/l;if(Math.sign(ha[n])===1)return h*c;else return o/(a+o)+c+c*(1-h)}class Wo extends dn{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new k,l=new k,c=new k(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,_=h.length/6,p=new k,x=0.5/r;for(let f=0,m=0;f<h.length;f+=3,m+=2)switch(o.fromArray(h,f),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[f+0]=c.x*Math.sign(o.x)+l.x*s,h[f+1]=c.y*Math.sign(o.y)+l.y*s,h[f+2]=c.z*Math.sign(o.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/_)){case 0:p.set(1,0,0),u[m+0]=Ln(p,l,"z","y",s,n),u[m+1]=1-Ln(p,l,"y","z",s,t);break;case 1:p.set(-1,0,0),u[m+0]=1-Ln(p,l,"z","y",s,n),u[m+1]=1-Ln(p,l,"y","z",s,t);break;case 2:p.set(0,1,0),u[m+0]=1-Ln(p,l,"x","z",s,e),u[m+1]=Ln(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),u[m+0]=1-Ln(p,l,"x","z",s,e),u[m+1]=1-Ln(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),u[m+0]=1-Ln(p,l,"x","y",s,e),u[m+1]=1-Ln(p,l,"y","x",s,t);break;case 5:p.set(0,0,-1),u[m+0]=Ln(p,l,"x","y",s,e),u[m+1]=1-Ln(p,l,"y","x",s,t);break}}static fromJSON(e){return new Wo(e.width,e.height,e.depth,e.segments,e.radius)}}var vr={x:0,z:-26},da={x:0,z:30},fa=[],on=[];function an(e,t,n,i,s,r,a){e.push({x:t,z:n,w:i,d:s,h:r,kind:a})}for(let e of[-1,1]){let t=(n,i,s,r,a,o)=>an(fa,e*n,e*i,s,r,a,o);t(0,64,52,0.6,0.84,"parapet"),t(0,91,52,0.6,2.6,"wall");for(let n of[-25.8,25.8])t(n,77.5,0.5,27,1.2,"parapet");t(-12,72,6,5,3.8,"shed"),t(16,82,6,6,4.1,"shed"),t(6,69,3.4,2,1.96,"vent"),t(-3,76,4,2,1.08,"crate"),t(-19,82,4,3,2,"vent"),t(12,65,3,0.8,1.8,"crate"),t(-21,66,3,1,1.75,"crate"),t(2,87,4,1.5,1.95,"vent"),t(22,72,3,3,1.05,"crate");for(let n=-24;n<=24;n+=8)an(on,e*8,n,1.6,1.6,12,"column");for(let n of[-17,22])an(on,e*13,n,3,1.4,1.85,"box");for(let n of[-13,6,17])an(on,e*4.8,n,5.5,1.4,1.18,"counter");an(on,e*10,-28,11,2,4.5,"wall"),an(on,e*16,0,0.5,68,12,"marble"),an(on,e*11,33,10,1,12,"marble")}an(on,0,-31,32,1,12,"marble");an(on,0,33,12,1,12,"glass");an(on,0,-29,8,2,6,"vault");an(on,0,0,3.3,2.2,2.5,"monument");var Vy=fa.map((e)=>({...e,x:e.z,z:-e.x,w:e.d,d:e.w})),Xy=[...fa,...Vy],sp=[[],[],[]];for(let e of[-1,1])for(let[t,n,i,s,r,a,o]of[[1,-15,66,6,1.4,1.24,"crate"],[1,4,79,2,2,1.1,"crate"],[1,15,72,6,5,3.6,"shed"],[2,-5,68,4,1.3,1.7,"vent"],[2,18,76,5,1,2.45,"wall"],[2,-14,86,7,1.4,1.26,"crate"]])an(sp[t],n*e,i*e,s,r,a,o);var qy=sp.map((e)=>[[...fa,...e],[...Xy,...e,...e.map((t)=>({...t,x:t.z,z:-t.x,w:t.d,d:t.w}))]]);function xi(e=0,t=!1){return qy[e][+t]}var wn={duel:{name:"Northline",boxes:fa},heist:{name:"Meridian Bank",boxes:on}};function Vo(e,t){if(e==="heist")return[-15.3,15.3,-29.8,32];if(t===2)return[64.75,90.2,-25,25];if(t===3)return[-90.2,-64.75,-25,25];return t===0?[-25,25,64.75,90.2]:[-25,25,-90.2,-64.75]}function Mr(e,t,n,i=0.36){return e.some((s)=>Math.abs(s.x-t)<s.w/2+i&&Math.abs(s.z-n)<s.d/2+i)}function ua(e,t,n,i=0){let s=0,r=1;for(let[a,o]of[["x","w"],["y","h"],["z","d"]]){let l=a==="y"&&Math.abs(n.x)<30&&n.kind&&n.z>=-35&&(n.z<=-24||n.kind==="marble")?2.4:0,c=a==="y"?n.y??(n.h-l)/2:n[a],h=(n[o]+l)*0.5+i,d=c-e[a];if(Math.abs(t[a])<0.000000001){if(Math.abs(d)>h)return 1/0;continue}let u=(d-h)/t[a],_=(d+h)/t[a];if(s=Math.max(s,Math.min(u,_)),r=Math.min(r,Math.max(u,_)),s>r)return 1/0}return s}function Kn(e,t,n,i=0,s){let r=1/0;for(let a of e==="heist"?on:xi(s?.map,s?.format===2))r=Math.min(r,ua(t,n,a,i));if(e==="heist"&&!i){for(let a of Mh(s))r=Math.min(r,ua(t,n,a));if(Math.min(t.z,t.z+n.z)<-18||Math.max(Math.abs(t.x),Math.abs(t.x+n.x))>10.45)r=Math.min(r,Yy(t,n))}return r}function Nt(e,t){if(Math.abs(e)>40)return 0;if(t<-19&&t>-40)return Math.max(-2.4,(t+19)*0.4);if(Math.abs(e)>10.5&&Math.abs(t)<14)return Math.min(2.8,(14-Math.abs(t))*0.4);return 0}var rp=[da,{x:-12,z:30},{x:12,z:30}],yr=[];for(let e of[-1,1]){for(let t=-14;t<14;t++)an(on,e*10.5,t+0.5,0.28,1,0.86+Nt(11,t+0.5),"rail");for(let t of[-13,6,17])for(let n of[-1.72,1.72])yr.push({x:4.8*e+n,y:1.44,z:t,w:0.59,h:0.32,d:0.059,kind:"screen"});for(let t of[-8,8])yr.push({x:e*5,y:1.4,z:t+(e<0?1:0),w:2.25,h:2.8,d:0.035,kind:"pane"})}an(on,13,0,2.15,1.3,4.1,"desk");for(let e of[-1,1])an(on,14.75,e*3,2.5,0.23,5.4,"office");var Fi=[-1,1].map((e)=>({x:e*4.85,z:-19,w:4,d:0.22,h:3.4,kind:"door"}));function Mh(e){return e?.mode==="heist"?Fi.filter((t,n)=>!e.open?.[n]):[]}function Yy(e,t){let n=Math.max(1,Math.ceil(Math.hypot(t.x,t.z)/0.5)),i=(s)=>e.y+s*t.y<Nt(e.x+s*t.x,e.z+s*t.z);for(let s=1;s<=n;s++)if(i(s/n)){let r=(s-1)/n,a=s/n;for(let o=0;o<9;o++){let l=(r+a)/2;if(i(l))a=l;else r=l}return a}return 1/0}var Zy=new Wo(1,1,1,1,0.12);function Jy(){let e=new Uint8Array(16384);for(let n=0;n<4096;n++){let i=211+Math.round(14*Math.sin((n%64+Math.floor(n/64))*1.57)+16*Math.cos(n*2.15));e.set([i,i,i,255],4*n)}let t=new ws(e,64,64);return t.needsUpdate=!0,t.magFilter=un,t.generateMipmaps=!0,t.minFilter=ec,t}var ap=Jy(),op=new dn,yi=new Ni(1,16,12),$y=new Qi(1,1,1,24),Sh=new Map;function Ke(e,t,n,i,s,r,a,o,l=op){let c=Sh.get(t);if(!c){if(c=new $n({color:t,roughness:0.72,metalness:0.16}),[5462348,3751217,4870470,5001284,2632744,2369834].includes(t))c.map=ap,c.bumpMap=ap,c.bumpScale=0.013,c.metalness=0;if([3357761,4015433,5726046].includes(t))c.metalness=0.48,c.roughness=0.32;Sh.set(t,c)}let h=new pt(l===op&&Math.min(r,a,o)>0.048?Zy:l,c);return h.position.set(n,i,s),h.scale.set(r,a,o),e.add(h),h}function Nn(e,t,n,i,s,r,a,o=!0){let l=Ke(e,t,n,i,s,r,a,r,$y);if(o)l.rotation.x=Math.PI/2;return l}function Xo(e,t=[]){let n=new Map;for(let i of e.children){if(!i.isMesh||i.isInstancedMesh||i.isSkinnedMesh||t.includes(i))continue;let s=i.geometry.id+"/"+i.material.id;if(!n.has(s))n.set(s,[]);n.get(s).push(i)}for(let i of n.values()){if(i.length<2)continue;let s=i[0],r=new pi(s.geometry,s.material,i.length);i.forEach((a,o)=>{a.updateMatrix(),r.setMatrixAt(o,a.matrix),e.remove(a)}),e.add(r)}return e}function Ky(e=!0){let t=new _t,n=5396299,i=1646114,s=3357761,r=5726046,a=(...d)=>Ke(t,...d),o=(...d)=>Nn(t,...d);a(5396299,0,0,-0.45,0.088,0.12,0.84),a(1646114,0,0.062,-0.42,0.073,0.028,0.7),a(5396299,0,-0.02,-0.03,0.106,0.17,0.29),t.userData.mag=a(1646114,0,-0.11,-0.35,0.074,0.16,0.12),o(3357761,0,0.02,-1.02,0.025,0.5),o(1646114,0,0.02,-1.31,0.045,0.28);for(let d=0;d<8;d++)o(3357761,0,0.02,-1.245-d*0.018,0.046,0.005);for(let d=0;d<22;d++)a(3357761,0,0.082,-0.15-d*0.028,0.086,0.012,0.015);for(let d of[-1,1]){for(let u=0;u<9;u++)a(1646114,0.044*d,0.008,-0.51-u*0.04,0.004,0.032,0.027);for(let u of[-0.18,-0.39])a(1646114,d*0.022,0.118,u,0.026,0.088,0.05),a(5726046,d*0.035,0.109,u,0.015,0.015,0.015)}let l=0.16;o(1646114,0,l,-0.32,0.052,0.5),o(3357761,0,l,-0.53,0.081,0.17);for(let d of[-0.61,-0.5,-0.4,-0.19,-0.12,-0.1,-0.065])o(1646114,0,l,d,d<-0.49?0.084:0.069,0.019);o(1646114,0,l,-0.098,0.08,0.12),o(5726046,0,l,-0.04,0.078,0.008),o(1646114,0,l,-0.036,0.071,0.009);let c=o(1587011,0,l,-0.03,0.063,0.005);c.material=new bn({vertexShader:`varying vec3 v;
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
      }`});for(let d=0;d<44;d++){let u=d*2*Math.PI/44;a(3357761,0.08*Math.sin(u),l+0.08*Math.cos(u),-0.12,0.006,0.006,0.048)}o(3357761,0,0.222,-0.28,0.046,0.095,!1),o(1646114,0,0.258,-0.28,0.053,0.039,!1),o(1646114,0.056,l,-0.28,0.043,0.08).rotation.z=Math.PI/2;for(let d=0;d<25;d++){let u=d*2*Math.PI/25;a(d%5===0?16116683:5726046,0.053*Math.sin(u),0.254,-0.28+0.053*Math.cos(u),0.003,d%5===0?0.018:0.009,0.003)}let h=new _t;if(t.add(h),Ke(h,3357761,0.078,0.054,-0.2,0.12,0.018,0.018),Ke(h,1646114,0.132,0.054,-0.2,0.033,0.03,0.03,yi),t.userData.bolt=h,e){let d=t.children.length;a(5001284,-0.19,-0.23,-0.39,0.129,0.142,0.5).rotation.set(0.69,-0.67,0.2),a(1646114,-0.075,-0.117,-0.528,0.13,0.13,0.14,yi);for(let _=0;_<4;_++)a(2567981,0.048,-0.038,-0.51-_*0.033,0.026,0.069,0.017,yi);lp(t,d),a(1646114,0.09,-0.117,-0.12,0.092,0.115,0.16,yi);for(let _=0;_<3;_++)a(3423286,0.134,-0.115,-0.15+_*0.043,0.05,0.055,0.021,yi)}return Xo(t,[t.userData.mag])}function pa(e,t=!0){if(e===2)return Ky(t);let n=new _t,i=e===1,s=e===3,r=1580064,a=4015433,o=2633004,l=6777703,c=2632744,h=(...f)=>Ke(n,...f),d=(...f)=>Nn(n,...f),u=s?6501406:4868411,_=(f,m,v,A,E,w,T,g)=>{let y=h(4870470,f,m,v,A,E,w);return y.rotation.set(T,g,0),y},p=new _t;n.add(p),n.userData.mag=p;let x=(...f)=>Ke(p,...f);if(i){x(r,0,-0.137,-0.024,0.054,0.141,0.061).rotation.x=-0.25,x(a,0,-0.202,-0.015,0.069,0.017,0.085);let f=new _t;n.add(f),n.userData.slide=f;let m=(...v)=>Ke(f,...v);m(a,0,0.02,-0.14,0.062,0.059,0.28),m(r,0,0.051,-0.135,0.056,0.012,0.265),m(o,0,0.018,0.002,0.054,0.046,0.013),m(r,0,0.048,-0.18,0.038,0.021,0.046);for(let v of[-1,1]){for(let A=0;A<8;A++)m(r,v*0.031,0.018,-0.02-A*0.006,0.003,0.043,0.0025).rotation.x=0.17;m(r,v*0.019,0.064,-0.026,0.02,0.022,0.024),m(13041651,v*0.016,0.066,-0.013,0.006,0.006,0.002)}m(r,0,0.064,-0.256,0.01,0.02,0.014),m(16742957,0,0.069,-0.247,0.005,0.009,0.004),h(o,0,-0.027,-0.126,0.061,0.04,0.23),h(r,0,-0.112,-0.038,0.065,0.168,0.081).rotation.x=-0.25,h(a,0,-0.083,-0.098,0.024,0.016,0.082),h(o,0,-0.067,-0.136,0.023,0.044,0.012),d(r,0,0.019,-0.273,0.019,0.041)}else{let f=s?-0.62:-0.83;if(h(a,0,-0.006,-0.173,0.086,0.101,0.35),h(r,0,0.045,-0.167,0.09,0.031,0.34),h(o,0,-0.098,-0.08,0.069,0.16,0.087).rotation.x=-0.32,h(u,0,0.012,-0.42,0.087,0.095,s?0.22:0.38),d(r,0,0.013,f+0.125,0.024,0.33),d(a,0,0.013,f-0.027,0.034,0.09),s){d(a,0,0.065,-0.402,0.026,0.3);for(let m of[-0.33,-0.46,-0.516])h(r,0,0.024,m,0.091,0.126,0.02);for(let m=0;m<9;m++){let v=m/9;x(o,0,-0.07-0.171*v,-0.237-0.093*v*v,0.066,0.041,0.113).rotation.x=0.75*v}for(let m=0;m<8;m++)h(9062948,0,-0.021,-0.34-m*0.02,0.089,0.032,0.017);h(r,0,0.059,-0.57,0.018,0.134,0.022)}else{for(let m=0;m<8;m++)h(r,0,0.026,-0.353-m*0.03,0.091,0.014,0.02),h(l,0,-0.002,-0.353-m*0.03,0.091,0.009,0.017);x(r,0,-0.138,-0.257,0.071,0.23,0.127).rotation.x=0.17;for(let m=0;m<7;m++)x(a,0,-0.085-m*0.024,-0.247-m*0.004,0.074,0.006,0.121)}for(let m=0;m<25;m++)h(a,0,0.065,-0.015-m*0.018,0.086,0.01,0.011);for(let m of[-1,1]){for(let v=0;v<4;v++)h(l,m*0.044,-0.01,-0.05-v*0.073,0.006,0.011,0.012);h(r,m*0.026,0.087,-0.127,0.017,0.045,0.065)}if(h(r,0,0.094,-0.129,0.106,0.026,0.075),s){for(let m of[-1,1])h(a,m*0.048,0.145,-0.127,0.012,0.088,0.047);h(a,0,0.187,-0.127,0.095,0.013,0.047)}else{for(let m=0;m<20;m++){let v=m*Math.PI/10;h(m%2?r:o,0.055*Math.cos(v),0.154+0.055*Math.sin(v),-0.132,0.012,0.021,0.099).rotation.z=v}h(r,0.064,0.151,-0.13,0.038,0.044,0.049),d(a,0,0.215,-0.129,0.024,0.02,!1)}}if(t)for(let f of[-1,1]){let m=n.children.length,v=!i&&f<0,A=v?-0.425:-0.052,E=v?-0.057:f*0.044,w=v?-0.068:-0.119;_(f*0.147,-0.265,A+0.177,0.129,0.13,0.46,0.65,f*0.48),h(c,E,w,A,0.079,0.085,0.104,yi);for(let T=0;T<4;T++)h(T%2?3291701:c,v?0.022:E*0.8,w+0.046-T*0.027,A-0.055,0.055,0.021,0.041,yi);if(h(r,E,w-0.046,A+0.063,0.134,0.052,0.071).rotation.x=0.56,f<0)lp(n,m)}return Xo(n)}function lp(e,t){let n=new _t;for(let i of e.children.slice(t))n.add(i);e.add(n),e.userData.support=n;for(let i=0;i<3;i++)Ke(n,3423028,-0.098,-0.109-i*0.012,-0.379,0.09,0.015,0.053,yi)}function cp(e,t,n){let{mag:i,support:s,bolt:r,slide:a}=e.userData,o=1-t.reload/(t.reloadLength||1),l=Math.min(1,n*2),c=Math.max(0,Math.sin((o-0.18)*Math.PI/0.61))*(o<0.8?1:0);if(i)i.userData.rest??=i.position.clone(),i.position.copy(i.userData.rest),i.position.y-=c*0.29,i.position.x-=c*0.065,i.rotation.z=c*(t.emptyReload?0.5:0.22);if(s)s.position.set(-c*0.05,-c*0.27-0.06*l,l*[0.19,0,0.17,0.17][t.weapon]),s.rotation.z=l*0.18;if(r)r.rotation.z=0.8*Math.max(0,1-Math.abs(t.cool-0.86)*2.3);if(a&&t.ammo===0)a.position.z=0.037}function Dn(e,t,n,i,s,r,a,o=r){return Ke(e,t,n,i,s,r,a,o,yi)}function Sr(){let e=new _t,t=new _t,n=new _t;e.add(t),t.add(n),n.position.set(0,1.43,0);let i=3751217,s=5462348,r=2369834,a=1448730,o=15226659,l=[];for(let p of[-1,1]){let x=new _t,f=new _t;e.add(x),x.position.set(p*0.125,0.86,0),x.add(f),f.position.y=-0.41,l.push({leg:x,calf:f}),Ke(x,i,p*0.084,-0.203,0.005,0.1,0.161,0.17),Dn(f,r,0,-0.023,-0.084,0.094,0.104,0.055),Dn(f,a,0,-0.359,-0.046,0.11,0.105,0.182),Ke(f,a,0,-0.422,-0.051,0.181,0.041,0.281),Dn(n,s,p*0.237,-0.083,-0.092,0.091,0.209,0.11).rotation.x=0.48,Nn(n,o,p*0.237,-0.104,-0.096,0.1,0.062,!1).rotation.x=0.48,Dn(n,i,p*0.183,-0.09,-0.311,0.075,0.088,0.229).rotation.x=0.54,Dn(n,a,p*0.122,0.046,-0.468,0.081,0.076,0.112),Dn(t,r,p*0.16,1.363,-0.132,0.051,0.15,0.09)}Dn(t,s,0,1.14,0,0.26,0.399,0.21),Ke(t,r,0,1.212,0,0.449,0.416,0.403),Ke(t,i,0,1.225,0.224,0.4,0.5,0.124);for(let p=-1;p<=1;p++)Ke(t,s,p*0.141,1.121,-0.21,0.131,0.218,0.092),Ke(t,i,p*0.141,1.19,-0.263,0.134,0.058,0.023);for(let p=0;p<3;p++)Ke(t,4409407,0,1.3+p*0.032,-0.205,0.354,0.015,0.019);Dn(t,a,0,1.61,-0.047,0.157,0.201,0.164),Dn(t,10121814,0,1.648,-0.189,0.114,0.038,0.022),Ke(t,1318434,0,1.651,-0.206,0.193,0.035,0.022),Dn(t,i,0,1.756,-0.03,0.191,0.142,0.191),Ke(t,r,0,1.714,-0.058,0.35,0.045,0.377);for(let p of[-1,1])Dn(t,r,0.154*p,1.64,-0.018,0.052,0.085,0.065);Ke(t,i,0,1.755,-0.234,0.127,0.065,0.054);let c=[0,1,2,3].map((p)=>{let x=pa(p,!1);return x.scale.setScalar(0.8),x.position.set(0.058,0.06,-0.258),n.add(x),x}),h=Dn(n,16777215,0.066,0.12,-0.8,0.055,0.055,0.055);h.material=new qt({color:16767878});let d=Ke(t,12286258,0,1.15,0.36,0.5,0.47,0.21);for(let p of[-1,1]){Ke(t,5534331,p*0.057,1.652,-0.214,0.101,0.049,0.025,yi),Ke(t,13293258,p*0.057,1.669,-0.235,0.069,0.005,0.006),Ke(t,i,p*0.139,1.222,-0.241,0.043,0.37,0.027),Ke(t,a,p*0.172,1.674,0.031,0.06,0.155,0.107);for(let x=0;x<4;x++)Ke(t,r,p*0.181,1.01+x*0.051,-0.221,0.057,0.025,0.046)}for(let p=-3;p<=3;p++)Ke(t,4409407,p*0.021,1.56,-0.198,0.012,0.042,0.031);Xo(t,[d]),Xo(n,[h]);let u=new pt(new ea(0.48,22),new qt({color:463382,transparent:!0,opacity:0.33,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=0.06,e.add(u);let _=ip(e,l,Sh.get(s));return e.traverse((p)=>{if(p.isMesh&&p!==u)p.castShadow=!0}),e.userData={upper:t,legs:l,flame:h,bag:d,rig:n,guns:c,shadow:u,skin:_},e}function br(e,t,n,i,s=0){let{upper:r,legs:a,flame:o,bag:l,rig:c,guns:h}=e.userData,d=e.userData,u=Math.max(0,n-(d.time??n));d.time=n;let _=u>0.3||!u?1:1-Math.exp(-u*14);d.stride=(d.stride||0)+(Math.min(1,t.speed/3)-(d.stride||0))*_,d.crouch=(d.crouch||0)+(Number(t.low)-(d.crouch||0))*_,d.shadow.visible=s<0.1;let p=d.stride,x=t.walk,f=d.crouch,m=Math.min(1,Math.max(0,1-(n-t.hitAt)/0.24));e.position.set(t.x,Nt(t.x,t.z)+0.22*s,t.z),e.rotation.set(-0.18*s,-t.yaw,s*1.46,"YXZ"),r.position.y=-0.59*f+Math.cos(x*2)*0.021*p+Math.sin(n*3)*0.006,r.rotation.set(-0.038*p+0.112*m,0.062*Math.sin(x)*p,-t.lean*0.048+0.22*m+0.24*s),a.forEach(({leg:v,calf:A},E)=>{let w=x+E*Math.PI,T=0.09+Math.max(0,Math.cos(w))*0.86*p+f*1.71+0.45*s;v.position.y=0.855-f*0.39,v.rotation.z=(E?1:-1)*(0.08+f*0.28+s*0.27)+Math.cos(w)*t.lean*0.32,v.rotation.x=T*0.5+Math.sin(w)*p*(f?0.29:0.53),A.rotation.x=-T;let g=0.05*Math.max(0,Math.cos(w))*p;v.position.y=0.84-0.32*f+g-0.07*Math.abs(Math.sin(w))*p,A.rotation.z=s*(E?-0.47:0.28)}),d.skin(),l.visible=i,c.position.y=1.43-(t.using?0.24:0)-Math.min(0.2,s*0.3),c.rotation.x=t.pitch+t.kick*2-(t.reload?0.64:t.draw?0.53:t.scope?0.005:0.19)-p*0.085-0.53*s,c.rotation.z=(t.reload?0.65:0)+Math.cos(x)*p*0.074,h.forEach((v,A)=>v.visible=A===t.weapon),o.visible=t.hp>0&&t.kick>0.017,o.position.z=[-0.99,-0.515,-1.43,-0.795][t.weapon],o.scale.setScalar(0.088)}var ot=[{name:"AR-15",tag:"Semi-auto",detail:"Precise follow-up shots",capacity:30,reserve:90,reload:1.97,interval:0.15,draw:0.34,velocity:850,damage:[100,39,27],recoil:0.023,spread:0.002,hip:0.037,fov:36,scale:0.52,ads:0.16,rate:1.23},{name:"Pistol",tag:"Sidearm",detail:"Quick draw and reload",capacity:15,reserve:45,reload:1.29,interval:0.173,draw:0.18,velocity:360,damage:[100,34,22],recoil:0.041,spread:0.0048,hip:0.031,fov:48,scale:0.7,ads:0.11,rate:1.55},{name:"M-24",tag:"Sniper",detail:"8× scope · Bolt action",capacity:5,reserve:20,reload:2.65,interval:1.55,draw:0.48,velocity:785,damage:[100,100,65],recoil:0.045,spread:0.00016,hip:0.021,fov:9.6,scale:0.145,ads:0.24,rate:1},{name:"Draco",tag:"Auto",detail:"Hold fire for a burst",capacity:30,reserve:60,reload:2.3,interval:0.1,draw:0.31,velocity:630,damage:[90,32,23],recoil:0.029,spread:0.009,hip:0.054,fov:44,scale:0.64,ads:0.15,rate:1.12,auto:!0}],Tt=2,Un=(e)=>Number.isInteger(e)&&e>=0&&e<ot.length;function hp(e){let t=Un(e)?e:2;return{weapon:t,ammo:ot[t].capacity,spare:ot[t].reserve,inventory:ot.map((n)=>[n.capacity,n.reserve]),draw:0,hitAt:-10,walk:0,lean:0}}function bh(e,t){if(!Un(t)||e.weapon===t)return;e.inventory[e.weapon]=[e.ammo,e.spare],e.weapon=t,[e.ammo,e.spare]=e.inventory[t],e.reload=e.scope=e.cool=e.kick=0,e.draw=ot[t].draw}function up(e,t){return{scope:!!(e.Mouse2||e.Space&&!t||e.aimLatch),held:!!(e.Mouse0||e.KeyF)}}function dp(e,t,n){if(t==="Space"&&n&&!e.Space)e.aimLatch=!e.aimLatch;e[t]=!0}class wh{constructor(e){this.renderer=new ca({canvas:e,alpha:!0,antialias:!0}),this.camera=new It(31,1,0.01,20),this.scene=new Ki;let t=new mi(16768946,3.5);t.position.set(-1,3,2);let n=new mi(11265791,5);n.position.set(1,1,-2),this.models=ot.map((i,s)=>pa(s,!1)),this.person=Sr(),this.scene.add(t,n,new es(13297407,5392969,1.7),...this.models,this.person)}draw(e,t,n){if(e-(this.last??-40)<40)return;this.last=e;let i=e/1000,s=this.renderer.domElement,r=s.clientWidth,a=s.clientHeight;if(!a||!r)return;if(r!==this.w||a!==this.h)this.w=r,this.h=a,this.renderer.setSize(r,a,!1),this.camera.aspect=r/a,this.camera.updateProjectionMatrix();this.person.visible=n;for(let[o,l]of this.models.entries())l.visible=o===t&&!n;if(n)this.camera.position.set(0,1.27,3.9),this.camera.lookAt(0,1,0),br(this.person,{x:0,z:0,walk:0,low:!1,speed:0,hp:100,hitAt:-10,weapon:t,kick:0,yaw:Math.PI-0.4+Math.sin(i*0.54)*0.4,pitch:-0.07,lean:0},i,!1);else{let o=this.models[t],l=[0.46,0.15,0.66,0.33][t],c=1.22+0.48*Math.sin(i*0.62);o.rotation.set(0.08,c,-0.12,"YXZ"),o.position.copy(new k(0,0,l).applyQuaternion(o.quaternion)),this.camera.position.set(0,0.12,[1.75,0.78,2.67,1.62][t]/Math.min(1,this.camera.aspect*0.67)),this.camera.lookAt(0,0,0)}this.renderer.render(this.scene,this.camera)}}var fp={device:0,speeds:[1,1],fov:68,quality:1,minimal:!1,ads:[1,1,1,1],skin:0,binds:{},past:[],totals:{shots:0,hits:0,headshots:0,damage:0,longest:0,extractions:0}};function pp(e,t,n,i,s){for(let r of Object.keys(e.totals)){let a=Number.isFinite(i[r])?Math.max(0,i[r]):0;if(r==="longest")e.totals[r]=Math.max(a,e.totals[r]);else e.totals[r]+=a}e.past.unshift({mode:t,score:n,opponent:s}),e.past.length=Math.min(10,e.past.length)}var wr={KeyW:"Forward",KeyA:"Left",KeyS:"Back",KeyD:"Right",Space:"Aim",KeyF:"Fire",KeyR:"Reload",KeyC:"Crouch",KeyE:"Interact",KeyQ:"Camera",KeyI:"Inspect",ShiftLeft:"Sprint / steady"};function qo(e,t){if(e==="ShiftRight")e="ShiftLeft";return Object.keys(wr).find((n)=>(t[n]||n)===e)||(wr[e]?"Unbound":e)}var Je=0.016666666666666666;var Tr=9.81,ht=(e,t,n)=>Math.min(n,Math.max(t,e)),Mt=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),fn=(e)=>Nt(e.x,e.z)+(e.low?1.04:1.64),mp=(e,t)=>({x:t.x-e.x,y:t.y-e.y,z:t.z-e.z});function pn(e={}){let t=(i)=>Number.isFinite(e?.[i])?e[i]:0,n={yaw:t("yaw")%(2*Math.PI),pitch:ht(t("pitch"),-1.47,1.47),x:ht(t("x"),-1,1),z:ht(t("z"),-1,1)};for(let i of["scope","held","fire","run","low","reload","use","focus"])n[i]=!!e?.[i];if(n.fire&&Number.isFinite(e?.ray?.yaw)&&Number.isFinite(e?.ray?.pitch))n.ray={yaw:e.ray.yaw%(2*Math.PI),pitch:ht(e.ray.pitch,-1.6,1.6)};if(n.fire&&Number.isSafeInteger(e.shot)&&e.shot>0)n.shot=e.shot;if(Un(e?.slot))n.slot=e.slot;return n}function gp(e="duel",t=0,n=[Tt,Tt],i){let s=e==="duel"&&i?Hn(i.format,i.rule,i.map,i.names):Hn(0,2,0,["You","Opponent"]),r=s.names.map((o,l)=>l);if(e==="duel")n=r.map(()=>Tt);let a={mode:e,...s,loadout:n.map((o)=>e==="heist"&&Un(o)?o:Tt),stats:r.map(()=>({kills:0,deaths:0,shots:0,hits:0,headshots:0,extractions:0,damage:0})),robber:t,round:1,scores:r.map(()=>0),time:0,phase:"ready",timer:3,events:[]};return xp(a),a}function _p(e,t,n=0){let i=e.mode==="heist",s=Xt(e,t),r=n?[2,-7,10,-10][n%4]:e.round%2?2:-6,a=e.format===1?(t<2?-8:9)+(n%2?2:0):r,o=(i?e.robber===t:s%2===0)?1:-1;return{id:t,deck:s,life:n,shield:n?1.35:0,x:i?0:o*(s>=2?82:a),z:i?o===1?25:-17:o*(s>=2?-a:82),yaw:(o===1?0:Math.PI)-(s>=2?Math.PI/2:0),pitch:0,low:!1,scope:0,stamina:100,hp:100,...hp(e.loadout[t]),...e.mode==="duel"&&e.rule===2?{spare:10}:{},cool:0,reload:0,speed:0,steady:!1,winded:!1,kick:0}}function xp(e){e.players=e.names.map((t,n)=>_p(e,n)),Object.assign(e,{broken:[],open:[!1,!1],power:!0,escape:rp[e.round===1?0:1+Math.floor(Math.random()*2)],alarmAt:0,replay:null,loot:!1,progress:0,bullets:[],timer:3,phase:"ready",reason:"",winner:-1})}function Ah(e,t){let n=(0.00145+0.003*(1-e.stamina/100)+e.speed*0.0016)*(e.low?0.68:1)*(e.steady?0.11:1);return{yaw:e.yaw+(e.drift||0)+Math.sin(1.73*t)*n,pitch:e.pitch+Math.cos(2.82*t)*n*0.64+e.kick}}function Yo(e,t,n,i,s,r){e.yaw=t.yaw,e.pitch=t.pitch,e.low=t.low;let a=t.run&&t.z>0&&!e.low&&!t.scope&&!e.winded;if(e.steady=t.focus&&t.scope&&!e.winded&&!e.reload,e.stamina=ht(e.stamina+s*(a?-16:e.steady?-21:10),0,100),!e.stamina)e.winded=!0;if(e.stamina>23)e.winded=!1;e.scope=t.scope&&!e.reload&&!e.draw?e.scope+s:0;let l=(a?6.1:e.low?1.55:t.scope?1.3:3.25)*(i?0.8:1)*s/Math.max(1,Math.hypot(t.x,t.z)),c=Math.cos(t.yaw),h=Math.sin(t.yaw),[d,u,_,p]=Vo(n,e.deck??e.id),x=ht(e.x+(t.x*c+t.z*h)*l,d,u),f=ht(e.z+(t.x*h-t.z*c)*l,_,p),m={x:e.x,z:e.z},v=r&&n==="heist"?wn[n].boxes.concat(Mh(r)):n==="heist"?wn[n].boxes:xi(r?.map,r?.format===2);if(!Mr(v,x,e.z))e.x=x;if(!Mr(v,e.x,f))e.z=f;e.speed=Mt(e,m)/s,e.walk+=Mt(e,m)*(e.low?6:4.4),e.lean+=(t.x-e.lean)*Math.min(1,s*10)}function jy(e,t,n){if(e.mode==="heist")bh(t,n.slot);let i=ot[t.weapon];if(t.drift=(t.drift||0)*Math.exp(-Je*9),t.kick*=Math.exp(-Je*(t.weapon===Tt?7:14)),t.cool=Math.max(0,t.cool-Je),t.draw>0){t.draw=Math.max(0,t.draw-Je);return}if(t.reload>0){if(t.reload=Math.max(0,t.reload-Je),!t.reload){let u=Math.min(t.spare,i.capacity-t.ammo);t.ammo+=u,t.spare-=u}return}if(t.cool>0.000001)return;if(n.reload&&t.ammo<i.capacity&&t.spare){t.emptyReload=!t.ammo,t.reloadLength=t.reload=i.reload*(t.emptyReload?1.14:1),t.scope=0,e.events.push({type:"reload",id:t.id,slot:t.weapon});return}if(!(n.fire||i.auto&&n.held)||!t.ammo)return;t.shield=0;let s=n.fire&&n.ray?n.ray:Ah(t,e.time),r=t.scope>=i.ads?t.weapon===Tt?0:i.spread:i.hip,a=s.yaw+(Math.random()-0.5)*r,o=s.pitch+(Math.random()-0.5)*r,l=i.velocity*Math.cos(o),c={x:t.x,y:fn(t),z:t.z},h={...c,origin:c,id:t.id,slot:t.weapon,vx:Math.sin(a)*l,vy:Math.sin(o)*i.velocity,vz:-Math.cos(a)*l,life:0,from:e.players.map(({x:u,z:_,yaw:p,walk:x,low:f})=>({x:u,z:_,yaw:p,walk:x,low:f}))};e.bullets.push(h),e.events.push({type:"fire",id:t.id,slot:t.weapon,...c}),e.stats[t.id].shots++,t.ammo--,t.cool=i.interval;let d=[[0.13,-0.22,0.17],[-0.17,0.12],[0.08],[-0.31,0.18,0.41,-0.19,0.27,0.34,-0.45]][t.weapon];t.drift+=d[(i.capacity-t.ammo-1)%d.length]*i.recoil,t.firedAt=e.time,t.report={x:t.x,z:t.z},t.kick=Math.min(0.1,t.kick+i.recoil)}function Th(e,t,n){if(e.phase="result",e.timer=4,e.reason=n,e.winner=t,t>=0&&e.rule!==1)yp(e,t)}function yp(e,t){e.scores.forEach((n,i)=>{if(Xt(e,i)===Xt(e,t))e.scores[i]++})}function Qy(e,t,n,i){let s={x:t.vx*Je,y:t.vy*Je-Tr*Je*Je*0.5,z:t.vz*Je};t.vy-=Tr*Je,t.life+=Je;let r=Kn(e.mode,t,s,0,e),a="";if(s.y<0&&(e.mode==="heist"&&Math.min(t.z,t.z+s.z)>=-18||Math.abs(t.z)>64||e.format===2&&Math.abs(t.x)>64)&&t.y+s.y<0)r=Math.min(r,-t.y/s.y);let o;for(let l of e.players){if(Xt(e,l.id)===Xt(e,t.id)||l.shield>0||!l.hp)continue;let c=n?.lookup(l.id,i?.[t.id]||0)||l,h=fn(c);for(let[d,u,_,p]of[["Headshot",h,0.34,0.36],["Chest",h-0.46,0.54,0.56],["Leg",(h+Nt(c.x,c.z)-0.74)/2,0.48,h-Nt(c.x,c.z)-0.74]]){let x=ua(t,s,{x:c.x,y:u,z:c.z,w:_,h:p,d:_});if(x<r)r=x,a=d,o=l}}if(e.mode==="heist")yr.forEach((l,c)=>{if(e.broken.includes(c)||ua(t,s,l)>=r)return;e.broken.push(c),e.events.push({type:"shatter",...l})});for(let l of["x","y","z"])t[l]+=s[l]*Math.min(r,1);if(!a&&!t.pass&&e.players.some((l)=>l.id!==t.id&&Mt(t,l)<4&&Math.abs(t.y-fn(l))<2.2))t.pass=!0,e.events.push({type:"near",id:t.id,x:t.x,z:t.z});if(r===1/0)return t.life<0.55;if(e.events.push({type:a?"blood":"dust",x:t.x,y:t.y,z:t.z,id:t.id,victim:o?.id}),a){let l=ot[t.slot].damage[a==="Headshot"?0:a==="Chest"?1:2],c=e.stats[t.id];if(c.hits++,c.damage+=Math.min(l,o.hp),o.hitAt=e.time,o.hp=Math.max(0,o.hp-l),!o.hp){if(a==="Headshot")c.headshots++;let h=t.life-Je*(1-r),d=Math.round(Mt(t,t.origin));if(c.longest=Math.max(c.longest||0,d),c.kills++,e.stats[o.id].deaths++,o.down=e.time,o.speed=0,e.frag={at:e.time,by:t.id,victim:o.id,zone:a,meters:d},e.rule===1){if(yp(e,t.id),e.scores[t.id]<e.goal)return!1}else if(e.players.some((u)=>u.hp&&Xt(e,u.id)!==Xt(e,t.id)))return!1;e.replay={victim:o.id,damage:l,id:t.id,slot:t.slot,origin:t.origin,from:t.from[o.id],impact:{x:t.x,y:t.y,z:t.z},flight:h,meters:d,zone:a},Th(e,t.id,a+"  /  "+d+" m")}}return!1}function Zo(e,t,n,i){if(n?.record(e),e.phase==="over")return;if(e.time+=Je,e.timer-=Je,e.phase==="ready"&&e.mode==="heist")for(let s of e.players)bh(s,t[s.id]?.slot),s.draw=0;if(e.phase!=="live"){if(e.timer<=0)if(e.phase==="ready")e.phase="live",e.timer=e.mode==="heist"?150:[65,600,150][e.rule];else if(Math.max(...e.scores)>=e.goal)e.phase="over";else e.round++,e.robber=1-e.robber,xp(e);return}for(let s of e.players){if(!s.hp){if(e.rule===1&&e.time-s.down>=2.5)e.players[s.id]=_p(e,s.id,s.life+1);continue}s.shield=Math.max(0,s.shield-Je);let r=t[s.id];if(Yo(s,r,e.mode,e.loot&&s.id===e.robber,Je,e),e.mode==="heist"&&r.use&&!s.using){if(Fi.forEach((a,o)=>{if(Math.abs(s.x-a.x)<2.45&&Math.abs(s.z-a.z)<2.1&&(!e.open[o]||!e.players.some((l)=>Mr([a],l.x,l.z))))e.open[o]=!e.open[o]}),Mt(s,{x:13,z:0})<2.55)e.power=!e.power}s.using=r.use,jy(e,s,r)}if(e.bullets=e.bullets.filter((s)=>e.phase==="live"&&Qy(e,s,n,i)),e.phase!=="live")return;if(e.mode==="heist"){let s=e.players[e.robber],r=e.loot?e.escape:vr;if(Mt(s,r)<2.65&&t[s.id].use&&s.speed<0.3){if(e.progress+=Je/(e.loot?1.5:4),e.progress>=1)if(e.loot)e.stats[e.robber].extractions++,Th(e,e.robber,"Cash extracted");else e.progress=0,e.loot=!0,e.alarmAt=e.time,e.events.push({type:"alarm"})}else e.progress=0}if(e.rule===1&&e.timer<=0)e.timer=600;if(e.phase==="live"&&e.timer<=0)Th(e,e.mode==="heist"?1-e.robber:-1,e.mode==="heist"?"Bank secured":"Time expired")}class Eh{constructor(){this.reset()}reset(){this.round=0,this.time=-1,this.frames=[],this.previous=null}draw(e,t,n,i,s,r){if(e.phase!=="live"||!e.players[t].hp)return this.reset(),e;if(e.round!==this.round)this.reset(),this.round=e.round;if(e.time!==this.time){if(this.time=e.time,this.frames.push({t:s,players:e.players}),this.frames.length>8)this.frames.shift()}let a={...e.players[t]},o=ht((r||50)*0.001+(s-this.frames.at(-1).t)/1000,0,0.16);while(o>0)Yo(a,n,e.mode,e.loot&&e.robber===t,Math.min(Je,o),e),o-=Je;if(this.previous&&Mt(this.previous,a)<1.3){let _={...this.previous};Yo(_,n,e.mode,e.loot&&e.robber===t,Math.max(0.001,i),e);for(let p of["x","z"])a[p]+=(_[p]-a[p])*Math.exp(-i*14)}this.previous=a;let l=s-65;while(this.frames.length>2&&this.frames[1].t<l)this.frames.shift();let[c,h=c]=this.frames,d=ht((l-c.t)/Math.max(1,h.t-c.t),0,1),u=e.players.map((_,p)=>{if(p===t)return a;let x=c.players[p],f=h.players[p];if(x.life!==f.life||_.hp===0)return _;let m={...f};for(let A of["x","z","walk","pitch","lean"])m[A]=x[A]+(f[A]-x[A])*d;let v=f.yaw-x.yaw;return m.yaw=x.yaw+Math.atan2(Math.sin(v),Math.cos(v))*d,m});return{...e,players:u}}}class Rh{poses=[];record(e){if(this.round!==e.round)this.round=e.round,this.poses=[];if(this.poses.push(e.players.map(({x:t,z:n,low:i})=>({x:t,z:n,low:i}))),this.poses.length>16)this.poses.shift()}lookup(e,t){return this.poses.at(-1-Math.min(this.poses.length-1,Math.round(ht(t,0,180)/1000/Je)))?.[e]}}var ev=["M6 15H24L32 11H47V8H59V12H91L96 15H109V13H115V20H95V22H63L66 36H55L51 24H41L37 34H29L32 22H23L8 27H5Z M39 11V5H51V11Z","M29 11H34V8H38V11H80V8H84V19H59L55 24H47L43 36H28L34 20H29Z M49 19V22H54L56 19Z","M3 18H26L36 15H67V17H101V15H117V20H72L62 24H48V30H39V23H34L30 33H23L26 23L3 28Z M31 8L39 9H53L61 6V14L53 12H47V16H42V12H31Z","M15 13H48L55 10H74L76 14H90V8H94V15H106V20H75L68 23H59Q59 30 68 34L56 38Q49 34 48 23H36L31 35H22L26 22H15Z M38 14V7H51V13Z"];function Ch(){return'<fieldset id="loadout"><legend>Starting weapon</legend><div>'+ot.map((e,t)=>'<button type="button" data-slot="'+t+'"><b>'+(t+1)+"</b><span>"+e.name+'</span><svg viewBox="0 0 120 40" aria-hidden="true"><path d="'+ev[t]+'" fill-rule="evenodd"/></svg></button>').join("")+'</div><small id="spec"></small></fieldset>'}function vp(e,t){let n=document.getElementById("loadout");if(!n)return;let i=[...n.querySelectorAll("button")];function s(r){let a=ot[r];i.forEach((o,l)=>o.setAttribute("aria-pressed",String(r===l))),n.querySelector("small").textContent=a.detail+"   /   "+a.capacity+" rounds"}i.forEach((r,a)=>r.onclick=()=>{s(a),t(a)}),s(e)}class Jo{frames=[];capture(e){if(e.round!==this.round||e.time<this.end)this.frames=[],this.round=e.round,this.end=-1;if(e.phase!=="live"||e.time-this.end<0.048)return;if(this.frames.push({at:e.time,players:e.players.map((t)=>({...t}))}),this.end=e.time,this.frames.length>46)this.frames.shift()}sample(e,t){if(!this.frames.length)return null;let n=this.end-e.replay.flight-1.55*(1-t),i=this.frames.findIndex((o)=>o.at>=n);if(i===-1)i=this.frames.length-1;let s=this.frames[i],r=this.frames[Math.max(0,i-1)],a=ht((n-r.at)/Math.max(0.001,s.at-r.at),0,1);return r.players.map((o,l)=>{let c=s.players[l],h={...o};for(let u of["x","z","walk","pitch","kick","lean","speed"])h[u]+=a*(c[u]-o[u]);let d=c.yaw-o.yaw;return h.yaw+=a*Math.atan2(Math.sin(d),Math.cos(d)),h})}}function Ih(e,t){let{origin:n,impact:i,flight:s}=e;return new k(n.x+(i.x-n.x)*t,n.y+(i.y-n.y)*t+Tr*0.5*s*s*t*(1-t),n.z+(i.z-n.z)*t)}function Mp(e){let t=e.replay,n=4-e.timer-0.12;if(!t||e.phase!=="result"||n<0||n>2.48)return null;let i=n/2.48,s=n<0.59,r=1-(1-ht((n-0.59)/1.15,0,1))**1.8,a=e.players[t.victim??1-t.id],o=t.from,l=(d)=>o[d]+(a[d]-o[d])*r,c={...a,x:l("x"),z:l("z"),walk:l("walk"),hp:r<1?100:0,hitAt:r<1?-10:1.74,low:r<0.5?o.low:a.low},h=ht((n-1.74)/0.68,0,1);return{time:i,intro:s,elapsed:n,u:r,target:c,fall:h*h*(3-2*h),point:Ih(t,r)}}class Ph{constructor(){this.trail=new pt(new Qi(0.008,0.001,1,7),new qt({color:16761946,transparent:!0,opacity:0.87})),this.round=new pt(new Ni(1,14,10),new $n({color:15707495,metalness:0.63,roughness:0.23,emissive:6628352}))}stage(e,t,n,i){let s=n.replay,r=Ih(s,1).sub(Ih(s,0)),a=r.length();r.normalize();let o=new k(-r.z,0,r.x).normalize(),l=(n.round+s.id+s.slot)%2?1:-1;o.multiplyScalar(l);let c=i.point;if(i.intro&&i.shooter){this.clear();let x=i.shooter,f=new k(x.x,Nt(x.x,x.z)+(x.low?0.93:1.45),x.z),m=r.clone().multiplyScalar(-1.8+i.elapsed).addScaledVector(o,0.89);m.y=0.38,t.position.copy(f).addScaledVector(m,Math.min(1,Kn(n.mode,f,m,0,n)*0.9)),t.fov=46,t.lookAt(f.addScaledVector(r,1.45)),t.updateProjectionMatrix(),t.updateMatrixWorld();return}let h=Math.min(1.6,a*i.u);this.trail.visible=this.round.visible=i.u<1,this.trail.position.copy(c).addScaledVector(r,-h/2),this.trail.scale.y=h,this.trail.quaternion.setFromUnitVectors(new k(0,1,0),r),this.round.position.copy(c),this.round.scale.set(0.017,0.017,0.052),this.round.quaternion.setFromUnitVectors(new k(0,0,1),r),e.add(this.trail,this.round);let d=ht(1-(1-i.u)*a/5,0,1),u=new k().copy(r).multiplyScalar(-0.66-1.9*d);u.addScaledVector(o,0.21+0.56*d+0.47*i.fall),u.y+=0.105+0.36*d+0.29*i.fall;let _=Kn(n.mode,c,u,0,n);t.position.copy(c).addScaledVector(u,Math.min(1,_*0.88)),t.position.y=Math.max(Nt(t.position.x,t.position.z)+0.24,t.position.y);let p=c.clone().addScaledVector(r,1.55*(1-d));p.y-=d*(0.15+0.66*i.fall),t.fov=39,t.lookAt(p),t.rotateZ(-0.065*(1-i.time)),t.updateProjectionMatrix(),t.updateMatrixWorld()}clear(){this.round.removeFromParent(),this.trail.removeFromParent()}caption(e,t,n,i,s,r){let a=i.replay,o=n*0.098;e.fillStyle="#060b10",e.fillRect(0,0,t,o),e.fillRect(0,n-o,t,o),e.textAlign="left",e.fillStyle="#ff7841",e.font="bold 13px monospace",e.fillText("●  SHOT REPLAY     /     "+(a.id===r?"YOUR SHOT":"OPPONENT"),t*0.05,o*0.6),e.fillStyle="white",e.font="bold 16px monospace",e.fillText(ot[a.slot].name.toUpperCase()+"    /    "+a.zone.toUpperCase()+"    /    "+a.meters+" m    /    "+Math.round(a.flight*1000)+" ms    /    "+a.damage+" DMG",t*0.05,n-o*0.4),e.textAlign="right",e.font="bold 12px monospace",e.fillText("ENTER   SKIP",t*0.95,o*0.6),e.fillStyle="#ff7841",e.fillRect(0,n-o,t*s.time,2)}}function tv(e,t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d");i.fillStyle="#f1eadc",i.fillRect(0,0,512,512);for(let a=0;a<105;a++){i.strokeStyle=a%3?"#60534219":"#ffffff8a",i.lineWidth=t()*2,i.beginPath();let o=t()*900-150;for(let l=0;l<=512;l+=4)o+=1.5+(t()-0.5)*10,i.lineTo(o+9*Math.sin(l*0.037+a),l);i.stroke()}let s=new Di(n);s.wrapS=s.wrapT=Ji,s.repeat.set(5,8),s.colorSpace=Cn,s.anisotropy=4;let r=new pt(new Sn(31.6,51.8),new $n({map:s,bumpMap:s,bumpScale:0.014,roughness:0.29,metalness:0.08,transparent:!0,opacity:0.36,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(0,0.031,7),r.renderOrder=-3,r.receiveShadow=!0,e.add(r)}function Sp(e,t,n,i,s,r,a,o,l){let c=e.userData.animate,u=new _t;e.add(u);let _=e.children.find((w)=>w.isHemisphereLight),p=[],x=[],f=[],m=[];a.castShadow=!0,Object.assign(a.shadow.camera,{left:-31,right:31,top:36,bottom:-36,far:145}),a.shadow.camera.updateProjectionMatrix(),a.shadow.mapSize.set(1536,1536),a.shadow.normalBias=0.03,a.shadow.bias=-0.0003,e.add(a.target);let v=new dn,A=new Po;A.colorWrite=!1,A.depthWrite=!1;let E=new pi(v,A,(t?wn.heist.boxes:xi(o,l)).length);if((t?wn.heist.boxes:xi(o,l)).forEach(({x:w,z:T,h:g,w:y,d:M},I)=>E.setMatrixAt(I,new Xe().makeScale(y,g,M).setPosition(w,g/2,T))),E.castShadow=!0,u.add(E),t){tv(e,r);for(let y=0;y<24;y++){let M=-19.125-y*0.25;n(0,Nt(0,M)-0.14,M,32,0.28,0.25,7432801),n(0,Nt(0,M),M+0.11,32,0.018,0.025,12818775)}n(0,-2.55,-28,32,0.3,6,5067345),n(0,4.6,-27.46,32,0.45,5.6,2504246);for(let y of[-1,1]){n(15.79*y,-1.2,-25,0.3,2.41,12,2504246),n(8*y,3.4,-24.85,15.8,2,0.35,2504246),i(8*y,2.39,-24.82,15.4,0.039,0.19,16762499),n(13.1*y,1.38,0,5.16,2.84,14,4280402);for(let M=0;M<28;M++)for(let I of[-1,1]){let R=I*(7.125+M*0.25),B=Nt(11,R);n(13.1*y,B/2,R,5.18,B,0.25,5396567),n(13.1*y,B,R+I*0.108,5.18,0.025,0.022,12818775)}s(e,"G A L L E R Y",y*12.9,4.8,-7,6,0.64);for(let M=-18;M<32;M+=4)i(15.54*y,5,M,0.04,4.6,3.45,9940909),n(y*14.2,8.3,M,2.8,0.12,3.87,2504246)}for(let[y,M]of[0,-12,12].entries()){let I=Ke(e,2412187,M,0.06,30,4,0.05,3);if(I.material=new qt({color:6750161,transparent:!0,opacity:0.16}),m.push(I),y){n(M,1.8,32.4,4,3.6,0.23,2504246),s(e,"E X I T",M,3.92,32.17,4,0.54,!0,"#adffdc");for(let R of[-1,1])n(M+R,1.65,32.23,1.87,3.25,0.13,5072485)}}for(let{x:y,z:M,w:I,h:R,d:B}of Fi){let P=new _t;e.add(P),P.position.set(y,0,M),Ke(P,2504246,0,R/2,0,I,R,B);for(let D=0;D<13;D++)Ke(P,5858914,0,D*0.255+0.16,0,I,0.225,B+0.035);Ke(P,15496739,0,0.18,0,I,0.09,B+0.058),x.push(P),n(y,3.72,M,I+0.12,0.64,0.43,2504246)}for(let y of yr){let M=Ke(e,16777215,y.x,y.y,y.z,y.w,y.h,y.d);if(M.material=y.kind==="pane"?new $n({color:10676977,transparent:!0,opacity:0.23,roughness:0.18,depthWrite:!1}):new qt({color:3634567}),f.push(M),y.kind==="pane")for(let I of[-1,1])n(y.x+I*y.w/2,y.y,y.z,0.04,y.h,0.05,12818775)}s(e,"S E C U R I T Y",13,5.45,3.2,5,0.62);for(let y of[-1,1])n(13+y*0.5,4.43,0,0.9,0.55,0.16,2504246),i(13+y*0.5,4.43,0.09,0.81,0.43,0.02,4508074);let w=new wt,T=[];for(let y=0;y<1150;y++)T.push((r()-0.5)*27,r()*10,(r()-0.5)*53);w.setAttribute("position",new at(T,3));let g=new pr(w,new Ts({size:0.017,color:16772546,opacity:0.53,transparent:!0,depthWrite:!1}));u.add(g),u.userData.motes=g}else for(let w of[-1,1])for(let[T,g,y]of[[6,69,1.96],[-19,82,2]]){let M=new _t;M.position.set(T*w,y+0.16,g*w),u.add(M),p.push(M),Nn(M,2504246,0,0.06,0,0.17,0.15,!1);for(let I=0;I<4;I++)Ke(M,2504246,0,0,0,0.21,0.045,1.76).rotation.y=I*Math.PI/4;for(let I of[-0.9,0.9])n(T*w+I,y+0.12,g*w,0.04,0.15,1.93,2504246)}e.userData.animate=(w,T,g)=>{if(c?.(w),u.visible=T>0,t){x.forEach((M,I)=>M.position.y=w.open[I]?3.35:0),f.forEach((M,I)=>M.visible=!w.broken.includes(I)),m.forEach((M)=>M.visible=w.loot&&M.position.x===w.escape.x),u.userData.motes.position.set(Math.cos(w.time*0.34),Math.sin(w.time*0.6)*0.55,0);let y=w.loot?Math.min(1,0.4+(w.time-w.alarmAt)/16):0;_.intensity=w.power?1.72-y*0.6:0.45,a.intensity=w.power?1.88-y*0.65:0.33,_.color.set(w.power?16774370:10470382).lerp(new De(16734777),y*(0.45+0.3*Math.sin(w.time*6)))}else{let y=w.players[g];if(e.userData.rain)e.userData.rain.position.set(y.x,-(w.time*17%10),y.z);a.target.position.set(y.x,0,y.z),a.position.set(y.x+54,52,y.z-28),e.userData.sky.material.uniforms.clock.value=w.time,p.forEach((M)=>M.rotation.y=w.time*3.5),e.userData.snow.position.x=Math.sin(w.time*0.31)*6}}}function bp(e,t,n,i){let s=t?32:51.6,r=t?63:26,a=document.createElement("canvas");a.width=t?768:1536,a.height=t?1536:768;let o=a.getContext("2d");if(o.scale(a.width/s,a.height/r),o.translate(s/2,r/2-n),o.fillStyle=t?"#100d16a6":"#1a33451a",o.fillRect(-s/2,n-r/2,s,r),t){o.save(),o.transform(1,-0.19,0.12,1,-1.7,0),o.shadowBlur=24,o.shadowColor="#ffe3aa9c";for(let h=-10;h<=10;h++)for(let d=-3;d<=3;d++)o.fillStyle="rgba(255,228,180,"+(0.24+i()*0.085)+")",o.fillRect(d*2,h*4,1.84,3.68);o.restore();for(let h of[-1,1])for(let d=-26;d<30;d+=4){let u=h*7.1,_=o.createRadialGradient(u,d,0,u,d,3);_.addColorStop(0,"#ffc4654a"),_.addColorStop(1,"#ffbf6000"),o.fillStyle=_,o.fillRect(u-3,d-3,6,6)}}else{for(let h=0;h<3100;h++)o.fillStyle=i()>0.6?"#f2fdff37":"#22333f11",o.fillRect(i()*s-s/2,n+(i()-0.5)*r,i()*0.52,0.012+i()*0.03);for(let h of[-23,-9,9,23])for(let d=0;d<26;d++)o.fillStyle="#233f4d20",o.fillRect(h+d%2*0.24+i()*0.08,n-10+d*0.77,0.16,0.315)}for(let h of wn[t?"heist":"duel"].boxes){if(Math.abs(h.z-n)>r/2+1)continue;let d=-h.h*(t?0.29:1.16),u=h.h*(t?0.15:0.63),_=h.x-h.w/2,p=_+h.w,x=h.z-h.d/2,f=x+h.d;o.shadowBlur=t?9:4,o.shadowColor="#12182698",o.beginPath(),o.moveTo(_,x),o.lineTo(p,x),o.lineTo(p,f),o.lineTo(p+d,f+u),o.lineTo(_+d,f+u),o.lineTo(_+d,x+u),o.closePath(),o.fillStyle=t?"#16131661":"#23354976",o.fill(),o.shadowBlur=18,o.fillStyle="#0f1a2299",o.fillRect(_,x,h.w,h.d)}if(o.shadowBlur=0,t)for(let h=0;h<144;h++){let d=(i()-0.5)*25,u=i()*55-26;o.save(),o.translate(d,u),o.rotate(i()*3),o.fillStyle=i()<0.37?"#a2ae8fdd":"#ede6d8db",o.fillRect(0,0,0.145,0.215),o.fillStyle="#493e343f",o.fillRect(0.02,0.034,0.1,0.04),o.restore()}let l=new Di(a);l.colorSpace=Cn,l.anisotropy=4;let c=new pt(new Sn(s,r),new qt({map:l,transparent:!0,depthWrite:!1}));if(c.rotation.x=-Math.PI/2,c.position.set(0,t?0.037:0.016,n),t)c.material.map.repeat.y=0.8,c.material.map.offset.y=0.15,c.scale.y=0.8,c.position.z=6.3;c.renderOrder=-2,e.add(c)}function wp(e,t,n,i,s,r,a){if(!t){for(let u of[-1,1]){bp(e,!1,u*77.5,r);let _=-u*49,p=-u*115;if(a!==1){for(let x of[-0.86,0.86])n(_+x,5,p,0.26,68,0.3,8474683),n(_+6,32+x,p,46,0.24,0.32,9327680);for(let x=0;x<24;x++)n(_-17+x*2,32,p,0.16,1.8,0.25,7622981),n(_,-28+x*2.55,p,1.8,0.18,0.26,7622981);n(_-15,31,p,4,3.4,2.2,2437945),n(_+3,32,p,2.6,2.4,2.4,9591346),n(_+23,24,p,0.087,16,0.08,2437945),n(_+23,16,p,0.54,0.74,0.51,12745017),i(_,39.2,p,0.37,0.37,0.37,16738870)}for(let x=0;x<2;x++){let f=u*(24.5+x*0.32);n(f,0.15,u*78,0.2,0.21,21,7174004);for(let m=0;m<6;m++)n(f,0.15,u*(68+m*3.8),0.26,0.24,0.14,2437945)}for(let x=0;x<17;x++)n(u*(x*3-24),0.46,u*64.33,0.021,0.75,0.05,4609372),n(u*(x*3-24),0.71,u*64.36,0.33,0.066,0.055,13661224);for(let x of wn.duel.boxes.filter((f)=>Math.sign(f.z)===u&&f.kind==="shed")){n(x.x,x.h+0.24,x.z,2.7,0.43,1.8,2437945),n(x.x,x.h+0.48,x.z,2.77,0.06,1.85,13951201);for(let f=0;f<6;f++)n(x.x-1.1+f*0.45,x.h+0.26,x.z,0.064,0.27,1.87,8949392)}}return}bp(e,!0,1,r);let c=[];for(let u of[-1,1]){for(let _=-24;_<=24;_+=8){let p=8*u;for(let x=0;x<7;x++)n(p-0.68+0.225*x,4.88,_,0.045,7.19,1.62,9931895);for(let x of[1.11,7.34,7.61])n(p,x,_,1.68,0.063,1.68,12096606);if(_%16===0){let x=5.96*u;n(x,6.51,_,2,3.74,0.07,931640);for(let f of[-0.94,0.94])n(x+f,6.51,_,0.04,3.74,0.08,12096606);for(let f of[-1.76,1.76])n(x,6.51+f,_,2,0.04,0.08,12096606);for(let f of[-1,1])s(e,"M",x,6.81,_+f*0.06,8.8,1.6,f<0,"#ebca92");for(let f=-1;f<=1;f++)n(x,5.72+f*0.083,_,0.77-0.1*Math.abs(f),0.019,0.088,12096606)}}for(let _=-28;_<=28;_+=4){for(let p=-2;p<=2;p++)n(15.49*u,4.8,_+p*0.64,0.11,5.64,0.033,12096606);for(let p of[2.28,4.83,6.98])n(15.45*u,p,_,0.09,0.06,3.6,12096606);for(let p of[6.04,7.74])n(7.1*u,p,_,0.46,0.11,0.46,12096606)}for(let[_,p]of[-13,6,17].entries()){let x=4.8*u;for(let f=-2;f<=2;f++)n(x+f,0.595,p,0.041,0.78,1.435,12096606),n(x+f,0.62,p,0.84,0.62,1.418,4796714);for(let f of[-1.72,1.72])n(x+f,1.222,p,0.62,0.036,0.36,2437945),n(x+f,1.302,p,0.21,0.14,0.14,2437945);for(let f=0;f<3;f++)n(x,1.221+f*0.049,p,0.33,0.047,0.157,9741432),n(x,1.224+f*0.049,p,0.05,0.048,0.163,15261622)}for(let _=-3;_<=3;_++)for(let p=0;p<5;p++){let x=10*u+_*1.3;n(x,1.12+p*0.54,-26.966,1.25,0.51,0.088,5593941),n(x+0.12,1.12+p*0.54,-26.915,0.23,0.041,0.033,12096606)}for(let _ of[-18,18]){let p=Nn(e,16726307,u*7.08,3.13,_===18?16:-16,0.14,0.24,!1);p.material=new qt({color:13255465}),c.push(p)}}for(let u of[-1,1])s(e,"M",0,1.66,u*1.108,7,1.13,u<0);let h=new _t;h.position.set(0,0.46,-27.39);for(let u=0;u<4;u++)Ke(h,15384704,0,0,0,0.09,2.33,0.13).rotation.z=u*Math.PI/4;e.add(h);let d=new gr(16725271,0,17,1.55);d.position.set(0,4.7,-23),e.add(d),e.userData.animate=(u)=>{let _=u.loot?0.55+0.45*Math.sin(u.time*9):u.progress;h.rotation.z=(u.loot?1:u.progress)*Math.PI*1.5,d.intensity=_*43,c.forEach((p)=>p.material.color.setScalar(0.12).setRGB(0.23+_,0.022+_*0.08,0.017))}}var Oi,$o;function Tp(e,t,n,i,s,r,a,o){let l=n===1,c=n===2,h=e.children.find((_)=>_.isHemisphereLight);if(c)e.fog.color.set(3425893),e.fog.density=0.0039,h.color.set(11656959),h.groundColor.set(7558262),h.intensity=1.1,o.color.set(8497919),o.intensity=1.22;else if(l)e.fog.color.set(10795725),o.color.set(16764054),o.intensity=2.6;$o??=new ia().load("ridge.webp"),$o.colorSpace=Cn,$o.wrapS=po;let d=t.material.uniforms;d.horizon={value:$o},d.variant={value:n},t.material.fragmentShader=`uniform sampler2D horizon;uniform float variant;uniform float clock;varying vec3 dir;
 void main(){
  vec3 ray=normalize(dir);
  float az=atan(ray.x,-ray.z)/3.14159265;
  float y=asin(clamp(ray.y,-1.,1.));
  float uvY=(variant==1.?0.244:0.38)+y*.75;
  vec3 c=texture2D(horizon,vec2(az+.4,clamp(uvY,.001,.999))).rgb;
  c=mix(c,vec3(.11,.19,.32),smoothstep(.76,1.,uvY));
  if(variant==0.) c=mix(c,vec3(.55,.65,.72),.27);
  if(variant==2.) c=c*vec3(.06,.09,.22)+vec3(.008,.014,.035);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`,Oi??=new ia().load("concrete.webp"),Oi.wrapS=Oi.wrapT=Ji,Oi.anisotropy=8,Oi.colorSpace=Cn,Oi.repeat.set(10,5);let u=new $n({map:Oi,color:c?8029585:l?14999506:15332607,bumpMap:Oi,bumpScale:0.026,roughnessMap:Oi,roughness:c?0.24:1,metalness:c?0.34:0.04});for(let _ of i?[0,1]:[0])for(let p of[-1,1]){let x=new _t,f=new pt(new Sn(51.65,26.8),u);if(f.rotation.x=-Math.PI/2,f.position.set(0,0.012,77.5*p),f.receiveShadow=!0,x.add(f),x.rotation.y=_*Math.PI/2,e.add(x),_)r(p*77.5,-32,0,28,64,52,4018268);if(c)for(let m of[-1,1]){let v=new gr(m>0?16738603:5367551,60,16,1.7);v.position.set(m*14,2.3,p*86),x.add(v)}}if(l){let _=[];for(let x=0;x<850;x++){let f=s()*Math.PI*2,m=115+s()*180,v=Math.cos(f)*m,A=Math.sin(f)*m,E=6+14*s(),w=-22+Math.sin(f*9)*9+s()*17;for(let T=0;T<6;T++)_.push([v,w+E*(0.23+T*0.12),A,E*(0.225-T*0.027),E*0.45,s()*0.28+T*0.06])}let p=new pi(new ta(1,1,9),new mr,_.length);_.forEach(([x,f,m,v,A,E],w)=>{p.setMatrixAt(w,new Xe().makeScale(v,A,v).setPosition(x,f,m)),p.setColorAt(w,new De(1057832).lerp(new De(7177605),E))}),e.add(p);for(let x of[-1,1])for(let f=0;f<24;f++){let m=x*(32+f*4),v=Math.cos(f)*16;if(i&&Math.abs(m)>55)continue;r(m,-24,v,6,38+s()*9,6,5200219)}}else for(let _=0;_<190;_++){let p=s()*400-200,x=s()*400-200;if(Math.hypot(p,x)<120)continue;let f=42*s();r(p,f/2-16,x,11,f+32,13,c?2305088:4019040);for(let m=0;m<12;m++){let v=f-3.4*m-2;if(s()<0.55)a(p,v,x,11.04,0.35,13.04,s()<0.5?14982492:7187396);r(p,v-0.7,x,11.1,0.14,13.1,2108476)}}if(c){let _=[];for(let x=0;x<1300;x++){let f=s()*58-29,m=s()*24,v=s()*55-28;_.push(f,m,v,f-0.05,m-0.46,v)}let p=new Eo(new wt().setAttribute("position",new at(_,3)),new Qr({transparent:!0,opacity:0.18,depthWrite:!1,color:13496063}));e.add(p),e.userData.rain=p}}function nv(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}function iv(e){let t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d");n.fillStyle="#e5e5e5",n.fillRect(0,0,512,512);for(let s=0;s<48000;s++)n.fillStyle=e()>0.5?"#0001":"#fff6",n.fillRect(e()*512,e()*512,e()*2+1,e()*3+1);for(let s=0;s<330;s++)n.fillStyle="#342c2a0a",n.fillRect(e()*512,e()*512,e()*7,e()*120);let i=new Di(t);return i.colorSpace=Cn,i.wrapS=i.wrapT=Ji,i}function ma(e,t,n,i,s,r,a,o=!1,l="#fff3c3"){let c=document.createElement("canvas");c.width=1024,c.height=160;let h=c.getContext("2d");h.fillStyle=l,h.font="bold 118px Arial",h.textBaseline="middle",h.textAlign="center",h.fillText(t,512,82,1000);let d=new Di(c);d.colorSpace=Cn;let u=new pt(new Sn(r,a),new qt({map:d,transparent:!0,depthWrite:!1}));if(u.position.set(n,i,s),o)u.rotation.y=Math.PI;e.add(u)}function Ap(e,t=0,n=!1){let i=e==="heist",s=new Ki,r=nv(7281),o=t===2?4475480:15068652;s.background=new De(i?11646904:12177108),s.fog=new Kr(i?10851189:11782092,i?0.008:0.0032);let u=[],_=[],p=(v,A,E,w,T,g,y,M=!1)=>{(M?_:u).push([v,A,E,w,T,g,y])},x=(...v)=>p(...v,!0),f=new mi(i?16768423:16772040,i?1.55:2.3);f.position.set(i?18:54,52,i?-12:-28),s.add(new es(i?16774370:14873855,i?10849139:8426912,i?1.75:1.7),f);let m=(v,A,E,w)=>{p(v,-0.26,A,E,0.5,w,8949385),p(v,-0.012,A,E,0.023,w,o)};if(!i){let v=new pt(new Ni(540,32,16),new bn({uniforms:{clock:{value:0}},side:en,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"}));s.userData.sky=v,s.add(v),Tp(s,v,t,n,r,p,x,f);for(let T=0;T<(t===1?0:94);T++){let g=r()*Math.PI*2,y=125+r()*200,M=Math.cos(g)*y,I=Math.sin(g)*y,R=10+r()*24,B=r()*70-16,P=[4741988,6518139,7701640,3755094][T%4];if(p(M,B/2-40,I,R,80+B,18,P),p(M,B+1,I,R*0.72,2,12,P),T%3===0)p(M,B+6,I,0.28,12,0.28,2634295),x(M,B+12,I,0.55,0.55,0.55,16731175);for(let D=1;D<=14;D++)if(p(M,B-3.35*D,I,R+0.06,1.75,18.09,2702663),r()<0.45)p(M+R*(r()-0.5)*0.78,B-3.35*D,I,2.5,1.65,18.16,16763780,!0);for(let D=-5;D<=5;D++)p(M+D*R*0.088,B-24,I,0.45,48,18.21,P)}for(let T of[-1,1]){m(0,T*77.5,52,28),p(0,-40,T*77.5,51.8,79.8,27.7,8949385);for(let M=1;M<=11;M++)p(0,-3.5*M,T*77.5,51.9,2.2,27.9,3690331);for(let M=-25;M<26;M+=3.5)p(M,-23,T*77.5,0.26,45,28.15,8949385);for(let M=-24;M<=24;M+=4)p(M,0.003,T*77.5,0.022,0.008,26,10003622);for(let M=65;M<=90;M+=4)p(0,0.003,T*M,51,0.008,0.025,10200225);for(let M=0;M<65;M++)p((r()-0.5)*50,0.002,T*(65+r()*24),r()*2,0.003,r()*0.45,12766671);for(let M=0;M<(t===1?0:7);M++)p((M-3)*9,-15,-49+M*15,24,r()*14+4,13,6385522);let g=T*22,y=T*86;for(let M=-1;M<=1;M++){p(g+M*0.4,7,y,0.065,14,0.07,4410960);for(let I=0;I<10;I++)p(g,1.36*I,y,0.93,0.055,0.08,4410960)}for(let M=0;M<3;M++)p(g-0.48,9+M*1.4,y,0.28,1.1,0.44,8949385);x(g,14,y,0.23,0.24,0.2,16729893)}let A=new wt,E=[];for(let T=0;T<3400;T++)E.push((r()-0.5)*84,r()*35,(r()-0.5)*185);A.setAttribute("position",new at(E,3));let w=new pr(A,new Ts({size:0.045,color:16777215,transparent:!0,opacity:0.75}));s.add(w),w.visible=t!==2,s.userData.snow=w}else{p(0,-0.13,7,32,0.25,52,12301734);for(let v=-7;v<=7;v++)for(let A=-9;A<=16;A++)p(v*2,0,A*2,1.975,0.02,1.975,(v+A)%2?11840149:15130053);p(0,0.014,4.5,4,0.01,47,7616556);for(let v of[-1,1]){p(1.84*v,0.023,4.5,0.055,0.014,47,12423237),p(8*v,9,1,1.98,0.9,65,2634295),p(8*v,8.5,1,2,0.12,65,12423237);for(let A=-28;A<=28;A+=4)p(15.65*v,5.3,A,0.15,6.8,3.6,3556933),p(15.46*v,6,A,0.2,5,0.086,12423237),p(15.6*v,1,A,0.21,2,3.67,2634295),x(7.1*v,6.9,A,0.3,1.64,0.3,16768921),p(7.1*v,9,A,0.05,3,0.05,12423237)}for(let v=-30;v<34;v+=4)p(0,11.8,v,32,0.64,0.32,2634295),x(0,12.1,v,13,0.05,4,15003374);for(let v=-16;v<=16;v+=2)p(v,11.9,0,0.18,0.32,67,2634295);p(0,12.23,0,32,0.1,68,5589823),ma(s,"M E R I D I A N",0,8,-30.39,17,2.3),ma(s,"E X I T",0,5.6,32.25,5,1.05,!0,"#91ffd3");for(let v=-6;v<=6;v+=2)p(v,4,32.39,0.11,8,0.13,12423237);for(let v=0;v<5;v++)p(0,1+v*2,32.39,12,0.1,0.12,12423237);for(let v of[-1,1])x(2.85*v,0.03,30,0.09,0.03,4.8,6225865);for(let[v,A,E]of[[2.8,-27.96,12423237],[2.63,-27.84,2634295],[2.42,-27.74,4410960],[1.31,-27.64,12423237],[1.15,-27.6,2634295],[0.39,-27.51,12423237]])Nn(s,E,0,0.46,A,v,0.14);for(let v=0;v<16;v++){let A=v*Math.PI/8;Nn(s,12423237,2.17*Math.sin(A),0.46+2.17*Math.cos(A),-27.59,0.105,0.22)}}for(let{x:v,z:A,w:E,d:w,h:T,kind:g}of i?wn[e].boxes:xi(t,n)){let y={marble:12301734,monument:2634295,vault:2634295,column:12301734,box:7297345,counter:6637112,glass:7705755,crate:6511686,vent:6451832,shed:7765370},M=i&&(A<=-24||g==="marble")?2.4:0;if(p(v,(T-M)/2,A,E,T+M,w,g==="rail"?2634295:y[g]??8949385),g==="rail")p(v,T+0.025,A,0.34,0.07,1,12423237);let I=(R,B,P,D=0.04)=>p(v,R,A,E+D,B,w+D,P);if(!i){I(T,0.068,o,0.13),I(0.09,0.16,4410960);for(let R=0;R<3;R++)p(v-0.11+R*0.035,0.007+R*0.002,A+0.06,E+0.47-R*0.15,0.002,w+0.38-R*0.12,[12504016,10333878,8952742][R])}if(g==="column"||g==="monument")I(0.39,0.8,2634295,0.24),I(0.8,0.09,12423237,0.28),I(T-0.2,0.4,12423237,0.28),I(T-0.52,0.18,2634295,0.17);if(g==="counter"||g==="box")I(0.12,0.2,2634295),I(T-0.15,0.08,12423237),I(T,0.06,12301734,0.17);if(g==="crate"||g==="box"){for(let R of[-1,1])p(v+R*E*0.365,T*0.51,A,0.095,T*1.02,w+0.055,2634295);I(0.18,0.06,4410960),I(T-0.17,0.06,4410960)}if(g==="vent"){for(let R=0;R<10;R++)I(0.45+R*0.129,0.065,2570043);I(T-0.12,0.12,4410960);for(let R of[-1,0,1])p(v+E*R*0.42,T/2,A,0.116,T,w+0.15,4410960)}if(g==="shed"&&E>=6){for(let R=-2.9;R<3;R+=0.32)p(v+R,T/2,A,0.045,T,w+0.04,10067606);for(let R of[-1,1])p(v-1,1.31,A+R*(w/2+0.04),1.56,2.62,0.065,4410960),x(v-1,2.95,A+R*(w/2+0.13),1.1,0.09,0.16,16762224),p(v+1,1.9,A+R*(w/2+0.045),1.48,1.45,0.08,12077088),ma(s,A>0?"01":"02",v+1,1.9,A+R*(w/2+0.094),6,1.2,R<0)}if(g==="parapet"&&E>10)for(let R=-24;R<=24;R+=4)p(R,T/2,A,0.04,T,w+0.03,4410960)}wp(s,i,p,x,ma,r,t),Sp(s,i,p,x,ma,r,f,t,n);for(let[v,A]of[[u,new mr({map:iv(r)})],[_,new qt]]){let E=new pi(new dn,A,v.length),w=new Pt;v.forEach(([T,g,y,M,I,R,B],P)=>{w.position.set(T,g,y),w.scale.set(M,I,R),w.updateMatrix(),E.setMatrixAt(P,w.matrix),E.setColorAt(P,new De(B))}),E.receiveShadow=v===u,s.add(E)}return s}var zt="#ff793d",ts="#c5f6fc",mn="#f6f6ed",ga=(e,t,n)=>e+(t-e)*n;class Lh{constructor(){this.renderer=new ca({canvas:document.querySelector("#world"),antialias:!0,powerPreference:"high-performance"}),this.renderer.autoClear=!1,this.slow=0,this.limit=2050,this.cam=new It(68,1,0.04,630),this.hud=document.querySelector("#hud"),this.ctx=this.hud.getContext("2d"),this.overlay=new Ki,this.gunCam=new It(58,1,0.01,8),this.guns=ot.map((t,n)=>pa(n)),this.director=new Ph;let e=new mi(16773073,2.5);e.position.set(-2,4,-2),this.overlay.add(...this.guns,new es(15070975,8161677,1.75),e),this.levels={},this.actor=Sr(),this.actors=[this.actor],this.shooter=Sr(),this.tape=new Jo,this.flying=[],this.zoom=0,this.hurt=0,this.hit=0,this.flash=0,this.quality=1,this.fov=68,this.marks=[],this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=gs,this.overlay.add(new mi(12182527,1.4)),this.overlay.children.at(-1).position.set(2,0.2,2),this.cameraFeed=new It(80,innerWidth/innerHeight,0.12,150),this.cameraFeed.position.set(0,8,27),this.cameraFeed.lookAt(0,0.3,-6),this.resize()}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,1.6,2050/e);this.renderer.setPixelRatio(Math.min(n,this.limit/e)),this.renderer.setSize(e,t,!1),this.hud.width=e*n,this.hud.height=t*n,this.ctx.setTransform(n,0,0,n,0,0);for(let i of[this.cam,this.gunCam])i.aspect=e/t,i.updateProjectionMatrix()}configure(e){for(let t of this.guns)t.traverse((n)=>{if(!n.isMesh||!n.material?.color)return;if(!n.userData.sleeve&&[5001284,4870470].includes(n.material.color.getHex()))n.userData.sleeve=!0,n.material=n.material.clone();if(n.userData.sleeve)n.material.color.setHex([5001284,12963794,1974822][e.skin])});this.fov=e.fov,this.quality=e.quality,this.minimal=e.minimal,this.limit=[1140,1728,2560][this.quality],this.renderer.shadowMap.enabled=this.quality>0,this.resize()}resetEffects(){for(let e of this.marks)e.removeFromParent();this.marks=[]}load(e,t=0,n=!1){this.resetEffects(),this.lastRound=0,this.lastYaw=null,this.inertia=0;for(let i of this.flying)i.removeFromParent();this.scene=this.levels[e+t+n]??=Ap(e,t,n),this.flying=[],this.tape=new Jo,this.shooter.visible=!1,this.scene.add(...this.actors,this.shooter),this.ray=null,this.zoom=this.hit=this.hurt=this.flash=0}effect(e,t){if(e.type==="fire"){if(e.id===t){this.flash=0.075;let s=Nn(this.scene,13935189,0,0,0,0.006,0.038);s.position.copy(this.cam.position).add(new k(0.23,-0.135,-0.38).applyQuaternion(this.cam.quaternion)),s.userData={v:new k(1.7,1.33,-0.65).applyQuaternion(this.cam.quaternion),life:1.4,shell:!0},this.flying.push(s)}return}if(!["dust","blood","shatter"].includes(e.type))return;let n=Ke(this.scene,e.type==="blood"?6626323:2367261,e.x,e.y,e.z,0.05,0.05,0.05);if(e.type==="blood")n.position.y=Nt(e.x,e.z)+0.058,n.scale.set(0.31,0.003,0.15),n.rotation.y=Math.random()*6;if(this.marks.push(n),this.marks.length>54)this.marks.shift().removeFromParent();let i=e.type==="blood";if(i){if(t===e.id)this.hit=0.3;else if(t===e.victim)this.hurt=0.75,this.attacker=e.id}for(let s=0;s<(this.quality?18:7);s++){let r=Math.random()*0.064+0.018,a=Ke(this.scene,i?9441796:e.type==="shatter"?11265774:12761504,e.x,e.y,e.z,r,r*0.71,r);a.userData={v:new k(Math.random()-0.5,Math.random()-0.25,Math.random()-0.5).multiplyScalar(5),life:0.45+Math.random()*0.4},this.flying.push(a)}}draw(e,t,n,i,s=!0){let r=e.players[t],a=e.players[this.attacker]??e.players[t?0:1],o=innerWidth,l=innerHeight;if(this.cameraFeed.aspect=o/l,this.cameraFeed.updateProjectionMatrix(),this.lastRound!==e.round)this.lastRound=e.round,this.resetEffects(),this.inertia=0,this.lastYaw=n.yaw;if(i>0.06&&this.limit>740){if(++this.slow>=5)this.slow=0,this.limit=Math.max(740,this.renderer.domElement.width*0.72),this.resize()}else this.slow=0;let c=e.phase==="live",h=e.mode==="heist",d=e.robber===t,u=e.time,_=1-Math.exp(-i*18);this.tape.capture(e),this.shooter.visible=!1;let p=s?Mp(e):null,x=ot[r.weapon],f=r.weapon===Tt,m=n.scope&&!r.draw&&!r.reload&&(c||e.phase==="result"&&e.timer>3.3)&&r.hp>0;this.zoom=ga(this.zoom,m?1:0,_);let v=this.zoom,A=this.cam,E=Ah({...r,yaw:n.yaw,pitch:n.pitch},u);this.ray=E,this.inertia=ga(this.inertia,ht(Math.sin(n.yaw-(this.lastYaw??n.yaw))*0.7,-0.052,0.052),1-Math.exp(-i*14)),this.lastYaw=n.yaw,A.fov=ga(this.fov+(r.speed>4?3:0),x.fov,v),A.updateProjectionMatrix();let w=Math.min(1,r.speed/3)*(1-v);A.position.set(r.x,fn(r),r.z),A.rotation.set(E.pitch-(r.hp?0:0.18),-E.yaw,r.hp?0:0.26,"YXZ"),A.updateMatrixWorld();let T=e.players.filter((F)=>F.id!==t);for(let F of this.actors)F.visible=!1;if(this.actor.visible=!0,p){if(p.intro){let F=this.tape.sample(e,p.elapsed/0.59);if(F)p.target=F[e.replay.victim],p.shooter=F[e.replay.id],this.shooter.visible=!0,br(this.shooter,p.shooter,e.time,h&&e.loot&&e.robber===e.replay.id)}this.director.stage(this.scene,A,e,p),br(this.actor,p.target,p.intro?e.time:p.elapsed,h&&e.loot&&p.target.id===e.robber,p.fall)}else this.director.clear(),T.forEach((F,N)=>{if(!this.actors[N]){let ee=Sr();this.actors.push(ee),this.scene.add(ee)}let Z=this.actors[N];Z.visible=!0,br(Z,F,u,h&&!d&&e.loot,F.hp?0:ht((u-F.down)*2.5,0,1))});this.scene.userData.animate?.(e,this.quality??1,t);let g=this.scene.userData.snow;if(g)g.position.y=-(u*1.24%19);this.flying=this.flying.filter((F)=>{let N=F.userData;N.v.y-=i*9.81,F.position.addScaledVector(N.v,i),F.rotation.x+=i*(N.shell?29:4);let Z=Nt(F.position.x,F.position.z);if(N.shell&&F.position.y<Z+0.065&&N.v.y<0)N.v.y*=-0.37,F.position.y=Z+0.065;if((N.life-=i)>0&&F.position.y>Z)return!0;return F.removeFromParent(),!1}),this.renderer.clear();let y=c&&h&&e.power&&n.camera&&Mt(r,{x:13,z:0})<2.6;if(this.renderer.render(this.scene,y?this.cameraFeed:A),y){let F=this.ctx;F.clearRect(0,0,o,l),F.fillStyle="#61bcb51c",F.fillRect(0,0,o,l),F.fillStyle="#060c1255";for(let N=0;N<l;N+=4)F.fillRect(0,N,o,1);F.fillStyle="#e1ffec",F.font="bold 16px monospace",F.textAlign="center",F.fillText("●  CAM 01     /     ATRIUM     /     RELEASE Q TO RETURN",o/2,55);return}if(!p&&(!f||v<0.88)&&r.hp){let F=this.guns[r.weapon];this.guns.forEach((vt)=>vt.visible=vt===F);let N=Math.sin(Math.PI*r.reload/(r.reloadLength||x.reload)),Z=Kn(e.mode,A.position,{x:Math.sin(n.yaw)*1.1,y:0,z:-Math.cos(n.yaw)*1.1},0,e),ee=Math.max(r.speed>4?0.74:0,Math.max(0,1-Z),r.using?0.65:0)*(1-v),O=n.inspect&&!r.scope&&!r.reload&&!r.draw&&!r.using;this.inspect=ga(this.inspect||0,O?1:0,_);let oe=this.inspect,ce=r.draw/x.draw,ke=[0.154,0.078,0.16,0.147][r.weapon],qe=r.weapon===1?0.152:0.228,He=r.weapon===1?0.226:0.29,ut=r.weapon===1?0.372:0.41,nt=Math.sin(r.walk)*0.011*w;if(F.position.set(qe*(1-v)+nt-this.inertia*(1-v)+oe*0.04,-ga(He,ke,v)+Math.cos(r.walk*2)*w*0.009-N*0.09-ee*0.09+oe*0.17-ce*0.39,-ut+r.kick*1.6-oe*0.24),F.rotation.set(0.044*(1-v)+r.kick*1.15-0.26*ce-ee*0.59+oe*0.11,0.125*(1-v)-N*0.34+oe*(1.25+0.21*Math.sin(u*2)),-0.057*(1-v)-0.75*N-0.29*ce-r.lean*0.048+oe*0.35-ee*0.4),F.userData.bolt)F.userData.bolt.position.z=Math.max(0,1-Math.abs(r.cool-0.83)*3)*0.11;if(F.userData.slide)F.userData.slide.position.z=Math.min(1,r.kick*26)*0.041;cp(F,r,N),this.renderer.clearDepth(),this.renderer.render(this.overlay,this.gunCam)}let M=this.ctx;M.clearRect(0,0,o,l);let I=(F,N,Z,ee,O)=>{M.fillStyle=O,M.fillRect(F,N,Z,ee)};function R(F,N,Z,ee=13,O=mn,oe="center",ce="monospace"){M.fillStyle=O,M.textAlign=oe,M.font="bold "+ee+"px "+ce,M.fillText(F,N,Z)}function B(F,N,Z,ee,O,oe=1){M.beginPath(),M.moveTo(F,N),M.lineTo(Z,ee),M.strokeStyle=O,M.lineWidth=oe,M.stroke()}let P=o/2,D=l/2;function q(F,N,Z){let ee=new k(F,N,Z).project(A);return{x:P*(1+ee.x),y:D*(1-ee.y),ok:ee.z>0&&ee.z<1}}let ne=M.createRadialGradient(P,D,l*0.21,P,D,o*0.61);if(ne.addColorStop(0,"transparent"),ne.addColorStop(1,this.hurt?"#b51200ed":"#000a"),I(0,0,o,l,ne),p){this.director.caption(M,o,l,e,p,t);return}for(let F of T){let N=Xt(e,F.id)===Xt(e,t),Z=-Math.cos(F.yaw)*(r.z-F.z)+Math.sin(F.yaw)*(r.x-F.x);if(!F.hp)continue;if(N){let O=q(F.x,fn(F)+0.38,F.z);if(O.ok)R("◆ "+e.names[F.id],O.x,O.y,12,ts);continue}if(F.weapon!==Tt||F.scope<=0.65||Z<=Mt(r,F)*0.84)continue;let ee=q(F.x,fn(F),F.z);if(ee.ok&&Kn(e.mode,A.position,{x:F.x-r.x,y:fn(F)-fn(r),z:F.z-r.z},0,e)===1/0){let O=(9+v*6)*(1+0.18*Math.sin(u*10)),oe=M.createRadialGradient(ee.x,ee.y,0,ee.x,ee.y,O);oe.addColorStop(0,"#fff"),oe.addColorStop(0.17,"#ffdc85dd"),oe.addColorStop(1,"#ff872300"),I(ee.x-O,ee.y-O,2*O,2*O,oe),B(ee.x-O,ee.y,ee.x+O,ee.y,"#fff6")}}if(this.hurt>0){let F=Math.atan2(a.x-r.x,r.z-a.z)-n.yaw-Math.PI/2;M.beginPath(),M.arc(P,D,l*0.22,F-0.33,F+0.33),M.strokeStyle="rgba(255,64,32,"+this.hurt+")",M.lineWidth=6,M.stroke()}if(M.save(),M.translate(P,D),f&&v>0.68){let F=Math.min(P,D)*0.914;M.beginPath(),M.rect(-P,-D,o,l),M.arc(0,0,F,0,Math.PI*2,!0),M.fillStyle="#020406",M.fill("evenodd");let N=M.createRadialGradient(0,0,F*0.68,0,0,F);N.addColorStop(0,"#31566208"),N.addColorStop(0.85,"#0f232947"),N.addColorStop(1,"#000d"),M.beginPath(),M.arc(0,0,F,0,Math.PI*2),M.fillStyle=N,M.fill(),M.strokeStyle="#202a2c",M.lineWidth=5,M.stroke();let Z=M.createRadialGradient(0,0,F*0.62,0,0,F);Z.addColorStop(0,"#99caff00"),Z.addColorStop(0.82,"#1a2a3944"),Z.addColorStop(0.95,"#749aa440"),Z.addColorStop(1,"#02080cee"),M.fillStyle=Z,M.fill(),M.beginPath(),M.arc(0,0,F+3,0,Math.PI*2),M.strokeStyle="#5d6a6d",M.lineWidth=1,M.stroke();let ee=l/(2*Math.tan(A.fov*Math.PI/360))*0.001,O="#0b1113";for(let oe=0;oe<4;oe++){if(B(0,2,0,F,O,1),oe!==2)B(0,F*0.6,0,F,O,4);for(let ce=1;ce<=20;ce++){let ke=ce%5?2:5;B(-ke,ce*ee,ke,ce*ee,O,1)}M.rotate(Math.PI/2)}I(-1.2,-1.2,2.4,2.4,"#fd310d"),R(r.scope>=x.ads?"8×   /   MRAD":"SETTLING",0,F*0.76,12,mn)}else if(!f&&v>0.67)M.beginPath(),M.arc(0,0,2.15,0,Math.PI*2),M.fillStyle="#ff4525",M.shadowBlur=6,M.shadowColor="red",M.fill();else if(c&&!this.minimal&&(h||e.rule!==2))for(let F=0;F<4;F++)B(0,6,0,13,"#0008",3),B(0,6,0,13,mn,1.4),M.rotate(Math.PI/2);if(this.hit>0){M.rotate(Math.PI/4);for(let F=0;F<4;F++)B(0,7,0,17,zt,2.4),M.rotate(Math.PI/2)}if(M.restore(),this.flash>0&&!f&&v<0.68){let F=P+o*0.038,N=D+l*0.15,Z=l*this.flash*1.67,ee=M.createRadialGradient(F,N,0,F,N,Z);ee.addColorStop(0,"#fffbd6"),ee.addColorStop(0.31,"#ffb4499c"),ee.addColorStop(1,"#ff790000"),I(F-Z,N-Z,Z*2,Z*2,ee)}if(this.flash>0)I(0,0,o,l,"rgba(255,211,128,"+this.flash*1.7+")");for(let F of["flash","hit","hurt"])this[F]=Math.max(0,this[F]-i);let G=Math.max(0,Math.ceil(e.timer)),ie=String(Math.floor(G/60)).padStart(2,"0")+":"+String(G%60).padStart(2,"0");if(M.shadowColor="#000b",M.shadowBlur=4,I(P-115,19,230,45,"#060c10ca"),R(e.scores[t],P-88,50,23,ts),R(Lr(e,t),P+88,50,23,zt),R(c?e.range?"RANGE":e.rule===1?"KILLS":ie:"ROUND "+e.round,P,48,18),R(e.range?"TARGETS HIT":"FIRST TO "+e.goal,P,82,11),e.range)R(this.tuning,P,108,12,ts),R("− / +   LOOK       [ / ]   SCOPE       \\   DEVICE       ESC   EXIT",P,l-72,12,mn);if(e.players.length>2)e.players.forEach((F,N)=>{let Z=32+22*N,ee=Xt(e,N)===Xt(e,t);I(o-207,Z-15,181,21,"#061018b0"),R((N===t?"YOU":e.names[N])+(F.hp?"":"  ×"),o-197,Z,11,F.hp?ee?ts:mn:"#888","left"),R(e.scores[N],o-36,Z,12,ee?ts:zt,"right")});if(c&&e.frag&&e.time-e.frag.at<2.35){let F=e.frag;R(e.names[F.by]+"   ›   "+e.names[F.victim]+"   /   "+F.meters+" m",P,119,13,zt)}if(c&&!r.hp)R(e.rule===1?"RESPAWN  /  "+Math.ceil(2.5-u+r.down):"OUT   /   WAITING FOR NEXT ROUND",P,D+74,16,mn);if(r.shield>0)R("SPAWN PROTECTION",P,D+78,12,ts);let V=e.range?"PRACTICE RANGE":h?d?"ROBBER":"HUNTER":Gs[e.format].toUpperCase()+"   /   "+ls[e.map].toUpperCase(),Q=e.range?e.stats[0].hits+" hits / "+e.stats[0].shots+" shots":h?d?e.loot?"Get to the exit":"Crack the vault":e.loot?"Stop the escape":"Defend the vault":e.rule===1?"Race to 15 eliminations":e.format===1?"Eliminate the opposing team":e.format===2?"Be the last sniper standing":"Eliminate the other sniper";if(R(V,32,43,14,zt,"left"),R(Q,32,65,15,mn,"left","Arial"),this.ping!=null)R(this.rival+"   /   "+(this.ping?this.ping+" ms":"…"),32,86,12,this.ping>160?zt:ts,"left");if(h&&c){let F=e.loot?e.escape:vr,N=q(F.x,Nt(F.x,F.z)+1.45,F.z),Z=Mt(F,r);if(!m&&Z>2.65){let ee=ht(N.x,70,o-70),O=ht(N.y,110,l-115),oe=Math.atan2(F.x-r.x,r.z-F.z)-n.yaw,ce=N.ok?ee:Math.sin(oe)>0?o-73:73,ke=N.ok?Math.abs(ee-P)<90&&Math.abs(O-D)<65?D-74:O:D;I(ce-52,ke-15,104,25,"#081217d9"),R((e.loot?"EXIT ":"VAULT ")+Math.round(Z)+" m",ce,ke+2,12,zt),R(N.ok&&ce===N.x?"◇":Math.sin(oe)>0?"›":"‹",ce,ke-18,22,zt)}else if(d&&Z<=2.65)I(P-132,D+50,264,35,"#0c1216ce"),R(e.loot?"HOLD E  /  EXTRACT":"HOLD E  /  OPEN VAULT",P,D+72,14),I(P-132,D+85,264*e.progress,4,zt);if(!d&&e.progress)R(e.loot?"EXTRACTION IN PROGRESS":"VAULT BREACH",P,112,15,zt)}if(R("+ "+r.hp,32,l-55,23,mn,"left"),R(r.winded?"EXHAUSTED":r.steady?"BREATH HELD":"STAMINA",32,l-33,11,r.winded?zt:mn,"left"),I(32,l-24,140,4,"#ffffff44"),I(32,l-24,r.stamina*1.4,4,r.winded?zt:ts),c&&h){let F=Fi.findIndex((N)=>Math.abs(N.x-r.x)<2.45&&Math.abs(N.z-r.z)<2.1);if(F>=0)R("E   /   "+(e.open[F]?"CLOSE":"OPEN")+" SHUTTER",P,D+102,14);if(Mt(r,{x:13,z:0})<2.55)R("E   /   "+(e.power?"BLACKOUT      HOLD Q   /   CAMERA":"RESTORE POWER"),P,D+102,14)}if(this.minimal&&c)return;if(h){let F=Math.min(114,(o-64)/4);for(let[N,Z]of ot.entries()){let ee=o-32-F*(4-N),O=N===r.weapon;I(ee,o<1120?91:26,F-4,35,O?"#101a1fef":"#0d1319aa"),I(ee,o<1120?126:61,F-4,O?3:1,O?zt:"#ffffff51"),R(N+1,ee+10,o<1120?113:48,12,O?zt:"#b9c4c9","left"),R(Z.name.toUpperCase(),ee+F*0.56,o<1120?113:48,12,O?mn:"#bbc7c9")}}R(x.name.toUpperCase()+"   /   "+x.tag.toUpperCase(),o-32,l-65,12,mn,"right");let Me=Math.min(6,148/x.capacity);for(let F=0;F<x.capacity;F++)I(o-32-(x.capacity-F)*Me,l-20,Me-1,5,F<r.ammo?r.ammo<=x.capacity*0.2?zt:mn:"#ffffff40");if(r.draw||r.reload)I(P-72,l-24,144*(1-(r.draw?r.draw/x.draw:r.reload/(r.reloadLength||x.reload))),3,zt);if(R(String(r.ammo).padStart(2,"0")+"  /  "+String(r.spare).padStart(2,"0"),o-32,l-30,24,r.ammo?mn:zt,"right"),c){let F=r.draw?"DRAWING":r.reload?"RELOADING":!r.ammo?r.spare?"R   RELOAD":h?"EMPTY   /   SWITCH WEAPON":"EMPTY":r.cool&&f?"CYCLING BOLT":m&&!r.steady?"SHIFT   STEADY":!m&&e.timer>(h?142:112)?"SPACE / RMB   AIM      F / LMB   FIRE":"";R(F,P,l-33,12)}else if(e.phase==="ready"||e.phase==="result"&&e.timer<3.3)I(0,D-72,o,144,"#050e13ba"),R(e.phase==="ready"?V+"    /    "+Math.max(1,G):e.winner===-1?"DRAW":Xt(e,e.winner)===Xt(e,t)?"ROUND WON":"ROUND LOST",P,D+3,Math.min(40,o*0.052),mn,"center","Arial"),R(e.phase==="ready"?Q:e.reason.toUpperCase(),P,D+35,16,zt);M.shadowBlur=0}}function sv(e,t,n,i){let[s,r,a,o]=Vo(e,1),l=(d,u)=>Kn(e,{...d,y:0.5},{x:u.x-d.x,y:0,z:u.z-d.z},0.41,i)===1/0;if(l(t,n))return[n];let c=[{x:t.x,z:t.z}],h=new Set;for(let d=0;d<c.length;d++){let u=c[d];if(Mt(u,n)<3&&l(u,n)){let _=[n];while(u.parent)_.unshift(u),u=u.parent;while(_.length>1&&l(t,_[1]))_.shift();return _}for(let[_,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let x=Math.round(u.x)+_,f=Math.round(u.z)+p,m=x*1000+f;if(h.has(m)||x<s||x>r||f<a||f>o||Mr(e==="duel"?xi(i?.map):wn[e].boxes,x,f,0.46))continue;if(!l(u,{x,z:f}))continue;c.push({x,z:f,parent:u}),h.add(m)}}return[n]}var jo=["Ghost","Reaper","Sentinel","Wildcard"],Dh=(e)=>Math.atan2(Math.sin(e),Math.cos(e)),_a=(e,t,n)=>e+Math.max(-n,Math.min(n,Dh(t-e))),Ko=(e,t)=>Math.atan2(t.x-e.x,e.z-t.z);function rv(e,t,n){let i=Mt(t,n),s={x:t.x,y:fn(t),z:t.z},r=mp(s,{x:n.x,y:fn(n)-0.13,z:n.z}),a=Kn(e.mode,s,r,0,e)===1/0,o=Math.abs(Dh(Ko(t,n)-t.yaw)),l=a&&o<(t.scope>0.45?0.71:1.22)&&(e.mode!=="heist"||e.power||i<29||e.time-n.firedAt<0.34),c=e.time-n.firedAt<0.35?"shot":n.speed>1&&!n.low&&i<(n.speed>4?16:7)*(a?1:0.55)?"steps":null;return{seeing:l,hearing:c}}function Ep(e=1,t=3){let n=0,i,s,r=[],a=0,o=null,l=0,c=0,h=0,d=0,u=0,_,p,x=0,f=0,m=0,v,A,E=[2.7,1.52,0.87][e];return(w)=>{let[T,g]=w.players,y=pn(g);y.x=y.z=0,y.use=y.low=y.reload=y.scope=y.focus=y.run=y.held=y.fire=!1;let M=w.mode==="heist",I=M&&w.robber===1;if(y.slot=void 0,n!==w.round)n=w.round,i=t===3?Math.floor(Math.random()*3):t,s=o=null,r=[],a=l=c=h=d=u=x=m=0,A=-1,p=100,_=!1,v=Math.random()<0.5?-1:1;if(w.phase!=="live")return y;let R=w.loot?w.escape||da:vr,{seeing:B,hearing:P}=rv(w,g,T),D=ot[g.weapon],q=Mt(g,T);if(w.loot!==_)_=w.loot,s=null,o=null,a=0;if(a-=Je,u-=Je,d-=Je,l-=Je,m-=Je,B){let V=o;if(o={x:T.x,z:T.z,at:w.time},V&&w.time-V.at<0.04)o.vx=(T.x-V.x)/Je,o.vz=(T.z-V.z)/Je;l=3.2,h=0}else{if(P&&(P!=="shot"||A!==T.firedAt)){let V=P==="shot"?T.report:T;if(V){if(o={x:V.x+(Math.random()-0.5)*3,z:V.z+(Math.random()-0.5)*3,at:-1},P==="shot")A=T.firedAt;l=2.8,s=null}}if(h+=Je,h>0.21)c=0,x=0}if(p!==g.hp)p=g.hp,d=i===1?0.46:1.32,v*=-1,s=null;if(M&&!g.draw&&(!g.ammo&&!g.spare||B&&!g.ammo&&q<11&&g.weapon!==1&&g.inventory[1][0])){let V=[1,0,3,2].find((Q)=>Q!==g.weapon&&g.inventory[Q].some(Boolean));if(V!==void 0)return y.slot=V,y}if(y.reload=!!g.spare&&(!g.ammo||!B&&h>2&&g.ammo<D.capacity*0.24),I&&Mt(g,R)<2.38&&(!B||w.progress>0.5))return y.use=!0,y;if(B&&d<=0&&!g.reload&&!y.reload&&!g.draw&&u<=0){let V=q/D.velocity,Q=[0.2,0.54,0.86][e],Me=Math.atan2(T.x-g.x+(o.vx||0)*V*Q,g.z-T.z-(o.vz||0)*V*Q),F=Math.atan2(fn(T)-fn(g)-0.235+Tr*V**2*0.5,q);if(y.yaw=_a(g.yaw,Me,Je*(2.2+e)),y.pitch=_a(g.pitch,F,Je*1.6),y.scope=y.focus=!0,Math.abs(Dh(y.yaw-Me))<0.09)c+=Je;if(!x&&c>E*(g.weapon===Tt?1:0.69)*(i===1?0.85:1))x=g.weapon===Tt?1:g.weapon===3?5:3,f=(Math.random()-0.5)*[1.9,1,0.61][e];if(x&&g.cool<0.0001){if(y.fire=!0,y.yaw+=f/Math.max(1,q),y.pitch-=g.kick*0.77,--x===0){if(c=0,u=i===1?0.42:0.95,i===0||g.weapon===Tt)d=1.35,v*=-1,s=null}}return y}if(M&&Fi.some((V,Q)=>!w.open[Q]&&Math.abs(g.x-V.x)<2.4&&Math.abs(g.z-V.z)<1.8))y.use=!0;if(B&&(d>0||g.reload||u>0))return y.yaw=_a(g.yaw,Ko(g,T),0.09),y.x=v,y.low=!M||g.hp<40,y;if(!s||Mt(g,s)<0.7||a<0){if(!M){let V=i===2?[[3,-78],[-7,-80],[10,-84]]:[[14,-73],[-9,-77],[-17,-68],[2,-79],[8,-66]],[Q,Me]=V[Math.floor(Math.random()*V.length)];s={x:Q,z:Me}}else if(I)s=R;else if(w.loot)s={x:R.x,z:R.z-2};else if(o&&l>0&&i!==2)s=o;else v*=-1,s={x:v*(i===2?5:11.8),z:i===2?-17:i===0?-5:9};r=sv(w.mode,g,s,w),a=I?4.2:2.8+Math.random()*2,m=0.25}while(r.length>1&&Mt(g,r[0])<0.55)r.shift();let ne=r[0]||s,G=Ko(g,ne),ie=l>0&&o?Ko(g,o):!M?Math.PI+Math.sin(w.time*0.88)*0.34:!I&&i===2?Math.PI+Math.sin(w.time)*0.6:G;if(y.yaw=_a(g.yaw,ie,Je*3.5),y.pitch=_a(g.pitch,0,0.027),Mt(g,ne)>0.28&&m<=0)y.z=Math.cos(G-y.yaw),y.x=Math.sin(G-y.yaw),y.run=M&&(I||i===1||w.loot)&&Mt(g,s)>4;if(I&&Mt(g,R)<2.35)y.x=y.z=0,y.use=!0;return y}}var Nh=new ll,wa=new pl,Dp,Sa=!1,Le=structuredClone(fp),ya=3,Ds,tl,Bi,Uh=0,Fh=0,Fn="Rookie",Os="Opponent",Ns=0,il,va=!1,Oh,Wh=new Eh,nl=()=>cs&&document.body.dataset.rooms!=="lan",Vh=!1,Xh=!1,ba=0,xa=!1,hn=0,Bh=0,is=!0,Ar=!0,qh=!1,Yh=0,se=(e)=>document.getElementById(e),ki=se("ui"),ti=se("panel"),jn=se("world"),Ut,K,Ma,An=!1,ze,We=0,kt={},Ue=pn(),Qn=pn(),Qo=0,Yt=!1,yt="duel",Mi=0,zh=1,Zh=!1,Jh=!1,Bs=!1,ss=!1,gn=1,Fs=0.65,ei=0,zs=0,Tn,Np,Rp,Is=0,Cp=0,Ps=0,kh=0,Up=0;try{Object.assign(Le,JSON.parse(localStorage.getItem("cb3")||"{}")),{mute:ss,sense:gn,volume:Fs,wins:ei,losses:zs,chosen:hn,toggle:is,replays:Ar,callsign:Fn="Rookie"}={mute:ss,sense:gn,volume:Fs,wins:ei,losses:zs,chosen:hn,toggle:is,replays:Ar,...JSON.parse(localStorage.getItem("cb1")||"{}")}}catch{}if(!Un(hn))hn=0;Le.optics??=[Le.ads.slice(),[1,1,1,1]];Le.ads=Le.optics[Le.device];Le.speeds[Le.device]=gn;function Fp(e){Le.device=e,gn=Le.speeds[e],Le.ads=Le.optics[e],wa.reset()}function Gh(e=!1){if(innerWidth<960)return;try{Dp??=new wh(se("preview")),Sa=e?"operator":"weapon",se("showcase").hidden=!1,se("caption").textContent=e?"Operator  /  "+Vt(Fn):ot[hn].name+"   /   "+ot[hn].tag}catch{se("showcase").hidden=!0}}function Op(){if(se("loadout"))Gh();vp(hn,(e)=>{hn=e,Gh(),ln()})}function ln(){try{localStorage.setItem("cb3",JSON.stringify(Le)),localStorage.setItem("cb1",JSON.stringify({mute:ss,sense:gn,volume:Fs,wins:ei,callsign:Fn,losses:zs,chosen:hn,toggle:is,replays:Ar}))}catch{}}function $h(){se("audio").innerHTML='<svg><use href="#'+(ss?"muted":"sound")+'"/></svg>'}function sl(){if(!window.AudioContext)return;if(!Tn)Tn=new AudioContext,Bi=Tn.createBiquadFilter(),Bi.type="lowpass",Bi.frequency.value=19500,Bi.connect(Tn.destination),fetch("zero.mp3").then((e)=>e.arrayBuffer()).then((e)=>Tn.decodeAudioData(e)).then((e)=>tl=e).catch(()=>Zt("Extra effects unavailable")),fetch("field.mp3").then((e)=>e.arrayBuffer()).then((e)=>Tn.decodeAudioData(e)).then((e)=>Np=e).catch(()=>Zt("Audio could not load."));if(Tn.state==="suspended")Tn.resume()}function Us(e,t,n=1,i=1,s=0,r=0,a=Np){if(!a||ss)return;let o=Tn.createBufferSource(),l=Tn.createGain();o.buffer=a,o.playbackRate.value=i,l.gain.value=Fs*n;let c=Tn.createStereoPanner();c.pan.value=ht(r,-1,1),o.connect(l).connect(c).connect(Bi),o.start(Tn.currentTime+s,e,t)}function Bp(e){let t=K.players[We],n=e.x-t.x,i=e.z-t.z,s=Math.hypot(n,i);return[Math.min(1,12/(1+s*0.6)),Math.sin(Math.atan2(n,-i)-Ue.yaw)]}function Ls(e,t,n=0,i=0,s=1){if(tl)Us(e*2,[1,0.57,1.94,0.83,1.02,1.15,1.56,1.96,1.97][e],t,s,i,n,tl)}function Hh(e){for(let t of e){Ut.effect(t,We);let n=t.id===We,[i,s]=Number.isFinite(t.x)?Bp(t):[1,0];if(t.type==="fire"){let r=(n?1:i*0.79)*(t.slot===3?0.85:1.52);if(tl){if(Ls(t.slot,r,n?0:s),Ls(t.slot,r*(yt==="heist"?0.26:0.11),-s*0.55,yt==="heist"?0.082:0.26,0.82),n)Ls(4,0.38,0.64,t.slot===Tt?0.93:0.35)}else Us(0.175,0.6,r,ot[t.slot].rate);if(n&&t.slot===Tt)Us(4.21,0.61,1.3,1,0.63)}if(t.type==="reload"&&n)Us(4.15,0.75,1.4,0.84),Us(4.15,0.7,1.4,0.93,ot[t.slot].reload*0.73);if(t.type==="shatter")Ls(6,i,s);if(t.type==="near"&&!n)Ls(5,1,s);if(t.type==="blood"&&t.victim===We&&Bi){let r=Tn.currentTime;Bi.frequency.cancelScheduledValues(r),Bi.frequency.setValueAtTime(1050,r),Bi.frequency.exponentialRampToValueAtTime(19500,r+0.75)}if(t.type==="alarm")Zt("Vault breached   /   Cash in transit"),Ls(8,0.67)}}function Zt(e){se("notice").textContent=e,clearTimeout(Rp),Rp=setTimeout(()=>se("notice").textContent="",3400)}function cn(e,t,n=_n,i="Cold Bore"){if(se("showcase").hidden=!0,Sa=!1,Ds=null,se("career").disabled=!!K||!!ze,se("settingsBtn").disabled=!!(Yt||ze&&!K),se("help").disabled=!!(ze&&!K),ki.hidden=!1,ki.classList.toggle("ingame",!!K),se("home").hidden=!0,ti.hidden=!1,ti.innerHTML='<div class="eyebrow">'+i+"</div><h2>"+e+"</h2>"+t+(n?'<button class="back" id="back">← Back</button>':""),n)se("back").onclick=n;ti.scrollTop=0}function _n(){if(ze?.close(),ze=null,On=null,Sa=!1,se("showcase").hidden=!0,Ds=null,se("career").disabled=!1,K=null,Yt=!1,An=!1,We=0,document.exitPointerLock?.(),ki.hidden=!1,se("settingsBtn").disabled=se("help").disabled=!1,ki.className="",ti.hidden=!0,se("home").hidden=!1,se("record").textContent=ei+zs?ei+" W   /   "+zs+" L":"",location.hash)try{history.replaceState(null,"",location.pathname+location.search)}catch{}}var Gt=(e,t="go",n="act")=>'<button class="'+n+'" id="'+t+'">'+e+"</button>",nn=(e,t,n,i)=>"<label>"+t+'<select id="'+e+'">'+n.map((s,r)=>"<option "+(r===i?"selected":"")+">"+s+"</option>").join("")+"</select></label>",zi={format:0,rule:0,map:0},On,ns=[],Kh=[],jh=[],Ip=0,vi=()=>ze?.kind==="party";function zp(e){return(e?nn("format","Players",Gs,zi.format):"")+nn("rules","Rules",dl,zi.rule)+nn("stage","Arena",ls,zi.map)}function kp(){for(let[e,t]of[["format","format"],["rule","rules"],["map","stage"]])if(se(t))se(t).onchange=(n)=>zi[e]=n.target.selectedIndex}function Gp(){if(yt="duel",!Qh())return;We=0,On=Hn(0,1,0,["You","Target"]),ks(),K.range=!0,K.goal=1/0,K.phase="live",K.timer=600,K.players[1].x=2,K.players[1].z=-68,Rr()}function av(){if(K=null,On=null,An=!1,We=0,kt={},document.exitPointerLock?.(),vi())ze.refresh();else _n()}function ov(e){yt="duel",il=null,On=null,Ns=0,cn("Connecting","<p>Opening encrypted room…</p>"),ze=yu(e,Fn,{...zi},{reset(){K=null,Yt=!1,An=!1,kt={},document.exitPointerLock?.()},error(t){_n(),cn("Room closed",'<p id="connectionIssue"></p>'+Gt("Private match")),se("connectionIssue").textContent=t,se("go").onclick=()=>rl()},lobby({seats:t,settings:n,id:i,key:s,host:r}){if(K?.range)return;We=i;let a=t[We],o=Ir(n.format),l=Pr(n.format)-t.length;if(!se("roster")||ki.hidden||Yt)cn("Match lobby",'<p id="roomDesc"></p><div id="roster"></div>'+nn("vote","Map vote",["Host choice",...ls],a.vote===null?0:a.vote+1)+'<div class="share"><input id="invite" type="text" aria-label="Invite code" readonly><button class="alt" id="share">Copy invite link</button></div><p id="roomTip"></p>'+Gt("Ready up")+Gt("Warm up in range","warmup","alt"),_n,"PRIVATE ROOM   /   "+Gs[n.format]),se("warmup").onclick=Gp,se("invite").value=s,se("share").onclick=async()=>{let c=location.protocol==="file:"?"https://drewsephski.github.io/cold-bore/":location.href.split("#")[0];try{await navigator.clipboard.writeText(c+"#"+s),Zt("Invite link copied")}catch{se("invite").select(),Zt("Copy the selected code")}},se("vote").onchange=(c)=>ze.vote(c.target.selectedIndex?c.target.selectedIndex-1:null),se("go").onclick=()=>{sl(),ze.ready()};se("roomDesc").textContent=dl[n.rule]+"   /   "+ls[fl(t,n.map)],se("roster").replaceChildren();for(let c=0;c<o;c++){let h=document.createElement("div"),d=document.createElement("span"),u=document.createElement("kbd"),_=t[c];h.className="row seat"+(_?.ready?" ready":""),d.textContent=(n.format===1?c%2?"Bravo  ·  ":"Alpha  ·  ":"0"+(c+1)+"   ")+(_?Vt(_.name)+(c===i?" (you)":""):"Open seat"),u.textContent=_?_.ready?"READY":c===0?"HOST":"JOINED":"—",h.append(d,u),se("roster").append(h)}se("go").textContent=a.ready?"Cancel ready":"Ready up",se("roomTip").textContent=l>0?"Waiting for "+l+" more. Share this link privately.":"Starts when everyone is ready. Click the game to capture your mouse."},begin(t,n){if(We=n,On=t,Os=Gs[t.format]+" · "+ls[t.map],ks(),!document.pointerLockElement)Zt("Click to capture mouse    /    Space to aim")},input(t,n){if(!K||Yt||t<=0||t>=K.players.length||n.round!==K.round||n.life!==K.players[t].life)return;let i=pn(n.input);if(ns[t]?.fire&&!i.fire)i.fire=!0,i.ray=ns[t].ray,i.shot=ns[t].shot;ns[t]=i,Kh[t]=performance.now()+650,jh[t]=ht(Number(n.ping)||0,0,180)+65},state(t){if(K&&We>0)Xp({type:"state",g:t})}})}function lv(e){yt=e;let t=yt==="heist";if(cn(t?"Bank heist":"Sniper duel","<p>"+(t?"Rob the vault and extract with E, or stop the robber. Eliminations win the round. Switch weapons with 1–4.":"Find the glint on the opposite roof. Stay scoped to line up a shot, but your lens can give you away. Pick your rules and arena below.")+"</p>"+(t?nn("role","Open as",["Robber","Hunter"],Mi):"")+nn("difficulty","Bot difficulty",["Recruit","Veteran","Elite"],zh)+nn("personality","Bot style",jo,ya)+(t?Ch():zp(!1))+Gt("Start match →")+(t?"":Gt("Practice range","training","alt")),_n,t?"Meridian Bank   /   vs bot":"Sniper   /   vs bot"),kp(),!t)se("training").onclick=Gp;if(se("personality").onchange=(n)=>ya=n.target.selectedIndex,t)Op();if(t)se("role").onchange=(n)=>Mi=n.target.selectedIndex;se("difficulty").onchange=(n)=>zh=n.target.selectedIndex,se("go").onclick=()=>{if(!Qh())return;if(!t)On=Hn(0,zi.rule,zi.map,[Vt(Fn),jo[ya]]);ks(),Rr()}}function rl(e=""){if(yt="duel",cn("Private match",(document.body.dataset.rooms==="lan"?"<p>Both players must open this LAN server. Share the host’s network address and room code.</p>":"<p>Relay uses a shared test service. Game data is encrypted. Share the link with friends only. Direct exposes network addresses.</p>")+'<label>Callsign<input type="text" id="callsign" maxlength="16" autocomplete="off"></label>'+(nl()&&!e?nn("transport","Connection",["Encrypted relay • beta","Direct"],va?1:0):"")+nn("mode","Mode",["Sniper battle","Bank heist"],yt==="heist"?1:0)+'<div id="side"></div>'+Gt("Host match")+'<input type="text" id="code" placeholder="Room code or invite link" aria-label="Room code" maxlength="240" autocomplete="off">'+Gt("Join match","join","alt")),se("callsign").value=Vt(Fn),se("callsign").oninput=(n)=>{Fn=n.target.value,ln()},se("transport"))se("transport").onchange=(n)=>{va=!!n.target.selectedIndex,t()};let t=()=>{if(yt=se("mode").selectedIndex?"heist":"duel",se("side").innerHTML=yt==="heist"?nn("role","Open as",["Robber","Hunter"],Mi):zp(nl()&&!va),kp(),se("role"))se("role").onchange=(n)=>Mi=n.target.selectedIndex};if(se("mode").onchange=t,t(),se("go").onclick=()=>Pp(""),se("code").value=e,e)se("go").hidden=!0,se("mode").parentElement.hidden=!0,se("side").hidden=!0,ti.querySelector("p").textContent="Your friend sent you an invite. Join to see the mode and role. Connect only to people you trust.";se("join").onclick=()=>{let n=se("code").value.trim().split("#").pop().toUpperCase();if(!/^(?:[A-Z2-9]{8}|[A-Z2-9]{16}|[A-Z2-9]{20})$/.test(n)){Zt("Enter the full room code.");return}Pp(n)},se("code").onkeydown=(n)=>{if(n.code==="Enter")se("join").click()}}function Pp(e){if(!Qh())return;if(e.length===20||!e&&yt==="duel"&&nl()&&!va)return ov(e);if(!e&&yt==="duel")On=Hn(0,zi.rule,zi.map,[Vt(Fn),"Guest"]);We=e?1:0,Zh=Jh=!1,se("settingsBtn").disabled=se("help").disabled=!0,cn("Connecting","<p>Contacting the room service…</p>"),Ns=0,Os="Opponent";let n=nl()&&(e?e.length===16:!va)?ul.bind(null,cs):_u;il=du((i)=>ze?.send(i),(i)=>Ns=i),ze=n(e,(i)=>{cn("Room open",'<p>Send this code to your friend and keep this tab open.</p><input id="invite" readonly type="text">'+Gt("Copy invite link")+"<p>Waiting for opponent…</p>"),se("invite").value=i,se("go").onclick=async()=>{try{await navigator.clipboard.writeText((location.protocol==="file:"?"https://drewsephski.github.io/cold-bore/":location.href.split("#")[0])+"#"+i),Zt("Invite link copied")}catch{se("invite").select(),Zt("Copy the selected room code.")}}},()=>{if(ze.send({type:"name",name:Vt(Fn)}),!We)ze.send({type:"setup",mode:yt,role:Mi,options:On,name:Vt(Fn)}),Hp()},Xp,(i)=>{_n(),cn("Disconnected",'<p id="connectionIssue"></p>'+Gt("Private match"),_n),se("connectionIssue").textContent=i,se("go").onclick=()=>rl(e)},(i)=>{if(K)return Zt(i);let s=ti.querySelector("p");if(s)s.textContent=i})}function Hp(){cn("Match lobby","<p>"+(yt==="heist"?"Bank heist. You start as the "+(Mi===We?"robber":"hunter")+". Roles switch each round.":"Sniper battle. Ready up to start.")+"</p>"+(yt==="heist"?Ch():"")+'<div class="row"><span id="players"></span><kbd id="peerStatus">IN LOBBY</kbd></div>'+Gt("Ready up")),Wp(),Op(),se("go").onclick=()=>{if(Rr(),se("loadout"))se("loadout").disabled=!0;if(se("go").disabled=!0,se("go").textContent="Waiting for opponent",We)ze.send({type:"ready",slot:hn});else ze.send({type:"ready",slot:hn}),Zh=!0,Vp()}}function Wp(){if(se("players"))se("players").textContent=Vt(Fn)+"  /  "+Os}function Vp(){if(Zh&&Jh)ze.send({type:"begin",slot:hn}),ks()}function Xp(e){if(ba=performance.now(),il?.accept(e,ba))return;if(e.type==="name"||e.type==="setup")Os=Vt(e.name),Wp();if(e.type==="ready"&&se("peerStatus"))se("peerStatus").textContent="READY";if(e.type==="rematch"&&K?.phase==="over"){Xh=!0,qp();return}if(We>0){if(e.type==="setup"&&!K){if(yt=e.mode==="heist"?"heist":"duel",Mi=e.role===1?1:0,yt==="duel"&&Wi(e.options?.rule)&&Wi(e.options?.map))On=Hn(0,e.options.rule,e.options.map,[Os,Vt(Fn)]);Hp()}if(e.type==="begin"&&!K)Bh=Un(e.slot)?e.slot:0,ks();if(e.type==="state"&&K&&!Yt&&Array.isArray(e.g?.players)&&e.g.players.length===K.players.length&&e.g.format===K.format&&e.g.rule===K.rule&&e.g.map===K.map&&e.g.mode===yt&&e.g.players.every((t)=>Un(t?.weapon)&&[t.x,t.z,t.yaw,t.hp].every(Number.isFinite))&&Array.isArray(e.g.broken)&&Array.isArray(e.g.open)&&e.g.escape&&["live","ready","result","over"].includes(e.g.phase)&&Number.isFinite(e.g.time)&&Number.isFinite(e.g.timer)&&Array.isArray(e.g.scores)&&e.g.scores.length===K.players.length&&e.g.scores.every(Number.isInteger)&&Array.isArray(e.g.stats)&&e.g.stats.length===K.players.length&&Array.isArray(e.g.events)&&e.g.events.every((t)=>!!t&&(!["fire","reload"].includes(t.type)||Un(t.slot)))&&(!e.g.replay||Un(e.g.replay.slot))){if(e.g.time<K.time&&e.g.phase!=="ready")return;if(!Array.isArray(e.g.names)||e.g.names.length!==K.players.length||e.g.replay&&(!e.g.players[e.g.replay.victim]||!e.g.players[e.g.replay.id]))return;K=e.g,eu(),Hh(K.events),K.events=[]}}else{if(e.type==="ready"&&!K)Bh=Un(e.slot)?e.slot:0,Jh=!0,Vp();if(e.type==="input"&&K&&e.round===K.round&&e.life===K.players[1].life){let t=pn(e.input);if(Qn.fire&&!t.fire)t.fire=!0,t.ray=Qn.ray,t.shot=Qn.shot;Qn=t,Up=performance.now()+500}}}function Qh(){sl();try{if(Ut??=new Lh,Ut.configure(Le),yt==="heist")Ut.load(yt);return!0}catch(e){return console.error(e),Zt("WebGL 2 is required. Enable hardware acceleration or try another browser."),!1}}function eu(){if(Qo===K.round&&Ip===K.players[We].life)return;if(Qo!==K.round)ns=K.players.map((e)=>pn({yaw:e.yaw})),Kh=[],jh=K.players.map(()=>0);if(Nh.reset(),Ip=K.players[We].life,Wh.reset(),wa.reset(),Ut.ray=null,Qo=K.round,qh=!1,Ma&&K.mode==="heist")K.loadout[1]=[0,3,1,2][(K.round-1)%4];kt={},Ue=pn(K.players[We]),Ue.scope=!1,Ue.fire=!1,Ue.z=0,Ue.x=0,Qn=pn({yaw:K.players[We?0:1].yaw})}function ks(){Ut.load(yt,On?.map,On?.format===2),ba=performance.now(),xa=Vh=Xh=!1,Yh=yt==="heist"?hn:Tt;let e=[hn,ze?Bh:0];K=gp(yt,Mi,We?e.reverse():e,On),Ma=ze?null:Ep(zh,ya),Wh.reset(),Oh=ze?new Rh:null,Qo=0,Yt=!1,An=!1,Is=0,Ps=0,kh=0,Uh=0,Fh=0,eu(),ki.hidden=!0}function el(){if(Bs)return;Bs=!0,Zt("Mouse capture unavailable. Move to aim, use arrow keys to turn.")}function Rr(){sl(),Bs=!1,wa.reset();try{let e=()=>jn.requestPointerLock()?.catch(el);if(Le.device===1)e();else jn.requestPointerLock({unadjustedMovement:!0})?.catch((t)=>{if(t.name==="NotSupportedError")e();else el()})}catch{el()}}document.onpointerlockerror=()=>{if(K&&!document.pointerLockElement)el()};function Ta(){if(K?.range)return av();if(!K||Yt)return;An=!0,kt={},Ue=pn({yaw:Ue.yaw,pitch:Ue.pitch}),cn(ze?"Match live":"Paused","<p>"+(ze?"The online round continues while this menu is open.":"Take a breath. The round clock is stopped.")+"</p>"+Gt("Resume")+Gt("Controls","guide","alt")+Gt("Leave match","quit","alt"),null),se("go").onclick=()=>{An=!1,ki.hidden=!0,Rr()},se("guide").onclick=tu,se("quit").onclick=_n}function qp(){if(!Vh||!Xh)return;Mi=1-Mi,ks()}function cv(){Yt=!0,document.exitPointerLock?.();let e=xu(K,We);if(e)ei++;else zs++;let t=K.stats[We];pp(Le,yt,[K.scores[We],Lr(K,We)],t,ze?Os:jo[ya]),ln();let n=t.shots?Math.round(100*t.hits/t.shots):0,i=[["Eliminations",t.kills],["Accuracy",n+"%"],["Shots landed",t.hits+" / "+t.shots],["Headshots",t.headshots],["Damage",t.damage],["Longest elimination",t.longest||0],...K.mode==="heist"?[["Extractions",t.extractions]]:[]].map(([s,r])=>'<div class="row">'+s+"<kbd>"+String(r).replace(/[^0-9% /]/g,"")+"</kbd></div>").join("");cn(e?"Victory":"Defeat","<p>Final score &nbsp; "+K.scores[We]+" – "+Lr(K,We)+"</p>"+(vi()?K.names.map((s,r)=>'<div class="row">'+Vt(s)+"<kbd>"+K.scores[r]+" PTS · "+K.stats[r].kills+" K</kbd></div>").join(""):"")+i+Gt(vi()?"Vote to return to lobby":ze?"Request rematch":"Play again")+Gt("Main menu","quit","alt"),null,"Match complete"),se("go").onclick=()=>{if(vi()){se("go").disabled=!0,se("go").textContent="Waiting for lobby",ze.rematch();return}if(Rr(),!ze){ks();return}Vh=!0,ze.send({type:"rematch"}),se("go").disabled=!0,se("go").textContent="Waiting for rematch",qp()},se("quit").onclick=_n}function tu(){if(ze&&!K)return;cn("Controls",[["Move / Look","Movement keys / Mouse or arrows"],["Inspect weapon","Hold I"],["Security booth","Hold Q / E for power"],["Shutters","E"],["Aim",(is?"Tap":"Hold")+" Space / Hold RMB"],["Fire","F / Left click"],["Heist weapons","1  2  3  4"],["Skip shot replay","Enter"],["Sprint / Steady scope","Hold Shift"],["Crouch","Hold C"],["Reload","R"],["Vault / Extract","Hold E"],["Pause / Release mouse","Esc"]].map(([e,t])=>'<div class="row">'+e+"<kbd>"+t+"</kbd></div>").join("")+"<p>At 160 m a round takes about 0.2 s and drops 20 cm. Lead moving targets. An M-24 hit to the head or chest is lethal.</p>",K?Ta:_n),ti.insertAdjacentHTML("afterbegin",Gt("Edit bindings","bind","alt")),se("bind").onclick=Er}function Er(){cn("Key bindings",Object.keys(wr).map((e)=>'<div class="row">'+wr[e]+'<button class="key" data-k="'+e+'"></button></div>').join("")+Gt("Restore defaults","reset","alt"),tu);for(let e of ti.querySelectorAll(".key")){let t=e.dataset.k;e.textContent=(Le.binds[t]||t).replace("Key",""),e.onclick=()=>{Er(),Ds=t,ti.querySelector('[data-k="'+t+'"]').textContent="PRESS KEY"}}se("reset").onclick=()=>{Le.binds={},ln(),Er()}}function hv(){let e=Le.totals;cn("Service record",[["Matches",ei+zs],["Wins",ei],["Accuracy",Math.round(100*e.hits/Math.max(1,e.shots))+"%"],["Headshots",e.headshots],["Longest elimination",e.longest+" m"],["Extractions",e.extractions]].map(([t,n])=>'<div class="row">'+t+"<kbd>"+n+"</kbd></div>").join("")+nn("skin","Sleeve finish",["Olive",ei>=1?"Arctic":"Arctic · win 1",ei>=3?"Carbon":"Carbon · win 3"],Le.skin)+'<p>Recent matches</p><div id="recent"></div>',_n,"Career   /   This device");for(let[t,n]of[0,1,3].entries())se("skin").options[t].disabled=ei<n;se("skin").onchange=(t)=>{Le.skin=t.target.selectedIndex,ln()};for(let t of Le.past){let n=document.createElement("div");n.className="row",n.textContent=t.mode.toUpperCase()+"  /  "+t.opponent+"    "+t.score.join(" – "),se("recent").append(n)}if(Gh(!0),!Le.past.length)se("recent").textContent="Complete a match to see your history."}se("career").onclick=hv;function uv(){if(Yt||ze&&!K)return;cn("Settings",nn("device","Input profile",["Mouse","Trackpad"],Le.device)+'<label>Look speed <input id="sensitivity" type="range" min=".15" max="3" step=".05" value="'+gn+'"></label><label>Volume<input id="volume" type="range" min="0" max="1" step=".05" value="'+Fs+'"></label>'+nn("aimMode","Space to aim",["Toggle","Hold"],is?0:1)+nn("replays","Shot replays",["On","Off"],Ar?0:1)+nn("quality","Graphics",["Performance","Balanced","Cinematic"],Le.quality)+nn("minimal","HUD",["Standard","Minimal"],Le.minimal?1:0)+'<label>Field of view<input id="fov" type="range" min="55" max="92" value="'+Le.fov+'"></label>'+ot.map((t,n)=>"<label>"+t.name+' aim speed<input type="range" min=".3" max="2" step=".05" id="ads'+n+'" value="'+Le.ads[n]+'"></label>').join("")+Gt("Key bindings","bind","alt"),K?Ta:_n),se("bind").onclick=Er;function e(){ln(),Ut?.configure(Le)}se("fov").oninput=(t)=>{Le.fov=+t.target.value,e()},se("quality").onchange=(t)=>{Le.quality=t.target.selectedIndex,e()},se("minimal").onchange=(t)=>{Le.minimal=!!t.target.selectedIndex,e()},ot.forEach((t,n)=>se("ads"+n).oninput=(i)=>{Le.ads[n]=+i.target.value,ln()}),se("aimMode").onchange=(t)=>{is=t.target.selectedIndex===0,kt.aimLatch=!1,ln()},se("replays").onchange=(t)=>{Ar=t.target.selectedIndex===0,ln()},se("device").onchange=(t)=>{Fp(t.target.selectedIndex),ot.forEach((n,i)=>se("ads"+i).value=Le.ads[i]),se("sensitivity").value=gn,ln()},se("sensitivity").oninput=(t)=>{gn=+t.target.value,Le.speeds[Le.device]=gn,ln()},se("volume").oninput=(t)=>{Fs=+t.target.value,ss=!Fs,$h(),ln()}}document.querySelectorAll("[data-go]").forEach((e)=>e.onclick=()=>e.dataset.go==="online"?rl():lv(e.dataset.go));se("help").onclick=tu;se("settingsBtn").onclick=uv;se("audio").onclick=()=>{ss=!ss,$h(),sl(),ln()};se("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{Zt("Fullscreen unavailable")}};window.onresize=()=>Ut?.resize();document.oncontextmenu=(e)=>{if(K)e.preventDefault()};document.onpointerlockchange=()=>{if(wa.reset(),document.pointerLockElement)Bs=!1;else if(K&&!Yt&&!Bs)Ta()};window.onblur=()=>{if(K&&!An&&!Yt)document.exitPointerLock?.(),Ta()};document.onkeydown=(e)=>{if(Ds){if(e.preventDefault(),e.code==="Escape")return Er();if(!/^(Key[A-Z]|Space|ShiftLeft)$/.test(e.code))return Zt("Use a letter, Space or left Shift.");let i=qo(e.code,Le.binds);if(wr[i])Le.binds[i]=Le.binds[Ds]||Ds;Le.binds[Ds]=e.code,ln(),Er();return}let t=qo(e.code,Le.binds);if(e.code==="Escape"){if(K&&!An&&!Yt)document.exitPointerLock?.(),Ta();else if(!ki.hidden&&!ti.hidden&&se("back"))se("back").click()}let n=/^(Digit|Numpad)[1-4]$/.test(e.code)?Number(e.code.at(-1))-1:-1;if(!K&&!ti.hidden&&se("loadout")&&!se("loadout").disabled&&n>=0){se("loadout").querySelectorAll("button")[n].click();return}if(K&&!An&&!Yt){if(K.range&&["Minus","Equal","BracketLeft","BracketRight","Backslash"].includes(e.code)){if(e.preventDefault(),e.code==="Backslash")Fp(1-Le.device);else if(e.code.startsWith("Bracket"))Le.ads[Tt]=ht(Le.ads[Tt]+(e.code==="BracketLeft"?-0.05:0.05),0.3,2);else gn=ht(gn+(e.code==="Minus"?-0.05:0.05),0.15,3),Le.speeds[Le.device]=gn;ln();return}if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&e.code!=="Tab")e.preventDefault();if(e.code==="Enter"&&K.phase==="result")qh=!0;if(e.repeat)return;if(n>=0&&K.mode==="heist")Yh=n,kt.aimLatch=!1;if(t==="KeyF")Yp();dp(kt,t,is)}};document.onkeyup=(e)=>kt[qo(e.code,Le.binds)]=!1;document.onmousemove=(e)=>{if(!K||An||Yt||!Bs&&!document.pointerLockElement)return;if(K.phase==="result"||!K.players[We].hp||Ue.camera)return;let t=vu(Ut.cam.fov,Le.fov,Le.device,gn,Ut.zoom,Le.ads[K.players[We].weapon]);wa.turn(Ue,e.movementX,e.movementY,performance.now(),t)};function Yp(){if(K.phase!=="live"||!K.players[We].hp)return;Ue.fire=!0,Ue.ray=Ut.ray?{...Ut.ray}:void 0}jn.onmousedown=(e)=>{if(!K||An||Yt)return;if(!document.pointerLockElement&&!Bs){Rr();return}if(kt["Mouse"+e.button]=!0,e.button===0)Yp()};document.onmouseup=(e)=>{kt["Mouse"+e.button]=!1};function dv(){let e=(t)=>Number(!!kt["Key"+t]);if(Object.assign(Ue,up(kt,is)),Ue.slot=Yh,Ue.z=e("W")-e("S"),Ue.x=e("D")-e("A"),Ue.run=Ue.focus=!!(kt.ShiftLeft||kt.ShiftRight),Ue.low=!!e("C"),Ue.reload=!!e("R"),Ue.use=!!e("E"),Ue.inspect=!!e("I")&&!Ue.held&&!Ue.fire,Ue.camera=!!e("Q")&&yt==="heist"&&K.power&&Math.hypot(K.players[We].x-13,K.players[We].z)<2.6,Ue.camera)Ue.fire=Ue.held=Ue.scope=!1,Ue.z=Ue.x=0}function Zp(e){requestAnimationFrame(Zp);let t=Math.min((e-Cp)/1000,0.16);if(Cp=e,Sa&&!K&&!ki.hidden)Dp?.draw(e,hn,Sa==="operator");if(!K||Yt||An&&!ze)return;if(dv(),!An){let r=t*(Ue.scope?0.27:1.9);Ue.yaw+=r*((kt.ArrowRight?1:0)-(kt.ArrowLeft?1:0)),Ue.pitch=ht(Ue.pitch+r*((kt.ArrowUp?1:0)-(kt.ArrowDown?1:0)),-1.47,1.47)}if(K.range){Is+=t;while(Is>=Je){let a=K.players[1];a.shield=0,a.z=-68,a.x=[2,-2,8,-11,4,-9][a.life%6],Ue.reload=!K.players[0].ammo||Ue.reload,K.players[0].spare=20,Zo(K,[Ue,pn({yaw:Math.PI,scope:!0})]),Ue.fire=!1,Is-=Je}Hh(K.events),K.events=[],Ut.ping=null,Ut.tuning=(Le.device?"TRACKPAD":"MOUSE")+"   /   LOOK  "+gn.toFixed(2)+"   /   SCOPE  "+Le.ads[Tt].toFixed(2),Ut.draw(K,0,Ue,t,!1);let r=K.stats[0];jn.setAttribute("aria-label","Practice range, "+r.shots+" shots, "+r.hits+" hits, "+Ut.tuning);return}if(vi())Ns=ze.ping;else if(ze)il.tick(e);if(ze&&(!vi()||We>0)&&e-ba>2500){if(!xa)Zt("Waiting for opponent…"),xa=!0;if(e-ba>23000){_n(),Zt("Connection lost. Return to Private match to reconnect.");return}if(e-Ps>500)ze.send({type:"heartbeat"}),Ps=e;return}if(xa)xa=!1,Zt("Opponent connected");if(We===0){Is+=t;while(Is>=Je){if(ze&&e>Up&&!Qn.fire)Qn=pn({yaw:Qn.yaw,pitch:Qn.pitch});let r=Ma?Ma(K):Qn;if(Ma&&K.mode==="heist"&&K.phase==="ready")r.slot=K.loadout[1];if(vi()){let a=K.players.map((o,l)=>l===0?Ue:e<Kh[l]||ns[l].fire?ns[l]:pn({yaw:o.yaw,pitch:o.pitch}));Zo(K,a.map((o,l)=>l?cl(K.players[l],o):o),Oh,jh);for(let o of ns)o.fire=!1}else Zo(K,[Ue,ze?cl(K.players[1],r):r],Oh,ze?[0,Ns+65]:null);Is-=Je,Ue.fire=Qn.fire=!1,eu()}if(ze&&(e-Ps>(vi()?66:ze.kind==="relay"?78:32)||K.events.length||K.phase==="over"))ze.send({type:"state",g:K}),Ps=e;Hh(K.events),K.events=[]}else if(e-Ps>(vi()?66:ze.kind==="relay"?78:28)||Ue.fire)ze.send({type:"input",input:Nh.packet(Ue,K.players[We].ack||0,e),round:K.round,life:K.players[We].life}),Ps=e,Ue.fire=!1;let n=K.players[We];if(n.speed>0.1&&K.time>kh&&K.phase==="live")Us(5.2,0.42,0.43,0.84+Math.random()*0.25),kh=K.time+(n.speed>4?0.29:0.5);let i=K.players.filter((r)=>r.id!==We&&r.hp&&r.speed>1&&!r.low).sort((r,a)=>Math.hypot(r.x-n.x,r.z-n.z)-Math.hypot(a.x-n.x,a.z-n.z))[0];if(K.phase==="live"){if(i&&K.time>Fh){let[r,a]=Bp(i);if(Math.hypot(i.x-n.x,i.z-n.z)<18)Us(5.2,0.4,r*0.45,0.92,0,a);Fh=K.time+(i.speed>4?0.29:0.51)}if(n.stamina<27&&K.time>Uh)Ls(7,0.66),Uh=K.time+2.45}Ut.ping=ze&&(!vi()||We)?Ns:null,Ut.rival=ze?Os:"",Ut.draw(ze&&We?Wh.draw(K,We,Ue,t,e,Ns):K,We,Ue,t,Ar&&!qh),jn.dataset.ack=String(n.ack||0),jn.dataset.sent=String(Nh.serial),jn.dataset.seats=String(K.players.length),jn.dataset.rule=String(K.rule),jn.dataset.format=String(K.format);let s=`${K.mode==="heist"?"Bank heist":"Sniper duel"}, round ${K.round}, ${K.phase}, ${ot[n.weapon].name}, ${n.ammo} rounds, ${n.hp} health`;if(jn.getAttribute("aria-label")!==s)jn.setAttribute("aria-label",s);if(K.phase==="over")cv()}$h();var Lp=location.hash.slice(1).toUpperCase();if(/^(?:[A-Z2-9]{8}|[A-Z2-9]{16}|[A-Z2-9]{20})$/.test(Lp))rl(Lp);else _n();requestAnimationFrame(Zp);})();
