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
(()=>{var en=(e)=>String(e??"").replace(/[^a-zA-Z0-9 _-]/g,"").trim().slice(0,16)||"Rookie";function bd(e,t){let n=0,i=0,s=0;return{tick(r){if(r-i>1400)i=r,e({type:"ping",n:++s})},accept(r,o){if(r.type==="ping")return e({type:"pong",n:r.n}),!0;if(r.type!=="pong")return!1;if(r.n===s){let a=Math.max(1,Math.min(2500,o-i));n=Math.round(n?n*0.65+a*0.35:a),t(n)}return!0}}}class cc{reset(){this.serial=0,this.pending=null}constructor(){this.reset()}packet(e,t,n){if(e.fire)this.pending={shot:++this.serial,ray:e.ray,until:n+1250,slot:e.slot};let i=this.pending;if(!i||i.shot<=t||i.until<n||i.slot!==e.slot||e.camera)return this.pending=null,{...e,fire:!1};return{...e,shot:i.shot,fire:!0,ray:i.ray}}}function hc(e,t){if(!t.fire||!Number.isSafeInteger(t.shot))return t;if(t.shot<=(e.ack||0))return{...t,fire:!1};return e.ack=t.shot,t}var pf="188";var mf=0,Bc=1,gf=2;var js=1,xf=2,Xr=3,vs=0,Yt=1,An=2,Qs=0,Fo=1,zc=2,kc=3,Gc=4,_f=5;var qr=100,yf=101,vf=102,Mf=103,Sf=104,bf=200,wf=201,Tf=202,Af=203,Ef=204,Rf=205,Cf=206,If=207,Pf=208,Lf=209,Nf=210,Df=211,Uf=212,Ff=213,Of=214,Bf=0,zf=1,kf=2,Hc=3,Gf=4,Hf=5,Vf=6,Wf=7,Xf=0,qf=1,Yf=2,Li=0,Vc=1,Wc=2,Xc=3,Oo=4,qc=5,Yc=6,Zc=7;var er=301,Ms=302,tr=303,Bo=304,Zn=1000,Yr=1001,Ni=1002,dn=1003,Zr=1004;var zo=1005;var Zt=1006,rl=1007;var ts=1008,Kc=1008,mi=1009,Zf=1010,Kf=1011,ko=1012,Jc=1013,Ss=1014,gi=1015,Kn=1016,$c=1017,jc=1018,nr=1020,Jf=35902,$f=35899,jf=1021,Qf=1022,xi=1023,ir=1026,ns=1027,ep=1028,Qc=1029,sr=1030,eh=1031;var th=1033,ol=33776,al=33777,ll=33778,cl=33779,nh=35840,ih=35841,sh=35842,rh=35843,oh=36196,ah=37492,lh=37496,ch=37488,hh=37489,hl=37490,uh=37491,dh=37808,fh=37809,ph=37810,mh=37811,gh=37812,xh=37813,_h=37814,yh=37815,vh=37816,Mh=37817,Sh=37818,bh=37819,wh=37820,Th=37821,Ah=36492,Eh=36494,Rh=36495,Ch=36283,Ih=36284,ul=36285,Ph=36286;var Lh=2300,dl=2301;var Nh=0,Go=1,Kr=2;var Dh=0,tp=1,rr="",Lt="srgb",On="srgb-linear",Uh="linear",_t="srgb";var np=512,ip=513,sp=514,Fh=515,rp=516,op=517,Oh=518,Bh=519;var zh="300 es",kh=2000;function eg(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")tg.Float16Array=Float16Array;function ng(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Vr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ap(){let e=Vr("canvas");return e.style.display="block",e}var wd={},Wr=null;function Uo(...e){let t="THREE."+e.shift();if(Wr)Wr("log",t,...e);else console.log(t,...e)}function lp(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function De(...e){e=lp(e);let t="THREE."+e.shift();if(Wr)Wr("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Oe(...e){e=lp(e);let t="THREE."+e.shift();if(Wr)Wr("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function qn(...e){let t=e.join(" ");if(t in wd)return;wd[t]=!0,De(...e)}function cp(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var hp={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class is{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Td=1234567,No=Math.PI/180,Js=180/Math.PI;function Di(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function Qe(e,t,n){return Math.max(t,Math.min(n,e))}function Gh(e,t){return(e%t+t)%t}function ig(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function sg(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Do(e,t,n){return(1-n)*e+n*t}function rg(e,t,n,i){return Do(e,t,1-Math.exp(-n*i))}function og(e,t=1){return t-Math.abs(Gh(e,t*2)-t)}function ag(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function lg(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function cg(e,t){return e+Math.floor(Math.random()*(t-e+1))}function hg(e,t){return e+Math.random()*(t-e)}function ug(e){return e*(0.5-Math.random())}function dg(e){if(e!==void 0)Td=e;let t=Td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fg(e){return e*No}function pg(e){return e*Js}function mg(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function gg(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Ho(e){return Math.pow(2,Math.floor(Math.log2(e)))}function xg(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),g=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*u,l*d,a*c);break;case"YZY":e.set(l*d,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*d,a*h,a*c);break;case"XZX":e.set(a*h,l*f,l*g,a*c);break;case"YXY":e.set(l*g,a*h,l*f,a*c);break;case"ZYZ":e.set(l*f,l*g,a*h,a*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=fl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Vh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=fl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var bs={DEG2RAD:No,RAD2DEG:Js,generateUUID:Di,clamp:Qe,euclideanModulo:Gh,mapLinear:ig,inverseLerp:sg,lerp:Do,damp:rg,pingpong:og,smoothstep:ag,smootherstep:lg,randInt:cg,randFloat:hg,randFloatSpread:ug,seededRandom:dg,degToRad:fg,radToDeg:pg,isPowerOfTwo:mg,ceilPowerOfTwo:gg,floorPowerOfTwo:Ho,setQuaternionFromProperEuler:xg,normalize:Vh,denormalize:Hh};class Be{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],g=s[r+2],f=s[r+3];if(h!==f||a!==u||l!==d||c!==g){let _=a*u+l*d+c*g+h*f;if(_<0)u=-u,d=-d,g=-g,f=-f,_=-_;let p=1-o;if(_<0.9995){let m=Math.acos(_),y=Math.sin(m);p=Math.sin(p*m)/y,o=Math.sin(o*m)/y,a=a*p+u*o,l=l*p+d*o,c=c*p+g*o,h=h*p+f*o}else{a=a*p+u*o,l=l*p+d*o,c=c*p+g*o,h=h*p+f*o;let m=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=m,l*=m,c*=m,h*=m}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],g=s[r+3];return e[t]=o*g+c*h+a*d-l*u,e[t+1]=a*g+c*u+l*h-o*d,e[t+2]=l*g+c*d+o*u-a*h,e[t+3]=c*g-o*h-a*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,o=Math.cos,a=Math.sin,l=o(n/2),c=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),g=a(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*g,this._y=l*d*h-u*c*g,this._z=l*c*g+u*d*h,this._w=l*c*h-u*d*g;break;case"YXZ":this._x=u*c*h+l*d*g,this._y=l*d*h-u*c*g,this._z=l*c*g-u*d*h,this._w=l*c*h+u*d*g;break;case"ZXY":this._x=u*c*h-l*d*g,this._y=l*d*h+u*c*g,this._z=l*c*g+u*d*h,this._w=l*c*h-u*d*g;break;case"ZYX":this._x=u*c*h-l*d*g,this._y=l*d*h+u*c*g,this._z=l*c*g-u*d*h,this._w=l*c*h+u*d*g;break;case"YZX":this._x=u*c*h+l*d*g,this._y=l*d*h+u*c*g,this._z=l*c*g-u*d*h,this._w=l*c*h-u*d*g;break;case"XZY":this._x=u*c*h-l*d*g,this._y=l*d*h-u*c*g,this._z=l*c*g+u*d*h,this._w=l*c*h+u*d*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],u=n+o+h;if(u>0){let d=0.5/Math.sqrt(u+1);this._w=0.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=t._x,a=t._y,l=t._z,c=t._w;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,a=e.w,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,r=t.x,o=t.y,a=t.z;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var uc=new z,Ad=new fn;class We{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],g=n[8],f=i[0],_=i[3],p=i[6],m=i[1],y=i[4],M=i[7],w=i[2],b=i[5],S=i[8];return s[0]=r*f+o*m+a*w,s[3]=r*_+o*y+a*b,s[6]=r*p+o*M+a*S,s[1]=l*f+c*m+h*w,s[4]=l*_+c*y+h*b,s[7]=l*p+c*M+h*S,s[2]=u*f+d*m+g*w,s[5]=u*_+d*y+g*b,s[8]=u*p+d*M+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,u=o*a-c*s,d=l*s-r*a,g=t*h+n*u+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/g;return e[0]=h*f,e[1]=(i*l-c*n)*f,e[2]=(o*n-i*r)*f,e[3]=u*f,e[4]=(c*t-i*a)*f,e[5]=(i*s-o*t)*f,e[6]=d*f,e[7]=(n*a-l*t)*f,e[8]=(r*t-n*s)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(e,t)),this}rotate(e){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-e)),this}translate(e,t){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var dc=new We,Ed=new We().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Rd=new We().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function _g(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=es(s.r),s.g=es(s.g),s.b=es(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Ed,fromXYZ:Rd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Ed,fromXYZ:Rd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var je=_g();function es(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Hr(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Rr;class Wh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Rr===void 0)Rr=Vr("canvas");Rr.width=e.width,Rr.height=e.height;let i=Rr.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=es(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(es(t[n]/255)*255);else t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var yg=0;class Vo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(fc(i[r].image));else s.push(fc(i[r]))}else s=fc(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function fc(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Wh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return De("Texture: Unable to serialize Texture."),{}}var vg=0,pc=new z;class Ut extends is{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=Ut.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Di(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=300;Ut.DEFAULT_ANISOTROPY=1;class ht{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],g=a[9],f=a[2],_=a[6],p=a[10];if(Math.abs(c-u)<0.01&&Math.abs(h-f)<0.01&&Math.abs(g-_)<0.01){if(Math.abs(c+u)<0.1&&Math.abs(h+f)<0.1&&Math.abs(g+_)<0.1&&Math.abs(l+d+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(d+1)/2,w=(p+1)/2,b=(c+u)/4,S=(h+f)/4,x=(g+_)/4;if(y>M&&y>w)if(y<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(y),i=b/n,s=S/n;else if(M>w)if(M<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(M),n=b/i,s=x/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=S/s,i=x/s;return this.set(n,i,s,t),this}let m=Math.sqrt((_-g)*(_-g)+(h-f)*(h-f)+(u-c)*(u-c));if(Math.abs(m)<0.001)m=1;return this.x=(_-g)/m,this.y=(h-f)/m,this.z=(u-c)/m,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xh extends is{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ut({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Vo(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends Xh{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class pl extends Ut{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qh extends Ut{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ve{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,u,d,g,f,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,u,d,g,f,_)}set(e,t,n,i,s,r,o,a,l,c,h,u,d,g,f,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=o,p[13]=a,p[2]=l,p[6]=c,p[10]=h,p[14]=u,p[3]=d,p[7]=g,p[11]=f,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Cr.setFromMatrixColumn(e,0).length(),s=1/Cr.setFromMatrixColumn(e,1).length(),r=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,g=o*c,f=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=d+g*l,t[5]=u-f*l,t[9]=-o*a,t[2]=f-u*l,t[6]=g+d*l,t[10]=r*a}else if(e.order==="YXZ"){let u=a*c,d=a*h,g=l*c,f=l*h;t[0]=u+f*o,t[4]=g*o-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=d*o-g,t[6]=f+u*o,t[10]=r*a}else if(e.order==="ZXY"){let u=a*c,d=a*h,g=l*c,f=l*h;t[0]=u-f*o,t[4]=-r*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=r*c,t[9]=f-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let u=r*c,d=r*h,g=o*c,f=o*h;t[0]=a*c,t[4]=g*l-d,t[8]=u*l+f,t[1]=a*h,t[5]=f*l+u,t[9]=d*l-g,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let u=r*a,d=r*l,g=o*a,f=o*l;t[0]=a*c,t[4]=f-u*h,t[8]=g*h+d,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*h+g,t[10]=u-f*h}else if(e.order==="XZY"){let u=r*a,d=r*l,g=o*a,f=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=u*h+f,t[5]=r*c,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*c,t[10]=f*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mg,e,Sg)}lookAt(e,t,n){let i=this.elements;if(Un.subVectors(e,t),Un.lengthSq()===0)Un.z=1;if(Un.normalize(),ps.crossVectors(n,Un),ps.lengthSq()===0){if(Math.abs(n.z)===1)Un.x+=0.0001;else Un.z+=0.0001;Un.normalize(),ps.crossVectors(n,Un)}return ps.normalize(),Ea.crossVectors(Un,ps),i[0]=ps.x,i[4]=Ea.x,i[8]=Un.x,i[1]=ps.y,i[5]=Ea.y,i[9]=Un.y,i[2]=ps.z,i[6]=Ea.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],g=n[2],f=n[6],_=n[10],p=n[14],m=n[3],y=n[7],M=n[11],w=n[15],b=i[0],S=i[4],x=i[8],v=i[12],E=i[1],R=i[5],I=i[9],U=i[13],P=i[2],L=i[6],O=i[10],H=i[14],F=i[3],W=i[7],k=i[11],Y=i[15];return s[0]=r*b+o*E+a*P+l*F,s[4]=r*S+o*R+a*L+l*W,s[8]=r*x+o*I+a*O+l*k,s[12]=r*v+o*U+a*H+l*Y,s[1]=c*b+h*E+u*P+d*F,s[5]=c*S+h*R+u*L+d*W,s[9]=c*x+h*I+u*O+d*k,s[13]=c*v+h*U+u*H+d*Y,s[2]=g*b+f*E+_*P+p*F,s[6]=g*S+f*R+_*L+p*W,s[10]=g*x+f*I+_*O+p*k,s[14]=g*v+f*U+_*H+p*Y,s[3]=m*b+y*E+M*P+w*F,s[7]=m*S+y*R+M*L+w*W,s[11]=m*x+y*I+M*O+w*k,s[15]=m*v+y*U+M*H+w*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],g=e[3],f=e[7],_=e[11],p=e[15],m=a*d-l*u,y=o*d-l*h,M=o*u-a*h,w=r*d-l*c,b=r*u-a*c,S=r*h-o*c;return t*(f*m-_*y+p*M)-n*(g*m-_*w+p*b)+i*(g*y-f*w+p*S)-s*(g*M-f*b+_*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],g=e[12],f=e[13],_=e[14],p=e[15],m=t*o-n*r,y=t*a-i*r,M=t*l-s*r,w=n*a-i*o,b=n*l-s*o,S=i*l-s*a,x=c*f-h*g,v=c*_-u*g,E=c*p-d*g,R=h*_-u*f,I=h*p-d*f,U=u*p-d*_,P=m*U-y*I+M*R+w*E-b*v+S*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return e[0]=(o*U-a*I+l*R)*L,e[1]=(i*I-n*U-s*R)*L,e[2]=(f*S-_*b+p*w)*L,e[3]=(u*b-h*S-d*w)*L,e[4]=(a*E-r*U-l*v)*L,e[5]=(t*U-i*E+s*v)*L,e[6]=(_*M-g*S-p*y)*L,e[7]=(c*S-u*M+d*y)*L,e[8]=(r*I-o*E+l*x)*L,e[9]=(n*E-t*I-s*x)*L,e[10]=(g*b-f*M+p*m)*L,e[11]=(h*M-c*b-d*m)*L,e[12]=(o*v-r*R-a*x)*L,e[13]=(t*R-n*v+i*x)*L,e[14]=(f*y-g*w-_*m)*L,e[15]=(c*w-h*y+u*m)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,r=e.x,o=e.y,a=e.z,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,r=t._y,o=t._z,a=t._w,l=s+s,c=r+r,h=o+o,u=s*l,d=s*c,g=s*h,f=r*c,_=r*h,p=o*h,m=a*l,y=a*c,M=a*h,w=n.x,b=n.y,S=n.z;return i[0]=(1-(f+p))*w,i[1]=(d+M)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(u+p))*b,i[6]=(_+m)*b,i[7]=0,i[8]=(g+y)*S,i[9]=(_-m)*S,i[10]=(1-(u+f))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Cr.set(i[0],i[1],i[2]).length(),o=Cr.set(i[4],i[5],i[6]).length(),a=Cr.set(i[8],i[9],i[10]).length();if(s<0)r=-r;ui.copy(this);let l=1/r,c=1/o,h=1/a;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=c,ui.elements[5]*=c,ui.elements[6]*=c,ui.elements[8]*=h,ui.elements[9]*=h,ui.elements[10]*=h,t.setFromRotationMatrix(ui),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),g,f;if(a)g=s/(r-s),f=r*s/(r-s);else if(o===2000)g=-(r+s)/(r-s),f=-2*r*s/(r-s);else if(o===2001)g=-r/(r-s),f=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2000,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),g,f;if(a)g=1/(r-s),f=r/(r-s);else if(o===2000)g=-2/(r-s),f=-(r+s)/(r-s);else if(o===2001)g=-1/(r-s),f=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Cr=new z,ui=new Ve,Mg=new z(0,0,0),Sg=new z(1,1,1),ps=new z,Ea=new z,Un=new z,Cd=new Ve,Id=new fn;class Yn{constructor(e=0,t=0,n=0,i=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Qe(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Qe(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-Qe(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class ml{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var bg=0,Pd=new z,Ir=new fn,qi=new Ve,Ra=new z,bo=new z,wg=new z,Tg=new fn,Ld=new z(1,0,0),Nd=new z(0,1,0),Dd=new z(0,0,1),Ud={type:"added"},Ag={type:"removed"},Pr={type:"childadded",child:null},mc={type:"childremoved",child:null},gc=!0,xc=!0;class Mt extends is{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();let e=new z,t=new Yn,n=new fn,i=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new We}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=gc,this.matrixWorldAutoUpdate=xc,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(Ld,e)}rotateY(e){return this.rotateOnAxis(Nd,e)}rotateZ(e){return this.rotateOnAxis(Dd,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ld,e)}translateY(e){return this.translateOnAxis(Nd,e)}translateZ(e){return this.translateOnAxis(Dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Ra.copy(e);else Ra.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)qi.lookAt(bo,Ra,this.up);else qi.lookAt(Ra,bo,this.up);if(this.quaternion.setFromRotationMatrix(qi),i)qi.extractRotation(i.matrixWorld),Ir.setFromRotationMatrix(qi),this.quaternion.premultiply(Ir.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Oe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ud),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null;else Oe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ag),mc.child=e,this.dispatchEvent(mc),mc.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld);return e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ud),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,wg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,Tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),g=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(g.length>0)n.nodes=g}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc=e}}Mt.DEFAULT_UP=new z(0,1,0);class at extends Mt{constructor(){super();this.isGroup=!0,this.type="Group"}}var Eg={type:"move"};class Wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let f of e.hand.values()){let _=t.getJointPose(f,n),p=this._getHandJoint(l,f);if(_!==null)p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius;p.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=0.02,g=0.005;if(l.inputState.pinching&&u>d+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Eg)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function _c(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=je.workingColorSpace){if(e=Gh(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=_c(r,s,e+0.3333333333333333),this.g=_c(r,s,e),this.b=_c(r,s,e-0.3333333333333333)}return je.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)De("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=up[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else De("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Hr(e.r),this.g=Hr(e.g),this.b=Hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return je.workingToColorSpace(hn.copy(this),e),Math.round(Qe(hn.r*255,0,255))*65536+Math.round(Qe(hn.g*255,0,255))*256+Math.round(Qe(hn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(hn.copy(this),t);let{r:n,g:i,b:s}=hn,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=0.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e="srgb"){je.workingToColorSpace(hn.copy(this),e);let{r:t,g:n,b:i}=hn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(di),e.getHSL(Xs),di.s===0)di.h=Xs.h;if(Xs.s===0)Xs.h=di.h;let n=Do(di.h,Xs.h,t),i=Do(di.s,Xs.s,t),s=Do(di.l,Xs.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var hn=new Re;Re.NAMES=up;class or{constructor(e,t=0.00025){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new or(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jn extends Mt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var fi=new z,Yi=new z,yc=new z,Zi=new z,Lr=new z,Nr=new z,Fd=new z,vc=new z,Mc=new z,Sc=new z,bc=new ht,wc=new ht,Tc=new ht;class ji{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),fi.subVectors(e,t),i.cross(fi);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){fi.subVectors(i,t),Yi.subVectors(n,t),yc.subVectors(e,t);let r=fi.dot(fi),o=fi.dot(Yi),a=fi.dot(yc),l=Yi.dot(Yi),c=Yi.dot(yc),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-o*c)*u,g=(r*c-o*a)*u;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Zi)===null)return!1;return Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,Zi)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Zi.x),a.addScaledVector(r,Zi.y),a.addScaledVector(o,Zi.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return bc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),bc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(bc,s.x),r.addScaledVector(wc,s.y),r.addScaledVector(Tc,s.z),r}static isFrontFacing(e,t,n,i){return fi.subVectors(n,t),Yi.subVectors(e,t),fi.cross(Yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),fi.cross(Yi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ji.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ji.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Lr.subVectors(i,n),Nr.subVectors(s,n),vc.subVectors(e,n);let a=Lr.dot(vc),l=Nr.dot(vc);if(a<=0&&l<=0)return t.copy(n);Mc.subVectors(e,i);let c=Lr.dot(Mc),h=Nr.dot(Mc);if(c>=0&&h<=c)return t.copy(i);let u=a*h-c*l;if(u<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(Lr,r);Sc.subVectors(e,s);let d=Lr.dot(Sc),g=Nr.dot(Sc);if(g>=0&&d<=g)return t.copy(s);let f=d*l-a*g;if(f<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Nr,o);let _=c*g-d*h;if(_<=0&&h-c>=0&&d-g>=0)return Fd.subVectors(s,i),o=(h-c)/(h-c+(d-g)),t.copy(i).addScaledVector(Fd,o);let p=1/(_+f+u);return r=f*p,o=u*p,t.copy(n).addScaledVector(Lr,r).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $n{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,pi);else pi.fromBufferAttribute(s,r);pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Ca.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ca.copy(n.boundingBox)}Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(wo),Ia.subVectors(this.max,wo),Dr.subVectors(e.a,wo),Ur.subVectors(e.b,wo),Fr.subVectors(e.c,wo),!Ac(Rg,Dr,Ur,Fr,Ia))return!1;ms.subVectors(Ur,Dr),gs.subVectors(Fr,Ur),qs.subVectors(Dr,Fr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-qs.z,qs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,qs.z,0,-qs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-qs.y,qs.x,0];if(!Ac(t,Dr,Ur,Fr,Ia))return!1;return Pa.crossVectors(ms,gs),t=[Pa.x,Pa.y,Pa.z],Ac(t,Dr,Ur,Fr,Ia)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(pi).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Ki=[new z,new z,new z,new z,new z,new z,new z,new z],pi=new z,Ca=new $n,Dr=new z,Ur=new z,Fr=new z,ms=new z,gs=new z,qs=new z,wo=new z,Ia=new z,Pa=new z,Ys=new z,Rg=[1,0,0,0,1,0,0,0,1];function Ac(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Ys.fromArray(e,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=n.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ot=new z,La=new Be,Cg=0;class un extends is{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?fl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.array)}}class ar extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xo extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Ig=new $n,To=new z,Ec=new z;class Bn{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Ig.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(To,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Ec)),this.expandByPoint(To.copy(e.center).sub(Ec));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Pg=0,Xn=new Ve,Rc=new Mt,Or=new z,Fn=new $n,Ao=new $n,Ri=new z,Na=new z,Da=new z;class pt extends is{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((eg(e))?Xo:ar)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new $n;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Fn.setFromBufferAttribute(s),this.morphTargetsRelative)Na.addVectors(this.boundingBox.min,Fn.min),Da.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Da);else this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Bn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(Ao.setFromBufferAttribute(o),this.morphTargetsRelative)Na.addVectors(Fn.min,Ao.min),Da.addVectors(Fn.max,Ao.max),Fn.expandByPoint(Na),Fn.expandByPoint(Da);else Fn.expandByPoint(Ao.min),Fn.expandByPoint(Ao.max)}Fn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Ri.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ri));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Ri.fromBufferAttribute(o,l),a)Or.fromBufferAttribute(e,l),Ri.add(Or);i=Math.max(i,n.distanceToSquared(Ri))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)o[v]=new z,a[v]=new z;let c=new z,h=new z,u=new z,d=new Be,g=new Be,f=new Be,_=new z,p=new z;function m(v,E,R){l[v]=l[E]=l[R]=1,c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,R),d.fromBufferAttribute(s,v),g.fromBufferAttribute(s,E),f.fromBufferAttribute(s,R),h.sub(c),u.sub(c),g.sub(d),f.sub(d);let I=1/(g.x*f.y-f.x*g.y);if(!isFinite(I))return;_.copy(h).multiplyScalar(f.y).addScaledVector(u,-g.y).multiplyScalar(I),p.copy(u).multiplyScalar(g.x).addScaledVector(h,-f.x).multiplyScalar(I),o[v].add(_),o[E].add(_),o[R].add(_),a[v].add(p),a[E].add(p),a[R].add(p)}let y=this.groups;if(y.length===0)y=[{start:0,count:e.count}];for(let v=0,E=y.length;v<E;++v){let R=y[v],I=R.start,U=R.count;for(let P=I,L=Math.min(e.count,I+U);P<L;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new z,w=new z,b=new z,S=new z;function x(v){b.fromBufferAttribute(i,v),S.copy(b);let E=o[v];if(M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0){if(Math.abs(S.x)<0.9)M.set(1,0,0);else M.set(0,1,0);M.crossVectors(S,M).normalize()}w.crossVectors(S,E);let I=w.dot(a[v])<0?-1:1;r.setXYZW(v,M.x,M.y,M.z,I)}for(let v=0,E=n.count;v<E;++v)if(l[v])x(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new z,s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),f=e.getX(u+1),_=e.getX(u+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,g),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),o.add(c),a.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ri.fromBufferAttribute(e,t),Ri.normalize(),e.setXYZ(t,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,u=new l.constructor(a.length*c),d=0,g=0;for(let f=0,_=a.length;f<_;f++){if(o.isInterleavedBufferAttribute)d=a[f]*o.data.stride+o.offset;else d=a[f]*c;for(let p=0;p<c;p++)u[g++]=l[d++]}return new un(u,c,h)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new pt,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qo{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Od(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Od(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Od(e){if(e.buffer._uuid===void 0)e.buffer._uuid=Di();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var _n=new z;class Jr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?fl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new un(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Jr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){Uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.data.array)}}var Cc=new z,Lg=new z,Ng=new We;class Ii{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Cc.subVectors(n,t).cross(Lg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Cc),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ng.getNormalMatrix(e),i=this.coplanarPoint(Cc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Dg=0;class yn extends is{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Re().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Ii().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Be().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var Ji=new z,Ic=new z,Ua=new z,Fa=new z;class $r{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ic.copy(e).add(t).multiplyScalar(0.5),Ua.copy(t).sub(e).normalize(),Fa.copy(this.origin).sub(Ic);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ua),o=Fa.dot(this.direction),a=-Fa.dot(Ua),l=Fa.lengthSq(),c=Math.abs(1-r*r),h,u,d,g;if(c>0)if(h=r*a-o,u=r*o-a,g=s*c,h>=0)if(u>=-g)if(u<=g){let f=1/c;h*=f,u*=f,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else if(u<=-g)h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else if(u<=g)h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l;else h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Ic).addScaledVector(Ua,u);return d}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let n=Ji.dot(this.direction),i=Ji.dot(Ji)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h;else o=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,a=o.x,l=o.y,c=o.z,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,g=t.x-r.x,f=t.y-r.y,_=t.z-r.z,p=n.x-r.x,m=n.y-r.y,y=n.z-r.z,M=Math.abs(a),w=Math.abs(l),b=Math.abs(c),S,x,v,E,R,I,U,P,L,O,H,F;if(M>=w&&M>=b)if(v=a,I=h,L=g,F=p,a>=0)S=l,x=c,E=u,R=d,U=f,P=_,O=m,H=y;else S=c,x=l,E=d,R=u,U=_,P=f,O=y,H=m;else if(w>=b)if(v=l,I=u,L=f,F=m,l>=0)S=c,x=a,E=d,R=h,U=_,P=g,O=y,H=p;else S=a,x=c,E=h,R=d,U=g,P=_,O=p,H=y;else if(v=c,I=d,L=_,F=y,c>=0)S=a,x=l,E=h,R=u,U=g,P=f,O=p,H=m;else S=l,x=a,E=u,R=h,U=f,P=g,O=m,H=p;if(v===0)return null;let W=S/v,k=x/v,Y=1/v,he=E-W*I,le=R-k*I,C=U-W*L,V=P-k*L,ne=O-W*F,ee=H-k*F,ue=ne*V-ee*C,ce=he*ee-le*ne,K=C*le-V*he;if(i){if(ue<0||ce<0||K<0)return null}else if((ue<0||ce<0||K<0)&&(ue>0||ce>0||K>0))return null;let me=ue+ce+K;if(me===0)return null;let Ae=Y*(ue*I+ce*L+K*F);if(me>0?Ae<0:Ae>0)return null;return this.at(Ae/me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft extends yn{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Bd=new Ve,Zs=new $r,Oa=new Bn,zd=new z,Ba=new z,za=new z,ka=new z,kd=new z,Gd=new z,Hd=new z,Ga=new Be,Ha=new Be,Va=new Be,Pc=new ht,Wa=new ht,Vd=new z,Xa=new z;class et extends Mt{constructor(e=new pt,t=new ft){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wa.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Pc.fromBufferAttribute(r[l],t),o)Wa.addScaledVector(Pc,h);else Wa.addScaledVector(Pc.sub(n),h)}n.add(Wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Zs.copy(e.ray).recast(e.near),Oa.containsPoint(Zs.origin)===!1){if(Zs.intersectSphere(Oa,zd)===null)return;if(Zs.origin.distanceToSquared(zd)>(e.far-e.near)**2)return}if(Bd.copy(s).invert(),Zs.copy(e.ray).applyMatrix4(Bd),n.boundingBox!==null){if(Zs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Zs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,f=u.length;g<f;g++){let _=u[g],p=r[_.materialIndex],m=Math.max(_.start,d.start),y=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let M=m,w=y;M<w;M+=3){let b=o.getX(M),S=o.getX(M+1),x=o.getX(M+2);if(i=qa(this,p,e,n,l,c,h,b,S,x),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let g=Math.max(0,d.start),f=Math.min(o.count,d.start+d.count);for(let _=g,p=f;_<p;_+=3){let m=o.getX(_),y=o.getX(_+1),M=o.getX(_+2);if(i=qa(this,r,e,n,l,c,h,m,y,M),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let g=0,f=u.length;g<f;g++){let _=u[g],p=r[_.materialIndex],m=Math.max(_.start,d.start),y=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let M=m,w=y;M<w;M+=3){let b=M,S=M+1,x=M+2;if(i=qa(this,p,e,n,l,c,h,b,S,x),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let g=Math.max(0,d.start),f=Math.min(a.count,d.start+d.count);for(let _=g,p=f;_<p;_+=3){let m=_,y=_+1,M=_+2;if(i=qa(this,r,e,n,l,c,h,m,y,M),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function Ug(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;Xa.copy(a),Xa.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Xa);if(c<n.near||c>n.far)return null;return{distance:c,point:Xa.clone(),object:e}}function qa(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,Ba),e.getVertexAttribute("position",l,za),e.getVertexAttribute("position",c,ka);let h=Ug(e,t,n,i,Ba,za,ka,Vd);if(h){let u=new z;if(ji.getBarycoord(Vd,Ba,za,ka,u),s)e.getVertexAttribute("uv",a,Ga),e.getVertexAttribute("uv",l,Ha),e.getVertexAttribute("uv",c,Va),h.uv=new Be().addScaledVector(Ga,u.x).addScaledVector(Ha,u.y).addScaledVector(Va,u.z);if(r)e.getVertexAttribute("uv1",a,Ga),e.getVertexAttribute("uv1",l,Ha),e.getVertexAttribute("uv1",c,Va),h.uv1=new Be().addScaledVector(Ga,u.x).addScaledVector(Ha,u.y).addScaledVector(Va,u.z);if(o){if(e.getVertexAttribute("normal",a,kd),e.getVertexAttribute("normal",l,Gd),e.getVertexAttribute("normal",c,Hd),h.normal=new z().addScaledVector(kd,u.x).addScaledVector(Gd,u.y).addScaledVector(Hd,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new z,materialIndex:0};ji.getNormal(Ba,za,ka,d.normal),h.face=d,h.barycoord=u}return h}var Eo=new ht,Wd=new ht,Xd=new ht,qd=new ht,Ro=new ht,Ya=new z,Lc=new Bn,Yd=new Ve,Nc=new $r;class jr extends et{constructor(e,t){super(e,t);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new $n;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingBox.expandByPoint(Ya)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new Bn;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ya),this.boundingSphere.expandByPoint(Ya)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Lc.copy(this.boundingSphere),Lc.applyMatrix4(i),e.ray.intersectsSphere(Lc)===!1)return;if(Yd.copy(i).invert(),Nc.copy(e.ray).applyMatrix4(Yd),this.boundingBox!==null){if(Nc.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,Nc)}getVertexAttribute(e,t,n){if(super.getVertexAttribute(e,t,n),e==="position")this.applyBoneTransform(t,n);else if(e==="normal"||e==="tangent")Ro.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ro),n.x=Ro.x,n.y=Ro.y,n.z=Ro.z;return n}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(Wd.fromBufferAttribute(i.attributes.skinIndex,e),Xd.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)Eo.copy(t),t.set(0,0,0,0);else Eo.set(t.x,t.y,t.z,1),t.set(0,0,0);Eo.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Xd.getComponent(s);if(r!==0){let o=Wd.getComponent(s);qd.copy(Eo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(qd,r)}}if(t.isVector4)t.w=Eo.w;return t.applyMatrix4(this.bindMatrixInverse)}}class ws extends Mt{constructor(){super();this.isBone=!0,this.type="Bone"}}class ss extends Ut{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,u){super(null,r,o,a,l,c,i,s,h,u);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Zd=new Ve,Fg=new Ve;class lr{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let o=e[s]?e[s].matrixWorld:Fg;Zd.multiplyMatrices(o,t[s]),Zd.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new lr(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ss(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)De("Skeleton: No bone found with UUID:",s),r=new ws;this.bones.push(r),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}}class ys extends un{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Br=new Ve,Kd=new Ve,Za=[],Jd=new $n,Og=new Ve,Co=new et,Io=new Bn;class vn extends et{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Og)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new $n;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Jd.copy(e.boundingBox).applyMatrix4(Br),this.boundingBox.union(Jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Bn;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Br),Io.copy(e.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Io.copy(this.boundingSphere),Io.applyMatrix4(n),e.ray.intersectsSphere(Io)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Br),Kd.multiplyMatrices(n,Br),Co.matrixWorld=Kd,Co.raycast(e,Za);for(let r=0,o=Za.length;r<o;r++){let a=Za[r];a.instanceId=s,a.object=this,t.push(a)}Za.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new ss(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ks=new Bn,Bg=new Be(0.5,0.5),Ka=new z;class $s{constructor(e=new Ii,t=new Ii,n=new Ii,i=new Ii,s=new Ii,r=new Ii){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],g=s[8],f=s[9],_=s[10],p=s[11],m=s[12],y=s[13],M=s[14],w=s[15];if(i[0].setComponents(l-r,d-c,p-g,w-m).normalize(),i[1].setComponents(l+r,d+c,p+g,w+m).normalize(),i[2].setComponents(l+o,d+h,p+f,w+y).normalize(),i[3].setComponents(l-o,d-h,p-f,w-y).normalize(),n)i[4].setComponents(a,u,_,M).normalize(),i[5].setComponents(l-a,d-u,p-_,w-M).normalize();else if(i[4].setComponents(l-a,d-u,p-_,w-M).normalize(),t===2000)i[5].setComponents(l+a,d+u,p+_,w+M).normalize();else if(t===2001)i[5].setComponents(a,u,_,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=Bg.distanceTo(e.center);return Ks.radius=0.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ka.x=i.normal.x>0?e.max.x:e.min.x,Ka.y=i.normal.y>0?e.max.y:e.min.y,Ka.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var $d=new Ve;class gl{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if($d.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new $s;n[i].setFromProjectionMatrix($d,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new $s;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new gl().copy(this)}}class cr extends yn{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var il=new z,sl=new z,jd=new Ve,Po=new $r,Ja=new Bn,Dc=new z,Qd=new z;class Qr extends Mt{constructor(e=new pt,t=new cr){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)il.fromBufferAttribute(t,i-1),sl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=il.distanceTo(sl);e.setAttribute("lineDistance",new Ze(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ja.copy(n.boundingSphere),Ja.applyMatrix4(i),Ja.radius+=s,e.ray.intersectsSphere(Ja)===!1)return;jd.copy(i).invert(),Po.copy(e.ray).applyMatrix4(jd);let o=s/i.getMaxScaleOnAxis(),a=o*o,l=this.isLineSegments?2:1,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let f=d,_=g-1;f<_;f+=l){let p=c.getX(f),m=c.getX(f+1),y=$a(this,e,Po,a,p,m,f);if(y)t.push(y)}if(this.isLineLoop){let f=c.getX(g-1),_=c.getX(d),p=$a(this,e,Po,a,f,_,g-1);if(p)t.push(p)}}else{let d=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let f=d,_=g-1;f<_;f+=l){let p=$a(this,e,Po,a,f,f+1,f);if(p)t.push(p)}if(this.isLineLoop){let f=$a(this,e,Po,a,g-1,d,g-1);if(f)t.push(f)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function $a(e,t,n,i,s,r,o){let a=e.geometry.attributes.position;if(il.fromBufferAttribute(a,s),sl.fromBufferAttribute(a,r),n.distanceSqToSegment(il,sl,Dc,Qd)>i)return;Dc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Dc);if(c<t.near||c>t.far)return;return{distance:c,point:Qd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ef=new z,tf=new z;class eo extends Qr{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)ef.fromBufferAttribute(t,i),tf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ef.distanceTo(tf);e.setAttribute("lineDistance",new Ze(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xl extends Qr{constructor(e,t){super(e,t);this.isLineLoop=!0,this.type="LineLoop"}}class _i extends yn{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var nf=new Ve,Oc=new $r,ja=new Bn,Qa=new z;class Ui extends Mt{constructor(e=new pt,t=new _i){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(ja.copy(n.boundingSphere),ja.applyMatrix4(i),ja.radius+=s,e.ray.intersectsSphere(ja)===!1)return;nf.copy(i).invert(),Oc.copy(e.ray).applyMatrix4(nf);let o=s/i.getMaxScaleOnAxis(),a=o*o,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let g=u,f=d;g<f;g++){let _=l.getX(g);Qa.fromBufferAttribute(h,_),sf(Qa,_,a,i,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let g=u,f=d;g<f;g++)Qa.fromBufferAttribute(h,g),sf(Qa,g,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function sf(e,t,n,i,s,r,o){let a=Oc.distanceSqToPoint(e);if(a<n){let l=new z;Oc.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class _l extends Ut{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rs extends Ut{constructor(e,t,n,i,s,r,o,a,l){super(e,t,n,i,s,r,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ts extends Ut{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,o,a,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class yl extends Ts{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vl extends Ut{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class kt extends pt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=0,d=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(h,2));function g(f,_,p,m,y,M,w,b,S,x,v){let E=M/S,R=w/x,I=M/2,U=w/2,P=b/2,L=S+1,O=x+1,H=0,F=0,W=new z;for(let k=0;k<O;k++){let Y=k*R-U;for(let he=0;he<L;he++){let le=he*E-I;W[f]=le*m,W[_]=Y*y,W[p]=P,l.push(W.x,W.y,W.z),W[f]=0,W[_]=0,W[p]=b>0?1:-1,c.push(W.x,W.y,W.z),h.push(he/S),h.push(1-k/x),H+=1}}for(let k=0;k<x;k++)for(let Y=0;Y<S;Y++){let he=u+Y+L*k,le=u+Y+L*(k+1),C=u+(Y+1)+L*(k+1),V=u+(Y+1)+L*k;a.push(he,le,V),a.push(le,C,V),F+=6}o.addGroup(d,F,v),d+=F,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hr extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],o=[],a=[],l=new z,c=new Be;r.push(0,0,0),o.push(0,0,1),a.push(0.5,0.5);for(let h=0,u=3;h<=t;h++,u+=3){let d=n+h/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(r[u]/e+1)/2,c.y=(r[u+1]/e+1)/2,a.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class As extends pt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],g=0,f=[],_=n/2,p=0;if(m(),r===!1){if(e>0)y(!0);if(t>0)y(!1)}this.setIndex(c),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(d,2));function m(){let M=new z,w=new z,b=0,S=(t-e)/n;for(let x=0;x<=s;x++){let v=[],E=x/s,R=E*(t-e)+e;for(let I=0;I<=i;I++){let U=I/i,P=U*a+o,L=Math.sin(P),O=Math.cos(P);w.x=R*L,w.y=-E*n+_,w.z=R*O,h.push(w.x,w.y,w.z),M.set(L,S,O).normalize(),u.push(M.x,M.y,M.z),d.push(U,1-E),v.push(g++)}f.push(v)}for(let x=0;x<i;x++)for(let v=0;v<s;v++){let E=f[v][x],R=f[v+1][x],I=f[v+1][x+1],U=f[v][x+1];if(e>0||v!==0)c.push(E,R,U),b+=3;if(t>0||v!==s-1)c.push(R,I,U),b+=3}l.addGroup(p,b,0),p+=b}function y(M){let w=g,b=new Be,S=new z,x=0,v=M===!0?e:t,E=M===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,_*E,0),u.push(0,E,0),d.push(0.5,0.5),g++;let R=g;for(let I=0;I<=i;I++){let P=I/i*a+o,L=Math.cos(P),O=Math.sin(P);S.x=v*O,S.y=_*E,S.z=v*L,h.push(S.x,S.y,S.z),u.push(0,E,0),b.x=L*0.5+0.5,b.y=O*0.5*E+0.5,d.push(b.x,b.y),g++}for(let I=0;I<i;I++){let U=w+I,P=R+I;if(M===!0)c.push(P,P+1,U);else c.push(P+1,P,U);x+=3}l.addGroup(p,x,M===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yo extends As{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,s,r,o);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Yo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ml extends pt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(o(i),l(n),c(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(m){let y=new z,M=new z,w=new z;for(let b=0;b<t.length;b+=3)d(t[b+0],y),d(t[b+1],M),d(t[b+2],w),a(y,M,w,m)}function a(m,y,M,w){let b=w+1,S=[];for(let x=0;x<=b;x++){S[x]=[];let v=m.clone().lerp(M,x/b),E=y.clone().lerp(M,x/b),R=b-x;for(let I=0;I<=R;I++)if(I===0&&x===b)S[x][I]=v;else S[x][I]=v.clone().lerp(E,I/R)}for(let x=0;x<b;x++)for(let v=0;v<2*(b-x)-1;v++){let E=Math.floor(v/2);if(v%2===0)u(S[x][E+1]),u(S[x+1][E]),u(S[x][E]);else u(S[x][E+1]),u(S[x+1][E+1]),u(S[x+1][E])}}function l(m){let y=new z;for(let M=0;M<s.length;M+=3)y.x=s[M+0],y.y=s[M+1],y.z=s[M+2],y.normalize().multiplyScalar(m),s[M+0]=y.x,s[M+1]=y.y,s[M+2]=y.z}function c(){let m=new z;for(let y=0;y<s.length;y+=3){m.x=s[y+0],m.y=s[y+1],m.z=s[y+2];let M=_(m)/2/Math.PI+0.5,w=p(m)/Math.PI+0.5;r.push(M,1-w)}g(),h()}function h(){for(let m=0;m<r.length;m+=6){let y=r[m+0],M=r[m+2],w=r[m+4],b=Math.max(y,M,w),S=Math.min(y,M,w);if(b>0.9&&S<0.1){if(y<0.2)r[m+0]+=1;if(M<0.2)r[m+2]+=1;if(w<0.2)r[m+4]+=1}}}function u(m){s.push(m.x,m.y,m.z)}function d(m,y){let M=m*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){let m=new z,y=new z,M=new z,w=new z,b=new Be,S=new Be,x=new Be;for(let v=0,E=0;v<s.length;v+=9,E+=6){m.set(s[v+0],s[v+1],s[v+2]),y.set(s[v+3],s[v+4],s[v+5]),M.set(s[v+6],s[v+7],s[v+8]),b.set(r[E+0],r[E+1]),S.set(r[E+2],r[E+3]),x.set(r[E+4],r[E+5]),w.copy(m).add(y).add(M).divideScalar(3);let R=_(w);f(b,E+0,m,R),f(S,E+2,y,R),f(x,E+4,M,R)}}function f(m,y,M,w){if(w<0&&m.x===1)r[y]=m.x-1;if(M.x===0&&M.z===0)r[y]=w/2/Math.PI+0.5}function _(m){return Math.atan2(m.z,-m.x)}function p(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.vertices,e.indices,e.radius,e.detail)}}class Zo extends Ml{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t);this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zo(e.radius,e.detail)}}class tn extends pt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,u=t/a,d=[],g=[],f=[],_=[];for(let p=0;p<c;p++){let m=p*u-r;for(let y=0;y<l;y++){let M=y*h-s;g.push(M,-m,0),f.push(0,0,1),_.push(y/o),_.push(1-p/a)}}for(let p=0;p<a;p++)for(let m=0;m<o;m++){let y=m+l*p,M=m+l*(p+1),w=m+1+l*(p+1),b=m+1+l*p;d.push(y,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.width,e.height,e.widthSegments,e.heightSegments)}}class yi extends pt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new z,u=new z,d=[],g=[],f=[],_=[];for(let p=0;p<=n;p++){let m=[],y=p/n,M=r+y*o,w=e*Math.cos(M),b=Math.sqrt(e*e-w*w),S=0;if(p===0&&r===0)S=0.5/t;else if(p===n&&a===Math.PI)S=-0.5/t;for(let x=0;x<=t;x++){let v=x/t,E=i+v*s;h.x=-b*Math.cos(E),h.y=w,h.z=b*Math.sin(E),g.push(h.x,h.y,h.z),u.copy(h).normalize(),f.push(u.x,u.y,u.z),_.push(v+S,1-y),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<t;m++){let y=c[p][m+1],M=c[p][m],w=c[p+1][m],b=c[p+1][m+1];if(p!==0||r>0)d.push(y,M,b);if(p!==n-1||a<Math.PI)d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(f,3)),this.setAttribute("uv",new Ze(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Sl extends yn{constructor(e){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Re(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function ur(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(rf(s))if(s.isRenderTargetTexture)De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(rf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function pn(e){let t={};for(let n=0;n<e.length;n++){let i=ur(e[n]);for(let s in i)t[s]=i[s]}return t}function rf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function zg(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Yh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return je.workingColorSpace}var dp={clone:ur,merge:pn},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends yn{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Re().setHex(i.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new We().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Zh extends nn{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Nt extends yn{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Rn extends Nt{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class os extends yn{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kh extends yn{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jh extends yn{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function _s(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Lo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Hg(e){function t(s,r){return e[s]-e[r]}let n=e.length,i=Array(n);for(let s=0;s!==n;++s)i[s]=s;return i.sort(t),i}function of(e,t,n){let i=e.length,s=new e.constructor(i);for(let r=0,o=0;o!==i;++r){let a=n[r]*t;for(let l=0;l!==t;++l)s[o++]=e[a+l]}return s}function Vg(e,t,n,i){let s=1,r=e[0];while(r!==void 0&&r[i]===void 0)r=e[s++];if(r===void 0)return;let o=r[i];if(o===void 0)return;if(Array.isArray(o))do{if(o=r[i],o!==void 0)t.push(r.time),n.push(...o);r=e[s++]}while(r!==void 0);else if(o.toArray!==void 0)do{if(o=r[i],o!==void 0)t.push(r.time),o.toArray(n,n.length);r=e[s++]}while(r!==void 0);else do{if(o=r[i],o!==void 0)t.push(r.time),n.push(o);r=e[s++]}while(r!==void 0)}class as{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class $h extends as{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),f=g*g,_=f*g,p=-u*_+2*u*f-u*g,m=(1+u)*_+(-1.5-2*u)*f+(-0.5+u)*g+1,y=(-1-d)*_+(1.5+d)*f+0.5*g,M=d*_-d*f;for(let w=0;w!==o;++w)s[w]=p*r[c+w]+m*r[l+w]+y*r[a+w]+M*r[h+w];return s}}class jh extends as{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*c;return s}}class Qh extends as{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class eu extends as{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-t)/(i-t),f=1-g;for(let _=0;_!==o;++_)s[_]=r[l+_]*f+r[a+_]*g;return s}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let f=r[l+g],_=r[a+g],p=d*u+g*2,m=h[p],y=h[p+1],M=e*u+g*2,w=c[M],b=c[M+1],S=Xg(n,t,m,w,i);s[g]=fp(S,f,y,b,_)}return s}}function fp(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Wg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Xg(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=fp(r,t,n,i,s)-e;if(Math.abs(a)<0.0000000001)break;let l=Wg(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class zn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Lo(e.settings))n.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eu(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Lo(this.settings))af(this.settings.inTangents,e),af(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Lo(this.settings))lf(this.settings.inTangents,e),lf(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Oe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Oe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Oe("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){Oe("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(ng(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Oe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,u=h-n,d=h+n;for(let g=0;g!==n;++g){let f=t[h+g];if(f!==t[u+g]||f!==t[d+g]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Lo(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function af(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function lf(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=2301;class Es extends zn{constructor(e,t,n){super(e,t,n)}}Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=2300;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;class bl extends zn{constructor(e,t,n,i){super(e,t,n,i)}}bl.prototype.ValueTypeName="color";class Rs extends zn{constructor(e,t,n,i){super(e,t,n,i)}}Rs.prototype.ValueTypeName="number";class tu extends as{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)fn.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Cs extends zn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}}Cs.prototype.ValueTypeName="quaternion";Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends zn{constructor(e,t,n){super(e,t,n)}}Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=2300;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class dr extends zn{constructor(e,t,n,i){super(e,t,n,i)}}dr.prototype.ValueTypeName="vector";class wl{constructor(e="",t=-1,n=[],i=2500){if(this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Di(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,o=n.length;r!==o;++r)t.push(Yg(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(zn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let o=0;o<s;o++){let a=[],l=[];a.push((o+s-1)%s,o,(o+1)%s),l.push(0,1,0);let c=Hg(a);if(a=of(a,1,c),l=of(l,1,c),!i&&a[0]===0)a.push(s),l.push(l[0]);r.push(new Rs(".morphTargetInfluences["+t[o].name+"]",a,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,a=e.length;o<a;o++){let l=e[o],c=l.name.match(s);if(c&&c.length>1){let h=c[1],u=i[h];if(!u)i[h]=u=[];u.push(l)}}let r=[];for(let o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function qg(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rs;case"vector":case"vector2":case"vector3":case"vector4":return dr;case"color":return bl;case"quaternion":return Cs;case"bool":case"boolean":return Es;case"string":return Is}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Yg(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=qg(e.type);if(e.times===void 0){let i=[],s=[];Vg(e.keys,i,s,"value"),e.times=i,e.values=s}let n;if(t.parse!==void 0)n=t.parse(e);else n=new t(e.name,e.times,e.values,e.interpolation);if(Lo(e.settings))n.settings={inTangents:_s(e.settings.inTangents,Float32Array),outTangents:_s(e.settings.outTangents,Float32Array)};return n}var Pi={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(cf(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(cf(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cf(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class nu{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],g=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var pp=new nu;class ls{constructor(e){if(this.manager=e!==void 0?e:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i={};class mp extends Error{constructor(e,t){super(e);this.response=t}}class Ko extends ls{constructor(e){super(e);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=Pi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0);return}if($i[e]!==void 0){$i[e].push({onLoad:t,onProgress:n,onError:i});return}$i[e]=[],$i[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,a=this.responseType;fetch(r).then((l)=>{if(l.status===200||l.status===0){if(l.status===0)De("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=$i[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,g=d!==0,f=0,_=new ReadableStream({start(p){m();function m(){h.read().then(({done:y,value:M})=>{if(y)p.close();else{f+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:f,total:d});for(let b=0,S=c.length;b<S;b++){let x=c[b];if(x.onProgress)x.onProgress(w)}p.enqueue(M),m()}},(y)=>{p.error(y)})}}});return new Response(_)}else throw new mp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then((l)=>{switch(a){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then((c)=>new DOMParser().parseFromString(c,o));case"json":return l.json();default:if(o==="")return l.text();else{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then((g)=>d.decode(g))}}}).then((l)=>{Pi.add(`file:${e}`,l);let c=$i[e];delete $i[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];if(d.onLoad)d.onLoad(l)}}).catch((l)=>{let c=$i[e];if(c===void 0)throw this.manager.itemError(e),l;delete $i[e];for(let h=0,u=c.length;h<u;h++){let d=c[h];if(d.onError)d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var zr=new WeakMap;class iu extends ls{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=Pi.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=zr.get(r);if(h===void 0)h=[],zr.set(r,h);h.push({onLoad:t,onError:i})}return r}let o=Vr("img");function a(){if(c(),t)t(this);let h=zr.get(this)||[];for(let u=0;u<h.length;u++){let d=h[u];if(d.onLoad)d.onLoad(this)}zr.delete(this),s.manager.itemEnd(e)}function l(h){if(c(),i)i(h);Pi.remove(`image:${e}`);let u=zr.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];if(g.onError)g.onError(h)}zr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){o.removeEventListener("load",a,!1),o.removeEventListener("error",l,!1)}if(o.addEventListener("load",a,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)o.crossOrigin=this.crossOrigin}return Pi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class vi extends ls{constructor(e){super(e)}load(e,t,n,i){let s=new Ut,r=new iu(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){if(s.image=o,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class to extends Mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Fi extends to{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Uc=new Ve,hf=new z,uf=new z;class Jo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Uc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var el=new z,tl=new fn,Ci=new z;class Tl extends Mt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(el,tl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(el,tl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(el,tl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(el,tl,Ci.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var xs=new z,df=new Be,ff=new Be;class Tt extends Tl{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(No*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(No*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,df,ff),t.subVectors(ff,df)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(No*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gp extends Jo{constructor(){super(new Tt(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Js*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;if(n!==t.fov||i!==t.aspect||s!==t.far)t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Al extends to{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new gp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class xp extends Jo{constructor(){super(new Tt(90,1,0.5,500));this.isPointLightShadow=!0}}class Ps extends to{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ls extends Tl{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class _p extends Jo{constructor(){super(new Ls(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Cn extends to{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new _p}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ns{static extractUrlBase(e){let t=e.lastIndexOf("/");if(t===-1)return"./";return e.slice(0,t+1)}static resolveURL(e,t){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(t)&&/^\//.test(e))t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return t+e}}var Fc=new WeakMap;class El extends ls{constructor(e){super(e);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")De("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")De("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=Pi.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then((l)=>{if(Fc.has(r)===!0){if(i)i(Fc.get(r));s.manager.itemError(e),s.manager.itemEnd(e)}else{if(t)t(l);s.manager.itemEnd(e)}});return}setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){if(Pi.add(`image-bitmap:${e}`,l),t)t(l);return s.manager.itemEnd(e),l}).catch(function(l){if(i)i(l);Fc.set(a,l),Pi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Pi.add(`image-bitmap:${e}`,a),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var kr=-90,Gr=1;class $o extends Mt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Tt(kr,Gr,e,t);i.layers=this.layers,this.add(i);let s=new Tt(kr,Gr,e,t);s.layers=this.layers,this.add(s);let r=new Tt(kr,Gr,e,t);r.layers=this.layers,this.add(r);let o=new Tt(kr,Gr,e,t);o.layers=this.layers,this.add(o);let a=new Tt(kr,Gr,e,t);a.layers=this.layers,this.add(a);let l=new Tt(kr,Gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let f=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=f,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class su extends Tt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var ru="\\[\\]\\.:\\/",Zg=new RegExp("["+ru+"]","g"),ou="[^"+ru+"]",Kg="[^"+ru.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",ou),$g=/(WCOD+)?/.source.replace("WCOD",Kg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Qg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),ex=new RegExp("^"+Jg+$g+jg+Qg+"$"),tx=["material","materials","bones","map"],nl=["__proto__","constructor","prototype"];class yp{constructor(e,t,n){let i=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class dt{constructor(e,t,n){this.path=t,this.parsedPath=n||dt.parseTrackName(t),this.node=dt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new dt(e,t,n);else return new dt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=ex.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(tx.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(!e)e=dt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(nl.includes(n)||nl.includes(t.objectIndex)||nl.includes(i)||nl.includes(s)){Oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}dt.Composite=yp;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UM=new Float32Array(1);class vp{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}var Qi=nx();function nx(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;if(c<-27)i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24;else if(c<-14)i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1;else if(c<=15)i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13;else if(c<128)i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24;else i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;while((c&8388608)===0)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)if(l!==32)a[l]=1024;return{floatView:t,uint32View:n,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function ix(e){if(Math.abs(e)>65504)De("DataUtils.toHalfFloat(): Value out of range.");e=Qe(e,-65504,65504),Qi.floatView[0]=e;let t=Qi.uint32View[0],n=t>>23&511;return Qi.baseTable[n]+((t&8388607)>>Qi.shiftTable[n])}function sx(e){let t=e>>10;return Qi.uint32View[0]=Qi.mantissaTable[Qi.offsetTable[t]+(e&1023)]+Qi.exponentTable[t],Qi.floatView[0]}class Rl{static toHalfFloat(e){return ix(e)}static fromHalfFloat(e){return sx(e)}}function au(e,t,n,i){let s=rx(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rx(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)De("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Hp(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function ox(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=e.HALF_FLOAT;else if(h instanceof Uint16Array)f=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=e.SHORT;else if(h instanceof Uint32Array)f=e.UNSIGNED_INT;else if(h instanceof Int32Array)f=e.INT;else if(h instanceof Int8Array)f=e.BYTE;else if(h instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let g=0;for(let f=1;f<d.length;f++){let _=d[g],p=d[f];if(p.start<=_.start+_.count+1)_.count=Math.max(_.count,p.start+p.count-_.start);else++g,d[g]=p}d.length=g+1;for(let f=0,_=d.length;f<_;f++){let p=d[f];e.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ax=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lx=`#ifdef USE_ALPHAHASH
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
#endif`,cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fx=`#ifdef USE_AOMAP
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
#endif`,px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mx=`#ifdef USE_BATCHING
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
#endif`,gx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Mx=`#ifdef USE_BUMPMAP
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ix=`#define PI 3.141592653589793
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
} // validated`,Px=`vec3 transformedNormal = objectNormal;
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
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bx=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yx=`#ifdef USE_GRADIENTMAP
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
}`,Zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jx=`#ifdef USE_ANISOTROPY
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
#endif`,Qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,i_=`PhysicalMaterial material;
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
#endif`,s_=`uniform sampler2D dfgLUT;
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
}`,r_=`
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
#endif`,o_=`#if defined( RE_IndirectDiffuse )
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,l_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g_=`#if defined( USE_POINTS_UV )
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
#endif`,x_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,__=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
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
#endif`,M_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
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
#endif`,b_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,C_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X_=`float getShadowMask() {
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
}`,q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K_=`#ifdef USE_SKINNING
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
#endif`,J_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#ifdef USE_TRANSMISSION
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ry=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform float backgroundBlurriness;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`#include <common>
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
}`,fy=`#if DEPTH_PACKING == 3200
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
}`,py=`#define DISTANCE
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
}`,my=`#define DISTANCE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,yy=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,My=`uniform vec3 diffuse;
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
}`,Sy=`#define LAMBERT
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
}`,by=`#define LAMBERT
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
}`,wy=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Ay=`#define NORMAL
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
}`,Ey=`#define NORMAL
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
}`,Ry=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Iy=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Ny=`#define TOON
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
}`,Dy=`uniform float size;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,By=`uniform float rotation;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:ax,alphahash_pars_fragment:lx,alphamap_fragment:cx,alphamap_pars_fragment:hx,alphatest_fragment:ux,alphatest_pars_fragment:dx,aomap_fragment:fx,aomap_pars_fragment:px,batching_pars_vertex:mx,batching_vertex:gx,begin_vertex:xx,beginnormal_vertex:_x,bsdfs:yx,iridescence_fragment:vx,bumpmap_pars_fragment:Mx,clipping_planes_fragment:Sx,clipping_planes_pars_fragment:bx,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Tx,color_fragment:Ax,color_pars_fragment:Ex,color_pars_vertex:Rx,color_vertex:Cx,common:Ix,defaultnormal_vertex:Px,displacementmap_pars_vertex:Lx,displacementmap_vertex:Nx,emissivemap_fragment:Dx,emissivemap_pars_fragment:Ux,colorspace_fragment:Fx,colorspace_pars_fragment:Ox,envmap_fragment:Bx,envmap_common_pars_fragment:zx,envmap_pars_fragment:kx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:jx,envmap_vertex:Hx,fog_vertex:Vx,fog_pars_vertex:Wx,fog_fragment:Xx,fog_pars_fragment:qx,gradientmap_pars_fragment:Yx,lightmap_pars_fragment:Zx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:Jx,lights_pars_begin:$x,lights_toon_fragment:Qx,lights_toon_pars_fragment:e_,lights_phong_fragment:t_,lights_phong_pars_fragment:n_,lights_physical_fragment:i_,lights_physical_pars_fragment:s_,lights_fragment_begin:r_,lights_fragment_maps:o_,lights_fragment_end:a_,lightprobes_pars_fragment:l_,logdepthbuf_fragment:c_,logdepthbuf_pars_fragment:h_,logdepthbuf_pars_vertex:u_,logdepthbuf_vertex:d_,map_fragment:f_,map_pars_fragment:p_,map_particle_fragment:m_,map_particle_pars_fragment:g_,metalnessmap_fragment:x_,metalnessmap_pars_fragment:__,morphinstance_vertex:y_,morphcolor_vertex:v_,morphnormal_vertex:M_,morphtarget_pars_vertex:S_,morphtarget_vertex:b_,normal_fragment_begin:w_,normal_fragment_maps:T_,normal_pars_fragment:A_,normal_pars_vertex:E_,normal_vertex:R_,normalmap_pars_fragment:C_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:P_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:N_,opaque_fragment:D_,packing:U_,premultiplied_alpha_fragment:F_,project_vertex:O_,dithering_fragment:B_,dithering_pars_fragment:z_,roughnessmap_fragment:k_,roughnessmap_pars_fragment:G_,shadowmap_pars_fragment:H_,shadowmap_pars_vertex:V_,shadowmap_vertex:W_,shadowmask_pars_fragment:X_,skinbase_vertex:q_,skinning_pars_vertex:Y_,skinning_vertex:Z_,skinnormal_vertex:K_,specularmap_fragment:J_,specularmap_pars_fragment:$_,tonemapping_fragment:j_,tonemapping_pars_fragment:Q_,transmission_fragment:ey,transmission_pars_fragment:ty,uv_pars_fragment:ny,uv_pars_vertex:iy,uv_vertex:sy,worldpos_vertex:ry,background_vert:oy,background_frag:ay,backgroundCube_vert:ly,backgroundCube_frag:cy,cube_vert:hy,cube_frag:uy,depth_vert:dy,depth_frag:fy,distance_vert:py,distance_frag:my,equirect_vert:gy,equirect_frag:xy,linedashed_vert:_y,linedashed_frag:yy,meshbasic_vert:vy,meshbasic_frag:My,meshlambert_vert:Sy,meshlambert_frag:by,meshmatcap_vert:wy,meshmatcap_frag:Ty,meshnormal_vert:Ay,meshnormal_frag:Ey,meshphong_vert:Ry,meshphong_frag:Cy,meshphysical_vert:Iy,meshphysical_frag:Py,meshtoon_vert:Ly,meshtoon_frag:Ny,points_vert:Dy,points_frag:Uy,shadow_vert:Fy,shadow_frag:Oy,sprite_vert:By,sprite_frag:zy};class Nl extends En{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _l(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new kt(5,5,5),s=new nn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:Qs});s.uniforms.tEquirect.value=t;let r=new et(i,s),o=t.minFilter;if(t.minFilter===ts)t.minFilter=Zt;return new $o(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class uu{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $o(1,10,null),this._boxMesh=new et(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===er||e.mapping===Ms){if(this._cubemapMaterial===null)this._cubemapMaterial=Sp(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Mp(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Sp(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Mp(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Pl(e,t,n){return new Nl(e,{minFilter:ts,generateMipmaps:t,type:Kn,colorSpace:On,depthBuffer:n})}function no(e,t,n){return new nn({name:e,uniforms:t,vertexShader:Ke.cube_vert,fragmentShader:n,side:Yt,blending:Qs,depthTest:!1,depthWrite:!1})}function Mp(e){return no(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sp(e){return no(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ky=256,bp=256,Gy=512;class Vp{constructor(e){this._cubeMapGenerator=new uu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Ho(6/s),16),ky),o=Math.min(2*r,bp),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Pl(r,!1,!1),n.texture.minFilter=Zt;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Hy();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-0.5/(c*c),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===er||e.mapping===Ms?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ho(i),bp),Gy);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Pl(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Hy(){return no("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Be(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Bi={basic:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Re(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:pn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:pn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:pn([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:pn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:pn([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:pn([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:pn([be.common,be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:pn([be.lights,be.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Bi.physical={uniforms:pn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Cl={r:0,b:0,g:0},Vy=new Ve,Wp=new We;Wp.set(-1,0,0,0,1,0,0,0,1);function Wy(e,t,n,i,s,r){let o=new Re(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,g=new WeakMap,f=null;function _(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;if((x===er||x===Ms||x===tr||x===Bo)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1)S=p(b);else S=t.get(S)}return S}function p(b){let S=b.background,x=g.get(b);if(x===void 0)x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(b,x);let v=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==v){let E=S.image;if(!(E&&(S.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;if(f===null)f=new Vp(e);if(x.renderTarget=f.fromTexture(S,v,x.renderTarget),x.texture!==S){if(x.texture!==null)x.texture.removeEventListener("dispose",x.onTextureDispose);S.addEventListener("dispose",x.onTextureDispose),x.texture=S}x.version=S.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function m(b){let S=!1,x=_(b);if(x===null)M(o,a);else if(x&&x.isColor)M(x,1),S=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||S)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function y(b,S){let x=_(S);if(x&&x.isCubeTexture){if(c===void 0)c=new et(new kt(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ur(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Wp);if(c.material.toneMapped=je.getTransfer(x.colorSpace)!==_t,h!==x||u!==x.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=x,u=x.version,d=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new et(new tn(2,2),new nn({name:"BackgroundMaterial",uniforms:ur(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=je.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),h!==x||u!==x.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=x,u=x.version,d=e.toneMapping;l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)}}function M(b,S){b.getRGB(Cl,Yh(e)),n.buffers.color.setClear(Cl.r,Cl.g,Cl.b,S,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,f!==null)f.dispose(),f=null}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,M(o,a)},render:m,addToRenderList:y,dispose:w}}function Xy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,U,P,L,O){let H=!1,F=u(I,L,P,U);if(r!==F)r=F,c(r.object);if(H=g(I,L,P,O),H)f(I,L,P,O);if(O!==null)t.update(O,e.ELEMENT_ARRAY_BUFFER);if(H||o){if(o=!1,w(I,U,P,L),O!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(O).buffer)}}function l(){return e.createVertexArray()}function c(I){return e.bindVertexArray(I)}function h(I){return e.deleteVertexArray(I)}function u(I,U,P,L){let O=L.wireframe===!0,H=i[U.id];if(H===void 0)H={},i[U.id]=H;let F=I.isInstancedMesh===!0?I.id:0,W=H[F];if(W===void 0)W={},H[F]=W;let k=W[P.id];if(k===void 0)k={},W[P.id]=k;let Y=k[O];if(Y===void 0)Y=d(l()),k[O]=Y;return Y}function d(I){let U=[],P=[],L=[];for(let O=0;O<n;O++)U[O]=0,P[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:L,object:I,attributes:{},index:null}}function g(I,U,P,L){let O=r.attributes,H=U.attributes,F=0,W=P.getAttributes();for(let k in W)if(W[k].location>=0){let he=O[k],le=H[k];if(le===void 0){if(k==="instanceMatrix"&&I.instanceMatrix)le=I.instanceMatrix;if(k==="instanceColor"&&I.instanceColor)le=I.instanceColor}if(he===void 0)return!0;if(he.attribute!==le)return!0;if(le&&he.data!==le.data)return!0;F++}if(r.attributesNum!==F)return!0;if(r.index!==L)return!0;return!1}function f(I,U,P,L){let O={},H=U.attributes,F=0,W=P.getAttributes();for(let k in W)if(W[k].location>=0){let he=H[k];if(he===void 0){if(k==="instanceMatrix"&&I.instanceMatrix)he=I.instanceMatrix;if(k==="instanceColor"&&I.instanceColor)he=I.instanceColor}let le={};if(le.attribute=he,he&&he.data)le.data=he.data;O[k]=le,F++}r.attributes=O,r.attributesNum=F,r.index=L}function _(){let I=r.newAttributes;for(let U=0,P=I.length;U<P;U++)I[U]=0}function p(I){m(I,0)}function m(I,U){let{newAttributes:P,enabledAttributes:L,attributeDivisors:O}=r;if(P[I]=1,L[I]===0)e.enableVertexAttribArray(I),L[I]=1;if(O[I]!==U)e.vertexAttribDivisor(I,U),O[I]=U}function y(){let{newAttributes:I,enabledAttributes:U}=r;for(let P=0,L=U.length;P<L;P++)if(U[P]!==I[P])e.disableVertexAttribArray(P),U[P]=0}function M(I,U,P,L,O,H,F){if(F===!0)e.vertexAttribIPointer(I,U,P,O,H);else e.vertexAttribPointer(I,U,P,L,O,H)}function w(I,U,P,L){_();let O=L.attributes,H=P.getAttributes(),F=U.defaultAttributeValues;for(let W in H){let k=H[W];if(k.location>=0){let Y=O[W];if(Y===void 0){if(W==="instanceMatrix"&&I.instanceMatrix)Y=I.instanceMatrix;if(W==="instanceColor"&&I.instanceColor)Y=I.instanceColor}if(Y!==void 0){let{normalized:he,itemSize:le}=Y,C=t.get(Y);if(C===void 0)continue;let{buffer:V,type:ne,bytesPerElement:ee}=C,ue=ne===e.INT||ne===e.UNSIGNED_INT||Y.gpuType===Jc;if(Y.isInterleavedBufferAttribute){let ce=Y.data,K=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,me=Y.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ae=0;Ae<k.locationSize;Ae++)m(k.location+Ae,ce.meshPerAttribute);if(I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=ce.meshPerAttribute*ce.count}else for(let Ae=0;Ae<k.locationSize;Ae++)p(k.location+Ae);e.bindBuffer(e.ARRAY_BUFFER,V);for(let Ae=0;Ae<k.locationSize;Ae++)M(k.location+Ae,le/k.locationSize,ne,he,K*ee,(me+le/k.locationSize*Ae)*ee,ue)}else{if(Y.isInstancedBufferAttribute){for(let ce=0;ce<k.locationSize;ce++)m(k.location+ce,Y.meshPerAttribute);if(I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let ce=0;ce<k.locationSize;ce++)p(k.location+ce);e.bindBuffer(e.ARRAY_BUFFER,V);for(let ce=0;ce<k.locationSize;ce++)M(k.location+ce,le/k.locationSize,ne,he,le*ee,le/k.locationSize*ce*ee,ue)}}else if(F!==void 0){let he=F[W];if(he!==void 0)switch(he.length){case 2:e.vertexAttrib2fv(k.location,he);break;case 3:e.vertexAttrib3fv(k.location,he);break;case 4:e.vertexAttrib4fv(k.location,he);break;default:e.vertexAttrib1fv(k.location,he)}}}}y()}function b(){E();for(let I in i){let U=i[I];for(let P in U){let L=U[P];for(let O in L){let H=L[O];for(let F in H)h(H[F].object),delete H[F];delete L[O]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let P in U){let L=U[P];for(let O in L){let H=L[O];for(let F in H)h(H[F].object),delete H[F];delete L[O]}}delete i[I.id]}function x(I){for(let U in i){let P=i[U];for(let L in P){let O=P[L];if(O[I.id]===void 0)continue;let H=O[I.id];for(let F in H)h(H[F].object),delete H[F];delete O[I.id]}}}function v(I){for(let U in i){let P=i[U],L=I.isInstancedMesh===!0?I.id:0,O=P[L];if(O===void 0)continue;for(let H in O){let F=O[H];for(let W in F)h(F[W].object),delete F[W];delete O[H]}if(delete P[L],Object.keys(P).length===0)delete i[U]}}function E(){if(R(),o=!0,r===s)return;r=s,c(r.object)}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function qy(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Yy(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){if(x!==xi&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(x){let v=x===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(x!==mi&&x!==gi&&!v&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(x){if(x==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";x="mediump"}if(x==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:w,maxSamples:b,samples:S}}function Zy(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Ii,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||i!==0||s;return s=d,i=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,g){let{clippingPlanes:f,clipIntersection:_,clipShadows:p}=u,m=e.get(u);if(!s||f===null||f.length===0||r&&!p)if(r)h(null);else c();else{let y=r?0:i,M=y*4,w=m.clippingState||null;l.value=w,w=h(f,d,M,g);for(let b=0;b!==M;++b)w[b]=n[b];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,g,f){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,f!==!0||p===null){let m=g+_*4,y=d.matrixWorldInverse;if(a.getNormalMatrix(y),p===null||p.length<m)p=new Float32Array(m);for(let M=0,w=g;M!==_;++M,w+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var wp=256,Ky=3,Jy=20,Xp=256,qp=16,$y=3,jy=new z,Qy=new Re;class Ll{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:o=jy}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:g}=a,f=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,f===null)e.background=a.getClearColor(Qy);let _=new $o(n,i,c);if(_.position.copy(o),_.update(a,e),a.autoClear=h,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=g,e.background=f,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wp,Ho(e))}_fromTexture(e,t){if(e.mapping===er||e.mapping===Ms)this._setSize(e.image.length===0?wp:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pl(e,!1,!1),n=Math.log2(e)-Ky;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Pl(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=ev(),this._integrationMaterial=tv();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/qp);for(let r=0;r<=n;r++){let o=Ll.lodToRoughness(r,n);if(r>n-$y)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+0.5*Math.log2(6/(Xp*Math.pow(o,4)))+0.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=nv();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function ev(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xp}u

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
	`)}function tv(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qp}},`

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
	`)}function nv(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jy}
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
	`)}function iv(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,g=!1){if(d===null||d===void 0)return null;if(g)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===tr||g===Bo)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new Nl(f.height);return _.fromEquirectangularTexture(e,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,f=g===tr||g===Bo,_=g===er||g===Ms;if(f||_){let p=n.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m){if(i===null)i=new Ll(e);return p=f?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let y=d.image;if(f&&y&&y.height>0||_&&y&&l(y)){if(i===null)i=new Ll(e);return p=f?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",h),p.texture}else return null}}}return d}function a(d,g){if(g===tr)d.mapping=er;else if(g===Bo)d.mapping=Ms;return d}function l(d){let g=0,f=6;for(let _=0;_<f;_++)if(d[_]!==void 0)g++;return g===f}function c(d){let g=d.target;g.removeEventListener("dispose",c);let f=t.get(g);if(f!==void 0)t.delete(g),f.dispose()}function h(d){let g=d.target;g.removeEventListener("dispose",h);let f=n.get(g);if(f!==void 0)n.delete(g),f.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function sv(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)qn("WebGLRenderer: "+i+" extension not supported.");return s}}}function rv(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((f)=>delete s[f]);function a(f){l(f.target)}function l(f){if(f.index!==null)t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let _=r.get(f);if(_)t.remove(_),r.delete(f);if(i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;n.memory.geometries--}function c(f,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++,_}function h(f){let _=f.attributes;for(let p in _)t.update(_[p],e.ARRAY_BUFFER)}function u(f){let _=f.index,p=f.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,w=new(p.count>=65535?Xo:ar)(Math.ceil(y/3)*6,1),b=w.array;if(_!==null){let x=_.array;m=_.version;for(let v=0,E=0;v<y;v+=3){let R=x[v+0],I=x[v+1],U=x[v+2];b[E++]=R,b[E++]=I,b[E++]=I,b[E++]=U,b[E++]=U,b[E++]=R}}else{m=p.version;for(let x=0,v=0;x<y;x+=3){let E=x+0,R=x+1,I=x+2;b[v++]=E,b[v++]=R,b[v++]=R,b[v++]=I,b[v++]=I,b[v++]=E}}w.version=m;let S=r.get(f);if(S)t.remove(S);r.set(f,w)}function d(f){let _=r.get(f);if(_){let p=f.index;if(p!==null){if(_.version<p.version)u(f)}}else u(f);return r.get(f)}function g(){for(let f in s){let _=s[f].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function ov(e,t,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,g){if(g===0)return;e.drawElementsInstanced(i,d,r,u*o,g),n.update(d,i,g)}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let _=0;for(let p=0;p<g;p++)_+=d[p];n.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function av(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:Oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function lv(e,t,n){let i=new WeakMap,s=new ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let E=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",E)};if(d!==void 0)d.texture.dispose();let g=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;if(g===!0)M=1;if(f===!0)M=2;if(_===!0)M=3;let w=a.attributes.position.count*M,b=1;if(w>t.maxTextureSize)b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize;let S=new Float32Array(w*b*4*u),x=new pl(S,w,b,u);x.type=gi,x.needsUpdate=!0;let v=M*4;for(let R=0;R<u;R++){let I=p[R],U=m[R],P=y[R],L=w*b*4*R;for(let O=0;O<I.count;O++){let H=O*v;if(g===!0)s.fromBufferAttribute(I,O),S[L+H+0]=s.x,S[L+H+1]=s.y,S[L+H+2]=s.z,S[L+H+3]=0;if(f===!0)s.fromBufferAttribute(U,O),S[L+H+4]=s.x,S[L+H+5]=s.y,S[L+H+6]=s.z,S[L+H+7]=0;if(_===!0)s.fromBufferAttribute(P,O),S[L+H+8]=s.x,S[L+H+9]=s.y,S[L+H+10]=s.z,S[L+H+11]=P.itemSize===4?s.w:1}}d={count:u,texture:x,size:new Be(w,b)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let f=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",f),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function cv(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return d}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var hv={[Vc]:"LINEAR_TONE_MAPPING",[Wc]:"REINHARD_TONE_MAPPING",[Xc]:"CINEON_TONE_MAPPING",[Oo]:"ACES_FILMIC_TONE_MAPPING",[Yc]:"AGX_TONE_MAPPING",[Zc]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function uv(e,t,n,i,s,r){let o=new En(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new pt;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let u=new Zh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new et(h,u),g=new Ls(-1,1,1,-1,0,1),f=null,_=null,p=!1,m,y=null,M=[],w=!1,b=performance.now();this.setSize=function(S,x){if(o.setSize(S,x),a!==null)a.setSize(S,x);if(l!==null)l.setSize(S,x);for(let v=0;v<M.length;v++){let E=M[v];if(E.setSize)E.setSize(S,x)}},this.setEffects=function(S){M=S,w=M.length>0&&M[0].isRenderPass===!0;let{width:x,height:v}=o;if(M.length>0&&a===null)a=new En(x,v,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),l=new En(x,v,{type:Kn,depthBuffer:!1,stencilBuffer:!1});let E=s===!0&&M.some((R)=>R.needsDepthTexture===!0);if(E!==(o.depthTexture!==null)){if(E===!0&&c===null){if(c=new Ts(x,v),r===!0)c.format=ns,c.type=nr}o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E}for(let R=0;R<M.length;R++){let I=M[R];if(I.setSize)I.setSize(x,v);if(E&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(S,x){if(p)return!1;if(S.toneMapping===Li&&M.length===0)return!1;if(y=x,x!==null){let{width:v,height:E}=x;if(o.width!==v||o.height!==E)this.setSize(v,E)}if(w===!1)S.setRenderTarget(o);return m=S.toneMapping,S.toneMapping=Li,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=m,p=!0;let x=performance.now(),v=(x-b)/1000;b=x;let E=o,R=a;for(let I=0;I<M.length;I++){let U=M[I];if(U.enabled===!1)continue;if(U.render(S,R,E,v),U.needsSwap!==!1)E=R,R=R===a?l:a}if(f!==S.outputColorSpace||_!==S.toneMapping){if(f=S.outputColorSpace,_=S.toneMapping,u.defines={},je.getTransfer(f)===_t)u.defines.SRGB_TRANSFER="";let I=hv[_];if(I)u.defines[I]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,S.setRenderTarget(y),S.render(d,g),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var Yp=new Ut,Zp=new Ts(1,1),Kp=new yl(1),Jp=new pl,$p=new qh,jp=new _l,Tp=[],Ap=[],Ep=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function io(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Tp[s];if(r===void 0)r=new Float32Array(s),Tp[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ht(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Dl(e,t){let n=Ap[t];if(n===void 0)n=new Int32Array(t),Ap[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function dv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function fv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2fv(this.addr,t),Ht(n,t)}}function pv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Gt(n,t))return;e.uniform3fv(this.addr,t),Ht(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4fv(this.addr,t),Ht(n,t)}}function gv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ht(n,t)}else{if(Gt(n,i))return;Cp.set(i),e.uniformMatrix2fv(this.addr,!1,Cp),Ht(n,i)}}function xv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ht(n,t)}else{if(Gt(n,i))return;Rp.set(i),e.uniformMatrix3fv(this.addr,!1,Rp),Ht(n,i)}}function _v(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ht(n,t)}else{if(Gt(n,i))return;Ep.set(i),e.uniformMatrix4fv(this.addr,!1,Ep),Ht(n,i)}}function yv(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function vv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2iv(this.addr,t),Ht(n,t)}}function Mv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3iv(this.addr,t),Ht(n,t)}}function Sv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4iv(this.addr,t),Ht(n,t)}}function bv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function wv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2uiv(this.addr,t),Ht(n,t)}}function Tv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3uiv(this.addr,t),Ht(n,t)}}function Av(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4uiv(this.addr,t),Ht(n,t)}}function Ul(e){if(e.version===0)e.compareFunction=Bh,e.needsUpdate=!0;return e}function Ev(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Ul(Zp);else r=Yp;n.setTexture2D(t||r,s)}function Rv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||$p,s)}function Cv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Ul(Kp);else r=jp;n.setTextureCube(t||r,s)}function Iv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Jp,s)}function Pv(e){switch(e){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return _v;case 5124:case 35670:return yv;case 35667:case 35671:return vv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return bv;case 36294:return wv;case 36295:return Tv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Lv(e,t){e.uniform1fv(this.addr,t)}function Nv(e,t){let n=io(t,this.size,2);e.uniform2fv(this.addr,n)}function Dv(e,t){let n=io(t,this.size,3);e.uniform3fv(this.addr,n)}function Uv(e,t){let n=io(t,this.size,4);e.uniform4fv(this.addr,n)}function Fv(e,t){let n=io(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ov(e,t){let n=io(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Bv(e,t){let n=io(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function zv(e,t){e.uniform1iv(this.addr,t)}function kv(e,t){e.uniform2iv(this.addr,t)}function Gv(e,t){e.uniform3iv(this.addr,t)}function Hv(e,t){e.uniform4iv(this.addr,t)}function Vv(e,t){e.uniform1uiv(this.addr,t)}function Wv(e,t){e.uniform2uiv(this.addr,t)}function Xv(e,t){e.uniform3uiv(this.addr,t)}function qv(e,t){e.uniform4uiv(this.addr,t)}function Yv(e,t,n){let i=this.cache,s=t.length,r=Dl(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=Ul(Zp);else o=Yp;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function Zv(e,t,n){let i=this.cache,s=t.length,r=Dl(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||$p,r[o])}function Kv(e,t,n){let i=this.cache,s=t.length,r=Dl(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=Ul(Kp);else o=jp;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function Jv(e,t,n){let i=this.cache,s=t.length,r=Dl(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Jp,r[o])}function $v(e){switch(e){case 5126:return Lv;case 35664:return Nv;case 35665:return Dv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return zv;case 35667:case 35671:return kv;case 35668:case 35672:return Gv;case 35669:case 35673:return Hv;case 5125:return Vv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return Jv}}class Qp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pv(t.type)}}class em{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$v(t.type)}}class tm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var lu=/(\w+)(\])?(\[|\.)?/g;function Ip(e,t){e.seq.push(t),e.map[t.id]=t}function jv(e,t,n){let i=e.name,s=i.length;lu.lastIndex=0;while(!0){let r=lu.exec(i),o=lu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Ip(n,c===void 0?new Qp(a,e,t):new em(a,e,t));break}else{let u=n.map[a];if(u===void 0)u=new tm(a),Ip(n,u);n=u}}}class ea{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);jv(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Pp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Qv=37297,e1=0;function t1(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Lp=new We;function n1(e){je._getMatrix(Lp,je.workingColorSpace,e);let t=`mat3( ${Lp.elements.map((n)=>n.toFixed(4))} )`;switch(je.getTransfer(e)){case Uh:return[t,"LinearTransferOETF"];case _t:return[t,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Np(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+t1(e.getShaderSource(t),a)}else return r}function i1(e,t){let n=n1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s1={[Vc]:"Linear",[Wc]:"Reinhard",[Xc]:"Cineon",[Oo]:"ACESFilmic",[Yc]:"AgX",[Zc]:"Neutral",[qc]:"Custom"};function r1(e,t){let n=s1[t];if(n===void 0)return De("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Il=new z;function o1(){je.getLuminanceCoefficients(Il);let e=Il.x.toFixed(4),t=Il.y.toFixed(4),n=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function a1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function l1(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function c1(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Qo(e){return e!==""}function Dp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Up(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(e){return e.replace(h1,u1)}function u1(e,t){let n=Ke[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hu(n)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(e){return e.replace(d1,f1)}function f1(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var p1={[js]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function m1(e){return p1[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g1={[Ms]:"ENVMAP_MODE_REFRACTION"};function x1(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return g1[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _1={[Xf]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function y1(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return _1[e.combine]||"ENVMAP_BLENDING_NONE"}function v1(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,l=m1(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x1(n),u=y1(n),d=a1(n),g=l1(r),f=s.createProgram(),_,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Qo).join(`
`),_.length>0)_+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Qo).join(`
`),p.length>0)p+=`
`}else _=[Op(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),p=[Op(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Li?"#define TONE_MAPPING":"",n.toneMapping!==Li?Ke.tonemapping_pars_fragment:"",n.toneMapping!==Li?r1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,i1("linearToOutputTexel",n.outputColorSpace),o1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Qo).join(`
`);if(o=hu(o),o=Dp(o,n),o=Up(o,n),a=hu(a),a=Dp(a,n),a=Up(a,n),o=Fp(o),a=Fp(a),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",n.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let y=m+_+o,M=m+p+a,w=Pp(s,s.VERTEX_SHADER,y),b=Pp(s,s.FRAGMENT_SHADER,M);if(s.attachShader(f,w),s.attachShader(f,b),n.index0AttributeName!==void 0)s.bindAttribLocation(f,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(f,0,"position");s.linkProgram(f);function S(R){if(e.debug.checkShaderErrors){let I=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(b)||"",L=I.trim(),O=U.trim(),H=P.trim(),F=!0,W=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,f,w,b);else{let k=Np(s,w,"vertex"),Y=Np(s,b,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+k+`
`+Y)}else if(L!=="")De("WebGLProgram: Program Info Log:",L);else if(O===""||H==="")W=!1;if(W)R.diagnostics={runnable:F,programLog:L,vertexShader:{log:O,prefix:_},fragmentShader:{log:H,prefix:p}}}s.deleteShader(w),s.deleteShader(b),x=new ea(s,f),v=c1(s,f)}let x;this.getUniforms=function(){if(x===void 0)S(this);return x};let v;this.getAttributes=function(){if(v===void 0)S(this);return v};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(E===!1)E=s.getProgramParameter(f,Qv);return E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=b,this}var M1=0;class nm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new im(e),t.set(e,n);return n}}class im{constructor(e){this.id=M1++,this.code=e,this.usedTimes=0}}function S1(e){return e===sr||e===hl||e===ul}function b1(e,t,n,i,s,r){let o=new ml,a=new nm,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){if(l.add(x),x===0)return"uv";return`uv${x}`}function f(x,v,E,R,I,U){let P=R.fog,L=I.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||O,H),W=d[x.type],k=i.precision;if(x.precision!==null){if(k=i.getMaxPrecision(x.precision),k!==x.precision)De("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead.")}let Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,he=Y!==void 0?Y.length:0,le=0;if(L.morphAttributes.position!==void 0)le=1;if(L.morphAttributes.normal!==void 0)le=2;if(L.morphAttributes.color!==void 0)le=3;let C,V,ne,ee;if(W){let Se=Bi[W];C=Se.vertexShader,V=Se.fragmentShader}else{C=x.vertexShader,V=x.fragmentShader;let Se=a.getVertexShaderStage(x),$e=a.getFragmentShaderStage(x);a.update(x,Se,$e),ne=Se.id,ee=$e.id}let ue=e.getRenderTarget(),ce=e.state.buffers.depth.getReversed(),K=I.isInstancedMesh===!0,me=I.isBatchedMesh===!0,Ae=!!x.map,ot=!!x.matcap,st=!!F,At=st&&F.isPMREMTexture===!0,Et=!!x.aoMap,jt=!!x.lightMap,ai=!!x.bumpMap&&x.wireframe===!1,Dt=!!x.normalMap,Qt=!!x.displacementMap,Dn=!!x.emissiveMap,gn=!!x.metalnessMap,li=!!x.roughnessMap,G=x.anisotropy>0,ci=x.clearcoat>0,mt=x.diffuseRoughness>0,Xt=x.dispersion>0,ve=x.retroreflectivity>0,yt=x.iridescence>0,ke=x.sheen>0,Xe=x.transmission>0,on=G&&!!x.anisotropyMap,N=ci&&!!x.clearcoatMap,T=ci&&!!x.clearcoatNormalMap,X=ci&&!!x.clearcoatRoughnessMap,ae=mt&&!!x.diffuseRoughnessMap,re=yt&&!!x.iridescenceMap,fe=yt&&!!x.iridescenceThicknessMap,xe=ke&&!!x.sheenColorMap,Q=ke&&!!x.sheenRoughnessMap,ie=!!x.specularMap,ge=!!x.specularColorMap,Ue=!!x.specularIntensityMap,D=Xe&&!!x.transmissionMap,te=Xe&&!!x.thicknessMap,oe=!!x.gradientMap,de=!!x.alphaMap,Me=x.alphaTest>0,we=!!x.alphaHash,Ee=!!x.extensions,pe=Li;if(x.toneMapped){if(ue===null||ue.isXRRenderTarget===!0)pe=e.toneMapping}let Ye=At?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ne={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:C,fragmentShader:V,defines:x.defines,customVertexShaderID:ne,customFragmentShaderID:ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:me,batchingColor:me&&I._colorsTexture!==null,instancing:K,instancingColor:K&&I.instanceColor!==null,instancingMorph:K&&I.morphTexture!==null,outputColorSpace:ue===null?e.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:ot,envMap:st,envMapMode:st&&F.mapping,envMapPMREM:At,envMapMaxLod:At?Ye.length-1:null,envMapSize:At?Ye[0].width:null,aoMap:Et,lightMap:jt,bumpMap:ai,normalMap:Dt,displacementMap:Qt,emissiveMap:Dn,normalMapObjectSpace:Dt&&x.normalMapType===tp,normalMapTangentSpace:Dt&&x.normalMapType===Dh,packedNormalMap:Dt&&x.normalMapType===Dh&&S1(x.normalMap.format),metalnessMap:gn,roughnessMap:li,anisotropy:G,anisotropyMap:on,clearcoat:ci,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:mt,diffuseRoughnessMap:ae,dispersion:Xt,retroreflection:ve,iridescence:yt,iridescenceMap:re,iridescenceThicknessMap:fe,sheen:ke,sheenColorMap:xe,sheenRoughnessMap:Q,specularMap:ie,specularColorMap:ge,specularIntensityMap:Ue,transmission:Xe,transmissionMap:D,thicknessMap:te,gradientMap:oe,opaque:x.transparent===!1&&x.blending===Fo&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:Me,alphaHash:we,combine:x.combine,mapUv:Ae&&g(x.map.channel),aoMapUv:Et&&g(x.aoMap.channel),lightMapUv:jt&&g(x.lightMap.channel),bumpMapUv:ai&&g(x.bumpMap.channel),normalMapUv:Dt&&g(x.normalMap.channel),displacementMapUv:Qt&&g(x.displacementMap.channel),emissiveMapUv:Dn&&g(x.emissiveMap.channel),metalnessMapUv:gn&&g(x.metalnessMap.channel),roughnessMapUv:li&&g(x.roughnessMap.channel),anisotropyMapUv:on&&g(x.anisotropyMap.channel),clearcoatMapUv:N&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(x.sheenRoughnessMap.channel),specularMapUv:ie&&g(x.specularMap.channel),specularColorMapUv:ge&&g(x.specularColorMap.channel),specularIntensityMapUv:Ue&&g(x.specularIntensityMap.channel),transmissionMapUv:D&&g(x.transmissionMap.channel),thicknessMapUv:te&&g(x.thicknessMap.channel),alphaMapUv:de&&g(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Dt||G),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ae||de),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Dt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:le,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter((Se)=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&E.length>0,shadowMapType:e.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&je.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Dn&&x.emissiveMap.isVideoTexture===!0&&je.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===An,flipSided:x.side===Yt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ee&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&x.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function _(x){let v=[];if(x.shaderID)v.push(x.shaderID);else v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID);if(x.defines!==void 0)for(let E in x.defines)v.push(E),v.push(x.defines[E]);if(x.isRawShaderMaterial===!1)p(v,x),m(v,x);return v.push(x.customProgramCacheKey),v.join()}function p(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function m(x,v){if(o.disableAll(),v.instancing)o.enable(0);if(v.instancingColor)o.enable(1);if(v.instancingMorph)o.enable(2);if(v.matcap)o.enable(3);if(v.envMap)o.enable(4);if(v.normalMapObjectSpace)o.enable(5);if(v.normalMapTangentSpace)o.enable(6);if(v.clearcoat)o.enable(7);if(v.iridescence)o.enable(8);if(v.alphaTest)o.enable(9);if(v.vertexColors)o.enable(10);if(v.vertexAlphas)o.enable(11);if(v.vertexUv1s)o.enable(12);if(v.vertexUv2s)o.enable(13);if(v.vertexUv3s)o.enable(14);if(v.vertexTangents)o.enable(15);if(v.anisotropy)o.enable(16);if(v.alphaHash)o.enable(17);if(v.batching)o.enable(18);if(v.dispersion)o.enable(19);if(v.retroreflection)o.enable(24);if(v.diffuseRoughness)o.enable(25);if(v.batchingColor)o.enable(20);if(v.gradientMap)o.enable(21);if(v.packedNormalMap)o.enable(22);if(v.vertexNormals)o.enable(23);if(x.push(o.mask),o.disableAll(),v.fog)o.enable(0);if(v.useFog)o.enable(1);if(v.flatShading)o.enable(2);if(v.logarithmicDepthBuffer)o.enable(3);if(v.reversedDepthBuffer)o.enable(4);if(v.skinning)o.enable(5);if(v.morphTargets)o.enable(6);if(v.morphNormals)o.enable(7);if(v.morphColors)o.enable(8);if(v.premultipliedAlpha)o.enable(9);if(v.shadowMapEnabled)o.enable(10);if(v.doubleSided)o.enable(11);if(v.flipSided)o.enable(12);if(v.useDepthPacking)o.enable(13);if(v.dithering)o.enable(14);if(v.transmission)o.enable(15);if(v.sheen)o.enable(16);if(v.opaque)o.enable(17);if(v.pointsUvs)o.enable(18);if(v.decodeVideoTexture)o.enable(19);if(v.decodeVideoTextureEmissive)o.enable(20);if(v.alphaToCoverage)o.enable(21);if(v.numLightProbeGrids>0)o.enable(22);if(v.hasPositionAttribute)o.enable(23);x.push(o.mask)}function y(x){let v=d[x.type],E;if(v){let R=Bi[v];E=dp.clone(R.uniforms)}else E=x.uniforms;return E}function M(x,v){let E=h.get(v);if(E!==void 0)++E.usedTimes;else E=new v1(e,v,x,s),c.push(E),h.set(v,E);return E}function w(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:S}}function w1(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function T1(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Bp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function zp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(d){let g=0;if(d.isInstancedMesh)g+=2;if(d.isSkinnedMesh)g+=1;return g}function a(d,g,f,_,p,m){let y=e[t];if(y===void 0)y={id:d.id,object:d,geometry:g,material:f,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},e[t]=y;else y.id=d.id,y.object=d,y.geometry=g,y.material=f,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=m;return t++,y}function l(d,g,f,_,p,m,y){if(y.reversedDepth===!0)p=-p;let M=a(d,g,f,_,p,m);if(f.transmission>0)i.push(M);else if(f.transparent===!0)s.push(M);else n.push(M)}function c(d,g,f,_,p,m){let y=a(d,g,f,_,p,m);if(f.transmission>0)i.unshift(y);else if(f.transparent===!0)s.unshift(y);else n.unshift(y)}function h(d,g){if(n.length>1)n.sort(d||T1);if(i.length>1)i.sort(g||Bp);if(s.length>1)s.sort(g||Bp)}function u(){for(let d=t,g=e.length;d<g;d++){let f=e[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function A1(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new zp,e.set(i,[o]);else if(s>=r.length)o=new zp,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function E1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Re};break;case"SpotLight":n={position:new z,direction:new z,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Re,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":n={color:new Re,position:new z,halfWidth:new z,halfHeight:new z};break}return e[t.id]=n,n}}}function R1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var C1=0;function I1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function P1(e){let t=new E1,n=R1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Ve,o=new Ve;function a(c){let h=0,u=0,d=0,g=0,f=0,_=0,p=0,m=0,y=0,M=0,w=0,b=0,S=0,x=0,v=0,E=0;c.sort(I1);for(let I=0,U=c.length;I<U;I++){let P=c[I],L=P.color,O=P.intensity,H=P.distance,F=null;if(P.shadow&&P.shadow.map)if(P.shadow.map.texture.format===sr)F=P.shadow.map.texture;else F=P.shadow.map.depthTexture||P.shadow.map.texture;if(P.isAmbientLight)h+=L.r*O,u+=L.g*O,d+=L.b*O;else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,Y=n.get(P);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[f]=Y,i.sunShadowMap[f]=F;let he=k.getViewportCount();for(let le=0;le<he;le++)i.sunShadowMatrix[_+le]=k.getMatrix(le),i.sunShadowCascade[_+le]=k._cascadeData[le];_+=he,f++}i.sun[g]=W,g++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let k=P.shadow,Y=n.get(P);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=P.shadow.matrix,b++}i.directional[p]=W,p++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(L).multiplyScalar(O),W.distance=H,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[y]=W;let k=P.shadow;if(P.map){if(i.spotLightMap[v]=P.map,v++,k.updateMatrices(P),P.castShadow)E++}if(i.spotLightMatrix[y]=k.matrix,P.castShadow){let Y=n.get(P);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=F,x++}y++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(L).multiplyScalar(O),W.halfWidth.set(P.width*0.5,0,0),W.halfHeight.set(0,P.height*0.5,0),i.rectArea[M]=W,M++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let k=P.shadow,Y=n.get(P);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=P.shadow.matrix,S++}i.point[m]=W,m++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[w]=W,w++}}if(M>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2;else i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;if(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==w||R.numSunShadows!==f||R.numDirectionalShadows!==b||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==v)i.sun.length=g,i.directional.length=p,i.spot.length=y,i.rectArea.length=M,i.point.length=m,i.hemi.length=w,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+v-E,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=E,R.sunLength=g,R.directionalLength=p,R.pointLength=m,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=w,R.numSunShadows=f,R.numDirectionalShadows=b,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=v,i.version=C1++}function l(c,h){let u=0,d=0,g=0,f=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let w=c[y];if(w.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),u++}else if(w.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(w.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(w.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(w.width*0.5,0,0),b.halfHeight.set(0,w.height*0.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let b=i.point[g];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(m),g++}else if(w.isHemisphereLight){let b=i.hemi[p];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function kp(e){let t=new P1(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function o(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function a(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function L1(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new kp(e),t.set(s,[a]);else if(r>=o.length)a=new kp(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`,U1=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],F1=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Gp=new Ve,jo=new z,cu=new z;function O1(e,t,n){let i=new $s,s=new Be,r=new Be,o=new ht,a=new Kh,l=new Jh,c={},h=n.maxTextureSize,u={[vs]:Yt,[Yt]:vs,[An]:An},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:N1,fragmentShader:D1}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let f=new pt;f.setAttribute("position",new un(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new et(f,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let m=this.type;this.render=function(S,x,v){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(S.length===0)return;if(this.type===xf)De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js;let E=e.getRenderTarget(),R=e.getActiveCubeFace(),I=e.getActiveMipmapLevel(),U=e.state;if(U.setBlending(Qs),U.buffers.depth.getReversed()===!0)U.buffers.color.setClear(0,0,0,0);else U.buffers.color.setClear(1,1,1,1);U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=m!==this.type;if(P)x.traverse(function(L){if(L.material)if(Array.isArray(L.material))L.material.forEach((O)=>O.needsUpdate=!0);else L.material.needsUpdate=!0});for(let L=0,O=S.length;L<O;L++){let H=S[L],F=H.shadow;if(F===void 0){De("WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let W=F.getFrameExtents();if(s.multiply(W),r.copy(F.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/W.x),s.x=r.x*W.x,F.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/W.y),s.y=r.y*W.y,F.mapSize.y=r.y}let k=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||P===!0){if(F.map!==null){if(F.map.depthTexture!==null)F.map.depthTexture.dispose(),F.map.depthTexture=null;F.map.dispose()}if(this.type===Xr){if(H.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new En(s.x,s.y,{format:sr,type:Kn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),F.map.texture.name=H.name+".shadowMap",F.map.depthTexture=new Ts(s.x,s.y,gi),F.map.depthTexture.name=H.name+".shadowMapDepth",F.map.depthTexture.format=ir,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=dn,F.map.depthTexture.magFilter=dn}else{if(H.isPointLight)F.map=new Nl(s.x),F.map.depthTexture=new yl(s.x,Ss);else F.map=new En(s.x,s.y),F.map.depthTexture=new Ts(s.x,s.y,Ss);if(F.map.depthTexture.name=H.name+".shadowMap",F.map.depthTexture.format=ir,this.type===js)F.map.depthTexture.compareFunction=k?Oh:Fh,F.map.depthTexture.minFilter=Zt,F.map.depthTexture.magFilter=Zt;else F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=dn,F.map.depthTexture.magFilter=dn}F.camera.updateProjectionMatrix()}if(F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y))F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();if(H.isPointLight!==!0)F.updateMatrices(H,v);let he=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let le=0;le<Y;le++){let C=F.getCamera(le);if(H.isPointLight){let{camera:V,matrix:ne}=F,ee=H.distance||V.far;if(ee!==V.far)V.far=ee,V.updateProjectionMatrix();jo.setFromMatrixPosition(H.matrixWorld),V.position.copy(jo),cu.copy(V.position),cu.add(U1[le]),V.up.copy(F1[le]),V.lookAt(cu),V.updateMatrixWorld(),ne.makeTranslation(-jo.x,-jo.y,-jo.z),Gp.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Gp,V.coordinateSystem,V.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,le),e.clear();else{if(le===0)e.setRenderTarget(F.map),e.clear();let V=F.getViewport(le);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),U.viewport(o)}i=F.getFrustum(le),w(x,v,C,H,he,this.type)}if(F.isPointLightShadow!==!0&&this.type===Xr)y(F,v);F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(E,R,I)};function y(S,x){let v=t.update(_);if(d.defines.VSM_SAMPLES!==S.blurSamples)d.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0;if(S.mapPass===null)S.mapPass=new En(s.x,s.y,{format:sr,type:Kn});else if(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)S.mapPass.setSize(S.map.width,S.map.height);d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(x,null,v,d,_,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(x,null,v,g,_,null)}function M(S,x,v,E){let R=null,I=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=v.isPointLight===!0?l:a,e.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,P=x.uuid,L=c[U];if(L===void 0)L={},c[U]=L;let O=L[P];if(O===void 0)O=R.clone(),L[P]=O,x.addEventListener("dispose",b);R=O}if(R.visible=x.visible,R.wireframe=x.wireframe,E===Xr)R.side=x.shadowSide!==null?x.shadowSide:x.side;else R.side=x.shadowSide!==null?x.shadowSide:u[x.side];if(R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?0.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=e.properties.get(R);U.light=v}return R}function w(S,x,v,E,R,I){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)){if((S.castShadow||S.receiveShadow&&I===Xr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let L=t.update(S),O=S.material;if(Array.isArray(O)){let H=L.groups;for(let F=0,W=H.length;F<W;F++){let k=H[F],Y=O[k.materialIndex];if(Y&&Y.visible){let he=M(S,Y,E,I);S.onBeforeShadow(e,S,x,v,L,he,k),e.renderBufferDirect(v,null,L,he,S,k),S.onAfterShadow(e,S,x,v,L,he,k)}}}else if(O.visible){let H=M(S,O,E,I);S.onBeforeShadow(e,S,x,v,L,H,null),e.renderBufferDirect(v,null,L,H,S,null),S.onAfterShadow(e,S,x,v,L,H,null)}}}let P=S.children;for(let L=0,O=P.length;L<O;L++)w(P[L],x,v,E,R,I)}function b(S){S.target.removeEventListener("dispose",b);for(let v in c){let E=c[v],R=S.target.uuid;if(R in E)E[R].dispose(),delete E[R]}}}function B1(e,t){function n(){let D=!1,te=new ht,oe=null,de=new ht(0,0,0,0);return{setMask:function(Me){if(oe!==Me&&!D)e.colorMask(Me,Me,Me,Me),oe=Me},setLocked:function(Me){D=Me},setClear:function(Me,we,Ee,pe,Ye){if(Ye===!0)Me*=pe,we*=pe,Ee*=pe;if(te.set(Me,we,Ee,pe),de.equals(te)===!1)e.clearColor(Me,we,Ee,pe),de.copy(te)},reset:function(){D=!1,oe=null,de.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,oe=null,de=null,Me=null;return{setReversed:function(we){if(te!==we){let Ee=t.get("EXT_clip_control");if(we)Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT);else Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT);te=we;let pe=Me;Me=null,this.setClear(pe)}},getReversed:function(){return te},setTest:function(we){if(we)ce(e.DEPTH_TEST);else K(e.DEPTH_TEST)},setMask:function(we){if(oe!==we&&!D)e.depthMask(we),oe=we},setFunc:function(we){if(te)we=hp[we];if(de!==we){switch(we){case Bf:e.depthFunc(e.NEVER);break;case zf:e.depthFunc(e.ALWAYS);break;case kf:e.depthFunc(e.LESS);break;case Hc:e.depthFunc(e.LEQUAL);break;case Gf:e.depthFunc(e.EQUAL);break;case Hf:e.depthFunc(e.GEQUAL);break;case Vf:e.depthFunc(e.GREATER);break;case Wf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}de=we}},setLocked:function(we){D=we},setClear:function(we){if(Me!==we){if(Me=we,te)we=1-we;e.clearDepth(we)}},reset:function(){D=!1,oe=null,de=null,Me=null,te=!1}}}function s(){let D=!1,te=null,oe=null,de=null,Me=null,we=null,Ee=null,pe=null,Ye=null;return{setTest:function(Ne){if(!D)if(Ne)ce(e.STENCIL_TEST);else K(e.STENCIL_TEST)},setMask:function(Ne){if(te!==Ne&&!D)e.stencilMask(Ne),te=Ne},setFunc:function(Ne,Se,$e){if(oe!==Ne||de!==Se||Me!==$e)e.stencilFunc(Ne,Se,$e),oe=Ne,de=Se,Me=$e},setOp:function(Ne,Se,$e){if(we!==Ne||Ee!==Se||pe!==$e)e.stencilOp(Ne,Se,$e),we=Ne,Ee=Se,pe=$e},setLocked:function(Ne){D=Ne},setClear:function(Ne){if(Ye!==Ne)e.clearStencil(Ne),Ye=Ne},reset:function(){D=!1,te=null,oe=null,de=null,Me=null,we=null,Ee=null,pe=null,Ye=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},g=new WeakMap,f=[],_=null,p=!1,m=null,y=null,M=null,w=null,b=null,S=null,x=null,v=new Re(0,0,0),E=0,R=!1,I=null,U=null,P=null,L=null,O=null,H=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,k=e.getParameter(e.VERSION);if(k.indexOf("WebGL")!==-1)W=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=W>=1;else if(k.indexOf("OpenGL ES")!==-1)W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=W>=2;let Y=null,he={},le=e.getParameter(e.SCISSOR_BOX),C=e.getParameter(e.VIEWPORT),V=new ht().fromArray(le),ne=new ht().fromArray(C);function ee(D,te,oe,de){let Me=new Uint8Array(4),we=e.createTexture();e.bindTexture(D,we),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ee=0;Ee<oe;Ee++)if(D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY)e.texImage3D(te,0,e.RGBA,1,1,de,0,e.RGBA,e.UNSIGNED_BYTE,Me);else e.texImage2D(te+Ee,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Me);return we}let ue={};ue[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(e.DEPTH_TEST),o.setFunc(Hc),Dt(!1),Qt(Bc),ce(e.CULL_FACE),jt(Qs);function ce(D){if(h[D]!==!0)e.enable(D),h[D]=!0}function K(D){if(h[D]!==!1)e.disable(D),h[D]=!1}function me(D,te){if(D===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===te&&d[e.READ_FRAMEBUFFER]===te)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,te),d[e.DRAW_FRAMEBUFFER]=te,d[e.READ_FRAMEBUFFER]=te,!0}if(d[D]===te)return!1;return e.bindFramebuffer(D,te),d[D]=te,!0}function Ae(D){if(D===e.FRAMEBUFFER)D=e.DRAW_FRAMEBUFFER;return d[D]||null}function ot(D,te){let oe=f,de=!1;if(D){if(oe=g.get(te),oe===void 0)oe=[],g.set(te,oe);let Me=D.textures;if(oe.length!==Me.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let we=0,Ee=Me.length;we<Ee;we++)oe[we]=e.COLOR_ATTACHMENT0+we;oe.length=Me.length,de=!0}}else if(oe[0]!==e.BACK)oe[0]=e.BACK,de=!0;if(de)e.drawBuffers(oe)}function st(D){if(_!==D)return e.useProgram(D),_=D,!0;return!1}let At={[qr]:e.FUNC_ADD,[yf]:e.FUNC_SUBTRACT,[vf]:e.FUNC_REVERSE_SUBTRACT};At[Mf]=e.MIN,At[Sf]=e.MAX;let Et={[bf]:e.ZERO,[wf]:e.ONE,[Tf]:e.SRC_COLOR,[Ef]:e.SRC_ALPHA,[Nf]:e.SRC_ALPHA_SATURATE,[Pf]:e.DST_COLOR,[Cf]:e.DST_ALPHA,[Af]:e.ONE_MINUS_SRC_COLOR,[Rf]:e.ONE_MINUS_SRC_ALPHA,[Lf]:e.ONE_MINUS_DST_COLOR,[If]:e.ONE_MINUS_DST_ALPHA,[Df]:e.CONSTANT_COLOR,[Uf]:e.ONE_MINUS_CONSTANT_COLOR,[Ff]:e.CONSTANT_ALPHA,[Of]:e.ONE_MINUS_CONSTANT_ALPHA};function jt(D,te,oe,de,Me,we,Ee,pe,Ye,Ne){if(D===Qs){if(p===!0)K(e.BLEND),p=!1;return}if(p===!1)ce(e.BLEND),p=!0;if(D!==_f){if(D!==m||Ne!==R){if(y!==qr||b!==qr)e.blendEquation(e.FUNC_ADD),y=qr,b=qr;if(Ne)switch(D){case Fo:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zc:e.blendFunc(e.ONE,e.ONE);break;case kc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Gc:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Oe("WebGLState: Invalid blending: ",D);break}else switch(D){case Fo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case zc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case kc:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",D);break}M=null,w=null,S=null,x=null,v.set(0,0,0),E=0,m=D,R=Ne}return}if(Me=Me||te,we=we||oe,Ee=Ee||de,te!==y||Me!==b)e.blendEquationSeparate(At[te],At[Me]),y=te,b=Me;if(oe!==M||de!==w||we!==S||Ee!==x)e.blendFuncSeparate(Et[oe],Et[de],Et[we],Et[Ee]),M=oe,w=de,S=we,x=Ee;if(pe.equals(v)===!1||Ye!==E)e.blendColor(pe.r,pe.g,pe.b,Ye),v.copy(pe),E=Ye;m=D,R=!1}function ai(D,te){D.side===An?K(e.CULL_FACE):ce(e.CULL_FACE);let oe=D.side===Yt;if(te)oe=!oe;Dt(oe),D.blending===Fo&&D.transparent===!1?jt(Qs):jt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let de=D.stencilWrite;if(a.setTest(de),de)a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass);gn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):K(e.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(D){if(I!==D){if(D)e.frontFace(e.CW);else e.frontFace(e.CCW);I=D}}function Qt(D){if(D!==mf){if(ce(e.CULL_FACE),D!==U)if(D===Bc)e.cullFace(e.BACK);else if(D===gf)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else K(e.CULL_FACE);U=D}function Dn(D){if(D!==P){if(F)e.lineWidth(D);P=D}}function gn(D,te,oe){if(D){if(ce(e.POLYGON_OFFSET_FILL),L!==te||O!==oe){if(L=te,O=oe,o.getReversed())te=-te,oe=-oe;e.polygonOffset(te,oe)}}else K(e.POLYGON_OFFSET_FILL)}function li(D){if(D)ce(e.SCISSOR_TEST);else K(e.SCISSOR_TEST)}function G(D){if(D===void 0)D=e.TEXTURE0+H-1;if(Y!==D)e.activeTexture(D),Y=D}function ci(D,te,oe){if(oe===void 0)if(Y===null)oe=e.TEXTURE0+H-1;else oe=Y;let de=he[oe];if(de===void 0)de={type:void 0,texture:void 0},he[oe]=de;if(de.type!==D||de.texture!==te){if(Y!==oe)e.activeTexture(oe),Y=oe;e.bindTexture(D,te||ue[D]),de.type=D,de.texture=te}}function mt(){let D=he[Y];if(D!==void 0&&D.type!==void 0)e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0}function Xt(){try{e.compressedTexImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ve(){try{e.compressedTexImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function yt(){try{e.texSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ke(){try{e.texSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function Xe(){try{e.compressedTexSubImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function on(){try{e.compressedTexSubImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function N(){try{e.texStorage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function T(){try{e.texStorage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function X(){try{e.texImage2D(...arguments)}catch(D){Oe("WebGLState:",D)}}function ae(){try{e.texImage3D(...arguments)}catch(D){Oe("WebGLState:",D)}}function re(D){if(u[D]!==void 0)return u[D];else return e.getParameter(D)}function fe(D,te){if(u[D]!==te)e.pixelStorei(D,te),u[D]=te}function xe(D){if(V.equals(D)===!1)e.scissor(D.x,D.y,D.z,D.w),V.copy(D)}function Q(D){if(ne.equals(D)===!1)e.viewport(D.x,D.y,D.z,D.w),ne.copy(D)}function ie(D,te){let oe=c.get(te);if(oe===void 0)oe=new WeakMap,c.set(te,oe);let de=oe.get(D);if(de===void 0)de=e.getUniformBlockIndex(te,D.name),e.uniformBlockBinding(te,de,de),oe.set(D,de)}function ge(D,te,oe){let Me=c.get(te).get(D);if(l[Me]!==oe)e.bindBufferBase(e.UNIFORM_BUFFER,Me,oe),l[Me]=oe}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,he={},d={},l={},g=new WeakMap,f=[],_=null,p=!1,m=null,y=null,M=null,w=null,b=null,S=null,x=null,v=new Re(0,0,0),E=0,R=!1,I=null,U=null,P=null,L=null,O=null,V.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:K,bindFramebuffer:me,getBoundFramebuffer:Ae,drawBuffers:ot,useProgram:st,setBlending:jt,setMaterial:ai,setFlipSided:Dt,setCullFace:Qt,setLineWidth:Dn,setPolygonOffset:gn,setScissorTest:li,activeTexture:G,bindTexture:ci,unbindTexture:mt,compressedTexImage2D:Xt,compressedTexImage3D:ve,texImage2D:X,texImage3D:ae,pixelStorei:fe,getParameter:re,updateUBOMapping:ie,uniformBlockBinding:ge,texStorage2D:N,texStorage3D:T,texSubImage2D:yt,texSubImage3D:ke,compressedTexSubImage2D:Xe,compressedTexSubImage3D:on,scissor:xe,viewport:Q,reset:Ue}}function z1(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,h=new WeakMap,u=new Set,d,g=new WeakMap,f=new Set,_=new FinalizationRegistry((N)=>f.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(N){}function m(N,T){return p?new OffscreenCanvas(N,T):Vr("canvas")}function y(N,T,X){let ae=1,re=on(N);if(re.width>X||re.height>X)ae=X/Math.max(re.width,re.height);if(ae<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let fe=Math.floor(ae*re.width),xe=Math.floor(ae*re.height);if(d===void 0)d=m(fe,xe);let Q=T?m(fe,xe):d;return Q.width=fe,Q.height=xe,Q.getContext("2d").drawImage(N,0,0,fe,xe),De("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+fe+"x"+xe+")."),Q}else{if("data"in N)De("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+").");return N}return N}function M(N){if(N.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return N.generateMipmaps}function w(N){e.generateMipmap(N)}function b(N){if(N.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(N.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function S(N,T,X,ae,re,fe=!1){if(N!==null){if(e[N]!==void 0)return e[N];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xe;if(ae){if(xe=t.get("EXT_texture_norm16"),!xe)De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Q=T;if(T===e.RED){if(X===e.FLOAT)Q=e.R32F;if(X===e.HALF_FLOAT)Q=e.R16F;if(X===e.UNSIGNED_BYTE)Q=e.R8;if(X===e.UNSIGNED_SHORT&&xe)Q=xe.R16_EXT;if(X===e.SHORT&&xe)Q=xe.R16_SNORM_EXT}if(T===e.RED_INTEGER){if(X===e.UNSIGNED_BYTE)Q=e.R8UI;if(X===e.UNSIGNED_SHORT)Q=e.R16UI;if(X===e.UNSIGNED_INT)Q=e.R32UI;if(X===e.BYTE)Q=e.R8I;if(X===e.SHORT)Q=e.R16I;if(X===e.INT)Q=e.R32I}if(T===e.RG){if(X===e.FLOAT)Q=e.RG32F;if(X===e.HALF_FLOAT)Q=e.RG16F;if(X===e.UNSIGNED_BYTE)Q=e.RG8;if(X===e.UNSIGNED_SHORT&&xe)Q=xe.RG16_EXT;if(X===e.SHORT&&xe)Q=xe.RG16_SNORM_EXT}if(T===e.RG_INTEGER){if(X===e.UNSIGNED_BYTE)Q=e.RG8UI;if(X===e.UNSIGNED_SHORT)Q=e.RG16UI;if(X===e.UNSIGNED_INT)Q=e.RG32UI;if(X===e.BYTE)Q=e.RG8I;if(X===e.SHORT)Q=e.RG16I;if(X===e.INT)Q=e.RG32I}if(T===e.RGB_INTEGER){if(X===e.UNSIGNED_BYTE)Q=e.RGB8UI;if(X===e.UNSIGNED_SHORT)Q=e.RGB16UI;if(X===e.UNSIGNED_INT)Q=e.RGB32UI;if(X===e.BYTE)Q=e.RGB8I;if(X===e.SHORT)Q=e.RGB16I;if(X===e.INT)Q=e.RGB32I}if(T===e.RGBA_INTEGER){if(X===e.UNSIGNED_BYTE)Q=e.RGBA8UI;if(X===e.UNSIGNED_SHORT)Q=e.RGBA16UI;if(X===e.UNSIGNED_INT)Q=e.RGBA32UI;if(X===e.BYTE)Q=e.RGBA8I;if(X===e.SHORT)Q=e.RGBA16I;if(X===e.INT)Q=e.RGBA32I}if(T===e.RGB){if(X===e.UNSIGNED_SHORT&&xe)Q=xe.RGB16_EXT;if(X===e.SHORT&&xe)Q=xe.RGB16_SNORM_EXT;if(X===e.UNSIGNED_INT_5_9_9_9_REV)Q=e.RGB9_E5;if(X===e.UNSIGNED_INT_10F_11F_11F_REV)Q=e.R11F_G11F_B10F}if(T===e.RGBA){let ie=fe?Uh:je.getTransfer(re);if(X===e.FLOAT)Q=e.RGBA32F;if(X===e.HALF_FLOAT)Q=e.RGBA16F;if(X===e.UNSIGNED_BYTE)Q=ie===_t?e.SRGB8_ALPHA8:e.RGBA8;if(X===e.UNSIGNED_SHORT&&xe)Q=xe.RGBA16_EXT;if(X===e.SHORT&&xe)Q=xe.RGBA16_SNORM_EXT;if(X===e.UNSIGNED_SHORT_4_4_4_4)Q=e.RGBA4;if(X===e.UNSIGNED_SHORT_5_5_5_1)Q=e.RGB5_A1}if(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)t.get("EXT_color_buffer_float");return Q}function x(N,T){let X;if(N){if(T===null||T===Ss||T===nr)X=e.DEPTH24_STENCIL8;else if(T===gi)X=e.DEPTH32F_STENCIL8;else if(T===ko)X=e.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(T===null||T===Ss||T===nr)X=e.DEPTH_COMPONENT24;else if(T===gi)X=e.DEPTH_COMPONENT32F;else if(T===ko)X=e.DEPTH_COMPONENT16;return X}function v(N,T){if(M(N)===!0||N.isFramebufferTexture&&N.minFilter!==dn&&N.minFilter!==Zt)return Math.log2(Math.max(T.width,T.height))+1;else if(N.mipmaps.length>0)return N.mipmaps.length;else if(N.isCompressedTexture&&Array.isArray(N.image))return T.mipmaps.length;else return 1}function E(N){let T=new WeakRef(N);i.get(N).__ref=T,f.add(T),_.register(N,T,T)}function R(N){let T=i.get(N).__ref;if(T===void 0)return;f.delete(T),_.unregister(T)}function I(N){P(N.target)}function U(N){L(N.target)}function P(N){if(N.removeEventListener("dispose",I),R(N),H(N),N.isVideoTexture)h.delete(N);if(N.isHTMLTexture)u.delete(N)}function L(N){N.removeEventListener("dispose",U),R(N),W(N)}function O(){for(let N of f){let T=N.deref();if(T===void 0)continue;if(T.isRenderTarget===!0)L(T);else P(T)}f.clear(),u.clear()}function H(N){let T=i.get(N);if(T.__webglInit===void 0)return;let X=N.source,ae=g.get(X);if(ae){let re=ae[T.__cacheKey];if(re.usedTimes--,re.usedTimes===0)F(N);if(Object.keys(ae).length===0)g.delete(X)}i.remove(N)}function F(N){let T=i.get(N);e.deleteTexture(T.__webglTexture);let X=N.source,ae=g.get(X);delete ae[T.__cacheKey],o.memory.textures--}function W(N){let T=i.get(N);if(T.__depthDisposeCallback)T.__depthDisposeCallback();let X=N.depthTexture;if(X&&X.renderTarget===N)P(X);if(N.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let fe=0;fe<T.__webglFramebuffer[re].length;fe++)e.deleteFramebuffer(T.__webglFramebuffer[re][fe]);else e.deleteFramebuffer(T.__webglFramebuffer[re]);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)e.deleteFramebuffer(T.__webglFramebuffer[re]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer)e.deleteRenderbuffer(T.__webglDepthbuffer);if(T.__webglMultisampledFramebuffer)e.deleteFramebuffer(T.__webglMultisampledFramebuffer);if(T.__webglColorRenderbuffer){for(let re=0;re<T.__webglColorRenderbuffer.length;re++)if(T.__webglColorRenderbuffer[re])e.deleteRenderbuffer(T.__webglColorRenderbuffer[re])}if(T.__webglDepthRenderbuffer)e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ae=N.textures;for(let re=0,fe=ae.length;re<fe;re++){let xe=i.get(ae[re]);if(xe.__webglTexture)e.deleteTexture(xe.__webglTexture),o.memory.textures--;i.remove(ae[re])}i.remove(N)}let k=0;function Y(){k=0}function he(){return k}function le(N){k=N}function C(){let N=k;if(N>=s.maxTextures)De("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures);return k+=1,N}function V(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ne(N,T){let X=i.get(N);if(N.isVideoTexture)ke(N);if(N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let ae=N.image;if(ae===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(X,N,T);return}}else if(N.isExternalTexture)X.__webglTexture=N.sourceTexture?N.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+T)}function ee(N,T){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){jt(X,N,T);return}else if(N.isExternalTexture)X.__webglTexture=N.sourceTexture?N.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+T)}function ue(N,T){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){jt(X,N,T);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+T)}function ce(N,T){let X=i.get(N);if(N.version>0&&X.__version!==N.version){ai(X,N,T);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+T)}let K={[Zn]:e.REPEAT,[Yr]:e.CLAMP_TO_EDGE,[Ni]:e.MIRRORED_REPEAT},me={[dn]:e.NEAREST,[Zr]:e.NEAREST_MIPMAP_NEAREST,[zo]:e.NEAREST_MIPMAP_LINEAR,[Zt]:e.LINEAR,[rl]:e.LINEAR_MIPMAP_NEAREST,[ts]:e.LINEAR_MIPMAP_LINEAR},Ae={[np]:e.NEVER,[Bh]:e.ALWAYS,[ip]:e.LESS,[Fh]:e.LEQUAL,[sp]:e.EQUAL,[Oh]:e.GEQUAL,[rp]:e.GREATER,[op]:e.NOTEQUAL};function ot(N,T){let{magFilter:X,minFilter:ae}=T;if(T.type===gi&&T.format!==ir&&T.format!==ns&&t.has("OES_texture_float_linear")===!1){if(X!==dn||ae!==dn&&ae!==Zr)qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");X=dn,ae=ae!==dn&&ae!==Zt&&T.mipmaps.length>0?Zr:dn}if(e.texParameteri(N,e.TEXTURE_WRAP_S,K[T.wrapS]),e.texParameteri(N,e.TEXTURE_WRAP_T,K[T.wrapT]),N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texParameteri(N,e.TEXTURE_WRAP_R,K[T.wrapR]);if(e.texParameteri(N,e.TEXTURE_MAG_FILTER,me[X]),e.texParameteri(N,e.TEXTURE_MIN_FILTER,me[ae]),T.compareFunction)e.texParameteri(N,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(N,e.TEXTURE_COMPARE_FUNC,Ae[T.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dn)return;if(T.minFilter!==zo&&T.minFilter!==ts)return;if(T.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let re=t.get("EXT_texture_filter_anisotropic");e.texParameterf(N,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function st(N,T){let X=!1;if(N.__webglInit===void 0)N.__webglInit=!0,T.addEventListener("dispose",I),E(T);let ae=T.source,re=g.get(ae);if(re===void 0)re={},g.set(ae,re);let fe=V(T);if(fe!==N.__cacheKey){if(re[fe]===void 0)re[fe]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,X=!0;re[fe].usedTimes++;let xe=re[N.__cacheKey];if(xe!==void 0){if(re[N.__cacheKey].usedTimes--,xe.usedTimes===0)F(T)}N.__cacheKey=fe,N.__webglTexture=re[fe].texture}return X}function At(N,T,X){return Math.floor(Math.floor(N/X)/T)}function Et(N,T,X,ae){let fe=N.updateRanges;if(fe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,X,ae,T.data);else{fe.sort((Ue,D)=>Ue.start-D.start);let xe=0;for(let Ue=1;Ue<fe.length;Ue++){let D=fe[xe],te=fe[Ue],oe=D.start+D.count,de=At(te.start,T.width,4),Me=At(D.start,T.width,4);if(te.start<=oe+1&&de===Me&&At(te.start+te.count-1,T.width,4)===de)D.count=Math.max(D.count,te.start+te.count-D.start);else++xe,fe[xe]=te}fe.length=xe+1;let Q=n.getParameter(e.UNPACK_ROW_LENGTH),ie=n.getParameter(e.UNPACK_SKIP_PIXELS),ge=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let Ue=0,D=fe.length;Ue<D;Ue++){let te=fe[Ue],oe=Math.floor(te.start/4),de=Math.ceil(te.count/4),Me=oe%T.width,we=Math.floor(oe/T.width),Ee=de,pe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(e.UNPACK_SKIP_ROWS,we),n.texSubImage2D(e.TEXTURE_2D,0,Me,we,Ee,1,X,ae,T.data)}N.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function jt(N,T,X){let ae=e.TEXTURE_2D;if(T.isDataArrayTexture||T.isCompressedArrayTexture)ae=e.TEXTURE_2D_ARRAY;if(T.isData3DTexture)ae=e.TEXTURE_3D;let re=st(N,T),fe=T.source;n.bindTexture(ae,N.__webglTexture,e.TEXTURE0+X);let xe=i.get(fe);if(fe.version!==xe.__version||re===!0){if(n.activeTexture(e.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let pe=je.getPrimaries(je.workingColorSpace),Ye=T.colorSpace===rr?null:je.getPrimaries(T.colorSpace),Ne=T.colorSpace===rr||pe===Ye?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}n.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=y(T.image,!1,s.maxTextureSize);ie=Xe(T,ie);let ge=r.convert(T.format,T.colorSpace),Ue=r.convert(T.type),D=S(T.internalFormat,ge,Ue,T.normalized,T.colorSpace,T.isVideoTexture);ot(ae,T);let te,oe=T.mipmaps,de=T.isVideoTexture!==!0,Me=xe.__version===void 0||re===!0,we=fe.dataReady,Ee=v(T,ie);if(T.isDepthTexture){if(D=x(T.format===ns,T.type),Me)if(de)n.texStorage2D(e.TEXTURE_2D,1,D,ie.width,ie.height);else n.texImage2D(e.TEXTURE_2D,0,D,ie.width,ie.height,0,ge,Ue,null)}else if(T.isDataTexture)if(oe.length>0){if(de&&Me)n.texStorage2D(e.TEXTURE_2D,Ee,D,oe[0].width,oe[0].height);for(let pe=0,Ye=oe.length;pe<Ye;pe++)if(te=oe[pe],de){if(we)n.texSubImage2D(e.TEXTURE_2D,pe,0,0,te.width,te.height,ge,Ue,te.data)}else n.texImage2D(e.TEXTURE_2D,pe,D,te.width,te.height,0,ge,Ue,te.data);T.generateMipmaps=!1}else if(de){if(Me)n.texStorage2D(e.TEXTURE_2D,Ee,D,ie.width,ie.height);if(we)Et(T,ie,ge,Ue)}else n.texImage2D(e.TEXTURE_2D,0,D,ie.width,ie.height,0,ge,Ue,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){if(de&&Me)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,D,oe[0].width,oe[0].height,ie.depth);for(let pe=0,Ye=oe.length;pe<Ye;pe++)if(te=oe[pe],T.format!==xi)if(ge!==null)if(de){if(we)if(T.layerUpdates.size>0){let Ne=au(te.width,te.height,T.format,T.type);for(let Se of T.layerUpdates){let $e=te.data.subarray(Se*Ne/te.data.BYTES_PER_ELEMENT,(Se+1)*Ne/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,Se,te.width,te.height,1,ge,$e)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ie.depth,ge,te.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,pe,D,te.width,te.height,ie.depth,0,te.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(we)n.texSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,ie.depth,ge,Ue,te.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,pe,D,te.width,te.height,ie.depth,0,ge,Ue,te.data);if(T.layerUpdates.size>0)T.clearLayerUpdates()}else{if(de&&Me)n.texStorage2D(e.TEXTURE_2D,Ee,D,oe[0].width,oe[0].height);for(let pe=0,Ye=oe.length;pe<Ye;pe++)if(te=oe[pe],T.format!==xi)if(ge!==null)if(de){if(we)n.compressedTexSubImage2D(e.TEXTURE_2D,pe,0,0,te.width,te.height,ge,te.data)}else n.compressedTexImage2D(e.TEXTURE_2D,pe,D,te.width,te.height,0,te.data);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(de){if(we)n.texSubImage2D(e.TEXTURE_2D,pe,0,0,te.width,te.height,ge,Ue,te.data)}else n.texImage2D(e.TEXTURE_2D,pe,D,te.width,te.height,0,ge,Ue,te.data)}else if(T.isDataArrayTexture)if(de){if(Me)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,D,ie.width,ie.height,ie.depth);if(we)if(T.layerUpdates.size>0){let pe=au(ie.width,ie.height,T.format,T.type);for(let Ye of T.layerUpdates){let Ne=ie.data.subarray(Ye*pe/ie.data.BYTES_PER_ELEMENT,(Ye+1)*pe/ie.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ye,ie.width,ie.height,1,ge,Ue,Ne)}T.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,Ue,ie.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,D,ie.width,ie.height,ie.depth,0,ge,Ue,ie.data);else if(T.isData3DTexture)if(de){if(Me)n.texStorage3D(e.TEXTURE_3D,Ee,D,ie.width,ie.height,ie.depth);if(we)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,Ue,ie.data)}else n.texImage3D(e.TEXTURE_3D,0,D,ie.width,ie.height,ie.depth,0,ge,Ue,ie.data);else if(T.isFramebufferTexture){if(Me)if(de)n.texStorage2D(e.TEXTURE_2D,Ee,D,ie.width,ie.height);else{let{width:pe,height:Ye}=ie;for(let Ne=0;Ne<Ee;Ne++)n.texImage2D(e.TEXTURE_2D,Ne,D,pe,Ye,0,ge,Ue,null),pe>>=1,Ye>>=1}}else if(T.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let pe=e.canvas;if(pe.getAttribute("content")!=="drawable")pe.setAttribute("content","drawable");if(!ie.hasAttribute("drawable"))ie.setAttribute("drawable","");if(ie.parentNode!==pe){pe.appendChild(ie),u.add(T),pe.onpaint=($e)=>{let Ft=$e.changedElements;for(let Wn of u)if(Ft.includes(Wn.image))Wn.needsUpdate=!0},pe.requestPaint();return}let Ye;try{Ye=pe.getElementImageDefaultSize(ie)}catch($e){if($e.name!=="InvalidStateError")throw $e;pe.requestPaint();return}let Ne=Math.ceil(Ye.width),Se=Math.ceil(Ye.height);if(Ne===0||Se===0)return;if(Me||N.__width!==Ne||N.__height!==Se)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ne,Se,0,e.RGBA,e.UNSIGNED_BYTE,null),N.__width=Ne,N.__height=Se;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ie,{width:Ne,height:Se}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(de&&Me){let pe=on(oe[0]);n.texStorage2D(e.TEXTURE_2D,Ee,D,pe.width,pe.height)}for(let pe=0,Ye=oe.length;pe<Ye;pe++)if(te=oe[pe],de){if(we)n.texSubImage2D(e.TEXTURE_2D,pe,0,0,ge,Ue,te)}else n.texImage2D(e.TEXTURE_2D,pe,D,ge,Ue,te);T.generateMipmaps=!1}else if(de){if(Me){let pe=on(ie);n.texStorage2D(e.TEXTURE_2D,Ee,D,pe.width,pe.height)}if(we)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,Ue,ie)}else n.texImage2D(e.TEXTURE_2D,0,D,ge,Ue,ie);if(M(T)&&T.mipmapsAutoUpdate===!0)w(ae);if(xe.__version=fe.version,T.onUpdate)T.onUpdate(T)}N.__version=T.version}function ai(N,T,X){if(T.image.length!==6)return;let ae=st(N,T),re=T.source;n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+X);let fe=i.get(re);if(re.version!==fe.__version||ae===!0){n.activeTexture(e.TEXTURE0+X);let xe=je.getPrimaries(je.workingColorSpace),Q=T.colorSpace===rr?null:je.getPrimaries(T.colorSpace),ie=T.colorSpace===rr||xe===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,Ue=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Se=0;Se<6;Se++){if(!ge&&!Ue)D[Se]=y(T.image[Se],!0,s.maxCubemapSize);else D[Se]=Ue?T.image[Se].image:T.image[Se];D[Se]=Xe(T,D[Se])}let te=D[0],oe=r.convert(T.format,T.colorSpace),de=r.convert(T.type),Me=S(T.internalFormat,oe,de,T.normalized,T.colorSpace),we=T.isVideoTexture!==!0,Ee=fe.__version===void 0||ae===!0,pe=re.dataReady,Ye=v(T,te);ot(e.TEXTURE_CUBE_MAP,T);let Ne;if(T.isDepthTexture){if(Me=x(T.format===ns,T.type),Ee)if(we)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Me,te.width,te.height);else for(let Se=0;Se<6;Se++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,te.width,te.height,0,oe,de,null)}else if(ge){if(we&&Ee)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,Me,te.width,te.height);for(let Se=0;Se<6;Se++){Ne=D[Se].mipmaps;for(let $e=0;$e<Ne.length;$e++){let Ft=Ne[$e];if(T.format!==xi)if(oe!==null)if(we){if(pe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e,0,0,Ft.width,Ft.height,oe,Ft.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e,Me,Ft.width,Ft.height,0,Ft.data);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(we){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e,0,0,Ft.width,Ft.height,oe,de,Ft.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e,Me,Ft.width,Ft.height,0,oe,de,Ft.data)}}}else{if(Ne=T.mipmaps,we&&Ee){if(Ne.length>0)Ye++;let Se=on(D[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,Me,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Ue){if(we){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,D[Se].width,D[Se].height,oe,de,D[Se].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,D[Se].width,D[Se].height,0,oe,de,D[Se].data);for(let $e=0;$e<Ne.length;$e++){let Wn=Ne[$e].image[Se].image;if(we){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e+1,0,0,Wn.width,Wn.height,oe,de,Wn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e+1,Me,Wn.width,Wn.height,0,oe,de,Wn.data)}}else{if(we){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,oe,de,D[Se])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Me,oe,de,D[Se]);for(let $e=0;$e<Ne.length;$e++){let Ft=Ne[$e];if(we){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e+1,0,0,oe,de,Ft.image[Se])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Se,$e+1,Me,oe,de,Ft.image[Se])}}}if(M(T)&&T.mipmapsAutoUpdate===!0)w(e.TEXTURE_CUBE_MAP);if(fe.__version=re.version,T.onUpdate)T.onUpdate(T)}N.__version=T.version}function Dt(N,T,X,ae,re,fe){let xe=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ie=S(X.internalFormat,xe,Q,X.normalized,X.colorSpace),ge=i.get(T),Ue=i.get(X);if(Ue.__renderTarget=T,!ge.__hasExternalTextures){let D=Math.max(1,T.width>>fe),te=Math.max(1,T.height>>fe);if(re===e.TEXTURE_3D||re===e.TEXTURE_2D_ARRAY)n.texImage3D(re,fe,ie,D,te,T.depth,0,xe,Q,null);else n.texImage2D(re,fe,ie,D,te,0,xe,Q,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,N),yt(T))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,re,Ue.__webglTexture,0,ve(T));else if(re===e.TEXTURE_2D||re>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ae,re,Ue.__webglTexture,fe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Qt(N,T,X){if(e.bindRenderbuffer(e.RENDERBUFFER,N),T.depthBuffer){let ae=T.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,fe=x(T.stencilBuffer,re),xe=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(yt(T))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(T),fe,T.width,T.height);else if(X)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(T),fe,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,fe,T.width,T.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,N)}else{let ae=T.textures;for(let re=0;re<ae.length;re++){let fe=ae[re],xe=r.convert(fe.format,fe.colorSpace),Q=r.convert(fe.type),ie=S(fe.internalFormat,xe,Q,fe.normalized,fe.colorSpace);if(yt(T))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(T),ie,T.width,T.height);else if(X)e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(T),ie,T.width,T.height);else e.renderbufferStorage(e.RENDERBUFFER,ie,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Dn(N,T,X){let ae=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(T.depthTexture);re.__renderTarget=T;let fe=ae?T.depthTexture.image[0]:T.depthTexture.image;if(!re.__webglTexture||fe.width!==T.width||fe.height!==T.height)fe.width=T.width,fe.height=T.height,T.depthTexture.needsUpdate=!0;if(ae)ce(T.depthTexture,0);else ne(T.depthTexture,0);let xe=re.__webglTexture,Q=ve(T),ie=ae?e.TEXTURE_CUBE_MAP_POSITIVE_X+X:e.TEXTURE_2D,ge=T.depthTexture.format===ns?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===ir)if(yt(T))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,ie,xe,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,ge,ie,xe,0);else if(T.depthTexture.format===ns)if(yt(T))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,ie,xe,0,Q);else e.framebufferTexture2D(e.FRAMEBUFFER,ge,ie,xe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(N){let T=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let ae=N.depthTexture;if(T.__depthDisposeCallback)T.__depthDisposeCallback();if(ae){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ae}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let ae=0;ae<6;ae++)Dn(T.__webglFramebuffer[ae],N,ae);else if(N.texture.mipmaps.length>0)Dn(T.__webglFramebuffer[0],N,0);else Dn(T.__webglFramebuffer,N,0);else if(X){T.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[ae]),T.__webglDepthbuffer[ae]===void 0)T.__webglDepthbuffer[ae]=e.createRenderbuffer(),Qt(T.__webglDepthbuffer[ae],N,!1);else{let re=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[ae];e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,fe)}}else{if(N.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer);if(T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),Qt(T.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,fe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function li(N,T,X){let ae=i.get(N);if(T!==void 0)Dt(ae.__webglFramebuffer,N,N.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(X!==void 0)gn(N)}function G(N){let T=N.texture,X=i.get(N),ae=i.get(T);N.addEventListener("dispose",U),E(N);let re=N.textures,fe=N.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(!xe){if(ae.__webglTexture===void 0)ae.__webglTexture=e.createTexture();ae.__version=T.version,o.memory.textures++}if(fe){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ie=0;ie<T.mipmaps.length;ie++)X.__webglFramebuffer[Q][ie]=e.createFramebuffer()}else X.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[Q]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(xe)for(let Q=0,ie=re.length;Q<ie;Q++){let ge=i.get(re[Q]);if(ge.__webglTexture===void 0)ge.__webglTexture=e.createTexture(),o.memory.textures++}if(N.samples>0&&yt(N)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<re.length;Q++){let ie=re[Q];X.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let ge=r.convert(ie.format,ie.colorSpace),Ue=r.convert(ie.type),D=S(ie.internalFormat,ge,Ue,ie.normalized,ie.colorSpace,N.isXRRenderTarget===!0),te=ve(N);e.renderbufferStorageMultisample(e.RENDERBUFFER,te,D,N.width,N.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),N.depthBuffer)X.__webglDepthRenderbuffer=e.createRenderbuffer(),Qt(X.__webglDepthRenderbuffer,N,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(fe){n.bindTexture(e.TEXTURE_CUBE_MAP,ae.__webglTexture),ot(e.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Dt(X.__webglFramebuffer[Q][ie],N,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ie);else Dt(X.__webglFramebuffer[Q],N,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);if(M(T))w(e.TEXTURE_CUBE_MAP);else if(T.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}else if(xe){for(let Q=0,ie=re.length;Q<ie;Q++){let ge=re[Q],Ue=i.get(ge),D=e.TEXTURE_2D;if(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)D=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(D,Ue.__webglTexture),ot(D,ge),Dt(X.__webglFramebuffer,N,ge,e.COLOR_ATTACHMENT0+Q,D,0),M(ge))w(D)}n.unbindTexture()}else{let Q=e.TEXTURE_2D;if(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)Q=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,ae.__webglTexture),ot(Q,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)Dt(X.__webglFramebuffer[ie],N,T,e.COLOR_ATTACHMENT0,Q,ie);else Dt(X.__webglFramebuffer,N,T,e.COLOR_ATTACHMENT0,Q,0);if(M(T))w(Q);else if(T.mipmaps.length>0)e.texParameteri(Q,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}if(N.depthBuffer)gn(N)}function ci(N){let T=N.textures;for(let X=0,ae=T.length;X<ae;X++){let re=T[X];if(M(re)&&re.mipmapsAutoUpdate===!0){let fe=b(N),xe=i.get(re).__webglTexture;n.bindTexture(fe,xe),w(fe),n.unbindTexture()}}}let mt=[];function Xt(N){if(N.samples>0){if(yt(N)===!1){let{textures:T,width:X,height:ae}=N,re=e.COLOR_BUFFER_BIT,fe=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(N),Q=T.length>1;if(Q)for(let ge=0;ge<T.length;ge++)n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(N.resolveDepthBuffer){if(N.depthBuffer)re|=e.DEPTH_BUFFER_BIT;if(N.stencilBuffer&&N.resolveStencilBuffer)re|=e.STENCIL_BUFFER_BIT}if(Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let Ue=i.get(T[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ue,0)}if(e.blitFramebuffer(0,0,X,ae,0,0,X,ae,re,e.NEAREST),l===!0){if(mt.length=0,mt.push(e.COLOR_ATTACHMENT0+ge),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1)mt.push(fe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,mt)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<T.length;ge++){n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,xe.__webglColorRenderbuffer[ge]);let Ue=i.get(T[ge]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,Ue,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function ve(N){return Math.min(s.maxSamples,N.samples)}function yt(N){let T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(N){let T=o.render.frame;if(h.get(N)!==T)h.set(N,T),N.update()}function Xe(N,T){let{colorSpace:X,format:ae,type:re}=N;if(N.isCompressedTexture===!0||N.isVideoTexture===!0)return T;if(X!==On&&X!==rr)if(je.getTransfer(X)===_t){if(ae!==xi||re!==mi)De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Oe("WebGLTextures: Unsupported texture color space:",X);return T}function on(N){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement)c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height;else if(typeof VideoFrame<"u"&&N instanceof VideoFrame)c.width=N.displayWidth,c.height=N.displayHeight;else c.width=N.width,c.height=N.height;return c}this.allocateTextureUnit=C,this.resetTextureUnits=Y,this.getTextureUnits=he,this.setTextureUnits=le,this.setTexture2D=ne,this.setTexture2DArray=ee,this.setTexture3D=ue,this.setTextureCube=ce,this.rebindTextures=li,this.setupRenderTarget=G,this.updateRenderTargetMipmap=ci,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=yt,this.dispose=O}function k1(e,t){function n(i,s=rr){let r,o=je.getTransfer(s);if(i===mi)return e.UNSIGNED_BYTE;if(i===$c)return e.UNSIGNED_SHORT_4_4_4_4;if(i===jc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Jf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===$f)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zf)return e.BYTE;if(i===Kf)return e.SHORT;if(i===ko)return e.UNSIGNED_SHORT;if(i===Jc)return e.INT;if(i===Ss)return e.UNSIGNED_INT;if(i===gi)return e.FLOAT;if(i===Kn)return e.HALF_FLOAT;if(i===jf)return e.ALPHA;if(i===Qf)return e.RGB;if(i===xi)return e.RGBA;if(i===ir)return e.DEPTH_COMPONENT;if(i===ns)return e.DEPTH_STENCIL;if(i===ep)return e.RED;if(i===Qc)return e.RED_INTEGER;if(i===sr)return e.RG;if(i===eh)return e.RG_INTEGER;if(i===th)return e.RGBA_INTEGER;if(i===ol||i===al||i===ll||i===cl)if(o===_t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nh||i===ih||i===sh||i===rh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oh||i===ah||i===lh||i===ch||i===hh||i===hl||i===uh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oh||i===ah)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===lh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ch)return r.COMPRESSED_R11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hl)return r.COMPRESSED_RG11_EAC;if(i===uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===_h||i===yh||i===vh||i===Mh||i===Sh||i===bh||i===wh||i===Th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wh)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Th)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ah||i===Eh||i===Rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ah)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Ih||i===ul||i===Ph)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===nr)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`;class sm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vl(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:G1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new tn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rm extends is{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,g=null,f=typeof XRWebGLBinding<"u",_=new sm,p={},m=t.getContextAttributes(),y=null,M=null,w=[],b=[],S=new Be,x=null,v=null,E=new Tt;E.viewport=new ht;let R=new Tt;R.viewport=new ht;let I=[E,R],U=new su,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let V=w[C];if(V===void 0)V=new Wo,w[C]=V;return V.getTargetRaySpace()},this.getControllerGrip=function(C){let V=w[C];if(V===void 0)V=new Wo,w[C]=V;return V.getGripSpace()},this.getHand=function(C){let V=w[C];if(V===void 0)V=new Wo,w[C]=V;return V.getHandSpace()};function O(C){let V=b.indexOf(C.inputSource);if(V===-1)return;let ne=w[V];if(ne!==void 0)ne.update(C.inputSource,C.frame,l||r),ne.dispatchEvent({type:C.type,data:C.inputSource})}function H(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",F);for(let C=0;C<w.length;C++){let V=b[C];if(V===null)continue;b[C]=null,w[C].disconnect(V)}P=null,L=null,_.reset();for(let C in p)delete p[C];if(e.setRenderTarget(y),d=null,u=null,h=null,i=null,M=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(S.width,S.height,!1),v!==null){let C=v.camera;C.fov=v.fov,C.zoom=v.zoom,C.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){if(s=C,n.isPresenting===!0)De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){if(o=C,n.isPresenting===!0)De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(C){l=C},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&f)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(C){if(i=C,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",H),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0)await t.makeXRCompatible();if(x=e.getPixelRatio(),e.getSize(S),!(f&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new En(d.framebufferWidth,d.framebufferHeight,{format:xi,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ne=null,ee=null,ue=null;if(m.depth)ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?ns:ir,ee=m.stencil?nr:Ss;let ce={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(ce),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new En(u.textureWidth,u.textureHeight,{format:xi,type:mi,depthTexture:new Ts(u.textureWidth,u.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(C){for(let V=0;V<C.removed.length;V++){let ne=C.removed[V],ee=b.indexOf(ne);if(ee>=0)b[ee]=null,w[ee].disconnect(ne)}for(let V=0;V<C.added.length;V++){let ne=C.added[V],ee=b.indexOf(ne);if(ee===-1){for(let ce=0;ce<w.length;ce++)if(ce>=b.length){b.push(ne),ee=ce;break}else if(b[ce]===null){b[ce]=ne,ee=ce;break}if(ee===-1)break}let ue=w[ee];if(ue)ue.connect(ne)}}function W(C,V){if(V===null)C.matrixWorld.copy(C.matrix);else C.matrixWorld.multiplyMatrices(V.matrixWorld,C.matrix);C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(i===null)return;let{near:V,far:ne}=C;if(_.texture!==null){if(_.depthNear>0)V=_.depthNear;if(_.depthFar>0)ne=_.depthFar}if(U.near=R.near=E.near=V,U.far=R.far=E.far=ne,P!==U.near||L!==U.far)i.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,L=U.far;U.layers.mask=C.layers.mask|6,E.layers.mask=U.layers.mask&-5,R.layers.mask=U.layers.mask&-3;let ee=C.parent,ue=U.cameras;W(U,ee);for(let ce=0;ce<ue.length;ce++)W(ue[ce],ee);if(U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),v===null&&C.isPerspectiveCamera)v={camera:C,fov:C.fov,zoom:C.zoom};k(C,U,ee)};function k(C,V,ne){if(ne===null)C.matrix.copy(V.matrixWorld);else C.matrix.copy(ne.matrixWorld),C.matrix.invert(),C.matrix.multiply(V.matrixWorld);if(C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(V.projectionMatrix),C.projectionMatrixInverse.copy(V.projectionMatrixInverse),C.isPerspectiveCamera)C.fov=Js*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1}this.getCamera=function(){return U},this.getFoveation=function(){if(u===null&&d===null)return;return a},this.setFoveation=function(C){if(a=C,u!==null)u.fixedFoveation=C;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=C},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(U)},this.getCameraTexture=function(C){return p[C]};let Y=null;function he(C,V){if(c=V.getViewerPose(l||r),g=V,c!==null){let ne=c.views;if(d!==null)e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M);let ee=!1;if(ne.length!==U.cameras.length)U.cameras.length=0,ee=!0;for(let me=0;me<ne.length;me++){let Ae=ne[me],ot=null;if(d!==null)ot=d.getViewport(Ae);else{let At=h.getViewSubImage(u,Ae);if(ot=At.viewport,me===0)e.setRenderTargetTextures(M,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(M)}let st=I[me];if(st===void 0)st=new Tt,st.layers.enable(me),st.viewport=new ht,I[me]=st;if(st.matrix.fromArray(Ae.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Ae.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ot.x,ot.y,ot.width,ot.height),me===0)U.matrix.copy(st.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale);if(ee===!0)U.cameras.push(st)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&f){h=n.getBinding();let me=h.getDepthInformation(ne[0]);if(me&&me.isValid&&me.texture)_.init(me,i.renderState)}if(ue&&ue.includes("camera-access")&&f){e.state.unbindTexture(),h=n.getBinding();for(let me=0;me<ne.length;me++){let Ae=ne[me].camera;if(Ae){let ot=p[Ae];if(!ot)ot=new vl,p[Ae]=ot;let st=h.getCameraImage(Ae);ot.sourceTexture=st}}}}for(let ne=0;ne<w.length;ne++){let ee=b[ne],ue=w[ne];if(ee!==null&&ue!==void 0)ue.update(ee,V,l||r)}if(Y)Y(C,V);if(V.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:V});g=null}let le=new Hp;le.setAnimationLoop(he),this.setAnimationLoop=function(C){Y=C},this.dispose=function(){}}}var V1=new Ve,om=new We;om.set(-1,0,0,0,1,0,0,0,1);function W1(e,t){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,Yh(e)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,y,M,w){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),u(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),h(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),d(p,m),m.isMeshPhysicalMaterial)g(p,m,w)}else if(m.isMeshMatcapMaterial)r(p,m),f(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),_(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(o(p,m),m.isLineDashedMaterial)a(p,m)}else if(m.isPointsMaterial)l(p,m,y,M);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Yt)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Yt)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let y=t.get(m),M=y.envMap,w=y.envMapRotation;if(M){if(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(V1.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(om);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function o(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,M){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function u(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function d(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function g(p,m,y){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Yt)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function f(p,m){if(m.matcap)p.matcap.value=m.matcap}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function X1(e,t,n,i){let s={},r={};function o(y,M){let w=M.program;i.uniformBlockBinding(y,w,s[y.id])}function a(y,M){let w=s[y.id];if(w===void 0)f(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",p);let b=M.program;i.updateUBOMapping(y,b);let S=t.render.frame;if(r[y.id]!==S)c(y),r[y.id]=S}function l(y){let M=e.createBuffer(),w=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,w,b),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],w=y.uniforms,b=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let S=0,x=w.length;S<x;S++){let v=w[S];if(Array.isArray(v))for(let E=0,R=v.length;E<R;E++)h(v[E],S,E,b);else h(v,S,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(y,M,w,b){if(d(y,M,w,b)===!0){let{__offset:S,value:x}=y;if(Array.isArray(x)){let v=0;for(let E=0;E<x.length;E++){let R=x[E],I=_(R,!0);u(R,y.__data,v),v+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,y.__data)}}function u(y,M,w){if(typeof y==="number"||typeof y==="boolean")M[w]=y;else if(y.isMatrix3)M[w]=y.elements[0],M[w+1]=y.elements[1],M[w+2]=y.elements[2],M[w+3]=0,M[w+4]=y.elements[3],M[w+5]=y.elements[4],M[w+6]=y.elements[5],M[w+7]=0,M[w+8]=y.elements[6],M[w+9]=y.elements[7],M[w+10]=y.elements[8],M[w+11]=0;else if(ArrayBuffer.isView(y))M.set(y.subarray(0,M.length-w),w);else y.toArray(M,w)}function d(y,M,w,b){let S=y.value,x=M+"_"+w;if(Array.isArray(S)){if(b[x]===void 0)b[x]=[];let v=b[x],E=!1;for(let R=0;R<S.length;R++)if(g(S[R],v,R)===!0)E=!0;return E}return g(S,b,x)}function g(y,M,w){if(M[w]===void 0){if(typeof y==="number"||typeof y==="boolean")M[w]=y;else if(ArrayBuffer.isView(y))M[w]=y.slice();else M[w]=y.clone();return!0}else{let b=M[w];if(typeof y==="number"||typeof y==="boolean"){if(b!==y)return M[w]=y,!0}else if(ArrayBuffer.isView(y))return!0;else if(b.equals(y)===!1)return b.copy(y),!0}return!1}function f(y){let M=y.uniforms,w=0,b=16;for(let x=0,v=M.length;x<v;x++){let E=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,I=E.length;R<I;R++){let U=E[R],P=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(M[x])||Array.isArray(U.value),O=w;for(let F=0,W=P.length;F<W;F++){let k=P[F],Y=_(k,L),he=w%b,le=he%Y.boundary,C=he+le;if(w+=le,C!==0&&b-C<Y.storage)w+=b-C;if(F===0)O=w;w+=Y.storage}let H=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new H((w-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let S=w%b;if(S>0)w+=b-S;return y.__size=w,y.__cache={},this}function _(y,M){let w={boundary:0,storage:0};if(typeof y==="number"||typeof y==="boolean")w.boundary=4,w.storage=4;else if(y.isVector2)w.boundary=8,w.storage=8;else if(y.isVector3||y.isColor)w.boundary=16,w.storage=12;else if(y.isVector4)w.boundary=16,w.storage=16;else if(y.isMatrix3)w.boundary=16,w.storage=48;else if(y.isMatrix4)w.boundary=16,w.storage=64;else if(y.isTexture)De("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(y))w.boundary=16,w.storage=y.byteLength;else De("WebGLRenderer: Unsupported uniform value type.",y);if(M===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function p(y){let M=y.target;M.removeEventListener("dispose",p),e.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)e.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var q1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Y1(){if(Oi===null)Oi=new ss(q1,16,16,sr,Kn),Oi.name="DFG_LUT",Oi.minFilter=Zt,Oi.magFilter=Zt,Oi.wrapS=Yr,Oi.wrapT=Yr,Oi.generateMipmaps=!1,Oi.needsUpdate=!0;return Oi}class ta{constructor(e={}){let{canvas:t=ap(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=mi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let f=d,_=new Set([th,eh,Qc]),p=new Set([mi,Ss,ko,nr,$c,jc]),m=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,S=[],x=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,R=!1,I=null,U=null,P=null,L=null;this._outputColorSpace=Lt;let O=0,H=0,F=null,W=-1,k=null,Y=new ht,he=new ht,le=null,C=new Re(0),V=0,ne=t.width,ee=t.height,ue=1,ce=null,K=null,me=new ht(0,0,ne,ee),Ae=new ht(0,0,ne,ee),ot=!1,st=new $s,At=new gl,Et=!1,jt=!1,ai=new Ve,Dt=new z,Qt=new ht,Dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function li(){return F===null?ue:1}let G=n;function ci(A,B){return t.getContext(A,B)}let mt,Xt,ve,yt,ke,Xe,on,N,T,X,ae,re,fe,xe,Q,ie,ge,Ue,D,te,oe,de,Me;try{let A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${pf}`);if(t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),G===null){if(G=ci("webgl2",A),G===null)if(ci("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(A){throw t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Oe("WebGLRenderer: "+A.message),A}function we(){if(mt=new sv(G),mt.init(),oe=new k1(G,mt),Xt=new Yy(G,mt,e,oe),ve=new B1(G,mt),Xt.reversedDepthBuffer&&u)ve.buffers.depth.setReversed(!0);U=G.createFramebuffer(),P=G.createFramebuffer(),L=G.createFramebuffer(),yt=new av(G),ke=new w1,Xe=new z1(G,mt,ve,ke,Xt,oe,yt),on=new iv(E),N=new ox(G),de=new Xy(G,N),T=new rv(G,N,yt,de),X=new cv(G,T,N,de,yt),Ue=new lv(G,Xt,Xe),Q=new Zy(ke),ae=new b1(E,on,mt,Xt,de,Q),re=new W1(E,ke),fe=new A1,xe=new L1(mt),ge=new Wy(E,on,ve,X,g,a),ie=new O1(E,X,Xt),Me=new X1(G,yt,Xt,ve),D=new qy(G,mt,yt),te=new ov(G,mt,yt),yt.programs=ae.programs,E.capabilities=Xt,E.extensions=mt,E.properties=ke,E.renderLists=fe,E.shadowMap=ie,E.state=ve,E.info=yt}if(f!==mi)v=new uv(f,t.width,t.height,o,i,s);let Ee=new rm(E,G);this.xr=Ee,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=mt.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=mt.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(A){if(A===void 0||A===ue)return;ue=A,this.setSize(ne,ee,!1)},this.getSize=function(A){return A.set(ne,ee)},this.setSize=function(A,B,J=!0){if(Ee.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ne=A,ee=B,t.width=Math.floor(A*ue),t.height=Math.floor(B*ue),J===!0)t.style.width=A+"px",t.style.height=B+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(ne*ue,ee*ue).floor()},this.setDrawingBufferSize=function(A,B,J){if(ne=A,ee=B,ue=J,t.width=Math.floor(A*J),t.height=Math.floor(B*J),v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,A,B)},this.setEffects=function(A){if(f===mi){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(me)},this.setViewport=function(A,B,J,q){if(A.isVector4)me.set(A.x,A.y,A.z,A.w);else me.set(A,B,J,q);ve.viewport(Y.copy(me).multiplyScalar(li()).round())},this.getScissor=function(A){return A.copy(Ae)},this.setScissor=function(A,B,J,q){if(A.isVector4)Ae.set(A.x,A.y,A.z,A.w);else Ae.set(A,B,J,q);ve.scissor(he.copy(Ae).multiplyScalar(li()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(A){ve.setScissorTest(ot=A)},this.setOpaqueSort=function(A){ce=A},this.setTransparentSort=function(A){K=A},this.getClearColor=function(A){return A.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,J=!0){let q=0;if(A){let Z=!1;if(F!==null){let _e=F.texture.format;Z=_.has(_e)}if(Z){let _e=F.texture.type,Ce=p.has(_e),ye=ge.getClearColor(),Te=ge.getClearAlpha(),Fe=ye.r,Ge=ye.g,rt=ye.b;if(Ce)m[0]=Fe,m[1]=Ge,m[2]=rt,m[3]=Te,G.clearBufferuiv(G.COLOR,0,m);else y[0]=Fe,y[1]=Ge,y[2]=rt,y[3]=Te,G.clearBufferiv(G.COLOR,0,y)}else q|=G.COLOR_BUFFER_BIT}if(B)q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(q!==0)G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){if(t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),v!==null)v.dispose();ge.dispose(),fe.dispose(),xe.dispose(),Xe.dispose(),ke.dispose(),on.dispose(),X.dispose(),T.dispose(),de.dispose(),Me.dispose(),ae.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",fd),Ee.removeEventListener("sessionend",pd),Hs.stop()};function pe(A){A.preventDefault(),Uo("WebGLRenderer: Context Lost."),R=!0}function Ye(){Uo("WebGLRenderer: Context Restored."),R=!1;let A=yt.autoReset,B=ie.enabled,J=ie.autoUpdate,q=ie.needsUpdate,Z=ie.type;we(),yt.autoReset=A,ie.enabled=B,ie.autoUpdate=J,ie.needsUpdate=q,ie.type=Z}function Ne(A){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Se(A){let B=A.target;B.removeEventListener("dispose",Se),$e(B)}function $e(A){Ft(A),ke.remove(A)}function Ft(A){let B=ke.get(A).programs;if(B!==void 0){if(B.forEach(function(J){ae.releaseProgram(J)}),A.isShaderMaterial||A.isNodeMaterial)ae.releaseShaderCache(A)}}this.renderBufferDirect=function(A,B,J,q,Z,_e){if(B===null)B=Dn;let Ce=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ye=$0(A,B,J,q,Z);ve.setMaterial(q,Ce);let Te=J.index,Fe=1;if(q.wireframe===!0){if(Te=T.getWireframeAttribute(J),Te===void 0)return;Fe=2}let Ge=J.drawRange,rt=J.attributes.position,Le=Ge.start*Fe,it=(Ge.start+Ge.count)*Fe;if(_e!==null)Le=Math.max(Le,_e.start*Fe),it=Math.min(it,(_e.start+_e.count)*Fe);if(Te!==null)Le=Math.max(Le,0),it=Math.min(it,Te.count);else if(rt!==void 0&&rt!==null)Le=Math.max(Le,0),it=Math.min(it,rt.count);let Pt=it-Le;if(Pt<0||Pt===1/0)return;de.setup(Z,q,ye,J,Te);let vt,xt=D;if(Te!==null)vt=N.get(Te),xt=te,xt.setIndex(vt);if(Z.isMesh)if(q.wireframe===!0)ve.setLineWidth(q.wireframeLinewidth*li()),xt.setMode(G.LINES);else xt.setMode(G.TRIANGLES);else if(Z.isLine){let an=q.linewidth;if(an===void 0)an=1;if(ve.setLineWidth(an*li()),Z.isLineSegments)xt.setMode(G.LINES);else if(Z.isLineLoop)xt.setMode(G.LINE_LOOP);else xt.setMode(G.LINE_STRIP)}else if(Z.isPoints)xt.setMode(G.POINTS);else if(Z.isSprite)xt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(!mt.get("WEBGL_multi_draw")){let{_multiDrawStarts:an,_multiDrawCounts:Ie,_multiDrawCount:xn}=Z,ut=Te?N.get(Te).bytesPerElement:1,Vs=ke.get(q).currentProgram.getUniforms();for(let ln=0;ln<xn;ln++)Vs.setValue(G,"_gl_DrawID",ln),xt.render(an[ln]/ut,Ie[ln])}else xt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)xt.renderInstances(Le,Pt,Z.count);else if(J.isInstancedBufferGeometry){let an=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ie=Math.min(J.instanceCount,an);xt.renderInstances(Le,Pt,Ie)}else xt.render(Le,Pt)};function Wn(A,B,J,q){if(I!==null&&A.isNodeMaterial)I.setObject(q,A);if(Et===!0)Q.setState(A,J,!1);if(A.transparent===!0&&A.side===An&&A.forceSinglePass===!1)A.side=Yt,A.needsUpdate=!0,So(A,B,q),A.side=vs,A.needsUpdate=!0,So(A,B,q),A.side=An;else So(A,B,q)}this.compile=function(A,B,J=null){if(J===null)J=A;if(I!==null)I.renderStart(A,B,J);if(b=xe.get(J),b.init(B),x.push(b),J.traverseVisible(function(Z){if(Z.isLight&&Z.layers.test(B.layers)){if(b.pushLight(Z),Z.castShadow)b.pushShadow(Z)}}),A!==J)A.traverseVisible(function(Z){if(Z.isLight&&Z.layers.test(B.layers)){if(b.pushLight(Z),Z.castShadow)b.pushShadow(Z)}});if(b.setupLights(),I!==null)I.updateLights(b.state.lightsArray);if(jt=this.localClippingEnabled,Et=Q.init(this.clippingPlanes,jt),Et===!0)Q.setGlobalState(this.clippingPlanes,B);if(I!==null)ie.render(b.state.shadowsArray,J,B);let q=new Set;if(A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _e=Z.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){let ye=_e[Ce];Wn(ye,J,B,Z),q.add(ye)}else Wn(_e,J,B,Z),q.add(_e)}),b=x.pop(),I!==null)I.renderEnd();return q},this.compileAsync=function(A,B,J=null){let q=this.compile(A,B,J);return new Promise((Z)=>{function _e(){if(q.forEach(function(Ce){let Te=ke.get(Ce).currentProgram;if(Te===void 0||Te.isReady())q.delete(Ce)}),q.size===0){Z(A);return}setTimeout(_e,10)}if(mt.get("KHR_parallel_shader_compile")!==null)_e();else setTimeout(_e,10)})};let ac=null;function K0(A){if(ac)ac(A)}function fd(){Hs.stop()}function pd(){Hs.start()}let Hs=new Hp;if(Hs.setAnimationLoop(K0),typeof self<"u")Hs.setContext(self);this.setAnimationLoop=function(A){ac=A,Ee.setAnimationLoop(A),A===null?Hs.stop():Hs.start()},Ee.addEventListener("sessionstart",fd),Ee.addEventListener("sessionend",pd),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(I!==null)I.renderStart(A,B);let J=Ee.enabled===!0&&Ee.isPresenting===!0,q=v!==null&&(F===null||J)&&v.begin(E,F);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(Ee.enabled===!0&&Ee.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Ee.cameraAutoUpdate===!0)Ee.updateCamera(B);B=Ee.getCamera()}if(A.isScene===!0)A.onBeforeRender(E,A,B,F);if(b=xe.get(A,x.length),b.init(B),b.state.textureUnits=Xe.getTextureUnits(),x.push(b),ai.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera)At.setFromArrayCamera(B);else st.setFromProjectionMatrix(ai,kh,B.reversedDepth);if(jt=this.localClippingEnabled,Et=Q.init(this.clippingPlanes,jt),w=fe.get(A,S.length),w.init(),S.push(w),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){let Ce=E.xr.getDepthSensingMesh();if(Ce!==null)lc(Ce,B,-1/0,E.sortObjects)}if(lc(A,B,0,E.sortObjects),w.finish(),I!==null)I.updateLights(b.state.lightsArray);if(E.sortObjects===!0)w.sort(ce,K);if(gn=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,gn)ge.addToRenderList(w,A);if(this.info.autoReset===!0)this.info.reset();if(Et===!0)Q.beginShadows();let Z=b.state.shadowsArray;if(ie.render(Z,A,B),Et===!0)Q.endShadows();if((q&&v.hasRenderPass())===!1){let{opaque:Ce,transmissive:ye}=w;if(b.setupLights(),B.isArrayCamera){let Te=B.cameras;if(ye.length>0)for(let Fe=0,Ge=Te.length;Fe<Ge;Fe++){let rt=Te[Fe];gd(Ce,ye,A,rt)}if(gn)ge.render(A);for(let Fe=0,Ge=Te.length;Fe<Ge;Fe++){let rt=Te[Fe];md(w,A,rt,rt.viewport)}}else{if(ye.length>0)gd(Ce,ye,A,B);if(gn)ge.render(A);md(w,A,B)}}if(F!==null&&H===0)Xe.updateMultisampleRenderTarget(F),Xe.updateRenderTargetMipmap(F);if(q)v.end(E);if(A.isScene===!0)A.onAfterRender(E,A,B);if(de.resetDefaultState(),W=-1,k=null,x.pop(),x.length>0){if(b=x[x.length-1],Xe.setTextureUnits(b.state.textureUnits),Et===!0)Q.setGlobalState(E.clippingPlanes,b.state.camera)}else b=null;if(S.pop(),S.length>0)w=S[S.length-1];else w=null;if(I!==null)I.renderEnd()};function lc(A,B,J,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(B)}else if(A.isLight){if(b.pushLight(A),A.castShadow)b.pushShadow(A)}else if(A.isSprite){let Ce=B.isArrayCamera?At:st;if(!A.frustumCulled||A.intersectsFrustum(Ce)){if(q)Qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ai);let ye=X.update(A),Te=A.material;if(Te.visible)w.push(A,ye,Te,J,Qt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Ce=B.isArrayCamera?At:st;if(!A.frustumCulled||A.intersectsFrustum(Ce)){let ye=X.update(A),Te=A.material;if(q){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();Qt.copy(A.boundingSphere.center)}else{if(ye.boundingSphere===null)ye.computeBoundingSphere();Qt.copy(ye.boundingSphere.center)}Qt.applyMatrix4(A.matrixWorld).applyMatrix4(ai)}if(Array.isArray(Te)){let Fe=ye.groups;for(let Ge=0,rt=Fe.length;Ge<rt;Ge++){let Le=Fe[Ge],it=Te[Le.materialIndex];if(it&&it.visible)w.push(A,ye,it,J,Qt.z,Le,B)}}else if(Te.visible)w.push(A,ye,Te,J,Qt.z,null,B)}}}let _e=A.children;for(let Ce=0,ye=_e.length;Ce<ye;Ce++)lc(_e[Ce],B,J,q)}function md(A,B,J,q){let{opaque:Z,transmissive:_e,transparent:Ce}=A;if(b.setupLightsView(J),Et===!0)Q.setGlobalState(E.clippingPlanes,J);if(q)ve.viewport(Y.copy(q));if(Z.length>0)Ta(Z,B,J);if(_e.length>0)Ta(_e,B,J);if(Ce.length>0)Ta(Ce,B,J);ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function gd(A,B,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Le=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new En(1,1,{generateMipmaps:!0,type:Le?Kn:mi,minFilter:ts,samples:Math.max(4,Xt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let _e=b.state.transmissionRenderTarget[q.id],Ce=q.viewport||Y;_e.setSize(Ce.z*E.transmissionResolutionScale,Ce.w*E.transmissionResolutionScale);let ye=E.getRenderTarget(),Te=E.getActiveCubeFace(),Fe=E.getActiveMipmapLevel();if(E.setRenderTarget(_e),E.getClearColor(C),V=E.getClearAlpha(),V<1)E.setClearColor(16777215,0.5);if(E.clear(),gn)ge.render(J);let Ge=E.toneMapping;E.toneMapping=Li;let rt=q.viewport;if(q.viewport!==void 0)q.viewport=void 0;if(b.setupLightsView(q),Et===!0)Q.setGlobalState(E.clippingPlanes,q);if(Ta(A,J,q),Xe.updateMultisampleRenderTarget(_e),Xe.updateRenderTargetMipmap(_e),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let it=0,Pt=B.length;it<Pt;it++){let vt=B[it],{object:xt,geometry:an,material:Ie,group:xn}=vt;if(Ie.side===An&&xt.layers.test(q.layers)){let ut=Ie.side;Ie.side=Yt,Ie.needsUpdate=!0,xd(xt,J,q,an,Ie,xn),Ie.side=ut,Ie.needsUpdate=!0,Le=!0}}if(Le===!0)Xe.updateMultisampleRenderTarget(_e),Xe.updateRenderTargetMipmap(_e)}if(E.setRenderTarget(ye,Te,Fe),E.setClearColor(C,V),rt!==void 0)q.viewport=rt;E.toneMapping=Ge}function Ta(A,B,J){let q=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,_e=A.length;Z<_e;Z++){let Ce=A[Z],{object:ye,geometry:Te,group:Fe}=Ce,Ge=Ce.material;if(Ge.allowOverride===!0&&q!==null)Ge=q;if(ye.layers.test(J.layers))xd(ye,B,J,Te,Ge,Fe)}}function xd(A,B,J,q,Z,_e){if(I!==null&&Z.isNodeMaterial)I.setObject(A,Z);if(A.onBeforeRender(E,B,J,q,Z,_e),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(E,B,J,q,A,_e),Z.transparent===!0&&Z.side===An&&Z.forceSinglePass===!1)Z.side=Yt,Z.needsUpdate=!0,E.renderBufferDirect(J,B,q,Z,A,_e),Z.side=vs,Z.needsUpdate=!0,E.renderBufferDirect(J,B,q,Z,A,_e),Z.side=An;else E.renderBufferDirect(J,B,q,Z,A,_e);A.onAfterRender(E,B,J,q,Z,_e)}function _d(A){let B=0;for(let J of A)if(J.texture!==null)B++;return B}function So(A,B,J){if(B.isScene!==!0)B=Dn;let q=ke.get(A),Z=b.state.lights,_e=b.state.shadowsArray,Ce=Z.state.version,ye=ae.getParameters(A,Z.state,_e,B,J,b.state.lightProbeGridArray),Te=ae.getProgramCacheKey(ye),Fe=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let Ge=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(q.envMap=on.get(A.envMap||q.environment,Ge),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Fe===void 0)A.addEventListener("dispose",Se),Fe=new Map,q.programs=Fe,q.programVariants=new Map;let rt=Fe.get(Te);if(rt!==void 0){if(q.currentProgram===rt&&q.lightsStateVersion===Ce)return vd(A,ye),rt}else{if(ye.uniforms=ae.getUniforms(A),I!==null&&A.isNodeMaterial)I.build(A,J,ye);A.onBeforeCompile(ye,E),rt=ae.acquireProgram(ye,Te),Fe.set(Te,rt),q.uniforms=ye.uniforms}let Le=q.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)Le.clippingPlanes=Q.uniform;if(vd(A,ye),q.needsLights=Q0(A),q.lightsStateVersion=Ce,q.needsLights)Le.ambientLightColor.value=Z.state.ambient,Le.sunLights.value=Z.state.sun,Le.sunLightShadows.value=Z.state.sunShadow,Le.directionalLights.value=Z.state.directional,Le.directionalLightShadows.value=Z.state.directionalShadow,Le.spotLights.value=Z.state.spot,Le.spotLightShadows.value=Z.state.spotShadow,Le.rectAreaLights.value=Z.state.rectArea,Le.ltc_1.value=Z.state.rectAreaLTC1,Le.ltc_2.value=Z.state.rectAreaLTC2,Le.pointLights.value=Z.state.point,Le.pointLightShadows.value=Z.state.pointShadow,Le.hemisphereLights.value=Z.state.hemi,Le.sunShadowMatrix.value=Z.state.sunShadowMatrix,Le.sunShadowCascade.value=Z.state.sunShadowCascade,Le.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Le.spotLightMatrix.value=Z.state.spotLightMatrix,Le.spotLightMap.value=Z.state.spotLightMap,Le.pointShadowMatrix.value=Z.state.pointShadowMatrix;return q.numLightProbeGrids=_d(b.state.lightProbeGridArray),q.currentProgram=rt,q.uniformsList=null,rt}function J0(A,B,J,q,Z){let _e=ke.get(A),Ce=_e.currentProgram.id+","+q+","+Z,ye=_e.programVariants.get(Ce);if(ye===void 0)ye=So(A,B,J),_e.programVariants.set(Ce,ye);else _e.currentProgram=ye,_e.uniformsList=null,_e.outputColorSpace=q,_e.toneMapping=Z;return ye}function yd(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=ea.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function vd(A,B){let J=ke.get(A);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function $0(A,B,J,q,Z){if(B.isScene!==!0)B=Dn;Xe.resetTextureUnits();let _e=B.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,ye=F===null?E.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:je.workingColorSpace,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Fe=on.get(q.envMap||Ce,Te),Ge=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,rt=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Le=!!J.morphAttributes.position,it=!!J.morphAttributes.normal,Pt=!!J.morphAttributes.color,vt=Li;if(q.toneMapped){if(F===null||F.isXRRenderTarget===!0)vt=E.toneMapping}let xt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,an=xt!==void 0?xt.length:0,Ie=ke.get(q),xn=b.state.lights;if(Et===!0){if(jt===!0||A!==k){let St=A===k&&q.id===W;Q.setState(q,A,St)}}let ut=!1,Vs=!1;if(q.version===Ie.__version){if(Ie.needsLights&&Ie.lightsStateVersion!==xn.state.version)ut=!0;else if(Z.isBatchedMesh&&Ie.batching===!1)ut=!0;else if(!Z.isBatchedMesh&&Ie.batching===!0)ut=!0;else if(Z.isBatchedMesh&&Ie.batchingColor===!0&&Z._colorsTexture===null)ut=!0;else if(Z.isBatchedMesh&&Ie.batchingColor===!1&&Z._colorsTexture!==null)ut=!0;else if(Z.isInstancedMesh&&Ie.instancing===!1)ut=!0;else if(!Z.isInstancedMesh&&Ie.instancing===!0)ut=!0;else if(Z.isSkinnedMesh&&Ie.skinning===!1)ut=!0;else if(!Z.isSkinnedMesh&&Ie.skinning===!0)ut=!0;else if(Z.isInstancedMesh&&Ie.instancingColor===!0&&Z.instanceColor===null)ut=!0;else if(Z.isInstancedMesh&&Ie.instancingColor===!1&&Z.instanceColor!==null)ut=!0;else if(Z.isInstancedMesh&&Ie.instancingMorph===!0&&Z.morphTexture===null)ut=!0;else if(Z.isInstancedMesh&&Ie.instancingMorph===!1&&Z.morphTexture!==null)ut=!0;else if(Ie.envMap!==Fe)ut=!0;else if(q.fog===!0&&Ie.fog!==_e)ut=!0;else if(Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Q.numPlanes||Ie.numIntersection!==Q.numIntersection))ut=!0;else if(Ie.vertexAlphas!==Ge)ut=!0;else if(Ie.vertexTangents!==rt)ut=!0;else if(Ie.morphTargets!==Le)ut=!0;else if(Ie.morphNormals!==it)ut=!0;else if(Ie.morphColors!==Pt)ut=!0;else if(Ie.morphTargetsCount!==an)ut=!0;else if(Ie.numLightProbeGrids!==_d(b.state.lightProbeGridArray))ut=!0;else if(Ie.outputColorSpace!==ye||Ie.toneMapping!==vt)Vs=!0}else ut=!0,Ie.__version=q.version;let ln=Ie.currentProgram;if(ut===!0||Vs===!0){if(ln=Vs===!0?J0(q,B,Z,ye,vt):So(q,B,Z),I&&q.isNodeMaterial)I.onUpdateProgram(q,ln,Ie)}let Aa=!1,fs=!1,Ws=!1,ct=ln.getUniforms(),qt=Ie.uniforms;if(ve.useProgram(ln.program))Aa=!0,fs=!0,Ws=!0;if(q.id!==W)W=q.id,fs=!0;if(Aa||k!==A){if(ve.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();ct.setValue(G,"projectionMatrix",A.projectionMatrix),ct.setValue(G,"viewMatrix",A.matrixWorldInverse);let zt=ct.map.cameraPosition;if(zt!==void 0)zt.setValue(G,Dt.setFromMatrixPosition(A.matrixWorld));if(Xt.logarithmicDepthBuffer)ct.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)ct.setValue(G,"isOrthographic",A.isOrthographicCamera===!0);if(k!==A)k=A,fs=!0,Ws=!0}if(Ie.needsLights){if(xn.state.sunShadowMap.length>0)ct.setValue(G,"sunShadowMap",xn.state.sunShadowMap,Xe);if(xn.state.directionalShadowMap.length>0)ct.setValue(G,"directionalShadowMap",xn.state.directionalShadowMap,Xe);if(xn.state.spotShadowMap.length>0)ct.setValue(G,"spotShadowMap",xn.state.spotShadowMap,Xe);if(xn.state.pointShadowMap.length>0)ct.setValue(G,"pointShadowMap",xn.state.pointShadowMap,Xe)}if(Z.isSkinnedMesh){ct.setOptional(G,Z,"bindMatrix"),ct.setOptional(G,Z,"bindMatrixInverse");let St=Z.skeleton;if(St){if(St.boneTexture===null)St.computeBoneTexture();ct.setValue(G,"boneTexture",St.boneTexture,Xe)}}if(Z.isBatchedMesh){if(ct.setOptional(G,Z,"batchingTexture"),ct.setValue(G,"batchingTexture",Z._matricesTexture,Xe),ct.setOptional(G,Z,"batchingIdTexture"),ct.setValue(G,"batchingIdTexture",Z._indirectTexture,Xe),ct.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null)ct.setValue(G,"batchingColorTexture",Z._colorsTexture,Xe)}let hi=J.morphAttributes;if(hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)Ue.update(Z,J,ln);if(fs||Ie.receiveShadow!==Z.receiveShadow)Ie.receiveShadow=Z.receiveShadow,ct.setValue(G,"receiveShadow",Z.receiveShadow);if((q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null)qt.envMapIntensity.value=B.environmentIntensity;if(qt.dfgLUT!==void 0)qt.dfgLUT.value=Y1();if(fs){if(ct.setValue(G,"toneMappingExposure",E.toneMappingExposure),Ie.needsLights)j0(qt,Ws);if(_e&&q.fog===!0)re.refreshFogUniforms(qt,_e);if(re.refreshMaterialUniforms(qt,q,ue,ee,b.state.transmissionRenderTarget[A.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let St=M,zt=0;for(let Ei of b.state.lightProbeGridArray){if(Ei.texture===null)continue;St.textures[zt]=Ei.texture,St.min[zt]=Ei.boundingBox.min,St.max[zt]=Ei.boundingBox.max,St.resolution[zt]=Ei.resolution,St.intensity[zt]=Ei.intensity,zt++}for(let Ei in St)St[Ei].length=zt;qt.probesSH.value=St.textures,qt.probesMin.value=St.min,qt.probesMax.value=St.max,qt.probesResolution.value=St.resolution,qt.probesIntensity.value=St.intensity}ea.upload(G,yd(Ie),qt,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0)ea.upload(G,yd(Ie),qt,Xe),q.uniformsNeedUpdate=!1;if(q.isSpriteMaterial)ct.setValue(G,"center",Z.center);if(ct.setValue(G,"modelViewMatrix",Z.modelViewMatrix),ct.setValue(G,"normalMatrix",Z.normalMatrix),ct.setValue(G,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let St=q.uniformsGroups;for(let zt=0,Ei=St.length;zt<Ei;zt++){let Sd=St[zt];Me.update(Sd,ln),Me.bind(Sd,ln)}}return ln}function j0(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Q0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,B,J){let q=ke.get(A);if(q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1)q.__useRenderToTexture=!1;ke.get(A.texture).__webglTexture=B,ke.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let J=ke.get(A);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,J=0){F=A,O=B,H=J;let q=null,Z=!1,_e=!1;if(A){let ye=ke.get(A);if(ye.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(G.FRAMEBUFFER,ye.__webglFramebuffer),Y.copy(A.viewport),he.copy(A.scissor),le=A.scissorTest,ve.viewport(Y),ve.scissor(he),ve.setScissorTest(le),W=-1;return}else if(ye.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(ye.__hasExternalTextures)Xe.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ge=A.depthTexture;if(ye.__boundDepthTexture!==Ge){if(Ge!==null&&ke.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}let Te=A.texture;if(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)_e=!0;let Fe=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Fe[B]))q=Fe[B][J];else q=Fe[B];Z=!0}else if(A.samples>0&&Xe.useMultisampledRTT(A)===!1)q=ke.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Fe))q=Fe[J];else q=Fe;Y.copy(A.viewport),he.copy(A.scissor),le=A.scissorTest}else Y.copy(me).multiplyScalar(ue).round(),he.copy(Ae).multiplyScalar(ue).round(),le=ot;if(J!==0)q=U;if(ve.bindFramebuffer(G.FRAMEBUFFER,q))ve.drawBuffers(A,q);if(ve.viewport(Y),ve.scissor(he),ve.setScissorTest(le),Z){let ye=ke.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,ye.__webglTexture,J)}else if(_e){let ye=B;for(let Te=0;Te<A.textures.length;Te++){let Fe=ke.get(A.textures[Te]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Te,Fe.__webglTexture,J,ye)}}else if(A!==null&&J!==0){let ye=ke.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ye.__webglTexture,J)}W=-1};function Md(A){let B=ke.get(A);if(B.__readFormat!==A.format||B.__readType!==A.type)B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Xt.textureFormatReadable(A.format),B.__typeReadable=Xt.textureTypeReadable(A.type);return B}if(this.readRenderTargetPixels=function(A,B,J,q,Z,_e,Ce,ye=0){if(!(A&&A.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0)Te=Te[Ce];if(Array.isArray(Te))Te=Te[0];if(Te){let Fe=ve.getBoundFramebuffer(G.READ_FRAMEBUFFER);ve.bindFramebuffer(G.READ_FRAMEBUFFER,Te);try{let Ge=A.textures[ye],rt=Ge.format,Le=Ge.type;if(A.textures.length>1)G.readBuffer(G.COLOR_ATTACHMENT0+ye);let it=Md(Ge);if(it.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=A.width-q&&(J>=0&&J<=A.height-Z))G.readPixels(B,J,q,Z,oe.convert(rt),oe.convert(Le),_e)}finally{ve.bindFramebuffer(G.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,B,J,q,Z,_e,Ce,ye=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0)Te=Te[Ce];if(Array.isArray(Te))Te=Te[0];if(Te)if(B>=0&&B<=A.width-q&&(J>=0&&J<=A.height-Z)){let Fe=ve.getBoundFramebuffer(G.READ_FRAMEBUFFER);ve.bindFramebuffer(G.READ_FRAMEBUFFER,Te);let Ge=A.textures[ye],rt=Ge.format,Le=Ge.type;if(A.textures.length>1)G.readBuffer(G.COLOR_ATTACHMENT0+ye);let it=Md(Ge);if(it.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Pt),G.bufferData(G.PIXEL_PACK_BUFFER,_e.byteLength,G.STREAM_READ),G.readPixels(B,J,q,Z,oe.convert(rt),oe.convert(Le),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(G.READ_FRAMEBUFFER,Fe);let vt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await cp(G,vt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Pt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,_e),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Pt),G.deleteSync(vt),_e}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,J=0){let q=Math.pow(2,-J),Z=Math.floor(A.image.width*q),_e=Math.floor(A.image.height*q),Ce=B!==null?B.x:0,ye=B!==null?B.y:0;Xe.setTexture2D(A,0),ve.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Ce,ye,Z,_e),ve.unbindTexture()},this.copyTextureToTexture=function(A,B,J=null,q=null,Z=0,_e=0){let Ce,ye,Te,Fe,Ge,rt,Le,it,Pt,vt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(J!==null)Ce=J.max.x-J.min.x,ye=J.max.y-J.min.y,Te=J.isBox3?J.max.z-J.min.z:1,Fe=J.min.x,Ge=J.min.y,rt=J.isBox3?J.min.z:0;else{let ct=Math.pow(2,-Z);if(Ce=Math.floor(A.width*ct),ye=Math.floor(A.height*ct),A.isDataArrayTexture)Te=vt.depth;else if(A.isData3DTexture)Te=Math.floor(vt.depth*ct);else Te=1;Fe=0,Ge=0,rt=0}if(q!==null)Le=q.x,it=q.y,Pt=q.z;else Le=0,it=0,Pt=0;let xt=oe.convert(B.format),an=oe.convert(B.type),Ie;if(B.isData3DTexture)Xe.setTexture3D(B,0),Ie=G.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)Xe.setTexture2DArray(B,0),Ie=G.TEXTURE_2D_ARRAY;else Xe.setTexture2D(B,0),Ie=G.TEXTURE_2D;ve.activeTexture(G.TEXTURE0),ve.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);let xn=ve.getParameter(G.UNPACK_ROW_LENGTH),ut=ve.getParameter(G.UNPACK_IMAGE_HEIGHT),Vs=ve.getParameter(G.UNPACK_SKIP_PIXELS),ln=ve.getParameter(G.UNPACK_SKIP_ROWS),Aa=ve.getParameter(G.UNPACK_SKIP_IMAGES);ve.pixelStorei(G.UNPACK_ROW_LENGTH,vt.width),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,vt.height),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,Fe),ve.pixelStorei(G.UNPACK_SKIP_ROWS,Ge),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,rt);let fs=A.isDataArrayTexture||A.isData3DTexture,Ws=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let ct=ke.get(A),qt=ke.get(B),hi=ke.get(ct.__renderTarget),St=ke.get(qt.__renderTarget);ve.bindFramebuffer(G.READ_FRAMEBUFFER,hi.__webglFramebuffer),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let zt=0;zt<Te;zt++){if(fs)G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,Z,rt+zt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ke.get(B).__webglTexture,_e,Pt+zt);G.blitFramebuffer(Fe,Ge,Fe+Ce,Ge+ye,Le,it,Le+Ce,it+ye,G.DEPTH_BUFFER_BIT,G.NEAREST)}ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||ke.has(A)){let ct=ke.get(A),qt=ke.get(B);ve.bindFramebuffer(G.READ_FRAMEBUFFER,P),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,L);for(let hi=0;hi<Te;hi++){if(fs)G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ct.__webglTexture,Z,rt+hi);else G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ct.__webglTexture,Z);if(Ws)G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.__webglTexture,_e,Pt+hi);else G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,qt.__webglTexture,_e);if(Z!==0)G.blitFramebuffer(Fe,Ge,Fe+Ce,Ge+ye,Le,it,Le+Ce,it+ye,G.COLOR_BUFFER_BIT,G.NEAREST);else if(Ws)G.copyTexSubImage3D(Ie,_e,Le,it,Pt+hi,Fe,Ge,Ce,ye);else G.copyTexSubImage2D(Ie,_e,Le,it,Fe,Ge,Ce,ye)}ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Ws)if(A.isDataTexture||A.isData3DTexture)G.texSubImage3D(Ie,_e,Le,it,Pt,Ce,ye,Te,xt,an,vt.data);else if(B.isCompressedArrayTexture)G.compressedTexSubImage3D(Ie,_e,Le,it,Pt,vt.width,vt.height,Te,xt,vt.data);else G.texSubImage3D(Ie,_e,Le,it,Pt,Ce,ye,Te,xt,an,vt);else if(A.isDataTexture)G.texSubImage2D(G.TEXTURE_2D,_e,Le,it,Ce,ye,xt,an,vt.data);else if(A.isCompressedTexture)G.compressedTexSubImage2D(G.TEXTURE_2D,_e,Le,it,vt.width,vt.height,xt,vt.data);else G.texSubImage2D(G.TEXTURE_2D,_e,Le,it,Ce,ye,xt,an,vt);if(ve.pixelStorei(G.UNPACK_ROW_LENGTH,xn),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ut),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,Vs),ve.pixelStorei(G.UNPACK_SKIP_ROWS,ln),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,Aa),_e===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0)G.generateMipmap(Ie);ve.unbindTexture()},this.initRenderTarget=function(A){if(ke.get(A).__webglFramebuffer===void 0)Xe.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Xe.setTextureCube(A,0);else if(A.isData3DTexture)Xe.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Xe.setTexture2DArray(A,0);else Xe.setTexture2D(A,0);ve.unbindTexture()},this.resetState=function(){O=0,H=0,F=null,ve.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}var ro=[4,8,12],na=["MRAD","Duplex","Chevron"],am=(e,t)=>Math.atan(Math.tan(e*Math.PI/360)/t)*360/Math.PI;class du{constructor(){this.outer=new Tt,this.project=new Ls(-1,1,1,-1,0,1),this.output=new Jn,this.texture=new En(1,1,{depthBuffer:!0});let e=new nn({uniforms:{feed:{value:this.texture.texture},size:{value:new Be}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D feed;uniform vec2 size;varying vec2 v;
 void main(){
 vec2 d=(v-.5)*size;
 float r=length(d);if(r>1.)discard;
 vec2 q=v+(v-.5)*.008*smoothstep(.86,1.,r);
 vec3 f=texture2D(feed,q).rgb;
 gl_FragColor=vec4(f,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});this.output.add(new et(new tn(2,2),e)),this.size=e.uniforms.size.value}draw(e,t,n,i){let{width:s,height:r}=e.domElement,o=Math.min(1,1536/s);this.texture.setSize(Math.ceil(s*o),Math.ceil(r*o)),this.outer.copy(n),this.outer.fov=i,this.outer.updateProjectionMatrix(),e.render(t,this.outer),e.setRenderTarget(this.texture),e.clear(),e.render(t,n),e.setRenderTarget(null),this.size.set(s,r).multiplyScalar(2/(Math.min(s,r)*0.914)),e.render(this.output,this.project)}}class Fl{constructor(e){this.max=[1140,1728,2200,2560][e]||1728,this.cap=this.max,this.mean=16.7,this.cool=24,this.good=0,this.bad=0}frame(e,t){if(e<=0||e>0.3)return!1;if(this.mean+=(e*1000-this.mean)*0.085,this.cool-- >0)return!1;this.bad=this.mean>22?this.bad+1:0,this.good=this.mean<17.8?this.good+1:0;let n=this.cap;if(this.bad>=12)this.cap=Math.max(760,Math.floor(Math.min(this.cap,t)*0.83));else if(this.good>=175)this.cap=Math.min(this.max,Math.ceil(this.cap*1.08));if(n===this.cap)return!1;return this.bad=this.good=0,this.cool=60,!0}}var so;function lm(){if(so)return so;let e=new Uint16Array(32768);for(let t=0;t<64;t++)for(let n=0;n<128;n++){let i=(t-32)/32,s=n/128,r=12*Math.exp(-((s-0.61)**2+(i-0.27)**2)*196),o=i>0.07?0.61+0.18*i:i<-0.075?0.26:0.041,a=[o*0.88+r,o+0.74*r,o*1.21+0.49*r,1];e.set(a.map((l)=>Rl.toHalfFloat(l)),(t*128+n)*4)}return so=new ss(e,128,64,xi,Kn),so.mapping=tr,so.needsUpdate=!0,so}var Z1=new Float64Array(1),Zw=new Int32Array(Z1.buffer);function fu(e,t){if(t===Nh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Kr||t===Go){let n=e.getIndex();if(n===null){let r=[],o=e.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);e.setIndex(r),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=n.count-2,s=[];if(t===Kr)for(let r=1;r<=i;r++)s.push(n.getX(0)),s.push(n.getX(r)),s.push(n.getX(r+1));else for(let r=0;r<i;r++)if(r%2===0)s.push(n.getX(r)),s.push(n.getX(r+1)),s.push(n.getX(r+2));else s.push(n.getX(r+2)),s.push(n.getX(r+1)),s.push(n.getX(r));if(s.length/3!==i)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return e.setIndex(s),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function Ol(e){let t=new Map,n=new Map,i=e.clone();return cm(e,i,function(s,r){t.set(r,s),n.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return n.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function cm(e,t,n){n(e,t);for(let i=0;i<e.children.length;i++)cm(e.children[i],t.children[i],n)}class vu extends ls{constructor(e){super(e);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new xm(t)}),this.register(function(t){return new _m(t)}),this.register(function(t){return new ym(t)}),this.register(function(t){return new Rm(t)}),this.register(function(t){return new Cm(t)}),this.register(function(t){return new Im(t)}),this.register(function(t){return new Mm(t)}),this.register(function(t){return new Sm(t)}),this.register(function(t){return new bm(t)}),this.register(function(t){return new wm(t)}),this.register(function(t){return new gm(t)}),this.register(function(t){return new Tm(t)}),this.register(function(t){return new vm(t)}),this.register(function(t){return new Em(t)}),this.register(function(t){return new Am(t)}),this.register(function(t){return new pm(t)}),this.register(function(t){return new xu(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new xu(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Pm(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=Ns.extractUrlBase(e);r=Ns.resolveURL(l,this.path)}else r=Ns.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){if(i)i(l);else console.error(l);s.manager.itemError(e),s.manager.itemEnd(e)},a=new Ko(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{s.parse(l,r,function(c){t(c),s.manager.itemEnd(e)},o)}catch(c){o(c)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,t,n,i){let s,r={},o={},a=new TextDecoder;if(typeof e==="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Lm){try{r[tt.KHR_BINARY_GLTF]=new Nm(e)}catch(h){if(i)i(h);return}s=JSON.parse(r[tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(a.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){if(i)i(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Bm(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let h=this.pluginCallbacks[c](l);if(!h.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");o[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){let h=s.extensionsUsed[c],u=s.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:r[h]=new mm;break;case tt.KHR_DRACO_MESH_COMPRESSION:r[h]=new Dm(s,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:r[h]=new Um;break;case tt.KHR_MESH_QUANTIZATION:r[h]=new Fm;break;default:if(u.indexOf(h)>=0&&o[h]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function K1(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Rt(e,t,n){let i=e.json.materials[t];if(i.extensions&&i.extensions[n])return i.extensions[n];return null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class pm{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];if(s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,a=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,c=new Re(16777215);if(a.color!==void 0)c.setRGB(a.color[0],a.color[1],a.color[2],On);let h=a.range!==void 0?a.range:0;switch(a.type){case"directional":l=new Cn(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ps(c),l.distance=h;break;case"spot":l=new Al(c),l.distance=h,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,l.angle=a.spot.outerConeAngle,l.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}if(l.position.set(0,0,0),zi(l,a),a.intensity!==void 0)l.intensity=a.intensity;return l.name=t.createUniqueName(a.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e!=="light")return;return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;if(o===void 0)return null;return this._loadLight(o).then(function(a){return n._getNodeRef(t.cache,o,a)})}}class mm{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return ft}extendParams(e,t,n){let i=[];e.color=new Re(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],On),e.opacity=r[3]}if(s.baseColorTexture!==void 0)i.push(n.assignTexture(e,"map",s.baseColorTexture,Lt))}return Promise.all(i)}}class gm{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(n.emissiveStrength!==void 0)t.emissiveIntensity=n.emissiveStrength;return Promise.resolve()}}class xm{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0)t.clearcoat=n.clearcoatFactor;if(n.clearcoatTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture));if(n.clearcoatRoughnessFactor!==void 0)t.clearcoatRoughness=n.clearcoatRoughnessFactor;if(n.clearcoatRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture));if(n.clearcoatNormalTexture!==void 0){if(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(s,s)}}return Promise.all(i)}}class _m{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture));return Promise.all(i)}}class ym{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();return t.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class vm{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.iridescenceFactor!==void 0)t.iridescence=n.iridescenceFactor;if(n.iridescenceTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture));if(n.iridescenceIor!==void 0)t.iridescenceIOR=n.iridescenceIor;if(n.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum;if(n.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum;if(n.iridescenceThicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture));return Promise.all(i)}}class Mm{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],On)}if(n.sheenRoughnessFactor!==void 0)t.sheenRoughness=n.sheenRoughnessFactor;if(n.sheenColorTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Lt));if(n.sheenRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture));return Promise.all(i)}}class Sm{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.transmissionFactor!==void 0)t.transmission=n.transmissionFactor;if(n.transmissionTexture!==void 0)i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture));return Promise.all(i)}}class bm{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture));t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(s[0],s[1],s[2],On),Promise.all(i)}}class wm{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0)t.ior=1000;return Promise.resolve()}}class Tm{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0)i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];if(t.specularColor=new Re().setRGB(s[0],s[1],s[2],On),n.specularColorTexture!==void 0)i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Lt));return Promise.all(i)}}class Am{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0)i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture));return Promise.all(i)}}class Em{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Rt(this.parser,e,this.name)!==null?Rn:null}extendMaterialParams(e,t){let n=Rt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.anisotropyStrength!==void 0)t.anisotropy=n.anisotropyStrength;if(n.anisotropyRotation!==void 0)t.anisotropyRotation=n.anisotropyRotation;if(n.anisotropyTexture!==void 0)i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture));return Promise.all(i)}}class Rm{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return t.loadTextureImage(e,s.source,r)}}class Cm{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=i.images[r.source],a=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);if(l!==null)a=l}return n.loadTextureImage(e,r.source,a)}}class Im{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],o=i.images[r.source],a=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);if(l!==null)a=l}return n.loadTextureImage(e,r.source,a)}}class xu{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported)if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return s.then(function(o){let a=i.byteOffset||0,l=i.byteLength||0,c=i.count,h=i.byteStride,u=new Uint8Array(o,a,l);if(r.decodeGltfBufferAsync)return r.decodeGltfBufferAsync(c,h,u,i.mode,i.filter).then(function(d){return d.buffer});else return r.ready.then(function(){let d=new ArrayBuffer(c*h);return r.decodeGltfBuffer(new Uint8Array(d),c,h,u,i.mode,i.filter),d})})}else return null}}class Pm{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Qn.TRIANGLES&&l.mode!==Qn.TRIANGLE_STRIP&&l.mode!==Qn.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=n.extensions[this.name].attributes,o=[],a={};for(let l in r)o.push(this.parser.getDependency("accessor",r[l]).then((c)=>(a[l]=c,a[l])));if(o.length<1)return null;return o.push(this.parser.createNodeMesh(e)),Promise.all(o).then((l)=>{let c=l.pop(),h=c.isGroup?c.children:[c],u=l[0].count,d=[];for(let g of h){let f=new Ve,_=new z,p=new fn,m=new z(1,1,1),y=new vn(g.geometry,g.material,u);for(let w=0;w<u;w++){if(a.TRANSLATION)_.fromBufferAttribute(a.TRANSLATION,w);if(a.ROTATION)p.fromBufferAttribute(a.ROTATION,w);if(a.SCALE)m.fromBufferAttribute(a.SCALE,w);y.setMatrixAt(w,f.compose(_,p,m))}let M=null;for(let w in a)if(w==="_COLOR_0"){let b=a[w];y.instanceColor=new ys(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(M===null){let S=y.geometry;M=new pt,M.name=S.name;for(let x in S.attributes)M.setAttribute(x,S.attributes[x]);for(let x in S.morphAttributes)M.morphAttributes[x]=S.morphAttributes[x];if(S.index!==null)M.setIndex(S.index);M.morphTargetsRelative=S.morphTargetsRelative;for(let x of S.groups)M.addGroup(x.start,x.count,x.materialIndex);if(S.boundingBox!==null)M.boundingBox=S.boundingBox.clone();if(S.boundingSphere!==null)M.boundingSphere=S.boundingSphere.clone();M.drawRange.start=S.drawRange.start,M.drawRange.count=S.drawRange.count,M.userData=Object.assign({},S.userData),y.geometry=M}let b=a[w];M.setAttribute(w,new ys(b.array,b.itemSize,b.normalized))}Mt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}if(c.isGroup)return c.clear(),c.add(...d),c;return d[0]})}}var Lm="glTF",ia=12,hm={JSON:1313821514,BIN:5130562};class Nm{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ia),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Lm)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ia,s=new DataView(e,ia),r=0;while(r<i){let o=s.getUint32(r,!0);r+=4;let a=s.getUint32(r,!0);if(r+=4,a===hm.JSON){let l=new Uint8Array(e,ia+r,o);this.content=n.decode(l)}else if(a===hm.BIN){let l=ia+r;this.body=e.slice(l,l+o)}r+=o}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class Dm{constructor(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,o={},a={},l={};for(let c in r){let h=_u[c]||c.toLowerCase();o[h]=r[c]}for(let c in e.attributes){let h=_u[c]||c.toLowerCase();if(r[c]!==void 0){let u=n.accessors[e.attributes[c]],d=oo[u.componentType];l[h]=d.name,a[h]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(c){return new Promise(function(h,u){i.decodeDracoFile(c,function(d){for(let g in d.attributes){let f=d.attributes[g],_=a[g];if(_!==void 0)f.normalized=_}h(d)},o,l,On,u)})})}}class Um{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0)e.channel=t.texCoord;if(t.offset!==void 0)e.offset.fromArray(t.offset);if(t.rotation!==void 0)e.rotation=t.rotation;if(t.scale!==void 0)e.repeat.fromArray(t.scale);if(t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class Fm{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class Mu extends as{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=o*2,l=o*3,c=i-t,h=(n-t)/c,u=h*h,d=u*h,g=e*l,f=g-l,_=-2*d+3*u,p=d-u,m=1-_,y=p-u+h;for(let M=0;M!==o;M++){let w=r[f+M+o],b=r[f+M+a]*c,S=r[g+M+o],x=r[g+M]*c;s[M]=m*w+y*b+_*S+p*x}return s}}var J1=new fn;class Om extends Mu{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return J1.fromArray(s).normalize().toArray(s),s}}var Qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},um={9728:dn,9729:Zt,9984:Zr,9985:rl,9986:zo,9987:ts},dm={33071:Yr,33648:Ni,10497:Zn},pu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_u={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$1={CUBICSPLINE:void 0,LINEAR:dl,STEP:Lh},mu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function j1(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vs});return e.DefaultMaterial}function fr(e,t,n){for(let i in n.extensions)if(e[i]===void 0)t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i]}function zi(e,t){if(t.extras!==void 0)if(typeof t.extras==="object")Object.assign(e.userData,t.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras)}function Q1(e,t,n){let i=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0)i=!0;if(u.NORMAL!==void 0)s=!0;if(u.COLOR_0!==void 0)r=!0;if(i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(e);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(i){let d=u.POSITION!==void 0?n.getDependency("accessor",u.POSITION):e.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?n.getDependency("accessor",u.NORMAL):e.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?n.getDependency("accessor",u.COLOR_0):e.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];if(i)e.morphAttributes.position=h;if(s)e.morphAttributes.normal=u;if(r)e.morphAttributes.color=d;return e.morphTargetsRelative=!0,e})}function eM(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tM(e){let t,n=e.extensions&&e.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(n)t="draco:"+n.bufferView+":"+n.indices+":"+gu(n.attributes);else t=e.indices+":"+gu(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let i=0,s=e.targets.length;i<s;i++)t+=":"+gu(e.targets[i]);return t}function gu(e){let t="",n=Object.keys(e).sort();for(let i=0,s=n.length;i<s;i++)t+=n[i]+":"+e[n[i]]+";";return t}function yu(e){switch(e){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nM(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var iM=new Ve;class Bm{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let a=o.match(/Version\/(\d+)/);i=n&&a?parseInt(a[1],10):-1,s=o.indexOf("Firefox")>-1,r=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||n&&i<17||s&&r<98)this.textureLoader=new vi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new El(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ko(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let o={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return fr(s,o,i),zi(o,i),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(o)})).then(function(){for(let a of o.scenes)a.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let o=0,a=r.length;o<a;o++)e[r[o]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];if(r.mesh!==void 0){if(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0)n[r.mesh].isSkinnedMesh=!0}if(r.camera!==void 0)this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){if(t===void 0)return;if(e.refs[t]===void 0)e.refs[t]=e.uses[t]=0;e.refs[t]++}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,o)=>{let a=this.associations.get(r);if(a!=null)this.associations.set(o,a);for(let[l,c]of r.children.entries())s(c,o.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(Ns.resolveURL(t.uri,i.path),s,void 0,function(){r(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=pu[i.type],o=oo[i.componentType],a=i.normalized===!0,l=new o(i.count*r);return Promise.resolve(new un(l,r,a))}let s=[];if(i.bufferView!==void 0)s.push(this.getDependency("bufferView",i.bufferView));else s.push(null);if(i.sparse!==void 0)s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView));return Promise.all(s).then(function(r){let o=r[0],a=pu[i.type],l=oo[i.componentType],c=l.BYTES_PER_ELEMENT,h=c*a,u=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,f,_;if(d&&d!==h){let p=Math.floor(u/d),m="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(m);if(!y)f=new l(o,p*d,i.count*d/c),y=new qo(f,d/c),t.cache.add(m,y);_=new Jr(y,a,u%d/c,g)}else{if(o===null)f=new l(i.count*a);else f=new l(o,u,i.count*a);_=new un(f,a,g)}if(i.sparse!==void 0){let p=pu.SCALAR,m=oo[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,w=new m(r[1],y,i.sparse.count*p),b=new l(r[2],M,i.sparse.count*a);if(o!==null)_=new un(_.array.slice(),_.itemSize,_.normalized);_.normalized=!1;for(let S=0,x=w.length;S<x;S++){let v=w[S];if(_.setX(v,b[S*a]),a>=2)_.setY(v,b[S*a+1]);if(a>=3)_.setZ(v,b[S*a+2]);if(a>=4)_.setW(v,b[S*a+3]);if(a>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}_.normalized=g}return _})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],o=this.textureLoader;if(r.uri){let a=n.manager.getHandler(r.uri);if(a!==null)o=a}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],o=s.images[t],a=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[a])return this.textureCache[a];let l=this.loadImageSource(t,n).then(function(c){if(c.flipY=!1,c.name=r.name||o.name||"",c.name===""&&typeof o.uri==="string"&&o.uri.startsWith("data:image/")===!1)c.name=o.uri;let u=(s.samplers||{})[r.sampler]||{};return c.magFilter=um[u.magFilter]||Zt,c.minFilter=um[u.minFilter]||ts,c.wrapS=dm[u.wrapS]||Zn,c.wrapT=dm[u.wrapT]||Zn,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==dn&&c.minFilter!==Zt,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[a]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((u)=>u.clone());let r=i.images[e],o=self.URL||self.webkitURL,a=r.uri||"",l=!1,c;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(u){return new Promise(function(d,g){t.parse(u,d,g)})});else{if(r.bufferView!==void 0)a=n.getDependency("bufferView",r.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:r.mimeType});return a=o.createObjectURL(d),a});else if(r.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(a).then(function(u){return new Promise(function(d,g){let f=d;if(t.isImageBitmapLoader===!0)f=function(_){let p=new Ut(_);p.needsUpdate=!0,d(p)};t.load(Ns.resolveURL(u,s.path),f,void 0,g)})})}let h=c.then(function(u){if(l===!0)o.revokeObjectURL(a);return zi(u,r),u.userData.mimeType=r.mimeType||nM(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0)r=r.clone(),r.channel=n.texCoord;if(s.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let a=s.associations.get(r);r=s.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),s.associations.set(r,a)}}if(i!==void 0)r.colorSpace=i;return e[t]=r,r})}assignFinalMaterial(e){let{geometry:t,material:n}=e,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,a=this.cache.get(o);if(!a)a=new _i,yn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(o,a);n=a}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,a=this.cache.get(o);if(!a)a=new cr,yn.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(o,a);n=a}if(i||s||r){let o="ClonedMaterial:"+n.uuid+":";if(i)o+="derivative-tangents:";if(s)o+="vertex-colors:";if(r)o+="flat-shading:";let a=this.cache.get(o);if(!a){if(a=n.clone(),s)a.vertexColors=!0;if(r)a.flatShading=!0;if(i){if(a.normalScale)a.normalScale.y*=-1;if(a.clearcoatNormalScale)a.clearcoatNormalScale.y*=-1}this.cache.add(o,a),this.associations.set(a,this.associations.get(n))}n=a}e.material=n}getMaterialType(){return Nt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,o={},a=s.extensions||{},l=[];if(a[tt.KHR_MATERIALS_UNLIT]){let h=i[tt.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(o,s,t))}else{let h=s.pbrMetallicRoughness||{};if(o.color=new Re(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],On),o.opacity=u[3]}if(h.baseColorTexture!==void 0)l.push(t.assignTexture(o,"map",h.baseColorTexture,Lt));if(o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0)l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture));r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}if(s.doubleSided===!0)o.side=An;let c=s.alphaMode||mu.OPAQUE;if(c===mu.BLEND)o.transparent=!0,o.depthWrite=!1;else if(o.transparent=!1,c===mu.MASK)o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:0.5;if(s.normalTexture!==void 0&&r!==ft){if(l.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new Be(1,1),s.normalTexture.scale!==void 0){let h=s.normalTexture.scale;o.normalScale.set(h,h)}}if(s.occlusionTexture!==void 0&&r!==ft){if(l.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0)o.aoMapIntensity=s.occlusionTexture.strength}if(s.emissiveFactor!==void 0&&r!==ft){let h=s.emissiveFactor;o.emissive=new Re().setRGB(h[0],h[1],h[2],On)}if(s.emissiveTexture!==void 0&&r!==ft)l.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Lt));return Promise.all(l).then(function(){let h=new r(o);if(s.name)h.name=s.name;if(zi(h,s),t.associations.set(h,{materials:e}),s.extensions)fr(i,h,s);return h})}createUniqueName(e){let t=dt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(a){return fm(a,o,t)})}let r=[];for(let o=0,a=e.length;o<a;o++){let l=e[o],c=tM(l),h=i[c];if(h)r.push(h.promise);else{let u;if(l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION])u=s(l);else u=fm(new pt,l,t);if(l.mode===Qn.TRIANGLE_STRIP)u=u.then((d)=>fu(d,Go));else if(l.mode===Qn.TRIANGLE_FAN)u=u.then((d)=>fu(d,Kr));i[c]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,o=[];for(let a=0,l=r.length;a<l;a++){let c=r[a].material===void 0?j1(this.cache):this.getDependency("material",r[a].material);o.push(c)}return o.push(t.loadGeometries(r)),Promise.all(o).then(async function(a){let l=a.slice(0,a.length-1),c=a[a.length-1],h=[];for(let d=0,g=c.length;d<g;d++){let f=c[d],_=r[d],p,m=l[d];if(_.mode===Qn.TRIANGLES||_.mode===Qn.TRIANGLE_STRIP||_.mode===Qn.TRIANGLE_FAN||_.mode===void 0){let y=s.isSkinnedMesh===!0,M=f.hasAttribute("skinIndex")&&f.hasAttribute("skinWeight");if(y&&M===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(p=y&&M?new jr(f,m):new et(f,m),p.isSkinnedMesh===!0)p.normalizeSkinWeights()}else if(_.mode===Qn.LINES)p=new eo(f,m);else if(_.mode===Qn.LINE_STRIP)p=new Qr(f,m);else if(_.mode===Qn.LINE_LOOP)p=new xl(f,m);else if(_.mode===Qn.POINTS)p=new Ui(f,m);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+_.mode);if(Object.keys(p.geometry.morphAttributes).length>0)eM(p,s);if(p.name=t.createUniqueName(s.name||"mesh_"+e),zi(p,s),_.extensions)fr(i,p,_);t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1){if(s.extensions)fr(i,h[0],s);return h[0]}let u=new at;if(s.extensions)fr(i,u,s);t.associations.set(u,{meshes:e});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(n.type==="perspective")t=new Tt(bs.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2000000);else if(n.type==="orthographic")t=new Ls(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar);if(n.name)t.name=this.createUniqueName(n.name);return zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));if(t.inverseBindMatrices!==void 0)n.push(this.getDependency("accessor",t.inverseBindMatrices));else n.push(null);return Promise.all(n).then(function(i){let s=i.pop(),r=i,o=[],a=[];for(let l=0,c=r.length;l<c;l++){let h=r[l];if(h){o.push(h);let u=new Ve;if(s!==null)u.fromArray(s.array,l*16);a.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new lr(o,a)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],o=[],a=[],l=[],c=[];for(let h=0,u=i.channels.length;h<u;h++){let d=i.channels[h],g=i.samplers[d.sampler],f=d.target,_=f.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,m=i.parameters!==void 0?i.parameters[g.output]:g.output;if(f.node===void 0)continue;r.push(this.getDependency("node",_)),o.push(this.getDependency("accessor",p)),a.push(this.getDependency("accessor",m)),l.push(g),c.push(f)}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c)]).then(function(h){let u=h[0],d=h[1],g=h[2],f=h[3],_=h[4],p=[];for(let y=0,M=u.length;y<M;y++){let w=u[y],b=d[y],S=g[y],x=f[y],v=_[y];if(w===void 0)continue;if(w.updateMatrix)w.updateMatrix();let E=n._createAnimationTracks(w,b,S,x,v);if(E)for(let R=0;R<E.length;R++)p.push(E[R])}let m=new wl(s,void 0,p);return zi(m,i),m})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];if(i.mesh===void 0)return null;return n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);if(i.weights!==void 0)r.traverse(function(o){if(!o.isMesh)return;for(let a=0,l=i.weights.length;a<l;a++)o.morphTargetInfluences[a]=i.weights[a]});return r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],o=i.children||[];for(let l=0,c=o.length;l<c;l++)r.push(n.getDependency("node",o[l]));let a=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),a]).then(function(l){let c=l[0],h=l[1],u=l[2];if(u!==null)c.traverse(function(d){if(!d.isSkinnedMesh)return;d.bind(u,iM)});for(let d=0,g=h.length;d<g;d++)c.add(h[d]);if(c.userData.pivot!==void 0&&h.length>0){let d=c.userData.pivot,g=h[0];c.pivot=new z().fromArray(d),c.position.x-=d[0],c.position.y-=d[1],c.position.z-=d[2],g.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",o=[],a=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});if(a)o.push(a);if(s.camera!==void 0)o.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)}));return i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let c;if(s.isBone===!0)c=new ws;else if(l.length>1)c=new at;else if(l.length===1)c=l[0];else c=new Mt;if(c!==l[0])for(let h=0,u=l.length;h<u;h++)c.add(l[h]);if(s.name)c.userData.name=s.name,c.name=r;if(zi(c,s),s.extensions)fr(n,c,s);if(s.matrix!==void 0){let h=new Ve;h.fromArray(s.matrix),c.applyMatrix4(h)}else{if(s.translation!==void 0)c.position.fromArray(s.translation);if(s.rotation!==void 0)c.quaternion.fromArray(s.rotation);if(s.scale!==void 0)c.scale.fromArray(s.scale)}if(!i.associations.has(c))i.associations.set(c,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(c);i.associations.set(c,{...h})}return i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new at;if(n.name)s.name=i.createUniqueName(n.name);if(zi(s,n),n.extensions)fr(t,s,n);let r=n.nodes||[],o=[];for(let a=0,l=r.length;a<l;a++)o.push(i.getDependency("node",r[a]));return Promise.all(o).then(function(a){for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u.parent!==null)s.add(Ol(u));else s.add(u)}let l=(c)=>{let h=new Map;for(let[u,d]of i.associations)if(u instanceof yn||u instanceof Ut)h.set(u,d);return c.traverse((u)=>{let d=i.associations.get(u);if(d!=null)h.set(u,d)}),h};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],o=e.name?e.name:e.uuid,a=[];function l(d){if(d.morphTargetInfluences)a.push(d.name?d.name:d.uuid)}if(Ds[s.path]===Ds.weights){if(l(e),e.isGroup)e.children.forEach(l)}else a.push(o);let c;switch(Ds[s.path]){case Ds.weights:c=Rs;break;case Ds.rotation:c=Cs;break;case Ds.translation:case Ds.scale:c=dr;break;default:switch(n.itemSize){case 1:c=Rs;break;case 2:case 3:default:c=dr;break}break}let h=i.interpolation!==void 0?$1[i.interpolation]:dl,u=this._getArrayFromAccessor(n);for(let d=0,g=a.length;d<g;d++){let f=new c(a[d]+"."+Ds[s.path],t.array,u,h);if(i.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(f);r.push(f)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=yu(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){return new(this instanceof Cs?Om:Mu)(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function sM(e,t,n){let i=t.attributes,s=new $n;if(i.POSITION!==void 0){let a=n.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new z(l[0],l[1],l[2]),new z(c[0],c[1],c[2])),a.normalized){let h=yu(oo[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new z,l=new z;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=n.json.accessors[u.POSITION],g=d.min,f=d.max;if(g!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(g[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(g[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(g[2]),Math.abs(f[2]))),d.normalized){let _=yu(oo[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}e.boundingBox=s;let o=new Bn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,e.boundingSphere=o}function fm(e,t,n){let i=t.attributes,s=[];function r(o,a){return n.getDependency("accessor",o).then(function(l){e.setAttribute(a,l)})}for(let o in i){let a=_u[o]||o.toLowerCase();if(a in e.attributes)continue;s.push(r(i[o],a))}if(t.indices!==void 0&&!e.index){let o=n.getDependency("accessor",t.indices).then(function(a){e.setIndex(a)});s.push(o)}if(je.workingColorSpace!==On&&"COLOR_0"in i)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`);return zi(e,t),sM(e,t,n),Promise.all(s).then(function(){return t.targets!==void 0?Q1(e,t.targets,n):e})}function Us(e,t){let n=Math.max(Math.abs(e),Math.abs(t));return Math.min(3.8,Math.max(0,n-34)*0.19)}var ao=[],sa=[],Su=[];function rM(e,t,n,i,s,r,o=0){let a={x:e,z:t,w:n,d:i,h:s,y:Us(e,t)+o+s*0.5,kind:r,base:o};(r==="glass"?sa:ao).push(a)}for(let e=0;e<4;e++){let t=e%2?-1:1,n=(i,s,r,o,...a)=>rM(...e<2?[i*t,s*t,r,o]:[s*t,i*t,o,r],...a);for(let i=-26;i<-7;i+=4.5)if(n(i,59,0.38,0.5,4.4,"beam"),i<-9)n(i+2.25,59,4.14,0.4,0.87,"timber"),n(i+2.25,59,4.14,0.4,1.4,"timber",3),n(i+2.25,59,4.12,0.046,2.13,"glass",0.87);n(-26,66,0.45,14,4.4,"timber"),n(-17,73,18,0.45,4.4,"timber"),n(-8,69,0.45,8,4.4,"timber"),n(-8,60,0.45,2,4.4,"timber"),n(-17,66,20,16,0.48,"roof",4.4),n(-17,66,20,16,6.7,"hotel",4.88),n(-20,64,4,1,0.98,"desk"),n(-12,69,2,1.1,1.05,"sofa"),n(26,68,16,16,0.56,"roof",4.4),n(26,76,16,0.58,4.4,"wall");for(let i of[19,26,33])for(let s of[61,69,75])n(i,s,0.68,0.68,4.4,"column");n(27,65,4.7,2,1.37,"car"),n(21,69,2,2,1.21,"supply");for(let[i,s,r,o,a,l]of[[-3,67,3,0.9,0.92,"supply"],[7,72,2.4,2,1.42,"supply"],[12,58,7,1,1.08,"wall"],[-32,57,3,2,2,"supply"],[-8,25,3,2.2,1.1,"rock"],[21,30,3,2,1.82,"rock"],[9,15,2,2,1.55,"rock"],[-33,16,2,6,2,"supply"],[0,91,52,0.8,2.3,"wall"]])n(i,s,r,o,a,l);for(let[i,s]of[[-29,64],[-35,61],[36,59],[38,72],[-28,28],[25,19],[-35,7],[14,33],[-17,33],[42,48],[-42,48],[-42,80],[44,81],[46,75],[-47,70],[-43,55]]){n(i,s,0.62,0.62,11,"fir");let r=ao.at(-1);Su.push([r.x,r.z])}}function zm(e,t){let n=Math.ceil(Math.hypot(t.x,t.z)/1.75)+1;if(Math.min(e.y,e.y+t.y)>3.8)return 1/0;for(let i=1;i<=n;i++){let s=i/n,r=e.x+t.x*s,o=e.z+t.z*s;if(e.y+t.y*s<Us(r,o))return s}return 1/0}var co={x:0,z:-26},oa={x:0,z:30},aa=[],Sn=[];function Mn(e,t,n,i,s,r,o){e.push({x:t,z:n,w:i,d:s,h:r,kind:o})}for(let e of[-1,1]){let t=(n,i,s,r,o,a)=>Mn(aa,e*n,e*i,s,r,o,a);t(0,64,52,0.6,0.84,"parapet"),t(0,91,52,0.6,2.6,"wall");for(let n of[-25.8,25.8])t(n,77.5,0.5,27,1.2,"parapet");t(-12,72,6,5,3.8,"shed"),t(16,82,6,6,4.1,"shed"),t(6,69,3.4,2,1.96,"vent"),t(-3,76,4,2,1.08,"crate"),t(-19,82,4,3,2,"vent"),t(12,65,3,0.8,1.8,"crate"),t(-21,66,3,1,1.75,"crate"),t(2,87,4,1.5,1.95,"vent"),t(22,72,3,3,1.05,"crate");for(let n=-24;n<=24;n+=8)Mn(Sn,e*8,n,1.6,1.6,12,"column");for(let n of[-17,22])Mn(Sn,e*13,n,3,1.4,1.85,"box");for(let n of[-13,6,17])Mn(Sn,e*4.8,n,5.5,1.4,1.18,"counter");Mn(Sn,e*10,-28,11,2,4.5,"wall"),Mn(Sn,e*16,0,0.5,68,12,"marble"),Mn(Sn,e*11,33,10,1,12,"marble")}Mn(Sn,0,-31,32,1,12,"marble");Mn(Sn,0,33,12,1,12,"glass");Mn(Sn,0,-29,8,2,6,"vault");Mn(Sn,0,0,3.3,2.2,2.5,"monument");var oM=aa.map((e)=>({...e,x:e.z,z:-e.x,w:e.d,d:e.w})),aM=[...aa,...oM],km=[[],[],[]];for(let e of[-1,1])for(let[t,n,i,s,r,o,a]of[[1,-15,66,6,1.4,1.24,"crate"],[1,4,79,2,2,1.1,"crate"],[1,15,72,6,5,3.6,"shed"],[2,-5,68,4,1.3,1.7,"vent"],[2,18,76,5,1,2.45,"wall"],[2,-14,86,7,1.4,1.26,"crate"]])Mn(km[t],n*e,i*e,s,r,o,a);var lM=km.map((e)=>[[...aa,...e],[...aM,...e,...e.map((t)=>({...t,x:t.z,z:-t.x,w:t.d,d:t.w}))]]);function ki(e=0,t=!1){if(e===3)return ao;return lM[e][+t]}var kn={duel:{name:"Northline",boxes:aa},heist:{name:"Meridian Bank",boxes:Sn}};function Bl(e,t,n){if(e==="duel"&&n===3)return[-89,89,-89,89];if(e==="heist")return[-15.3,15.3,-29.8,32];if(t===2)return[64.75,90.2,-25,25];if(t===3)return[-90.2,-64.75,-25,25];return t===0?[-25,25,64.75,90.2]:[-25,25,-90.2,-64.75]}function ho(e,t,n,i=0.36){return e.some((s)=>!(s.base>2)&&Math.abs(s.x-t)<s.w/2+i&&Math.abs(s.z-n)<s.d/2+i)}function ra(e,t,n,i=0){let s=0,r=1;for(let[o,a]of[["x","w"],["y","h"],["z","d"]]){let l=o==="y"&&n.base===void 0&&Math.abs(n.x)<30&&n.kind&&n.z>=-35&&(n.z<=-24||n.kind==="marble")?2.4:0,c=o==="y"?n.y??(n.h-l)/2:n[o],h=(n[a]+l)*0.5+i,u=c-e[o];if(Math.abs(t[o])<0.000000001){if(Math.abs(u)>h)return 1/0;continue}let d=(u-h)/t[o],g=(u+h)/t[o];if(s=Math.max(s,Math.min(d,g)),r=Math.min(r,Math.max(d,g)),s>r)return 1/0}return s}function Mi(e,t,n,i=0,s){let r=s?.map===3&&!i?zm(t,n):1/0;for(let o of e==="heist"?Sn:ki(s?.map,s?.format===2))r=Math.min(r,ra(t,n,o,i));if(e==="heist"&&!i){for(let o of bu(s))r=Math.min(r,ra(t,n,o));if(Math.min(t.z,t.z+n.z)<-18||Math.max(Math.abs(t.x),Math.abs(t.x+n.x))>10.45)r=Math.min(r,cM(t,n))}return r}function bt(e,t,n){if(n===3)return Us(e,t);if(Math.abs(e)>40)return 0;if(t<-19&&t>-40)return Math.max(-2.4,(t+19)*0.4);if(Math.abs(e)>10.5&&Math.abs(t)<14)return Math.min(2.8,(14-Math.abs(t))*0.4);return 0}var Gm=[oa,{x:-12,z:30},{x:12,z:30}],lo=[];for(let e of[-1,1]){for(let t=-14;t<14;t++)Mn(Sn,e*10.5,t+0.5,0.28,1,0.86+bt(11,t+0.5),"rail");for(let t of[-13,6,17])for(let n of[-1.72,1.72])lo.push({x:4.8*e+n,y:1.44,z:t,w:0.59,h:0.32,d:0.059,kind:"screen"});for(let t of[-8,8])lo.push({x:e*5,y:1.4,z:t+(e<0?1:0),w:2.25,h:2.8,d:0.035,kind:"pane"})}Mn(Sn,13,0,2.15,1.3,4.1,"desk");for(let e of[-1,1])Mn(Sn,14.75,e*3,2.5,0.23,5.4,"office");var cs=[-1,1].map((e)=>({x:e*4.85,z:-19,w:4,d:0.22,h:3.4,kind:"door"}));function bu(e){return e?.mode==="heist"?cs.filter((t,n)=>!e.open?.[n]):[]}function cM(e,t){let n=Math.max(1,Math.ceil(Math.hypot(t.x,t.z)/0.5)),i=(s)=>e.y+s*t.y<bt(e.x+s*t.x,e.z+s*t.z);for(let s=1;s<=n;s++)if(i(s/n)){let r=(s-1)/n,o=s/n;for(let a=0;a<9;a++){let l=(r+o)/2;if(i(l))o=l;else r=l}return o}return 1/0}var lt=[{name:"AR-15",tag:"Semi-auto",detail:"Precise follow-up shots",capacity:30,reserve:90,reload:1.97,interval:0.15,draw:0.34,velocity:850,damage:[100,39,27],recoil:0.023,spread:0.002,hip:0.037,fov:36,scale:0.52,ads:0.16,rate:1.23},{name:"Pistol",tag:"Sidearm",detail:"Quick draw and reload",capacity:15,reserve:45,reload:1.29,interval:0.173,draw:0.18,velocity:360,damage:[100,34,22],recoil:0.041,spread:0.0048,hip:0.031,fov:48,scale:0.7,ads:0.11,rate:1.55},{name:"M-24",tag:"Sniper",detail:"8× scope · Bolt action",capacity:5,reserve:20,reload:2.65,interval:1.55,draw:0.48,velocity:785,damage:[100,100,65],recoil:0.045,spread:0.00016,hip:0.021,fov:9.6,scale:0.145,ads:0.24,rate:1},{name:"Draco",tag:"Auto",detail:"Hold fire for a burst",capacity:30,reserve:60,reload:2.3,interval:0.1,draw:0.31,velocity:630,damage:[90,32,23],recoil:0.029,spread:0.009,hip:0.054,fov:44,scale:0.64,ads:0.15,rate:1.12,auto:!0}],Ct=2,ei=(e)=>Number.isInteger(e)&&e>=0&&e<lt.length;function Hm(e){let t=ei(e)?e:2;return{weapon:t,ammo:lt[t].capacity,spare:lt[t].reserve,inventory:lt.map((n)=>[n.capacity,n.reserve]),draw:0,hitAt:-10,walk:0,lean:0}}function wu(e,t){if(!ei(t)||e.weapon===t)return;e.inventory[e.weapon]=[e.ammo,e.spare],e.weapon=t,[e.ammo,e.spare]=e.inventory[t],e.reload=e.scope=e.cool=e.kick=0,e.draw=lt[t].draw}function Vm(e,t){return{scope:!!(e.Mouse2||e.Space&&!t||e.aimLatch),held:!!(e.Mouse0||e.KeyF)}}function Wm(e,t,n){if(t==="Space"&&n&&!e.Space)e.aimLatch=!e.aimLatch;e[t]=!0}var Gn=(...e)=>new z(...e),Tu=Math.PI,zl=(e)=>Math.max(0,Math.min(1,e)),Gi=(e)=>(e=zl(e),e*e*(3-2*e)),la,pr=[];async function Zm(){let e=new vi,n=["tile0.webp","tile1.webp","tile2.webp","tile3.webp"].map(async(a,l)=>{let c=await e.loadAsync(a);c.colorSpace=Lt,c.wrapS=c.wrapT=Ni,c.anisotropy=4,pr[l]=c}),i=await fetch("kit.glb.gz",{signal:AbortSignal.timeout(12000)});if(!i.ok)throw Error("Missing kit");let s=await i.arrayBuffer();if(new Uint8Array(s)[0]===31)s=await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let{scene:r}=await new vu().parseAsync(s,"");await Promise.all(n);let o=new Map;return r.traverse((a)=>{if(!a.isMesh)return;let l=a.material.name,c=l==="steel",h=l==="camo",u=l==="glass";if(!o.has(l)){let _=new Nt({vertexColors:!0,roughness:c?0.36:u?0.095:0.81,metalness:c?0.6:u?0.38:0.015});if(!u){let p=a.geometry;if(_.map=h?pr[3]:null,_.color.setScalar(h?1.27:c?1.28:1),_.bumpMap=pr[c?2:3],_.bumpScale=c?0.00032:0.00062,c)_.roughnessMap=pr[2]}else _.emissive.setHex(992045),_.envMapIntensity=1.7;_.name=l,o.set(l,_)}let d=a.geometry,g=d.attributes.position,f=[];for(let _=0;_<g.count;_++){let p=g.getX(_),m=g.getY(_),y=g.getZ(_),M=c?3.8:1.62;f.push((p*0.85+y)*M,(m+y*0.32-p*0.27)*M)}d.setAttribute("uv",new Ze(f,2)),a.material=o.get(l),a.frustumCulled=!a.isSkinnedMesh}),la=r,r}var mr=(e)=>Ol(la.getObjectByName(e)),hM=[Gn(1,0,0),Gn(0,1,0)];function Xm(e){let t=mr("GloveRig"),n=mr("Sleeve");t.scale.set(e,0.96,1);let i=Array.from({length:4},(s,r)=>t.getObjectByName("Digit"+r));return n.traverse((s)=>{if(s.material?.name==="camo")s.material=s.material.clone(),s.userData.sleeve=!0}),{glove:t,sleeve:n,fingers:i,side:e}}function Eu(e,t){let n=new at,i=mr(["Carbine","Nine","Scout","Compact"][e]);n.add(i);let s=mr(["CarbineFeed","NineFeed","Box","CompactFeed"][e]);n.add(s);let r=e===2?mr("Lock"):null,o=e===1?mr("Slide"):null;if(r)n.add(r);if(o)n.add(o);let a=t?[Xm(-1),Xm(1)]:[];for(let l of a)n.add(l.glove,l.sleeve);return n.userData={field:!0,slot:e,mag:s,bolt:r,slide:o,hands:a},kl(n,{ammo:5,cool:0,kick:0}),n}function Au(e,t){let n=t.reload?1-t.reload/(t.reloadLength||lt[e].reload):0,i=t.cool?lt[e].interval-t.cool:0,s=Gi(n/0.19)-Gi((n-0.71)/0.2),r=Gi((n-0.18)/0.2)-Gi((n-0.47)/0.23),o=t.emptyReload?Gi((n-0.72)/0.09)-Gi((n-0.82)/0.14):0,a=e===2?Gi((i-0.26)/0.2)-Gi((i-1.03)/0.25):0,l=e===2?Gi((i-0.46)/0.23)-Gi((i-0.78)/0.25):0;return{take:s,drop:r,rack:o,lift:a,pull:l}}function kl(e,t){let{mag:n,bolt:i,slide:s,hands:r,slot:o}=e.userData,{take:a,drop:l,rack:c,lift:h,pull:u}=Au(o,t),d=o===1,g=o===2,f=[-0.258,-0.045,-0.309,-0.25][o];if(n.position.set(-l*0.082,(g?-0.109:0)-l*(d?0.214:0.285),(g?f:0)+l*(o===3?-0.093:0.054)),n.rotation.set(l*(o===3?0.62:-0.14),0,l*(t.emptyReload?0.67:0.21)),i)i.position.set(0,0.038,-0.204+0.134*u),i.rotation.z=h*0.99;if(s)s.position.z=t.ammo===0?0.04:Math.min(0.042,(t.kick||0)*1.55);for(let{glove:_,sleeve:p,fingers:m,side:y}of r){let M=y<0,w=M&&!d,b=_.position.set(y*(w?0.084:0.069),w?-0.095:-0.128,w?g?-0.456:-0.345:0.017);if(M)b.lerp(Gn(-0.079-l*0.079,-0.137+n.position.y*0.86,f+0.07+l*0.035),a),b.lerp(Gn(-0.082,0.06,-0.1),c);else if(i)b.lerp(Gn(0.177,0.069+0.06*h,-0.102+0.131*u),h);_.rotation.set(w?-0.3-0.24*a:-0.24-0.42*h,y*(w?0.33:0.42),-y*(1.28-0.31*a+0.26*h)),m.forEach((x,v)=>x.rotation.x=-0.75+0.33*a+0.28*h+(!M&&v===0?0.33:0)),p.position.copy(b);let S=Gn(y*(M?0.438:0.292),-0.425,0.238);p.scale.y=S.distanceTo(b)/0.62,p.quaternion.setFromUnitVectors(hM[1],S.sub(b).normalize())}}function Km(){let e=new at,t=mr("RangerRig"),n=new at,i={};t.traverse((l)=>{if(l.isBone)i[l.name]=l;if(l.isMesh)l.castShadow=!0});let s=[0,1,2,3].map((l)=>Eu(l,!1)),r=new et(new Zo(0.08),new ft({color:16766085})),o=new et(new kt(0.39,0.344,0.21),new Nt({color:10778432})),a=new et(new hr(0.38,18),new ft({color:1054758,transparent:!0,opacity:0.35,depthWrite:!1}));return a.rotation.x=-Tu/2,a.position.y=0.025,a.scale.y=0.69,n.add(...s,r),n.scale.setScalar(0.68),e.add(t,a,n,o),e.userData={field:!0,bones:i,rig:n,guns:s,bag:o,shadow:a,flame:r},e}var uo=(e,t=0,n=0,i=0)=>e.rotation.set(t,-i,n,"XZY"),qm=Gn(0,-1,0);function Ym(e,t){e.quaternion.set(t.x,-t.z,t.y,t.w)}function uM(e,t,n){let i=t==="L"?-1:1,s=n.clone().sub(Gn(i*0.223,0.394,0)),r=Math.max(0.083,Math.min(0.604,s.length()));s.normalize();let o=(r*r+0.097969-0.08526399999999999)/(2*r),a=Gn(i*0.65,-1,0.32);a.addScaledVector(s,-a.dot(s)).normalize();let l=s.clone().multiplyScalar(o).addScaledVector(a,Math.sqrt(Math.max(0,0.097969-o**2))),c=s.multiplyScalar(r).sub(l),h=new fn().setFromUnitVectors(qm,l.normalize()),u=new fn().setFromUnitVectors(qm,c.normalize());Ym(e["Shoulder"+t],h),Ym(e["Elbow"+t],h.invert().multiply(u)),uo(e["Hand"+t],0.23)}function Jm(e,t,n,i,s){let r=e.userData,{bones:o,rig:a,bag:l,flame:c,shadow:h}=r,u=n-r.time;r.time=n;let d=u>0&&u<0.4?1-Math.exp(-14*u):1,g=(H,F)=>r[H]=bs.lerp(r[H]??F,F,d),f=g("low",+!!t.low),_=g("stride",zl(t.speed/2.5)),p=t.walk||0,m=t.x-(r.x??t.x),y=t.z-(r.z??t.z),M=Math.hypot(m,y),w=g("sx",M>0.0001?(m*Math.cos(t.yaw)+y*Math.sin(t.yaw))/M:r.sx??0),b=g("sz",M>0.0001?(m*Math.sin(t.yaw)-y*Math.cos(t.yaw))/M:r.sz??1),S=g("turn",Math.sin(t.yaw-(r.yaw??t.yaw)));r.x=t.x,r.z=t.z,r.yaw=t.yaw;let x=zl(1-(n-t.hitAt)/0.25),v=zl((t.speed-3)/3),E=bt(t.x,t.z,t.map);e.position.set(t.x,E+0.13*s,t.z),e.rotation.set(-s*0.14,-t.yaw,(t.id%2?1:-1)*s*1.51,"YXZ"),h.visible=s<0.15,o.Hips.position.y=0.91-f*0.56-_*0.036+Math.sin(n*2.7)*0.004+Math.cos(p*2)*_*0.019,o.Hips.position.z=f*0.12;let R=-(t.lean||0)*0.048+x*0.17,I=-0.095-0.14*v+0.12*t.pitch+x*0.18-0.21*f;uo(o.Spine,I,S*0.5,R),uo(o.Head,t.pitch*0.67-I*0.66,S*0.4);for(let H of["L","R"]){let F=H==="L"?-1:1,W=p+(F>0?Tu:0),k=Math.sin(W)*_,Y=0.09+f*2.29+Math.max(0,Math.cos(W))*_*(0.91-0.6*f)+s*(F>0?0.52:1.05),he=Y*0.5+k*b*(0.52-0.21*f);uo(o["Hip"+H],he,S*0.66,F*(0.091+f*0.22)+k*w*0.47),uo(o["Knee"+H],-Y),uo(o["Foot"+H],Y-he,0,-k*w*0.29)}let U=t.weapon,P=r.guns[U];for(let H of r.guns)H.visible=H===P;kl(P,t);let L=t.reload?Math.sin(Tu*t.reload/(t.reloadLength||lt[U].reload)):0;a.position.set(0.065,o.Hips.position.y+0.532-0.14*v-0.19*L-0.12*f,-0.221+0.087*L),a.rotation.set(t.pitch+t.kick*2-(t.scope?0.006:0.16)-L*0.53-v*0.52,0,R+L*0.58);let O=new fn().setFromEuler(new Yn(I,S*0.5,R)).invert();for(let H of["L","R"]){let F=H==="L",W=F?[-0.421,-0.067,-0.522,-0.397][U]:-0.073,k=Gn(F?-0.032:0.03,-0.068,W);if(F)k.lerp(Gn(0,-0.19+P.userData.mag.position.y,U===1?-0.025:-0.25),Au(U,t).take);else if(U===2)k.lerp(Gn(0.12,0.09,P.userData.bolt.position.z),Au(U,t).lift);k.multiplyScalar(0.68).applyQuaternion(a.quaternion).add(a.position).sub(Gn(0,o.Hips.position.y+0.11,o.Hips.position.z)).applyQuaternion(O),uM(o,H,k)}l.visible=!!i,l.position.set(0,o.Hips.position.y+0.36,0.287),c.position.z=[-0.89,-0.3,-1.445,-0.662][U],c.visible=t.hp>0&&t.kick>0.015}var $m=new TextEncoder,Gl=(e)=>{let t=$m.encode(e);return[t.length>>8,t.length&255,...t]};function Hl(e,t,n,i,s,r){let o=t+(n?"/h":"/g"),a=t+(n?"/g":"/h"),l=(h,u=[])=>{let d=u.length,g=[h];do g.push(d&127|(d>127?128:0)),d>>=7;while(d);e.send(Uint8Array.from([...g,...u]))};e.binaryType="arraybuffer",e.onopen=()=>l(16,[...Gl("MQTT"),4,2,0,30,...Gl("cb3"+i)]);let c=new Uint8Array;return e.onmessage=(h)=>{let u=new Uint8Array(h.data);if(u.length+c.length>131072)return e.close();let d=new Uint8Array(c.length+u.length);d.set(c),d.set(u,c.length),c=d;while(c.length>=2){let g=0,f=1;do{if(f>=c.length)return;if(f>4)return e.close();g+=(c[f]&127)*128**(f-1)}while(c[f++]&128);if(g>65536)return e.close();if(f+g>c.length)return;let _=c[0],p=c.subarray(f,f+g);if(c=c.slice(f+g),_===32){if(p[1]!==0)return e.close();l(130,[0,1,...Gl(o),0])}else if(_===144){if(p[2]!==0)return e.close();s()}else if(_===48){let m=p[0]*256+p[1],y=new TextDecoder;if(y.decode(p.subarray(2,2+m))===o)r(y.decode(p.subarray(2+m)))}}},{publish:(h)=>l(48,[...Gl(a),...$m.encode(h)]),ping:()=>l(192)}}function Vl(e,t,n,i,s,r){return e.onopen=s,e.onmessage=(o)=>r(o.data),{publish:(o)=>e.send(o),ping:()=>{}}}var jm=new TextEncoder,dM=new TextDecoder,fM="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Qm=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),(e)=>fM[e%32]).join("");async function Ru(e){let t=(s)=>crypto.subtle.digest("SHA-256",jm.encode(s+e)),n="realtime:cb3-"+Array.from(new Uint8Array(await t("topic")),(s)=>s.toString(16).padStart(2,"0")).join(""),i=await crypto.subtle.importKey("raw",await t("match"),"AES-GCM",!1,["encrypt","decrypt"]);return{topic:n,async seal(s){let r=crypto.getRandomValues(new Uint8Array(12)),o=await crypto.subtle.encrypt({name:"AES-GCM",iv:r},i,jm.encode(JSON.stringify(s)));return btoa(String.fromCharCode(...r,...new Uint8Array(o)))},async read(s){if(typeof s!=="string"||s.length>64000)throw Error("frame");let r=Uint8Array.from(atob(s),(o)=>o.charCodeAt(0));return JSON.parse(dM.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:r.slice(0,12)},i,r.slice(12))))}}}function Cu(e,t,n,i,s,r,o,a){let l=t||a||Qm(),c=Qm(),h=!t,u,d,g,f=!1,_=!1,p,m=0,y=0,M=0,w=!1,b,S,x,v,E=0,R=Promise.resolve(),I=Promise.resolve(),U=new Map,P=new Set,L=0,O=setInterval(()=>{for(let C of U.values())k(C)},840);function H(){_=!0,clearInterval(O),clearInterval(x),clearInterval(v),clearTimeout(S),clearTimeout(b),d?.close()}function F(C){if(!_)H(),r(C)}function W(C){if(C.type==="input"||C.type==="state")C=structuredClone(C);if(["name","setup","begin","ready","rematch"].includes(C.type)||C.type==="state"&&C.g.phase==="over")C={...C,packet:++L},U.set(L,C);k(C)}function k(C){if(!f||_||d.readyState!==1)return;let V=d,ne={from:c,to:p,n:++y,m:C};R=R.then(async()=>{let ee=await g.seal(ne);if(!_&&V===d&&V.readyState===1)u.publish(ee)}).catch(()=>V.close())}let Y=()=>W({type:"knock"});function he({from:C,to:V,n:ne,m:ee}){if(_||C===c||V&&V!==c||p&&C!==p||ne<=M||!ee)return;if(!p){if(ee.type!==(h?"knock":"welcome"))return;p=C}if(M=ne,E=Date.now(),h&&ee.type==="knock")W({type:"welcome"});if(!w)w=!0,clearTimeout(S),clearInterval(v),i();if(ee.type==="ack"){U.delete(ee.ack);return}if(ee.packet){if(W({type:"ack",ack:ee.packet}),P.has(ee.packet))return;P.add(ee.packet)}if(!["knock","welcome","pulse"].includes(ee.type))s(ee)}function le(){if(_)return;let C,V=e.endsWith(".workers.dev");try{C=d=V?new WebSocket(e+"/"+g.topic.split(":")[1]+"/"+(h?"h":"g")):new WebSocket(e,"mqtt")}catch{return F("Unable to reach the room service.")}let ne=setTimeout(()=>C.close(),6500);u=(V?Vl:Hl)(C,g.topic,h,c,()=>{if(!f&&!_&&d===C){if(f=!0,m=0,clearTimeout(ne),clearTimeout(S),!w)if(h)n(l);else Y(),v=setInterval(Y,1100),S=setTimeout(()=>F("Room not found or already full."),a?90000:13500);else W({type:"pulse"}),o("Room connection restored.");x=setInterval(()=>{if(C.readyState!==1)return;if(u.ping(),w){if(Date.now()-E>24000)return F("Opponent disconnected.");W({type:"pulse"})}},4000)}},(ee)=>{I=I.then(()=>g.read(ee)).then(he).catch(()=>{})}),C.onclose=()=>{if(clearTimeout(ne),clearInterval(v),clearInterval(x),_||C!==d)return;if(f=!1,++m>4)return F("Room service unreachable. Try Direct mode.");o("Reconnecting to the room…"),b=setTimeout(le,400*2**m)},C.onerror=()=>C.close()}return S=setTimeout(()=>F("Room service unavailable. Try Direct mode."),17000),Ru(l).then((C)=>{g=C,le()}).catch(()=>F("Online rooms require HTTPS.")),{send:W,close:H,reconnect:()=>d?.close(),kind:"relay"}}function e0(e,t,n,i,s,r){let o=new WebSocket(e),a=!1;function l(d){if(!a)h(),r(d)}let c=setTimeout(()=>l("Room server timed out."),12000);function h(){a=!0,clearTimeout(c),o.close()}function u(d){if(o.readyState===1)o.send(JSON.stringify(d))}return o.onopen=()=>u({room:t}),o.onmessage=({data:d})=>{let g=JSON.parse(d);if(g.roomStatus==="waiting")clearTimeout(c),n(g.key);else if(g.roomStatus==="connected")clearTimeout(c),i();else if(g.roomStatus==="unavailable")l("Room unavailable. Check your code.");else s(g)},o.onclose=()=>l("Connection closed. Host a new match to play again."),o.onerror=()=>l("Room server unavailable."),{send:u,close:h}}var pM="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Fs=()=>[...crypto.getRandomValues(new Uint8Array(8))].map((e)=>pM[e%32]).join("");function t0(e,t,n,i,s,r=()=>{}){if(document.body.dataset.rooms==="lan")return e0((location.protocol==="https:"?"wss://":"ws://")+location.host+"/rooms",e,t,n,i,s);let o=!1,a,l,c=!1,h,u=!e,d="coldbore-v3-"+(e||Fs());function g(m){if(!c)f(),s(m)}function f(){c=!0,clearTimeout(h),l?.close(),a?.destroy()}function _(m){if(l||c){m.close();return}l=m;let y=!1;r(u?"Friend joining. Establishing direct connection…":"Connecting directly to the host…"),clearTimeout(h);let M=()=>{if(c||l!==m)return;if(l=null,clearTimeout(h),m.close(),y){g("Your opponent left the room.");return}if(u)r("Connection failed. This code is still valid. Your friend can try again.");else if(!o)o=!0,r("Retrying direct connection…"),h=setTimeout(()=>{if(!c)_(a.connect(d,{reliable:!0,serialization:"json"}))},1500);else g("Direct connection failed. Ask your friend to host or try the LAN server.")};h=setTimeout(M,11500),m.on("open",()=>{if(c||l!==m)return;y=!0,clearTimeout(h),n()}),m.on("data",(w)=>{if(!c&&l===m&&w&&typeof w==="object")i(w)}),m.on("close",M),m.on("error",M)}function p(){if(c)return;if(!window.Peer||!window.RTCPeerConnection)return g("WebRTC unavailable. Open the game in a desktop browser.");a=new window.Peer(u?d:"cb-guest-"+Fs(),{debug:0}),a.on("open",()=>{if(u)clearTimeout(h),t(d.slice(12));else r("Looking up the room…"),_(a.connect(d,{reliable:!0,serialization:"json"}))}),a.on("disconnected",()=>{if(c||l?.open||a.destroyed)return;if(r("Reconnecting to room service…"),a.disconnected)a.reconnect()}),a.on("connection",(m)=>u?_(m):m.close()),a.on("error",(m)=>{if(!l?.open&&!c)g(m.type==="peer-unavailable"?"Room not found. Check your code.":"Room service unavailable. Try again on another network.")})}if(h=setTimeout(()=>g("Connection timed out. Check your network or ask your friend to host."),20000),window.Peer)queueMicrotask(p);else{let m=document.createElement("script");m.src="https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js",m.onload=p,m.onerror=()=>g("Online play requires a connection to PeerJS. Bot matches work offline."),document.head.append(m)}return{send(m){if(!l?.open)return;if(l.dataChannel?.bufferedAmount>65536&&(m.type==="state"&&m.g.phase==="live"&&!m.g.events.length||m.type==="input"&&!m.input.fire))return;l.send(m)},close:f}}var fo=["1v1","2v2","Free-for-all"],Hi=["Northline","Blackridge","Afterhours","Deadfall"],Iu=["Elimination · first to 5","Respawn · first to 15","Hardcore · first to 3"],ca=(e)=>e===0?2:4,ha=(e)=>e===1?4:2,ua=(e)=>Number.isInteger(e)&&e>=0&&e<=2,Os=(e)=>Number.isInteger(e)&&e>=0&&e<Hi.length,sn=(e,t)=>e.format===1?t%2:t,da=(e,t)=>Math.max(...e.scores.filter((n,i)=>sn(e,i)!==sn(e,t))),n0=(e,t)=>e.scores[t]>=e.goal;function Si(e,t,n,i){if(![e,t].every(ua)||!Os(n)||i.length<ha(e)||i.length>ca(e))throw Error("Invalid match setup");return{format:e,rule:t,map:n,names:i,goal:[5,15,3][t]}}var gr="wss://broker.emqx.io:8084/mqtt";function Pu(e,t){let n=Hi.map(()=>0);for(let i of e)if(Os(i.vote))n[i.vote]++;return n[t]===Math.max(...n)?t:n.indexOf(Math.max(...n))}function i0(e,t,n,i){let s=!e,r=e||Fs()+Fs()+Fs().slice(0,4),o=Fs()+Fs(),a={uid:o,name:en(t),ready:!1,vote:s?n.map:null},l=new Set,c=0,h=()=>Date.now()<c,u=[a],d=null,g=0,f="",_=new Map,p=0,m=Promise.resolve(),y=Promise.resolve(),M,w,b,S=!1,x=!1,v,E=0,R=Date.now()+21000,I=null,U="",P=new Map,L=0,O=()=>M?.readyState===1&&x&&!S;function H(K){if(!O()||M.bufferedAmount>160000)return;let me=M,Ae=structuredClone({uid:o,n:++p,epoch:g,...K});y=y.then(async()=>{let ot=await b.seal(Ae);if(M===me&&O())w.publish(ot)}).catch(()=>me.close())}function F(){let K=u.findIndex((Ae)=>Ae.uid===o);if(K<0||d)return;let me=JSON.stringify([u,n,g]);if(U!==me)U=me,i.lobby({seats:u,settings:n,id:K,key:r,host:s})}function W(){if(!O())return;if(s){if(H({kind:"list",seats:u,settings:n,config:d}),!d)F();if(I?.phase==="over")H({kind:"world",g:I})}else H({kind:"hello",name:a.name,ready:a.ready,vote:a.vote,echo:Date.now()})}function k(){g++,d=null,l.clear(),c=0,I=null;for(let K of u)K.ready=!1,delete K.again;a.ready=!1,U="",i.reset(),W()}function Y(){if(d||!s)return;if(u.length>=ha(n.format)&&u.every((K)=>K.ready))d=Si(n.format,n.rule,Pu(u,n.map),u.map((K,me)=>K.name==="Rookie"?"Rookie "+(me+1):K.name)),c=Date.now()+60000,W(),i.begin(d,0);else W()}function he(K){let[me]=u.splice(K,1);if(P.delete(me.uid),d)k();else{for(let Ae of u)Ae.ready=!1,delete Ae.again;g++,W()}}function le(K){if(S||!K||K.uid===o||typeof K.uid!=="string"||!Number.isSafeInteger(K.n)||K.n<=(_.get(K.uid)||0))return;if(!s&&f&&K.uid!==f)return;if(_.set(K.uid,K.n),s){let me=u.findIndex((Ae)=>Ae.uid===K.uid);if(me<0){if(K.kind!=="hello")return;if(d||u.length>=ca(n.format)){H({kind:"full",to:K.uid});return}me=u.push({uid:K.uid,name:en(K.name),ready:!1,vote:null})-1}if(P.set(K.uid,Date.now()),K.kind==="leave"){he(me);return}if(K.kind==="hello"){if(H({kind:"echo",to:K.uid,t:K.echo}),!d&&g===K.epoch)u[me].ready=K.ready===!0,u[me].vote=Os(K.vote)?K.vote:null;Y()}if(K.epoch!==g||!d)return;if(K.kind==="controls"){if(K.loaded===!0)l.add(K.uid);i.input(me,K)}if(K.kind==="again"&&I?.phase==="over")u[me].again=!0,C();return}if(K.to&&K.to!==o)return;if(K.kind==="full")return ee("This room is full or already playing.");if(K.kind==="ended")return ee("Host left the room.");if(K.kind==="list"){if(!Array.isArray(K.seats)||!K.seats.some((Ae)=>Ae.uid===o)||K.seats.length>4||K.epoch<g)return;if(![K.settings?.rule,K.settings?.format].every(ua)||!Os(K.settings?.map)||K.config&&!Os(K.config.map))return;if(f=K.uid,K.epoch!==g)g=K.epoch,d=null,l.clear(),c=0,ce=!1,a.ready=!1,U="",i.reset();n=K.settings,u=K.seats;let me=u.findIndex((Ae)=>Ae.uid===o);if(K.config&&!d)d=Si(n.format,n.rule,K.config.map,u.map((Ae,ot)=>en(Ae.name)==="Rookie"?"Rookie "+(ot+1):en(Ae.name))),c=Date.now()+60000,i.begin(d,me);else if(!d)F()}if(!f||K.epoch!==g)return;if(R=Date.now()+21000,K.kind==="echo")L=Math.max(1,Math.min(1500,Date.now()-K.t));if(K.kind==="world"&&d){if(!K.g.loading)c=0;i.state(K.g)}}function C(){if(!u.every((K)=>K.again))return;for(let K of u)delete K.again;k()}function V(){if(S)return;let K=gr.endsWith(".workers.dev"),me=M=K?new WebSocket(gr+"/"+b.topic.split(":")[1]+"/squad/"+(s?"h":"g")):new WebSocket(gr,"mqtt"),Ae=setTimeout(()=>me.close(),6500);w=(K?Vl:Hl)(me,b.topic,s,o,()=>{if(me!==M||S)return;clearTimeout(Ae),x=!0,E=0,W()},(ot)=>{m=m.then(()=>b.read(ot)).then(le).catch(()=>{})}),me.onerror=()=>me.close(),me.onclose=()=>{if(clearTimeout(Ae),S||me!==M)return;if(x=!1,++E>4)return ee("Relay unavailable. Try Direct for 1v1.");v=setTimeout(V,Math.min(3500,450*2**E))}}function ne(){if(S)return;if(O()){let K=M,me=w;b.seal({uid:o,n:++p,epoch:g,kind:s?"ended":"leave"}).then((Ae)=>{if(K.readyState===1)me.publish(Ae)}).finally(()=>K.close())}else M?.close();S=!0,clearTimeout(v),clearInterval(ue)}function ee(K){if(!S)ne(),i.error(K)}let ue=setInterval(()=>{if(s&&d&&c&&!h()&&l.size<u.length){k();return}if(!s&&!h()&&Date.now()>R)return ee(f?"Host disconnected.":"No open room found. Check the link.");if(s&&!h()){for(let K=u.length-1;K>0;K--)if(Date.now()-P.get(u[K].uid)>20000)he(K)}if(W(),!s&&ce)H({kind:"again"})},1100),ce=!1;return Ru("cb04-"+r).then((K)=>{b=K,V()}).catch(()=>ee("Use the HTTPS game link to join.")),{kind:"party",rendered(){l.add(o)},get waiting(){return u.length-l.size},refresh(){U="",F()},close:ne,get ping(){return L},vote(K){if(a.vote=K,s)Y();else W()},ready(){if(a.ready=!a.ready,s)Y();else W()},rematch(){if(s)a.again=!0,C();else ce=!0,H({kind:"again"})},send(K){if(K.type==="state"&&s){if(!K.g.loading)c=0;I=K.g,H({kind:"world",g:K.g})}else if(K.type==="input"&&!s)H({kind:"controls",...K,ping:L,loaded:l.has(o)})}}}function s0(e,t,n,i,s,r){let o=(a)=>Math.tan(a*Math.PI/360);return(n===1?0.00108:0.00142)*i*o(e)/o(t)*(1+(r-1)*s)}class Lu{reset(){this.last=null,this.credit=72}constructor(){this.reset()}turn(e,t,n,i,s){if(![t,n,i,s].every(Number.isFinite))return;let r=Math.hypot(t,n);if(!r)return;let o=this.last===null?1/0:Math.max(0,i-this.last);if(this.last=i,r>520||o>180&&r>128)return;this.credit=Math.min(155,this.credit+o*13);let a=Math.min(this.credit,r)/r;this.credit-=r*a;let l=e.yaw+t*a*s;e.yaw=Math.atan2(Math.sin(l),Math.cos(l)),e.pitch=Math.max(-1.47,Math.min(1.47,e.pitch-n*a*s))}}function r0(e,t,n){let i=[],s=[],r=[],o=[],a=[],l=[],c=[];for(let[d,{leg:g,calf:f}]of t.entries()){let _=new ws,p=new ws;_.position.copy(g.position),p.position.copy(f.position),e.add(_),_.add(p),c.push(_,p);let m=[0.126,0.133,0.13,0.123,0.122,0.112,0.108,0.096,0.092,0.101,0.099,0.094,0.087,0.085,0.081];for(let y=0;y<m.length;y++)for(let M=0;M<=16;M++){let w=M*Math.PI/8,b=y*0.053,S=m[y]+0.004*Math.cos(y*2+M*0.78),x=i.length/3;i.push(_.position.x+S*Math.cos(w),_.position.y-b,S*1.12*Math.sin(w)),s.push(Math.cos(w),0.03,Math.sin(w)),r.push(M/16,b*1.5);let v=bs.clamp((b-0.29)/0.24,0,1);if(o.push(d*2,d*2+1,0,0),a.push(1-v,v,0,0),M&&y)l.push(x-18,x-17,x,x-18,x,x-1)}}let h=new pt;for(let[d,g,f]of[["position",i,3],["normal",s,3],["uv",r,2],["skinWeight",a,4]])h.setAttribute(d,new Ze(g,f));h.setAttribute("skinIndex",new ar(o,4)),h.setIndex(l);let u=new jr(h,n);return u.frustumCulled=!1,e.add(u),e.updateMatrixWorld(!0),u.bind(new lr(c)),()=>t.forEach(({leg:d,calf:g},f)=>{c[f*2].position.copy(d.position),c[f*2].quaternion.copy(d.quaternion),c[f*2+1].quaternion.copy(g.quaternion)})}var fa=new z;function ti(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;fa.copy(t),fa[i]=0,fa.normalize();let c=0.5*o/(o+a),h=1-fa.angleTo(e)/l;if(Math.sign(fa[n])===1)return h*c;else return a/(o+a)+c+c*(1-h)}class Wl extends kt{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,f=new z,_=0.5/r;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*s,h[p+1]=c.y*Math.sign(a.y)+l.y*s,h[p+2]=c.z*Math.sign(a.z)+l.z*s,u[p+0]=l.x,u[p+1]=l.y,u[p+2]=l.z,Math.floor(p/g)){case 0:f.set(1,0,0),d[m+0]=ti(f,l,"z","y",s,n),d[m+1]=1-ti(f,l,"y","z",s,t);break;case 1:f.set(-1,0,0),d[m+0]=1-ti(f,l,"z","y",s,n),d[m+1]=1-ti(f,l,"y","z",s,t);break;case 2:f.set(0,1,0),d[m+0]=1-ti(f,l,"x","z",s,e),d[m+1]=ti(f,l,"z","x",s,n);break;case 3:f.set(0,-1,0),d[m+0]=1-ti(f,l,"x","z",s,e),d[m+1]=1-ti(f,l,"z","x",s,n);break;case 4:f.set(0,0,1),d[m+0]=1-ti(f,l,"x","y",s,e),d[m+1]=1-ti(f,l,"y","x",s,t);break;case 5:f.set(0,0,-1),d[m+0]=ti(f,l,"x","y",s,e),d[m+1]=1-ti(f,l,"y","x",s,t);break}}static fromJSON(e){return new Wl(e.width,e.height,e.depth,e.segments,e.radius)}}var mM=new Wl(1,1,1,1,0.12);function gM(){let e=new Uint8Array(16384);for(let n=0;n<4096;n++){let i=211+Math.round(14*Math.sin((n%64+Math.floor(n/64))*1.57)+16*Math.cos(n*2.15));e.set([i,i,i,255],4*n)}let t=new ss(e,64,64);return t.needsUpdate=!0,t.magFilter=Zt,t.generateMipmaps=!0,t.minFilter=Kc,t}var o0=gM(),a0=new kt,Vi=new yi(1,16,12),xM=new As(1,1,1,24),Nu=new Map;function nt(e,t,n,i,s,r,o,a,l=a0){let c=Nu.get(t);if(!c){if(c=new Nt({color:t,roughness:0.72,metalness:0.16}),[5462348,3751217,4870470,5001284,2632744,2369834].includes(t))c.map=o0,c.bumpMap=o0,c.bumpScale=0.013,c.metalness=0;if([3357761,4015433,5726046].includes(t))c.metalness=0.48,c.roughness=0.32;Nu.set(t,c)}let h=new et(l===a0&&Math.min(r,o,a)>0.048?mM:l,c);return h.position.set(n,i,s),h.scale.set(r,o,a),e.add(h),h}function ii(e,t,n,i,s,r,o,a=!0){let l=nt(e,t,n,i,s,r,o,r,xM);if(a)l.rotation.x=Math.PI/2;return l}function Xl(e,t=[]){let n=new Map;for(let i of e.children){if(!i.isMesh||i.isInstancedMesh||i.isSkinnedMesh||t.includes(i))continue;let s=i.geometry.id+"/"+i.material.id;if(!n.has(s))n.set(s,[]);n.get(s).push(i)}for(let i of n.values()){if(i.length<2)continue;let s=i[0],r=new vn(s.geometry,s.material,i.length);i.forEach((o,a)=>{o.updateMatrix(),r.setMatrixAt(a,o.matrix),e.remove(o)}),e.add(r)}return e}function _M(e=!0){let t=new at,n=5396299,i=1646114,s=3357761,r=5726046,o=(...u)=>nt(t,...u),a=(...u)=>ii(t,...u);o(5396299,0,0,-0.45,0.088,0.12,0.84),o(1646114,0,0.062,-0.42,0.073,0.028,0.7),o(5396299,0,-0.02,-0.03,0.106,0.17,0.29),t.userData.mag=o(1646114,0,-0.11,-0.35,0.074,0.16,0.12),a(3357761,0,0.02,-1.02,0.025,0.5),a(1646114,0,0.02,-1.31,0.045,0.28);for(let u=0;u<8;u++)a(3357761,0,0.02,-1.245-u*0.018,0.046,0.005);for(let u=0;u<22;u++)o(3357761,0,0.082,-0.15-u*0.028,0.086,0.012,0.015);for(let u of[-1,1]){for(let d=0;d<9;d++)o(1646114,0.044*u,0.008,-0.51-d*0.04,0.004,0.032,0.027);for(let d of[-0.18,-0.39])o(1646114,u*0.022,0.118,d,0.026,0.088,0.05),o(5726046,u*0.035,0.109,d,0.015,0.015,0.015)}let l=0.16;a(1646114,0,l,-0.32,0.052,0.5),a(3357761,0,l,-0.53,0.081,0.17);for(let u of[-0.61,-0.5,-0.4,-0.19,-0.12,-0.1,-0.065])a(1646114,0,l,u,u<-0.49?0.084:0.069,0.019);a(1646114,0,l,-0.098,0.08,0.12),a(5726046,0,l,-0.04,0.078,0.008),a(1646114,0,l,-0.036,0.071,0.009);let c=a(1587011,0,l,-0.03,0.063,0.005);c.material=new nn({vertexShader:`varying vec3 v;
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
      }`});for(let u=0;u<44;u++){let d=u*2*Math.PI/44;o(3357761,0.08*Math.sin(d),l+0.08*Math.cos(d),-0.12,0.006,0.006,0.048)}a(3357761,0,0.222,-0.28,0.046,0.095,!1),a(1646114,0,0.258,-0.28,0.053,0.039,!1),a(1646114,0.056,l,-0.28,0.043,0.08).rotation.z=Math.PI/2;for(let u=0;u<25;u++){let d=u*2*Math.PI/25;o(u%5===0?16116683:5726046,0.053*Math.sin(d),0.254,-0.28+0.053*Math.cos(d),0.003,u%5===0?0.018:0.009,0.003)}let h=new at;if(t.add(h),nt(h,3357761,0.078,0.054,-0.2,0.12,0.018,0.018),nt(h,1646114,0.132,0.054,-0.2,0.033,0.03,0.03,Vi),t.userData.bolt=h,e){let u=t.children.length;o(5001284,-0.19,-0.23,-0.39,0.129,0.142,0.5).rotation.set(0.69,-0.67,0.2),o(1646114,-0.075,-0.117,-0.528,0.13,0.13,0.14,Vi);for(let g=0;g<4;g++)o(2567981,0.048,-0.038,-0.51-g*0.033,0.026,0.069,0.017,Vi);l0(t,u),o(1646114,0.09,-0.117,-0.12,0.092,0.115,0.16,Vi);for(let g=0;g<3;g++)o(3423286,0.134,-0.115,-0.15+g*0.043,0.05,0.055,0.021,Vi)}return Xl(t,[t.userData.mag])}function pa(e,t=!0){if(la)return Eu(e,t);if(e===2)return _M(t);let n=new at,i=e===1,s=e===3,r=1580064,o=4015433,a=2633004,l=6777703,c=2632744,h=(...p)=>nt(n,...p),u=(...p)=>ii(n,...p),d=s?6501406:4868411,g=(p,m,y,M,w,b,S,x)=>{let v=h(4870470,p,m,y,M,w,b);return v.rotation.set(S,x,0),v},f=new at;n.add(f),n.userData.mag=f;let _=(...p)=>nt(f,...p);if(i){_(r,0,-0.137,-0.024,0.054,0.141,0.061).rotation.x=-0.25,_(o,0,-0.202,-0.015,0.069,0.017,0.085);let p=new at;n.add(p),n.userData.slide=p;let m=(...y)=>nt(p,...y);m(o,0,0.02,-0.14,0.062,0.059,0.28),m(r,0,0.051,-0.135,0.056,0.012,0.265),m(a,0,0.018,0.002,0.054,0.046,0.013),m(r,0,0.048,-0.18,0.038,0.021,0.046);for(let y of[-1,1]){for(let M=0;M<8;M++)m(r,y*0.031,0.018,-0.02-M*0.006,0.003,0.043,0.0025).rotation.x=0.17;m(r,y*0.019,0.064,-0.026,0.02,0.022,0.024),m(13041651,y*0.016,0.066,-0.013,0.006,0.006,0.002)}m(r,0,0.064,-0.256,0.01,0.02,0.014),m(16742957,0,0.069,-0.247,0.005,0.009,0.004),h(a,0,-0.027,-0.126,0.061,0.04,0.23),h(r,0,-0.112,-0.038,0.065,0.168,0.081).rotation.x=-0.25,h(o,0,-0.083,-0.098,0.024,0.016,0.082),h(a,0,-0.067,-0.136,0.023,0.044,0.012),u(r,0,0.019,-0.273,0.019,0.041)}else{let p=s?-0.62:-0.83;if(h(o,0,-0.006,-0.173,0.086,0.101,0.35),h(r,0,0.045,-0.167,0.09,0.031,0.34),h(a,0,-0.098,-0.08,0.069,0.16,0.087).rotation.x=-0.32,h(d,0,0.012,-0.42,0.087,0.095,s?0.22:0.38),u(r,0,0.013,p+0.125,0.024,0.33),u(o,0,0.013,p-0.027,0.034,0.09),s){u(o,0,0.065,-0.402,0.026,0.3);for(let m of[-0.33,-0.46,-0.516])h(r,0,0.024,m,0.091,0.126,0.02);for(let m=0;m<9;m++){let y=m/9;_(a,0,-0.07-0.171*y,-0.237-0.093*y*y,0.066,0.041,0.113).rotation.x=0.75*y}for(let m=0;m<8;m++)h(9062948,0,-0.021,-0.34-m*0.02,0.089,0.032,0.017);h(r,0,0.059,-0.57,0.018,0.134,0.022)}else{for(let m=0;m<8;m++)h(r,0,0.026,-0.353-m*0.03,0.091,0.014,0.02),h(l,0,-0.002,-0.353-m*0.03,0.091,0.009,0.017);_(r,0,-0.138,-0.257,0.071,0.23,0.127).rotation.x=0.17;for(let m=0;m<7;m++)_(o,0,-0.085-m*0.024,-0.247-m*0.004,0.074,0.006,0.121)}for(let m=0;m<25;m++)h(o,0,0.065,-0.015-m*0.018,0.086,0.01,0.011);for(let m of[-1,1]){for(let y=0;y<4;y++)h(l,m*0.044,-0.01,-0.05-y*0.073,0.006,0.011,0.012);h(r,m*0.026,0.087,-0.127,0.017,0.045,0.065)}if(h(r,0,0.094,-0.129,0.106,0.026,0.075),s){for(let m of[-1,1])h(o,m*0.048,0.145,-0.127,0.012,0.088,0.047);h(o,0,0.187,-0.127,0.095,0.013,0.047)}else{for(let m=0;m<20;m++){let y=m*Math.PI/10;h(m%2?r:a,0.055*Math.cos(y),0.154+0.055*Math.sin(y),-0.132,0.012,0.021,0.099).rotation.z=y}h(r,0.064,0.151,-0.13,0.038,0.044,0.049),u(o,0,0.215,-0.129,0.024,0.02,!1)}}if(t)for(let p of[-1,1]){let m=n.children.length,y=!i&&p<0,M=y?-0.425:-0.052,w=y?-0.057:p*0.044,b=y?-0.068:-0.119;g(p*0.147,-0.265,M+0.177,0.129,0.13,0.46,0.65,p*0.48),h(c,w,b,M,0.079,0.085,0.104,Vi);for(let S=0;S<4;S++)h(S%2?3291701:c,y?0.022:w*0.8,b+0.046-S*0.027,M-0.055,0.055,0.021,0.041,Vi);if(h(r,w,b-0.046,M+0.063,0.134,0.052,0.071).rotation.x=0.56,p<0)l0(n,m)}return Xl(n)}function l0(e,t){let n=new at;for(let i of e.children.slice(t))n.add(i);e.add(n),e.userData.support=n;for(let i=0;i<3;i++)nt(n,3423028,-0.098,-0.109-i*0.012,-0.379,0.09,0.015,0.053,Vi)}function c0(e,t,n){if(e.userData.field)return kl(e,t);let{mag:i,support:s,bolt:r,slide:o}=e.userData,a=1-t.reload/(t.reloadLength||1),l=Math.min(1,n*2),c=Math.max(0,Math.sin((a-0.18)*Math.PI/0.61))*(a<0.8?1:0);if(i)i.userData.rest??=i.position.clone(),i.position.copy(i.userData.rest),i.position.y-=c*0.29,i.position.x-=c*0.065,i.rotation.z=c*(t.emptyReload?0.5:0.22);if(s)s.position.set(-c*0.05,-c*0.27-0.06*l,l*[0.19,0,0.17,0.17][t.weapon]),s.rotation.z=l*0.18;if(r)r.rotation.z=0.8*Math.max(0,1-Math.abs(t.cool-0.86)*2.3);if(o&&t.ammo===0)o.position.z=0.037}function ni(e,t,n,i,s,r,o,a=r){return nt(e,t,n,i,s,r,o,a,Vi)}function po(){if(la)return Km();let e=new at,t=new at,n=new at;e.add(t),t.add(n),n.position.set(0,1.43,0);let i=3751217,s=5462348,r=2369834,o=1448730,a=15226659,l=[];for(let f of[-1,1]){let _=new at,p=new at;e.add(_),_.position.set(f*0.125,0.86,0),_.add(p),p.position.y=-0.41,l.push({leg:_,calf:p}),nt(_,i,f*0.084,-0.203,0.005,0.1,0.161,0.17),ni(p,r,0,-0.023,-0.084,0.094,0.104,0.055),ni(p,o,0,-0.359,-0.046,0.11,0.105,0.182),nt(p,o,0,-0.422,-0.051,0.181,0.041,0.281),ni(n,s,f*0.237,-0.083,-0.092,0.091,0.209,0.11).rotation.x=0.48,ii(n,a,f*0.237,-0.104,-0.096,0.1,0.062,!1).rotation.x=0.48,ni(n,i,f*0.183,-0.09,-0.311,0.075,0.088,0.229).rotation.x=0.54,ni(n,o,f*0.122,0.046,-0.468,0.081,0.076,0.112),ni(t,r,f*0.16,1.363,-0.132,0.051,0.15,0.09)}ni(t,s,0,1.14,0,0.26,0.399,0.21),nt(t,r,0,1.212,0,0.449,0.416,0.403),nt(t,i,0,1.225,0.224,0.4,0.5,0.124);for(let f=-1;f<=1;f++)nt(t,s,f*0.141,1.121,-0.21,0.131,0.218,0.092),nt(t,i,f*0.141,1.19,-0.263,0.134,0.058,0.023);for(let f=0;f<3;f++)nt(t,4409407,0,1.3+f*0.032,-0.205,0.354,0.015,0.019);ni(t,o,0,1.61,-0.047,0.157,0.201,0.164),ni(t,10121814,0,1.648,-0.189,0.114,0.038,0.022),nt(t,1318434,0,1.651,-0.206,0.193,0.035,0.022),ni(t,i,0,1.756,-0.03,0.191,0.142,0.191),nt(t,r,0,1.714,-0.058,0.35,0.045,0.377);for(let f of[-1,1])ni(t,r,0.154*f,1.64,-0.018,0.052,0.085,0.065);nt(t,i,0,1.755,-0.234,0.127,0.065,0.054);let c=[0,1,2,3].map((f)=>{let _=pa(f,!1);return _.scale.setScalar(0.8),_.position.set(0.058,0.06,-0.258),n.add(_),_}),h=ni(n,16777215,0.066,0.12,-0.8,0.055,0.055,0.055);h.material=new ft({color:16767878});let u=nt(t,12286258,0,1.15,0.36,0.5,0.47,0.21);for(let f of[-1,1]){nt(t,5534331,f*0.057,1.652,-0.214,0.101,0.049,0.025,Vi),nt(t,13293258,f*0.057,1.669,-0.235,0.069,0.005,0.006),nt(t,i,f*0.139,1.222,-0.241,0.043,0.37,0.027),nt(t,o,f*0.172,1.674,0.031,0.06,0.155,0.107);for(let _=0;_<4;_++)nt(t,r,f*0.181,1.01+_*0.051,-0.221,0.057,0.025,0.046)}for(let f=-3;f<=3;f++)nt(t,4409407,f*0.021,1.56,-0.198,0.012,0.042,0.031);Xl(t,[u]),Xl(n,[h]);let d=new et(new hr(0.48,22),new ft({color:463382,transparent:!0,opacity:0.33,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=0.06,e.add(d);let g=r0(e,l,Nu.get(s));return e.traverse((f)=>{if(f.isMesh&&f!==d)f.castShadow=!0}),e.userData={upper:t,legs:l,flame:h,bag:u,rig:n,guns:c,shadow:d,skin:g},e}function mo(e,t,n,i,s=0){if(e.userData.field)return Jm(e,t,n,i,s);let{upper:r,legs:o,flame:a,bag:l,rig:c,guns:h}=e.userData,u=e.userData,d=Math.max(0,n-(u.time??n));u.time=n;let g=d>0.3||!d?1:1-Math.exp(-d*14);u.stride=(u.stride||0)+(Math.min(1,t.speed/3)-(u.stride||0))*g,u.crouch=(u.crouch||0)+(Number(t.low)-(u.crouch||0))*g,u.shadow.visible=s<0.1;let f=u.stride,_=t.walk,p=u.crouch,m=Math.min(1,Math.max(0,1-(n-t.hitAt)/0.24));e.position.set(t.x,bt(t.x,t.z)+0.22*s,t.z),e.rotation.set(-0.18*s,-t.yaw,s*1.46,"YXZ"),r.position.y=-0.59*p+Math.cos(_*2)*0.021*f+Math.sin(n*3)*0.006,r.rotation.set(-0.038*f+0.112*m,0.062*Math.sin(_)*f,-t.lean*0.048+0.22*m+0.24*s),o.forEach(({leg:y,calf:M},w)=>{let b=_+w*Math.PI,S=0.09+Math.max(0,Math.cos(b))*0.86*f+p*1.71+0.45*s;y.position.y=0.855-p*0.39,y.rotation.z=(w?1:-1)*(0.08+p*0.28+s*0.27)+Math.cos(b)*t.lean*0.32,y.rotation.x=S*0.5+Math.sin(b)*f*(p?0.29:0.53),M.rotation.x=-S;let x=0.05*Math.max(0,Math.cos(b))*f;y.position.y=0.84-0.32*p+x-0.07*Math.abs(Math.sin(b))*f,M.rotation.z=s*(w?-0.47:0.28)}),u.skin(),l.visible=i,c.position.y=1.43-(t.using?0.24:0)-Math.min(0.2,s*0.3),c.rotation.x=t.pitch+t.kick*2-(t.reload?0.64:t.draw?0.53:t.scope?0.005:0.19)-f*0.085-0.53*s,c.rotation.z=(t.reload?0.65:0)+Math.cos(_)*f*0.074,h.forEach((y,M)=>y.visible=M===t.weapon),a.visible=t.hp>0&&t.kick>0.017,a.position.z=[-0.99,-0.515,-1.43,-0.795][t.weapon],a.scale.setScalar(0.088)}class Du{constructor(e){this.renderer=new ta({canvas:e,alpha:!0,antialias:!0}),this.camera=new Tt(31,1,0.01,20),this.scene=new Jn;let t=new Cn(16768946,3.5);t.position.set(-1,3,2);let n=new Cn(11265791,5);n.position.set(1,1,-2),this.models=lt.map((i,s)=>pa(s,!1)),this.person=po(),this.scene.add(t,n,new Fi(13297407,5392969,1.7),...this.models,this.person)}draw(e,t,n){if(e-(this.last??-40)<40)return;this.last=e;let i=e/1000,s=this.renderer.domElement,r=s.clientWidth,o=s.clientHeight;if(!o||!r)return;if(r!==this.w||o!==this.h)this.w=r,this.h=o,this.renderer.setSize(r,o,!1),this.camera.aspect=r/o,this.camera.updateProjectionMatrix();this.person.visible=n;for(let[a,l]of this.models.entries())l.visible=a===t&&!n;if(n)this.camera.position.set(0,1.27,3.9),this.camera.lookAt(0,1,0),mo(this.person,{x:0,z:0,walk:0,low:!1,speed:0,hp:100,hitAt:-10,weapon:t,kick:0,yaw:Math.PI-0.4+Math.sin(i*0.54)*0.4,pitch:-0.07,lean:0},i,!1);else{let a=this.models[t],l=[0.46,0.15,0.66,0.33][t],c=1.22+0.48*Math.sin(i*0.62);a.rotation.set(0.08,c,-0.12,"YXZ"),a.position.copy(new z(0,0,l).applyQuaternion(a.quaternion)),this.camera.position.set(0,0.12,[1.75,0.78,2.67,1.62][t]/Math.min(1,this.camera.aspect*0.67)),this.camera.lookAt(0,0,0)}this.renderer.render(this.scene,this.camera)}}var h0={device:0,speeds:[1,1],fov:68,quality:1,zoomIndex:1,reticle:0,metrics:!1,minimal:!1,ads:[1,1,1,1],skin:0,binds:{},past:[],totals:{shots:0,hits:0,headshots:0,damage:0,longest:0,extractions:0}};function u0(e,t,n,i,s){for(let r of Object.keys(e.totals)){let o=Number.isFinite(i[r])?Math.max(0,i[r]):0;if(r==="longest")e.totals[r]=Math.max(o,e.totals[r]);else e.totals[r]+=o}e.past.unshift({mode:t,score:n,opponent:s}),e.past.length=Math.min(10,e.past.length)}var go={KeyW:"Forward",KeyA:"Left",KeyS:"Back",KeyD:"Right",Space:"Aim",KeyF:"Fire",KeyR:"Reload",KeyC:"Crouch",KeyE:"Interact",KeyQ:"Camera",KeyI:"Inspect",KeyV:"Optical zoom",KeyB:"Reticle",ShiftLeft:"Sprint / steady"};function ql(e,t){if(e==="ShiftRight")e="ShiftLeft";return Object.keys(go).find((n)=>(t[n]||n)===e)||(go[e]?"Unbound":e)}var Je=0.016666666666666666;var xo=9.81,gt=(e,t,n)=>Math.min(n,Math.max(t,e)),It=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),In=(e)=>bt(e.x,e.z,e.map)+(e.low?1.04:1.64),d0=(e,t)=>({x:t.x-e.x,y:t.y-e.y,z:t.z-e.z});function Pn(e={}){let t=(i)=>Number.isFinite(e?.[i])?e[i]:0,n={yaw:t("yaw")%(2*Math.PI),pitch:gt(t("pitch"),-1.47,1.47),x:gt(t("x"),-1,1),z:gt(t("z"),-1,1)};for(let i of["scope","held","fire","run","low","reload","use","focus"])n[i]=!!e?.[i];if(n.fire&&Number.isFinite(e?.ray?.yaw)&&Number.isFinite(e?.ray?.pitch))n.ray={yaw:e.ray.yaw%(2*Math.PI),pitch:gt(e.ray.pitch,-1.6,1.6)};if(n.fire&&Number.isSafeInteger(e.shot)&&e.shot>0)n.shot=e.shot;if(ei(e?.slot))n.slot=e.slot;return n}function f0(e="duel",t=0,n=[Ct,Ct],i){let s=e==="duel"&&i?Si(i.format,i.rule,i.map,i.names):Si(0,2,0,["You","Opponent"]),r=s.names.map((a,l)=>l);if(e==="duel")n=r.map(()=>Ct);let o={mode:e,...s,loadout:n.map((a)=>e==="heist"&&ei(a)?a:Ct),stats:r.map(()=>({kills:0,deaths:0,shots:0,hits:0,headshots:0,extractions:0,damage:0})),robber:t,round:1,scores:r.map(()=>0),time:0,phase:"ready",timer:3,events:[]};return m0(o),o}function p0(e,t,n=0){let i=e.mode==="heist",s=sn(e,t),r=n?[2,-7,10,-10][n%4]:e.round%2?2:-6,o=e.format===1?(t<2?-8:9)+(n%2?2:0):r,a=(i?e.robber===t:s%2===0)?1:-1;return{id:t,deck:s,map:e.map,life:n,shield:n?1.35:0,x:i?0:a*(s>=2?82:o),z:i?a===1?25:-17:a*(s>=2?-o:82),yaw:(a===1?0:Math.PI)-(s>=2?Math.PI/2:0),pitch:0,low:!1,scope:0,stamina:100,hp:100,...Hm(e.loadout[t]),...e.mode==="duel"&&e.rule===2?{spare:10}:{},cool:0,reload:0,speed:0,steady:!1,winded:!1,kick:0}}function m0(e){e.players=e.names.map((t,n)=>p0(e,n)),Object.assign(e,{broken:[],open:[!1,!1],power:!0,escape:Gm[e.round===1?0:1+Math.floor(Math.random()*2)],alarmAt:0,replay:null,loot:!1,progress:0,bullets:[],timer:3,phase:"ready",reason:"",winner:-1})}function Fu(e,t){let n=(0.00145+0.003*(1-e.stamina/100)+e.speed*0.0016)*(e.low?0.68:1)*(e.steady?0.11:1);return{yaw:e.yaw+(e.drift||0)+Math.sin(1.73*t)*n,pitch:e.pitch+Math.cos(2.82*t)*n*0.64+e.kick}}function Yl(e,t,n,i,s,r){e.yaw=t.yaw,e.pitch=t.pitch,e.low=t.low;let o=t.run&&t.z>0&&!e.low&&!t.scope&&!e.winded;if(e.steady=t.focus&&t.scope&&!e.winded&&!e.reload,e.stamina=gt(e.stamina+s*(o?-16:e.steady?-21:10),0,100),!e.stamina)e.winded=!0;if(e.stamina>23)e.winded=!1;e.scope=t.scope&&!e.reload&&!e.draw?e.scope+s:0;let l=(o?6.1:e.low?1.55:t.scope?1.3:3.25)*(i?0.8:1)*s/Math.max(1,Math.hypot(t.x,t.z)),c=Math.cos(t.yaw),h=Math.sin(t.yaw),[u,d,g,f]=Bl(n,e.deck??e.id,r?.map),_=gt(e.x+(t.x*c+t.z*h)*l,u,d),p=gt(e.z+(t.x*h-t.z*c)*l,g,f),m={x:e.x,z:e.z},y=r&&n==="heist"?kn[n].boxes.concat(bu(r)):n==="heist"?kn[n].boxes:ki(r?.map,r?.format===2);if(!ho(y,_,e.z))e.x=_;if(!ho(y,e.x,p))e.z=p;e.speed=It(e,m)/s,e.walk+=It(e,m)*(e.low?6:4.4),e.lean+=(t.x-e.lean)*Math.min(1,s*10)}function yM(e,t,n){if(e.mode==="heist")wu(t,n.slot);let i=lt[t.weapon];if(t.drift=(t.drift||0)*Math.exp(-Je*9),t.kick*=Math.exp(-Je*(t.weapon===Ct?7:14)),t.cool=Math.max(0,t.cool-Je),t.draw>0){t.draw=Math.max(0,t.draw-Je);return}if(t.reload>0){if(t.reload=Math.max(0,t.reload-Je),!t.reload){let d=Math.min(t.spare,i.capacity-t.ammo);t.ammo+=d,t.spare-=d}return}if(t.cool>0.000001)return;if(n.reload&&t.ammo<i.capacity&&t.spare){t.emptyReload=!t.ammo,t.reloadLength=t.reload=i.reload*(t.emptyReload?1.14:1),t.scope=0,e.events.push({type:"reload",id:t.id,slot:t.weapon});return}if(!(n.fire||i.auto&&n.held)||!t.ammo)return;t.shield=0;let s=n.fire&&n.ray?n.ray:Fu(t,e.time),r=t.scope>=i.ads?t.weapon===Ct?0:i.spread:i.hip,o=s.yaw+(Math.random()-0.5)*r,a=s.pitch+(Math.random()-0.5)*r,l=i.velocity*Math.cos(a),c={x:t.x,y:In(t),z:t.z},h={...c,origin:c,id:t.id,slot:t.weapon,vx:Math.sin(o)*l,vy:Math.sin(a)*i.velocity,vz:-Math.cos(o)*l,life:0,from:e.players.map(({x:d,z:g,yaw:f,walk:_,low:p})=>({x:d,z:g,yaw:f,walk:_,low:p}))};e.bullets.push(h),e.events.push({type:"fire",id:t.id,slot:t.weapon,...c}),e.stats[t.id].shots++,t.ammo--,t.cool=i.interval;let u=[[0.13,-0.22,0.17],[-0.17,0.12],[0.08],[-0.31,0.18,0.41,-0.19,0.27,0.34,-0.45]][t.weapon];t.drift+=u[(i.capacity-t.ammo-1)%u.length]*i.recoil,t.firedAt=e.time,t.report={x:t.x,z:t.z},t.kick=Math.min(0.1,t.kick+i.recoil)}function Uu(e,t,n){if(e.phase="result",e.timer=4,e.reason=n,e.winner=t,t>=0&&e.rule!==1)g0(e,t)}function g0(e,t){e.scores.forEach((n,i)=>{if(sn(e,i)===sn(e,t))e.scores[i]++})}function vM(e,t,n,i){let s={x:t.vx*Je,y:t.vy*Je-xo*Je*Je*0.5,z:t.vz*Je};t.vy-=xo*Je,t.life+=Je;let r=Mi(e.mode,t,s,0,e),o="";if(s.y<0&&(e.mode==="heist"&&Math.min(t.z,t.z+s.z)>=-18||Math.abs(t.z)>64||e.format===2&&Math.abs(t.x)>64)&&t.y+s.y<0)r=Math.min(r,-t.y/s.y);let a;for(let l of e.players){if(sn(e,l.id)===sn(e,t.id)||l.shield>0||!l.hp)continue;let c=n?.lookup(l.id,i?.[t.id]||0)||l,h=In(c);for(let[u,d,g,f]of[["Headshot",h,0.34,0.36],["Chest",h-0.46,0.54,0.56],["Leg",(h+bt(c.x,c.z,e.map)-0.74)/2,0.48,h-bt(c.x,c.z,e.map)-0.74]]){let _=ra(t,s,{x:c.x,y:d,z:c.z,w:g,h:f,d:g});if(_<r)r=_,o=u,a=l}}if(e.mode==="heist"||e.map===3)(e.map===3?sa:lo).forEach((l,c)=>{if(e.broken.includes(c)||ra(t,s,l)>=r)return;e.broken.push(c),e.events.push({type:"shatter",...l})});for(let l of["x","y","z"])t[l]+=s[l]*Math.min(r,1);if(!o&&!t.pass&&e.players.some((l)=>l.id!==t.id&&It(t,l)<4&&Math.abs(t.y-In(l))<2.2))t.pass=!0,e.events.push({type:"near",id:t.id,x:t.x,z:t.z});if(r===1/0)return t.life<0.55;if(e.events.push({type:o?"blood":"dust",x:t.x,y:t.y,z:t.z,id:t.id,victim:a?.id}),o){let l=lt[t.slot].damage[o==="Headshot"?0:o==="Chest"?1:2],c=e.stats[t.id];if(c.hits++,c.damage+=Math.min(l,a.hp),a.hitAt=e.time,a.hp=Math.max(0,a.hp-l),!a.hp){if(o==="Headshot")c.headshots++;let h=t.life-Je*(1-r),u=Math.round(It(t,t.origin));if(c.longest=Math.max(c.longest||0,u),c.kills++,e.stats[a.id].deaths++,a.down=e.time,a.speed=0,e.frag={at:e.time,by:t.id,victim:a.id,zone:o,meters:u},e.rule===1){if(g0(e,t.id),e.scores[t.id]<e.goal)return!1}else if(e.players.some((d)=>d.hp&&sn(e,d.id)!==sn(e,t.id)))return!1;e.replay={victim:a.id,damage:l,id:t.id,slot:t.slot,origin:t.origin,from:t.from[a.id],impact:{x:t.x,y:t.y,z:t.z},flight:h,meters:u,zone:o},Uu(e,t.id,o+"  /  "+u+" m")}}return!1}function Zl(e,t,n,i){if(n?.record(e),e.phase==="over")return;if(e.time+=Je,e.timer-=Je,e.phase==="ready"&&e.mode==="heist")for(let s of e.players)wu(s,t[s.id]?.slot),s.draw=0;if(e.phase!=="live"){if(e.timer<=0)if(e.phase==="ready")e.phase="live",e.timer=e.mode==="heist"?150:[65,600,150][e.rule];else if(Math.max(...e.scores)>=e.goal)e.phase="over";else e.round++,e.robber=1-e.robber,m0(e);return}for(let s of e.players){if(!s.hp){if(e.rule===1&&e.time-s.down>=2.5)e.players[s.id]=p0(e,s.id,s.life+1);continue}s.shield=Math.max(0,s.shield-Je);let r=t[s.id];if(Yl(s,r,e.mode,e.loot&&s.id===e.robber,Je,e),e.mode==="heist"&&r.use&&!s.using){if(cs.forEach((o,a)=>{if(Math.abs(s.x-o.x)<2.45&&Math.abs(s.z-o.z)<2.1&&(!e.open[a]||!e.players.some((l)=>ho([o],l.x,l.z))))e.open[a]=!e.open[a]}),It(s,{x:13,z:0})<2.55)e.power=!e.power}s.using=r.use,yM(e,s,r)}if(e.bullets=e.bullets.filter((s)=>e.phase==="live"&&vM(e,s,n,i)),e.phase!=="live")return;if(e.mode==="heist"){let s=e.players[e.robber],r=e.loot?e.escape:co;if(It(s,r)<2.65&&t[s.id].use&&s.speed<0.3){if(e.progress+=Je/(e.loot?1.5:4),e.progress>=1)if(e.loot)e.stats[e.robber].extractions++,Uu(e,e.robber,"Cash extracted");else e.progress=0,e.loot=!0,e.alarmAt=e.time,e.events.push({type:"alarm"})}else e.progress=0}if(e.rule===1&&e.timer<=0)e.timer=600;if(e.phase==="live"&&e.timer<=0)Uu(e,e.mode==="heist"?1-e.robber:-1,e.mode==="heist"?"Bank secured":"Time expired")}class Ou{constructor(){this.reset()}reset(){this.round=0,this.time=-1,this.frames=[],this.previous=null}draw(e,t,n,i,s,r){if(e.phase!=="live"||!e.players[t].hp)return this.reset(),e;if(e.round!==this.round)this.reset(),this.round=e.round;if(e.time!==this.time){if(this.time=e.time,this.frames.push({t:s,players:e.players}),this.frames.length>8)this.frames.shift()}let o={...e.players[t]},a=gt((r||50)*0.001+(s-this.frames.at(-1).t)/1000,0,0.16);while(a>0)Yl(o,n,e.mode,e.loot&&e.robber===t,Math.min(Je,a),e),a-=Je;if(this.previous&&It(this.previous,o)<1.3){let g={...this.previous};Yl(g,n,e.mode,e.loot&&e.robber===t,Math.max(0.001,i),e);for(let f of["x","z"])o[f]+=(g[f]-o[f])*Math.exp(-i*14)}this.previous=o;let l=s-65;while(this.frames.length>2&&this.frames[1].t<l)this.frames.shift();let[c,h=c]=this.frames,u=gt((l-c.t)/Math.max(1,h.t-c.t),0,1),d=e.players.map((g,f)=>{if(f===t)return o;let _=c.players[f],p=h.players[f];if(_.life!==p.life||g.hp===0)return g;let m={...p};for(let M of["x","z","walk","pitch","lean"])m[M]=_[M]+(p[M]-_[M])*u;let y=p.yaw-_.yaw;return m.yaw=_.yaw+Math.atan2(Math.sin(y),Math.cos(y))*u,m});return{...e,players:d}}}class Bu{poses=[];record(e){if(this.round!==e.round)this.round=e.round,this.poses=[];if(this.poses.push(e.players.map(({x:t,z:n,low:i,map:s})=>({x:t,z:n,low:i,map:s}))),this.poses.length>16)this.poses.shift()}lookup(e,t){return this.poses.at(-1-Math.min(this.poses.length-1,Math.round(gt(t,0,180)/1000/Je)))?.[e]}}var MM=["M6 15H24L32 11H47V8H59V12H91L96 15H109V13H115V20H95V22H63L66 36H55L51 24H41L37 34H29L32 22H23L8 27H5Z M39 11V5H51V11Z","M29 11H34V8H38V11H80V8H84V19H59L55 24H47L43 36H28L34 20H29Z M49 19V22H54L56 19Z","M3 18H26L36 15H67V17H101V15H117V20H72L62 24H48V30H39V23H34L30 33H23L26 23L3 28Z M31 8L39 9H53L61 6V14L53 12H47V16H42V12H31Z","M15 13H48L55 10H74L76 14H90V8H94V15H106V20H75L68 23H59Q59 30 68 34L56 38Q49 34 48 23H36L31 35H22L26 22H15Z M38 14V7H51V13Z"];function zu(){return'<fieldset id="loadout"><legend>Starting weapon</legend><div>'+lt.map((e,t)=>'<button type="button" data-slot="'+t+'"><b>'+(t+1)+"</b><span>"+e.name+'</span><svg viewBox="0 0 120 40" aria-hidden="true"><path d="'+MM[t]+'" fill-rule="evenodd"/></svg></button>').join("")+'</div><small id="spec"></small></fieldset>'}function x0(e,t){let n=document.getElementById("loadout");if(!n)return;let i=[...n.querySelectorAll("button")];function s(r){let o=lt[r];i.forEach((a,l)=>a.setAttribute("aria-pressed",String(r===l))),n.querySelector("small").textContent=o.detail+"   /   "+o.capacity+" rounds"}i.forEach((r,o)=>r.onclick=()=>{s(o),t(o)}),s(e)}class Kl{frames=[];capture(e){if(e.round!==this.round||e.time<this.end)this.frames=[],this.round=e.round,this.end=-1;if(e.phase!=="live"||e.time-this.end<0.048)return;if(this.frames.push({at:e.time,players:e.players.map((t)=>({...t}))}),this.end=e.time,this.frames.length>46)this.frames.shift()}sample(e,t){if(!this.frames.length)return null;let n=this.end-e.replay.flight-1.55*(1-t),i=this.frames.findIndex((a)=>a.at>=n);if(i===-1)i=this.frames.length-1;let s=this.frames[i],r=this.frames[Math.max(0,i-1)],o=gt((n-r.at)/Math.max(0.001,s.at-r.at),0,1);return r.players.map((a,l)=>{let c=s.players[l],h={...a};for(let d of["x","z","walk","pitch","kick","lean","speed"])h[d]+=o*(c[d]-a[d]);let u=c.yaw-a.yaw;return h.yaw+=o*Math.atan2(Math.sin(u),Math.cos(u)),h})}}function ku(e,t){let{origin:n,impact:i,flight:s}=e;return new z(n.x+(i.x-n.x)*t,n.y+(i.y-n.y)*t+xo*0.5*s*s*t*(1-t),n.z+(i.z-n.z)*t)}function _0(e){let t=e.replay,n=4-e.timer-0.12;if(!t||e.phase!=="result"||n<0||n>2.48)return null;let i=n/2.48,s=n<0.59,r=1-(1-gt((n-0.59)/1.15,0,1))**1.8,o=e.players[t.victim??1-t.id],a=t.from,l=(u)=>a[u]+(o[u]-a[u])*r,c={...o,x:l("x"),z:l("z"),walk:l("walk"),hp:r<1?100:0,hitAt:r<1?-10:1.74,low:r<0.5?a.low:o.low},h=gt((n-1.74)/0.68,0,1);return{time:i,intro:s,elapsed:n,u:r,target:c,fall:h*h*(3-2*h),point:ku(t,r)}}class Gu{constructor(){this.trail=new et(new As(0.008,0.001,1,7),new ft({color:16761946,transparent:!0,opacity:0.87})),this.round=new et(new yi(1,14,10),new Nt({color:15707495,metalness:0.63,roughness:0.23,emissive:6628352}))}stage(e,t,n,i){let s=n.replay,r=ku(s,1).sub(ku(s,0)),o=r.length();r.normalize();let a=new z(-r.z,0,r.x).normalize(),l=(n.round+s.id+s.slot)%2?1:-1;a.multiplyScalar(l);let c=i.point;if(i.intro&&i.shooter){this.clear();let _=i.shooter,p=new z(_.x,bt(_.x,_.z,n.map)+(_.low?0.93:1.45),_.z),m=r.clone().multiplyScalar(-1.8+i.elapsed).addScaledVector(a,0.89);m.y=0.38,t.position.copy(p).addScaledVector(m,Math.min(1,Mi(n.mode,p,m,0,n)*0.9)),t.fov=46,t.lookAt(p.addScaledVector(r,1.45)),t.updateProjectionMatrix(),t.updateMatrixWorld();return}let h=Math.min(1.6,o*i.u);this.trail.visible=this.round.visible=i.u<1,this.trail.position.copy(c).addScaledVector(r,-h/2),this.trail.scale.y=h,this.trail.quaternion.setFromUnitVectors(new z(0,1,0),r),this.round.position.copy(c),this.round.scale.set(0.017,0.017,0.052),this.round.quaternion.setFromUnitVectors(new z(0,0,1),r),e.add(this.trail,this.round);let u=gt(1-(1-i.u)*o/5,0,1),d=new z().copy(r).multiplyScalar(-0.66-1.9*u);d.addScaledVector(a,0.21+0.56*u+0.47*i.fall),d.y+=0.105+0.36*u+0.29*i.fall;let g=Mi(n.mode,c,d,0,n);t.position.copy(c).addScaledVector(d,Math.min(1,g*0.88)),t.position.y=Math.max(bt(t.position.x,t.position.z,n.map)+0.24,t.position.y);let f=c.clone().addScaledVector(r,1.55*(1-u));f.y-=u*(0.15+0.66*i.fall),t.fov=39,t.lookAt(f),t.rotateZ(-0.065*(1-i.time)),t.updateProjectionMatrix(),t.updateMatrixWorld()}clear(){this.round.removeFromParent(),this.trail.removeFromParent()}caption(e,t,n,i,s,r){let o=i.replay,a=n*0.098;e.fillStyle="#060b10",e.fillRect(0,0,t,a),e.fillRect(0,n-a,t,a),e.textAlign="left",e.fillStyle="#ff7841",e.font="bold 13px monospace",e.fillText("●  SHOT REPLAY     /     "+(o.id===r?"YOUR SHOT":"OPPONENT"),t*0.05,a*0.6),e.fillStyle="white",e.font="bold 16px monospace",e.fillText(lt[o.slot].name.toUpperCase()+"    /    "+o.zone.toUpperCase()+"    /    "+o.meters+" m    /    "+Math.round(o.flight*1000)+" ms    /    "+o.damage+" DMG",t*0.05,n-a*0.4),e.textAlign="right",e.font="bold 12px monospace",e.fillText("ENTER   SKIP",t*0.95,a*0.6),e.fillStyle="#ff7841",e.fillRect(0,n-a,t*s.time,2)}}var Hu=Math.PI*2,Jl;function y0(e,t){let n=new Jn,i=new Cn(16767919,2.84);n.background=new Re(13426411),n.fog=new or(12307413,0.00335),i.position.set(94,67,-52),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),i.shadow.bias=-0.00019,i.shadow.normalBias=0.043,Object.assign(i.shadow.camera,{left:-127,right:127,top:122,bottom:-122,near:0.1,far:334}),i.shadow.camera.updateProjectionMatrix(),i.shadow.autoUpdate=!1,i.shadow.needsUpdate=!0,n.add(new Fi(14543615,12172236,1.62),i),Jl??=new vi().load("summit.webp"),Jl.wrapS=Ni,Jl.colorSpace=Lt;let s=new et(new yi(490,48,24),new nn({uniforms:{skyline:{value:Jl}},side:Yt,depthWrite:!1,vertexShader:"varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D skyline;varying vec3 dir;
 void main(){vec3 d=normalize(dir);float u=atan(d.x,-d.z)/3.14159265;
 float y=.217+asin(clamp(d.y,-1.,1.))*1.04;
 vec3 c=texture2D(skyline,vec2(u+.41,clamp(y,0.,1.))).rgb;
 float halo=max(0.,dot(d,normalize(vec3(.81,.39,-.6))));
 c+=vec3(1.,.65,.34)*(.17*pow(halo,16.)+.38*pow(halo,120.)+1.6*pow(halo,1000.));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}));n.add(s);let r=pr[0]?.clone();if(r)r.repeat.set(51,51),r.needsUpdate=!0;let o=new tn(390,390,195,195).rotateX(-Math.PI/2),a=o.attributes.position,l=[];for(let P=0;P<a.count;P++){let L=a.getX(P),O=a.getZ(P),H=Math.max(Math.abs(L),Math.abs(O)),F=Us(L,O)+Math.max(0,H-93)*(0.138+0.094*Math.sin(L*0.134)*Math.cos(O*0.107));a.setY(P,F);let W=0.94+0.042*Math.sin(L*1.53+O*0.36)-0.07*Math.max(0,Math.sin(O*0.076));l.push(W,W,W)}o.setAttribute("color",new Ze(l,3)),o.computeVertexNormals();let c=new et(o,new Nt({vertexColors:!0,color:14738925,roughness:0.91,map:r||null,bumpMap:r||null,bumpScale:0.24}));c.receiveShadow=!0,n.add(c);let h=2305074,u=3687498,d=10576960,g=15134711,f=11353632,_=16759909,p={},m=(P,L,O,H,F,W,k,Y,he=0,le=0,C=0)=>(p[P]??=[]).push([L,O,H,F,W,k,Y,he,le,C]),y=(...P)=>m("body",...P),M=(...P)=>m("light",...P),w=(P,L,O,H,F)=>m("shade",1582393,P,L+0.035,O,H,0.009,F);for(let P of ao){let{x:L,y:O,z:H,w:F,h:W,d:k,kind:Y}=P,he=F>k,le=(C,V,ne,ee=0.04)=>y(C,L,O+V,H,F+ee,ne,k+ee);if(!P.base)w(L,Us(L,H),H,F+0.82,k+0.82);if(Y==="fir"){y(4537138,L,O,H,F,W,k);continue}if(Y==="hotel"){y(6638911,L,O,H,F,W,k);for(let C=0;C<2;C++){let V=O-1.78+C*3.24;for(let ne=-4;ne<=4;ne++){let ee=ne*2.05;for(let ue of[-1,1]){let ce=L+(he?ee:ue*(F*0.5+0.02)),K=H+(he?ue*(k*0.5+0.02):ee),me=e()<0.14?M:y;me(me===M?16100968:3162957,ce,V,K,he?1.84:0.08,2.28,he?0.08:1.84),y(h,ce,V,K,he?0.055:0.123,2.3,he?0.123:0.055)}}le(h,V-O-1.38,0.24,0.9),le(g,V-O-1.23,0.08,1)}le(u,W*0.5,0.35,0.8),le(g,W*0.5+0.22,0.14,1),y(h,L+1,O+4,H,2.6,1.43,3),y(g,L+1,O+4.74,H,2.7,0.14,3.1);continue}if(Y==="car"){le(9714985,-0.12,0.94),y(2900555,L,O+0.49,H,F*0.7,0.64,k*0.87),y(g,L,O+0.84,H,F*0.72,0.112,k*0.9);for(let C of[-1,1])for(let V of[-1,1])y(h,L+F*0.315*C,O-0.39,H+k*0.47*V,0.51,0.6,0.5);continue}if(Y==="rock"){y(6252654,L,O,H,F,W,k,0.06,-0.083,0.048),le(g,W*0.49,0.14);continue}if(["desk","timber","beam","supply"].includes(Y))m("wood",Y==="beam"?7626056:16111548,L,O,H,F,W,k);else le(Y==="sofa"?3751997:Y==="column"?8750467:7896963,0,W,0);if(Y==="column"){le(13799986,-1.36,0.85);for(let C=0;C<3;C++)le(h,-1.61+C*0.24,0.095,0.055)}else if(Y==="roof"){le(g,W*0.5,0.17,0.18),le(h,-0.201,0.18,0.22);for(let C of[-1,1])M(16763009,L+C*3,O-0.34,H,2.27,0.09,0.18),y(h,L+C*3,O-0.28,H,2.4,0.086,0.28);w(L,O-W/2-4.4,H,F,k)}else if(Y==="supply"){for(let C of[-1,1])y(u,L+F*0.32*C,O,H,0.14,W+0.04,k+0.059),le(u,C*W*0.4,0.095,0.07);le(g,W/2,0.116,0.09),y(f,L,O,H,F+0.11,0.19,k+0.12)}else if(Y==="wall")le(g,W/2,0.15,0.08)}let b=sa.map((P)=>{let L=new et(new kt(P.w,P.h,P.d),new ft({color:6658469,transparent:!0,opacity:0.19,depthWrite:!1}));return L.position.set(P.x,P.y,P.z),n.add(L),L});for(let P of[-1,1])t(n,"D E A D F A L L",-17*P,8.31,57.88*P,13.5,0.94,P===1),t(n,"P   /   02",26*P,8.36,59.83*P,6,0.74,P===1);for(let P=-33;P<=33;P++){let L=7+Math.sin(P*0.21)*2;m("ice",7575462,L,0.011,P,6,0.016,1.05);for(let O of[-1,1])y(g,L+3*O,0.06,P,0.4,0.16,1.15)}for(let P=0;P<24;P++)m("wood",15054470,2+P*0.412,0.063,0,0.4,0.085,3.7);for(let P=-5;P<=5;P++){let L=P*25;if(P%2===0)y(u,L,14,-99,1.2,23,1.2),y(h,L,25,-99,1,0.64,9),y(u,L,25.5,-99,0.064,0.075,4),M(_,L,26,-99,0.245,0.32,0.245);for(let O of[-1,1]){let H=-99+O*3;if(y(h,L,25.35,H,25,0.047,0.051),P%2!==0){y(u,L,23.81,H,0.15,3,0.124),y(f,L,21.5,H,3.6,2.7,2.41),y(1716797,L,21.77,H,3.66,1.41,2.45),y(g,L,22.91,H,3.81,0.23,2.62);for(let F of[-1,0,1])y(h,L+F*1.61,21.75,H,0.091,1.48,2.5)}}}function S(P){let L=[],O=[],H=(W,k,Y,he)=>{L.push(...W,...k,...Y);for(let le=0;le<3;le++)O.push(...he)};for(let W=0;W<(P?18:9);W++){let k=W/(P?18:9),Y=P?12:6,he=0.24+0.72*k,le=0.19*(1-k)+0.023;for(let C=0;C<Y;C++){let V=(Ae,ot,st)=>[Math.cos(Ae)*le*st,ot,Math.sin(Ae)*le*st],ne=(C+W*0.37)*Hu/Y,ee=V(ne,he,0.56),ue=V(ne+Hu/Y,he,0.56),ce=V(ne+Math.PI/Y,he-0.05*e(),0.8+e()*0.35),K=[0,he+0.123,0],me=e()>0.61?[0.42,0.52,0.55]:[0.018,0.052,0.049];if(H(ee,K,ce,me),H(ce,K,ue,me),P)H(ee,ce,ue,[0.019,0.032,0.035])}}let F=new pt;return F.setAttribute("position",new Ze(L,3)),F.setAttribute("color",new Ze(O,3)),F.computeVertexNormals(),F}let x=new Mt,v={value:0};for(let P of[!0,!1]){let L=new os({side:An,vertexColors:!0});L.onBeforeCompile=(F)=>{F.uniforms.wind=v,F.vertexShader=`uniform float wind;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.x+=.004*position.y*position.y*sin(1.5*wind+instanceMatrix[3].x);`)};let O=P?Su:Array.from({length:530},()=>{let F=(e()-0.5)*321,W=(e()-0.5)*321;return Math.abs(W)>Math.abs(F)?[F,Math.sign(W)*(96+e()*58)]:[Math.sign(F)*(96+e()*58),W]}),H=new vn(S(P),L,O.length);O.forEach(([F,W],k)=>{let Y=P?12+e()*7:10+e()*21;if(x.position.set(F,Us(F,W)+(P?0:-2),W),x.scale.setScalar(Y),x.rotation.set(0,e()*Hu,0),x.updateMatrix(),H.setMatrixAt(k,x.matrix),!P)y(3619378,F,6,W,0.47,10,0.47)}),H.castShadow=P,n.add(H)}let E=pr[1]?.clone();if(E)E.repeat.set(2.2,1),E.needsUpdate=!0;let R={body:new os,shade:new ft({transparent:!0,opacity:0.19,depthWrite:!1}),wood:new Nt({map:E||null,bumpMap:E||null,bumpScale:0.04}),light:new ft({toneMapped:!1}),ice:new Nt({roughness:0.16,metalness:0.28})};for(let[P,L]of Object.entries(p)){let O=new vn(new kt,R[P],L.length);L.forEach(([H,F,W,k,Y,he,le,C,V,ne],ee)=>{x.position.set(F,W,k),x.scale.set(Y,he,le),x.rotation.set(V,C,ne),x.updateMatrix(),O.setMatrixAt(ee,x.matrix),O.setColorAt(ee,new Re(H))}),O.receiveShadow=O.castShadow=P==="body"||P==="wood",n.add(O)}let I=new pt;I.setAttribute("position",new Ze(Array.from({length:5500},()=>[(e()-0.5)*213,e()*37,(e()-0.5)*213]).flat(),3));let U=new Ui(I,new _i({size:0.047,color:16777215,transparent:!0,opacity:0.67,depthWrite:!1}));return n.add(U),n.userData.animate=(P,L,O)=>{s.position.set(P.players[O].x,0,P.players[O].z),v.value=P.time,U.visible=L>0,U.position.set(3*Math.sin(P.time*0.57),-(P.time*0.87%18),0),b.forEach((H,F)=>H.visible=!P.broken.includes(F))},n}function SM(e,t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d");i.fillStyle="#f1eadc",i.fillRect(0,0,512,512);for(let o=0;o<105;o++){i.strokeStyle=o%3?"#60534219":"#ffffff8a",i.lineWidth=t()*2,i.beginPath();let a=t()*900-150;for(let l=0;l<=512;l+=4)a+=1.5+(t()-0.5)*10,i.lineTo(a+9*Math.sin(l*0.037+o),l);i.stroke()}let s=new rs(n);s.wrapS=s.wrapT=Zn,s.repeat.set(5,8),s.colorSpace=Lt,s.anisotropy=4;let r=new et(new tn(31.6,51.8),new Nt({map:s,bumpMap:s,bumpScale:0.014,roughness:0.29,metalness:0.08,transparent:!0,opacity:0.36,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(0,0.031,7),r.renderOrder=-3,r.receiveShadow=!0,e.add(r)}function v0(e,t,n,i,s,r,o,a,l){let c=e.userData.animate,d=new at;e.add(d);let g=e.children.find((b)=>b.isHemisphereLight),f=[],_=[],p=[],m=[];o.castShadow=!0,Object.assign(o.shadow.camera,{left:-31,right:31,top:36,bottom:-36,far:145}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.set(1536,1536),o.shadow.normalBias=0.03,o.shadow.bias=-0.0003,e.add(o.target);let y=new kt,M=new Sl;M.colorWrite=!1,M.depthWrite=!1;let w=new vn(y,M,(t?kn.heist.boxes:ki(a,l)).length);if((t?kn.heist.boxes:ki(a,l)).forEach(({x:b,z:S,h:x,w:v,d:E},R)=>w.setMatrixAt(R,new Ve().makeScale(v,x,E).setPosition(b,x/2,S))),w.castShadow=!0,d.add(w),t){SM(e,r);for(let v=0;v<24;v++){let E=-19.125-v*0.25;n(0,bt(0,E)-0.14,E,32,0.28,0.25,7432801),n(0,bt(0,E),E+0.11,32,0.018,0.025,12818775)}n(0,-2.55,-28,32,0.3,6,5067345),n(0,4.6,-27.46,32,0.45,5.6,2504246);for(let v of[-1,1]){n(15.79*v,-1.2,-25,0.3,2.41,12,2504246),n(8*v,3.4,-24.85,15.8,2,0.35,2504246),i(8*v,2.39,-24.82,15.4,0.039,0.19,16762499),n(13.1*v,1.38,0,5.16,2.84,14,4280402);for(let E=0;E<28;E++)for(let R of[-1,1]){let I=R*(7.125+E*0.25),U=bt(11,I);n(13.1*v,U/2,I,5.18,U,0.25,5396567),n(13.1*v,U,I+R*0.108,5.18,0.025,0.022,12818775)}s(e,"G A L L E R Y",v*12.9,4.8,-7,6,0.64);for(let E=-18;E<32;E+=4)i(15.54*v,5,E,0.04,4.6,3.45,9940909),n(v*14.2,8.3,E,2.8,0.12,3.87,2504246)}for(let[v,E]of[0,-12,12].entries()){let R=nt(e,2412187,E,0.06,30,4,0.05,3);if(R.material=new ft({color:6750161,transparent:!0,opacity:0.16}),m.push(R),v){n(E,1.8,32.4,4,3.6,0.23,2504246),s(e,"E X I T",E,3.92,32.17,4,0.54,!0,"#adffdc");for(let I of[-1,1])n(E+I,1.65,32.23,1.87,3.25,0.13,5072485)}}for(let{x:v,z:E,w:R,h:I,d:U}of cs){let P=new at;e.add(P),P.position.set(v,0,E),nt(P,2504246,0,I/2,0,R,I,U);for(let L=0;L<13;L++)nt(P,5858914,0,L*0.255+0.16,0,R,0.225,U+0.035);nt(P,15496739,0,0.18,0,R,0.09,U+0.058),_.push(P),n(v,3.72,E,R+0.12,0.64,0.43,2504246)}for(let v of lo){let E=nt(e,16777215,v.x,v.y,v.z,v.w,v.h,v.d);if(E.material=v.kind==="pane"?new Nt({color:10676977,transparent:!0,opacity:0.23,roughness:0.18,depthWrite:!1}):new ft({color:3634567}),p.push(E),v.kind==="pane")for(let R of[-1,1])n(v.x+R*v.w/2,v.y,v.z,0.04,v.h,0.05,12818775)}s(e,"S E C U R I T Y",13,5.45,3.2,5,0.62);for(let v of[-1,1])n(13+v*0.5,4.43,0,0.9,0.55,0.16,2504246),i(13+v*0.5,4.43,0.09,0.81,0.43,0.02,4508074);let b=new pt,S=[];for(let v=0;v<1150;v++)S.push((r()-0.5)*27,r()*10,(r()-0.5)*53);b.setAttribute("position",new Ze(S,3));let x=new Ui(b,new _i({size:0.017,color:16772546,opacity:0.53,transparent:!0,depthWrite:!1}));d.add(x),d.userData.motes=x}else for(let b of[-1,1])for(let[S,x,v]of[[6,69,1.96],[-19,82,2]]){let E=new at;E.position.set(S*b,v+0.16,x*b),d.add(E),f.push(E),ii(E,2504246,0,0.06,0,0.17,0.15,!1);for(let R=0;R<4;R++)nt(E,2504246,0,0,0,0.21,0.045,1.76).rotation.y=R*Math.PI/4;for(let R of[-0.9,0.9])n(S*b+R,v+0.12,x*b,0.04,0.15,1.93,2504246)}e.userData.animate=(b,S,x)=>{if(c?.(b),d.visible=S>0,t){_.forEach((E,R)=>E.position.y=b.open[R]?3.35:0),p.forEach((E,R)=>E.visible=!b.broken.includes(R)),m.forEach((E)=>E.visible=b.loot&&E.position.x===b.escape.x),d.userData.motes.position.set(Math.cos(b.time*0.34),Math.sin(b.time*0.6)*0.55,0);let v=b.loot?Math.min(1,0.4+(b.time-b.alarmAt)/16):0;g.intensity=b.power?1.72-v*0.6:0.45,o.intensity=b.power?1.88-v*0.65:0.33,g.color.set(b.power?16774370:10470382).lerp(new Re(16734777),v*(0.45+0.3*Math.sin(b.time*6)))}else{let v=b.players[x];if(e.userData.rain)e.userData.rain.position.set(v.x,-(b.time*17%10),v.z);o.target.position.set(v.x,0,v.z),o.position.set(v.x+54,52,v.z-28),e.userData.sky.material.uniforms.clock.value=b.time,f.forEach((E)=>E.rotation.y=b.time*3.5),e.userData.snow.position.x=Math.sin(b.time*0.31)*6}}}function M0(e,t,n,i){let s=t?32:51.6,r=t?63:26,o=document.createElement("canvas");o.width=t?768:1536,o.height=t?1536:768;let a=o.getContext("2d");if(a.scale(o.width/s,o.height/r),a.translate(s/2,r/2-n),a.fillStyle=t?"#100d16a6":"#1a33451a",a.fillRect(-s/2,n-r/2,s,r),t){a.save(),a.transform(1,-0.19,0.12,1,-1.7,0),a.shadowBlur=24,a.shadowColor="#ffe3aa9c";for(let h=-10;h<=10;h++)for(let u=-3;u<=3;u++)a.fillStyle="rgba(255,228,180,"+(0.24+i()*0.085)+")",a.fillRect(u*2,h*4,1.84,3.68);a.restore();for(let h of[-1,1])for(let u=-26;u<30;u+=4){let d=h*7.1,g=a.createRadialGradient(d,u,0,d,u,3);g.addColorStop(0,"#ffc4654a"),g.addColorStop(1,"#ffbf6000"),a.fillStyle=g,a.fillRect(d-3,u-3,6,6)}}else{for(let h=0;h<3100;h++)a.fillStyle=i()>0.6?"#f2fdff37":"#22333f11",a.fillRect(i()*s-s/2,n+(i()-0.5)*r,i()*0.52,0.012+i()*0.03);for(let h of[-23,-9,9,23])for(let u=0;u<26;u++)a.fillStyle="#233f4d20",a.fillRect(h+u%2*0.24+i()*0.08,n-10+u*0.77,0.16,0.315)}for(let h of kn[t?"heist":"duel"].boxes){if(Math.abs(h.z-n)>r/2+1)continue;let u=-h.h*(t?0.29:1.16),d=h.h*(t?0.15:0.63),g=h.x-h.w/2,f=g+h.w,_=h.z-h.d/2,p=_+h.d;a.shadowBlur=t?9:4,a.shadowColor="#12182698",a.beginPath(),a.moveTo(g,_),a.lineTo(f,_),a.lineTo(f,p),a.lineTo(f+u,p+d),a.lineTo(g+u,p+d),a.lineTo(g+u,_+d),a.closePath(),a.fillStyle=t?"#16131661":"#23354976",a.fill(),a.shadowBlur=18,a.fillStyle="#0f1a2299",a.fillRect(g,_,h.w,h.d)}if(a.shadowBlur=0,t)for(let h=0;h<144;h++){let u=(i()-0.5)*25,d=i()*55-26;a.save(),a.translate(u,d),a.rotate(i()*3),a.fillStyle=i()<0.37?"#a2ae8fdd":"#ede6d8db",a.fillRect(0,0,0.145,0.215),a.fillStyle="#493e343f",a.fillRect(0.02,0.034,0.1,0.04),a.restore()}let l=new rs(o);l.colorSpace=Lt,l.anisotropy=4;let c=new et(new tn(s,r),new ft({map:l,transparent:!0,depthWrite:!1}));if(c.rotation.x=-Math.PI/2,c.position.set(0,t?0.037:0.016,n),t)c.material.map.repeat.y=0.8,c.material.map.offset.y=0.15,c.scale.y=0.8,c.position.z=6.3;c.renderOrder=-2,e.add(c)}function S0(e,t,n,i,s,r,o){if(!t){for(let d of[-1,1]){M0(e,!1,d*77.5,r);let g=-d*49,f=-d*115;if(o!==1){for(let _ of[-0.86,0.86])n(g+_,5,f,0.26,68,0.3,8474683),n(g+6,32+_,f,46,0.24,0.32,9327680);for(let _=0;_<24;_++)n(g-17+_*2,32,f,0.16,1.8,0.25,7622981),n(g,-28+_*2.55,f,1.8,0.18,0.26,7622981);n(g-15,31,f,4,3.4,2.2,2437945),n(g+3,32,f,2.6,2.4,2.4,9591346),n(g+23,24,f,0.087,16,0.08,2437945),n(g+23,16,f,0.54,0.74,0.51,12745017),i(g,39.2,f,0.37,0.37,0.37,16738870)}for(let _=0;_<2;_++){let p=d*(24.5+_*0.32);n(p,0.15,d*78,0.2,0.21,21,7174004);for(let m=0;m<6;m++)n(p,0.15,d*(68+m*3.8),0.26,0.24,0.14,2437945)}for(let _=0;_<17;_++)n(d*(_*3-24),0.46,d*64.33,0.021,0.75,0.05,4609372),n(d*(_*3-24),0.71,d*64.36,0.33,0.066,0.055,13661224);for(let _ of kn.duel.boxes.filter((p)=>Math.sign(p.z)===d&&p.kind==="shed")){n(_.x,_.h+0.24,_.z,2.7,0.43,1.8,2437945),n(_.x,_.h+0.48,_.z,2.77,0.06,1.85,13951201);for(let p=0;p<6;p++)n(_.x-1.1+p*0.45,_.h+0.26,_.z,0.064,0.27,1.87,8949392)}}return}M0(e,!0,1,r);let c=[];for(let d of[-1,1]){for(let g=-24;g<=24;g+=8){let f=8*d;for(let _=0;_<7;_++)n(f-0.68+0.225*_,4.88,g,0.045,7.19,1.62,9931895);for(let _ of[1.11,7.34,7.61])n(f,_,g,1.68,0.063,1.68,12096606);if(g%16===0){let _=5.96*d;n(_,6.51,g,2,3.74,0.07,931640);for(let p of[-0.94,0.94])n(_+p,6.51,g,0.04,3.74,0.08,12096606);for(let p of[-1.76,1.76])n(_,6.51+p,g,2,0.04,0.08,12096606);for(let p of[-1,1])s(e,"M",_,6.81,g+p*0.06,8.8,1.6,p<0,"#ebca92");for(let p=-1;p<=1;p++)n(_,5.72+p*0.083,g,0.77-0.1*Math.abs(p),0.019,0.088,12096606)}}for(let g=-28;g<=28;g+=4){for(let f=-2;f<=2;f++)n(15.49*d,4.8,g+f*0.64,0.11,5.64,0.033,12096606);for(let f of[2.28,4.83,6.98])n(15.45*d,f,g,0.09,0.06,3.6,12096606);for(let f of[6.04,7.74])n(7.1*d,f,g,0.46,0.11,0.46,12096606)}for(let[g,f]of[-13,6,17].entries()){let _=4.8*d;for(let p=-2;p<=2;p++)n(_+p,0.595,f,0.041,0.78,1.435,12096606),n(_+p,0.62,f,0.84,0.62,1.418,4796714);for(let p of[-1.72,1.72])n(_+p,1.222,f,0.62,0.036,0.36,2437945),n(_+p,1.302,f,0.21,0.14,0.14,2437945);for(let p=0;p<3;p++)n(_,1.221+p*0.049,f,0.33,0.047,0.157,9741432),n(_,1.224+p*0.049,f,0.05,0.048,0.163,15261622)}for(let g=-3;g<=3;g++)for(let f=0;f<5;f++){let _=10*d+g*1.3;n(_,1.12+f*0.54,-26.966,1.25,0.51,0.088,5593941),n(_+0.12,1.12+f*0.54,-26.915,0.23,0.041,0.033,12096606)}for(let g of[-18,18]){let f=ii(e,16726307,d*7.08,3.13,g===18?16:-16,0.14,0.24,!1);f.material=new ft({color:13255465}),c.push(f)}}for(let d of[-1,1])s(e,"M",0,1.66,d*1.108,7,1.13,d<0);let h=new at;h.position.set(0,0.46,-27.39);for(let d=0;d<4;d++)nt(h,15384704,0,0,0,0.09,2.33,0.13).rotation.z=d*Math.PI/4;e.add(h);let u=new Ps(16725271,0,17,1.55);u.position.set(0,4.7,-23),e.add(u),e.userData.animate=(d)=>{let g=d.loot?0.55+0.45*Math.sin(d.time*9):d.progress;h.rotation.z=(d.loot?1:d.progress)*Math.PI*1.5,u.intensity=g*43,c.forEach((f)=>f.material.color.setScalar(0.12).setRGB(0.23+g,0.022+g*0.08,0.017))}}var hs,$l;function b0(e,t,n,i,s,r,o,a){let l=n===1,c=n===2,h=e.children.find((g)=>g.isHemisphereLight);if(c)e.fog.color.set(3425893),e.fog.density=0.0039,h.color.set(11656959),h.groundColor.set(7558262),h.intensity=1.1,a.color.set(8497919),a.intensity=1.22;else if(l)e.fog.color.set(10795725),a.color.set(16764054),a.intensity=2.6;$l??=new vi().load("ridge.webp"),$l.colorSpace=Lt,$l.wrapS=Ni;let u=t.material.uniforms;u.horizon={value:$l},u.variant={value:n},t.material.fragmentShader=`uniform sampler2D horizon;uniform float variant;uniform float clock;varying vec3 dir;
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
 }`,hs??=new vi().load("concrete.webp"),hs.wrapS=hs.wrapT=Zn,hs.anisotropy=8,hs.colorSpace=Lt,hs.repeat.set(10,5);let d=new Nt({map:hs,color:c?8029585:l?14999506:15332607,bumpMap:hs,bumpScale:0.026,roughnessMap:hs,roughness:c?0.24:1,metalness:c?0.34:0.04});for(let g of i?[0,1]:[0])for(let f of[-1,1]){let _=new at,p=new et(new tn(51.65,26.8),d);if(p.rotation.x=-Math.PI/2,p.position.set(0,0.012,77.5*f),p.receiveShadow=!0,_.add(p),_.rotation.y=g*Math.PI/2,e.add(_),g)r(f*77.5,-32,0,28,64,52,4018268);if(c)for(let m of[-1,1]){let y=new Ps(m>0?16738603:5367551,60,16,1.7);y.position.set(m*14,2.3,f*86),_.add(y)}}if(l){let g=[];for(let _=0;_<850;_++){let p=s()*Math.PI*2,m=115+s()*180,y=Math.cos(p)*m,M=Math.sin(p)*m,w=6+14*s(),b=-22+Math.sin(p*9)*9+s()*17;for(let S=0;S<6;S++)g.push([y,b+w*(0.23+S*0.12),M,w*(0.225-S*0.027),w*0.45,s()*0.28+S*0.06])}let f=new vn(new Yo(1,1,9),new os,g.length);g.forEach(([_,p,m,y,M,w],b)=>{f.setMatrixAt(b,new Ve().makeScale(y,M,y).setPosition(_,p,m)),f.setColorAt(b,new Re(1057832).lerp(new Re(7177605),w))}),e.add(f);for(let _ of[-1,1])for(let p=0;p<24;p++){let m=_*(32+p*4),y=Math.cos(p)*16;if(i&&Math.abs(m)>55)continue;r(m,-24,y,6,38+s()*9,6,5200219)}}else for(let g=0;g<190;g++){let f=s()*400-200,_=s()*400-200;if(Math.hypot(f,_)<120)continue;let p=42*s();r(f,p/2-16,_,11,p+32,13,c?2305088:4019040);for(let m=0;m<12;m++){let y=p-3.4*m-2;if(s()<0.55)o(f,y,_,11.04,0.35,13.04,s()<0.5?14982492:7187396);r(f,y-0.7,_,11.1,0.14,13.1,2108476)}}if(c){let g=[];for(let _=0;_<1300;_++){let p=s()*58-29,m=s()*24,y=s()*55-28;g.push(p,m,y,p-0.05,m-0.46,y)}let f=new eo(new pt().setAttribute("position",new Ze(g,3)),new cr({transparent:!0,opacity:0.18,depthWrite:!1,color:13496063}));e.add(f),e.userData.rain=f}}function w0(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}function bM(e){let t=document.createElement("canvas");t.width=t.height=512;let n=t.getContext("2d");n.fillStyle="#e5e5e5",n.fillRect(0,0,512,512);for(let s=0;s<48000;s++)n.fillStyle=e()>0.5?"#0001":"#fff6",n.fillRect(e()*512,e()*512,e()*2+1,e()*3+1);for(let s=0;s<330;s++)n.fillStyle="#342c2a0a",n.fillRect(e()*512,e()*512,e()*7,e()*120);let i=new rs(t);return i.colorSpace=Lt,i.wrapS=i.wrapT=Zn,i}function _o(e,t,n,i,s,r,o,a=!1,l="#fff3c3"){let c=document.createElement("canvas");c.width=1024,c.height=160;let h=c.getContext("2d");h.fillStyle=l,h.font="bold 118px Arial",h.textBaseline="middle",h.textAlign="center",h.fillText(t,512,82,1000);let u=new rs(c);u.colorSpace=Lt;let d=new et(new tn(r,o),new ft({map:u,transparent:!0,depthWrite:!1}));if(d.position.set(n,i,s),a)d.rotation.y=Math.PI;e.add(d)}function T0(e,t=0,n=!1){if(e==="duel"&&t===3)return y0(w0(981),_o);let i=e==="heist",s=new Jn,r=w0(7281),o=8949385,a=t===2?4475480:15068652,l=4410960,c=12423237,h=12301734,u=2634295;s.background=new Re(i?11646904:12177108),s.fog=new or(i?10851189:11782092,i?0.008:0.0032);let d=[],g=[],f=(y,M,w,b,S,x,v,E=!1)=>{(E?g:d).push([y,M,w,b,S,x,v])},_=(...y)=>f(...y,!0),p=new Cn(i?16768423:16772040,i?1.55:2.3);p.position.set(i?18:54,52,i?-12:-28),s.add(new Fi(i?16774370:14873855,i?10849139:8426912,i?1.75:1.7),p);let m=(y,M,w,b)=>{f(y,-0.26,M,w,0.5,b,o),f(y,-0.012,M,w,0.023,b,a)};if(!i){let y=new et(new yi(540,32,16),new nn({uniforms:{clock:{value:0}},side:Yt,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"}));s.userData.sky=y,s.add(y),b0(s,y,t,n,r,f,_,p);for(let S=0;S<(t===1?0:94);S++){let x=r()*Math.PI*2,v=125+r()*200,E=Math.cos(x)*v,R=Math.sin(x)*v,I=10+r()*24,U=r()*70-16,P=[4741988,6518139,7701640,3755094][S%4];if(f(E,U/2-40,R,I,80+U,18,P),f(E,U+1,R,I*0.72,2,12,P),S%3===0)f(E,U+6,R,0.28,12,0.28,u),_(E,U+12,R,0.55,0.55,0.55,16731175);for(let L=1;L<=14;L++)if(f(E,U-3.35*L,R,I+0.06,1.75,18.09,2702663),r()<0.45)f(E+I*(r()-0.5)*0.78,U-3.35*L,R,2.5,1.65,18.16,16763780,!0);for(let L=-5;L<=5;L++)f(E+L*I*0.088,U-24,R,0.45,48,18.21,P)}for(let S of[-1,1]){m(0,S*77.5,52,28),f(0,-40,S*77.5,51.8,79.8,27.7,o);for(let E=1;E<=11;E++)f(0,-3.5*E,S*77.5,51.9,2.2,27.9,3690331);for(let E=-25;E<26;E+=3.5)f(E,-23,S*77.5,0.26,45,28.15,o);for(let E=-24;E<=24;E+=4)f(E,0.003,S*77.5,0.022,0.008,26,10003622);for(let E=65;E<=90;E+=4)f(0,0.003,S*E,51,0.008,0.025,10200225);for(let E=0;E<65;E++)f((r()-0.5)*50,0.002,S*(65+r()*24),r()*2,0.003,r()*0.45,12766671);for(let E=0;E<(t===1?0:7);E++)f((E-3)*9,-15,-49+E*15,24,r()*14+4,13,6385522);let x=S*22,v=S*86;for(let E=-1;E<=1;E++){f(x+E*0.4,7,v,0.065,14,0.07,l);for(let R=0;R<10;R++)f(x,1.36*R,v,0.93,0.055,0.08,l)}for(let E=0;E<3;E++)f(x-0.48,9+E*1.4,v,0.28,1.1,0.44,o);_(x,14,v,0.23,0.24,0.2,16729893)}let M=new pt,w=[];for(let S=0;S<3400;S++)w.push((r()-0.5)*84,r()*35,(r()-0.5)*185);M.setAttribute("position",new Ze(w,3));let b=new Ui(M,new _i({size:0.045,color:16777215,transparent:!0,opacity:0.75}));s.add(b),b.visible=t!==2,s.userData.snow=b}else{f(0,-0.13,7,32,0.25,52,h);for(let y=-7;y<=7;y++)for(let M=-9;M<=16;M++)f(y*2,0,M*2,1.975,0.02,1.975,(y+M)%2?11840149:15130053);f(0,0.014,4.5,4,0.01,47,7616556);for(let y of[-1,1]){f(1.84*y,0.023,4.5,0.055,0.014,47,c),f(8*y,9,1,1.98,0.9,65,u),f(8*y,8.5,1,2,0.12,65,c);for(let M=-28;M<=28;M+=4)f(15.65*y,5.3,M,0.15,6.8,3.6,3556933),f(15.46*y,6,M,0.2,5,0.086,c),f(15.6*y,1,M,0.21,2,3.67,u),_(7.1*y,6.9,M,0.3,1.64,0.3,16768921),f(7.1*y,9,M,0.05,3,0.05,c)}for(let y=-30;y<34;y+=4)f(0,11.8,y,32,0.64,0.32,u),_(0,12.1,y,13,0.05,4,15003374);for(let y=-16;y<=16;y+=2)f(y,11.9,0,0.18,0.32,67,u);f(0,12.23,0,32,0.1,68,5589823),_o(s,"M E R I D I A N",0,8,-30.39,17,2.3),_o(s,"E X I T",0,5.6,32.25,5,1.05,!0,"#91ffd3");for(let y=-6;y<=6;y+=2)f(y,4,32.39,0.11,8,0.13,c);for(let y=0;y<5;y++)f(0,1+y*2,32.39,12,0.1,0.12,c);for(let y of[-1,1])_(2.85*y,0.03,30,0.09,0.03,4.8,6225865);for(let[y,M,w]of[[2.8,-27.96,c],[2.63,-27.84,u],[2.42,-27.74,l],[1.31,-27.64,c],[1.15,-27.6,u],[0.39,-27.51,c]])ii(s,w,0,0.46,M,y,0.14);for(let y=0;y<16;y++){let M=y*Math.PI/8;ii(s,c,2.17*Math.sin(M),0.46+2.17*Math.cos(M),-27.59,0.105,0.22)}}for(let{x:y,z:M,w,d:b,h:S,kind:x}of i?kn[e].boxes:ki(t,n)){let v={marble:h,monument:u,vault:u,column:h,box:7297345,counter:6637112,glass:7705755,crate:6511686,vent:6451832,shed:7765370},E=i&&(M<=-24||x==="marble")?2.4:0;if(f(y,(S-E)/2,M,w,S+E,b,x==="rail"?u:v[x]??o),x==="rail")f(y,S+0.025,M,0.34,0.07,1,c);let R=(I,U,P,L=0.04)=>f(y,I,M,w+L,U,b+L,P);if(!i){R(S,0.068,a,0.13),R(0.09,0.16,l);for(let I=0;I<3;I++)f(y-0.11+I*0.035,0.007+I*0.002,M+0.06,w+0.47-I*0.15,0.002,b+0.38-I*0.12,[12504016,10333878,8952742][I])}if(x==="column"||x==="monument")R(0.39,0.8,u,0.24),R(0.8,0.09,c,0.28),R(S-0.2,0.4,c,0.28),R(S-0.52,0.18,u,0.17);if(x==="counter"||x==="box")R(0.12,0.2,u),R(S-0.15,0.08,c),R(S,0.06,h,0.17);if(x==="crate"||x==="box"){for(let I of[-1,1])f(y+I*w*0.365,S*0.51,M,0.095,S*1.02,b+0.055,u);R(0.18,0.06,l),R(S-0.17,0.06,l)}if(x==="vent"){for(let I=0;I<10;I++)R(0.45+I*0.129,0.065,2570043);R(S-0.12,0.12,l);for(let I of[-1,0,1])f(y+w*I*0.42,S/2,M,0.116,S,b+0.15,l)}if(x==="shed"&&w>=6){for(let I=-2.9;I<3;I+=0.32)f(y+I,S/2,M,0.045,S,b+0.04,10067606);for(let I of[-1,1])f(y-1,1.31,M+I*(b/2+0.04),1.56,2.62,0.065,l),_(y-1,2.95,M+I*(b/2+0.13),1.1,0.09,0.16,16762224),f(y+1,1.9,M+I*(b/2+0.045),1.48,1.45,0.08,12077088),_o(s,M>0?"01":"02",y+1,1.9,M+I*(b/2+0.094),6,1.2,I<0)}if(x==="parapet"&&w>10)for(let I=-24;I<=24;I+=4)f(I,S/2,M,0.04,S,b+0.03,l)}S0(s,i,f,_,_o,r,t),v0(s,i,f,_,_o,r,p,t,n);for(let[y,M]of[[d,new os({map:bM(r)})],[g,new ft]]){let w=new vn(new kt,M,y.length),b=new Mt;y.forEach(([S,x,v,E,R,I,U],P)=>{b.position.set(S,x,v),b.scale.set(E,R,I),b.updateMatrix(),w.setMatrixAt(P,b.matrix),w.setColorAt(P,new Re(U))}),w.receiveShadow=y===d,s.add(w)}return s}var Kt="#ff793d",Bs="#c5f6fc",bn="#f6f6ed",ma=(e,t,n)=>e+(t-e)*n;class Vu{constructor(){this.renderer=new ta({canvas:document.querySelector("#world"),antialias:!0,powerPreference:"high-performance"}),this.renderer.autoClear=!1,this.renderer.toneMapping=Oo,this.renderer.toneMappingExposure=1.08,this.lens=new du,this.pacing=new Fl(1),this.zoomIndex=1,this.reticle=0,this.slow=0,this.limit=2050,this.cam=new Tt(68,1,0.04,630),this.hud=document.querySelector("#hud"),this.ctx=this.hud.getContext("2d"),this.overlay=new Jn,this.gunCam=new Tt(58,1,0.01,8),this.guns=lt.map((t,n)=>pa(n)),this.director=new Gu;let e=new Cn(16773073,2.5);e.position.set(-2,4,-2),this.overlay.add(...this.guns,new Fi(15070975,8161677,1.75),e),this.levels={},this.actor=po(),this.actors=[this.actor],this.shooter=po(),this.tape=new Kl,this.flying=[],this.zoom=0,this.hurt=0,this.hit=0,this.flash=0,this.quality=1,this.fov=68,this.marks=[],this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=js,this.overlay.add(new Cn(12182527,1.4)),this.overlay.children.at(-1).position.set(2,0.2,2),this.cameraFeed=new Tt(80,innerWidth/innerHeight,0.12,150),this.cameraFeed.position.set(0,8,27),this.cameraFeed.lookAt(0,0.3,-6),this.resize()}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,1.7,2560/e);this.renderer.setPixelRatio(Math.min(n,this.limit/e)),this.renderer.setSize(e,t,!1),this.hud.width=e*n,this.hud.height=t*n,this.ctx.setTransform(n,0,0,n,0,0);for(let i of[this.cam,this.gunCam])i.aspect=e/t,i.updateProjectionMatrix()}configure(e){for(let t of this.guns)t.traverse((n)=>{if(!n.isMesh||!n.material?.color)return;if(!n.userData.sleeve&&[5001284,4870470].includes(n.material.color.getHex()))n.userData.sleeve=!0,n.material=n.material.clone();if(n.userData.sleeve)n.material.color.setHex([n.material.name==="camo"?15328732:5001284,12963794,1974822][e.skin])});this.fov=e.fov,this.quality=e.quality,this.minimal=e.minimal,this.zoomIndex=e.zoomIndex??1,this.reticle=e.reticle??0,this.metrics=e.metrics,this.pacing=new Fl(this.quality),this.limit=this.pacing.cap,this.overlay.environment=this.quality?lm():null,this.overlay.environmentIntensity=0.69,this.renderer.shadowMap.enabled=this.quality>0,this.resize()}resetEffects(){for(let e of this.marks)e.removeFromParent();this.marks=[]}load(e,t=0,n=!1){this.resetEffects(),this.shellDelay=0,this.lastRound=0,this.lastYaw=null,this.inertia=0;for(let i of this.flying)i.removeFromParent();this.map=t,this.scene=this.levels[e+t+n]??=T0(e,t,n),this.flying=[],this.tape=new Kl,this.shooter.visible=!1,this.scene.add(...this.actors,this.shooter),this.ray=null,this.zoom=this.hit=this.hurt=this.flash=0}eject(){let e=ii(this.scene,13935189,0,0,0,0.006,0.038);e.position.copy(this.cam.position).add(new z(0.23,-0.135,-0.38).applyQuaternion(this.cam.quaternion)),e.userData={v:new z(1.7,1.33,-0.65).applyQuaternion(this.cam.quaternion),life:1.4,shell:!0},this.flying.push(e)}effect(e,t){if(e.type==="fire"){if(e.id===t)if(this.flash=0.075,e.slot===Ct)this.shellDelay=0.63;else this.eject();return}if(!["dust","blood","shatter"].includes(e.type))return;let n=nt(this.scene,e.type==="blood"?6626323:2367261,e.x,e.y,e.z,0.05,0.05,0.05);if(e.type==="blood")n.position.y=bt(e.x,e.z,this.map)+0.058,n.scale.set(0.31,0.003,0.15),n.rotation.y=Math.random()*6;if(this.marks.push(n),this.marks.length>54)this.marks.shift().removeFromParent();let i=e.type==="blood";if(i){if(t===e.id)this.hit=0.3;else if(t===e.victim)this.hurt=0.75,this.attacker=e.id}for(let s=0;s<(this.quality?18:7);s++){let r=Math.random()*0.064+0.018,o=nt(this.scene,i?9441796:e.type==="shatter"?11265774:12761504,e.x,e.y,e.z,r,r*0.71,r);o.userData={v:new z(Math.random()-0.5,Math.random()-0.25,Math.random()-0.5).multiplyScalar(5),life:0.45+Math.random()*0.4},this.flying.push(o)}}draw(e,t,n,i,s=!0){let r=e.players[t],o=e.players[this.attacker]??e.players[t?0:1],a=innerWidth,l=innerHeight;if(this.cameraFeed.aspect=a/l,this.cameraFeed.updateProjectionMatrix(),this.lastRound!==e.round)this.lastRound=e.round,this.resetEffects(),this.inertia=0,this.lastYaw=n.yaw;if(this.pacing.frame(i,this.renderer.domElement.width))this.limit=this.pacing.cap,this.resize();if(this.shellDelay>0&&(this.shellDelay-=i)<=0&&r.weapon===Ct)this.eject();let c=e.phase==="live",h=e.mode==="heist",u=e.robber===t,d=e.time,g=1-Math.exp(-i*18);this.tape.capture(e),this.shooter.visible=!1;let f=s?_0(e):null,_=lt[r.weapon],p=r.weapon===Ct,m=n.scope&&!r.draw&&!r.reload&&(c||e.phase==="result"&&e.timer>3.3)&&r.hp>0;this.zoom=ma(this.zoom,m?1:0,g);let y=this.zoom,M=this.cam,w=Fu({...r,yaw:n.yaw,pitch:n.pitch},d);this.ray=w,this.inertia=ma(this.inertia,gt(Math.sin(n.yaw-(this.lastYaw??n.yaw))*0.7,-0.052,0.052),1-Math.exp(-i*14)),this.lastYaw=n.yaw,M.fov=ma(this.fov+(r.speed>4?3:0),p?am(this.fov,ro[this.zoomIndex]):_.fov,y),M.updateProjectionMatrix();let b=Math.min(1,r.speed/3)*(1-y);M.position.set(r.x,In(r),r.z),M.rotation.set(w.pitch-(r.hp?0:0.18),-w.yaw,r.hp?0:0.26,"YXZ"),M.updateMatrixWorld();let S=e.players.filter((C)=>C.id!==t);for(let C of this.actors)C.visible=!1;if(this.actor.visible=!0,f){if(f.intro){let C=this.tape.sample(e,f.elapsed/0.59);if(C)f.target=C[e.replay.victim],f.shooter=C[e.replay.id],this.shooter.visible=!0,mo(this.shooter,f.shooter,e.time,h&&e.loot&&e.robber===e.replay.id)}this.director.stage(this.scene,M,e,f),mo(this.actor,f.target,f.intro?e.time:f.elapsed,h&&e.loot&&f.target.id===e.robber,f.fall)}else this.director.clear(),S.forEach((C,V)=>{if(!this.actors[V]){let ee=po();this.actors.push(ee),this.scene.add(ee)}let ne=this.actors[V];ne.visible=!0,mo(ne,C,d,h&&!u&&e.loot,C.hp?0:gt((d-C.down)*2.5,0,1))});this.scene.userData.animate?.(e,this.quality??1,t);let x=this.scene.userData.snow;if(x)x.position.y=-(d*1.24%19);this.flying=this.flying.filter((C)=>{let V=C.userData;V.v.y-=i*9.81,C.position.addScaledVector(V.v,i),C.rotation.x+=i*(V.shell?29:4);let ne=bt(C.position.x,C.position.z,e.map);if(V.shell&&C.position.y<ne+0.065&&V.v.y<0)V.v.y*=-0.37,C.position.y=ne+0.065;if((V.life-=i)>0&&C.position.y>ne)return!0;return C.removeFromParent(),!1}),this.renderer.clear();let v=c&&h&&e.power&&n.camera&&It(r,{x:13,z:0})<2.6,E=this.quality>=2&&p&&y>0.68&&!f&&r.hp&&!v&&this.pacing.cap>940;if(E)this.lens.draw(this.renderer,this.scene,M,this.fov);else this.renderer.render(this.scene,v?this.cameraFeed:M);if(v){let C=this.ctx;C.clearRect(0,0,a,l),C.fillStyle="#61bcb51c",C.fillRect(0,0,a,l),C.fillStyle="#060c1255";for(let V=0;V<l;V+=4)C.fillRect(0,V,a,1);C.fillStyle="#e1ffec",C.font="bold 16px monospace",C.textAlign="center",C.fillText("●  CAM 01     /     ATRIUM     /     RELEASE Q TO RETURN",a/2,55);return}if(!f&&(!p||y<=0.68)&&r.hp){let C=this.guns[r.weapon];this.guns.forEach((Et)=>Et.visible=Et===C);let V=Math.sin(Math.PI*r.reload/(r.reloadLength||_.reload)),ne=Mi(e.mode,M.position,{x:Math.sin(n.yaw)*1.1,y:0,z:-Math.cos(n.yaw)*1.1},0,e),ee=Math.max(r.speed>4?0.74:0,Math.max(0,1-ne),r.using?0.65:0)*(1-y),ue=n.inspect&&!r.scope&&!r.reload&&!r.draw&&!r.using;this.inspect=ma(this.inspect||0,ue?1:0,g);let ce=this.inspect,K=r.draw/_.draw,me=[0.154,0.078,0.16,0.147][r.weapon],Ae=r.weapon===1?0.152:0.228,ot=r.weapon===1?0.226:0.29,st=r.weapon===1?0.372:0.41,At=Math.sin(r.walk)*0.011*b;if(C.position.set(Ae*(1-y)+At-this.inertia*(1-y)+ce*0.04,-ma(ot,me,y)+Math.cos(r.walk*2)*b*0.009-V*0.09-ee*0.09+ce*0.17-K*0.39,-st+r.kick*1.6-ce*0.24),C.rotation.set(0.044*(1-y)+r.kick*1.15-0.26*K-ee*0.59+ce*0.11,0.125*(1-y)-V*0.34+ce*(1.25+0.21*Math.sin(d*2)),-0.057*(1-y)-0.75*V-0.29*K-r.lean*0.048+ce*0.35-ee*0.4),C.userData.bolt)C.userData.bolt.position.z=Math.max(0,1-Math.abs(r.cool-0.83)*3)*0.11;if(C.userData.slide)C.userData.slide.position.z=Math.min(1,r.kick*26)*0.041;c0(C,r,V),this.renderer.clearDepth(),this.renderer.render(this.overlay,this.gunCam)}let R=this.ctx;R.clearRect(0,0,a,l);let I=(C,V,ne,ee,ue)=>{R.fillStyle=ue,R.fillRect(C,V,ne,ee)};function U(C,V,ne,ee=13,ue=bn,ce="center",K="monospace"){R.fillStyle=ue,R.textAlign=ce,R.font="bold "+ee+"px "+K,R.fillText(C,V,ne)}function P(C,V,ne,ee,ue,ce=1){R.beginPath(),R.moveTo(C,V),R.lineTo(ne,ee),R.strokeStyle=ue,R.lineWidth=ce,R.stroke()}let L=a/2,O=l/2;function H(C,V,ne){let ee=new z(C,V,ne).project(M);return{x:L*(1+ee.x),y:O*(1-ee.y),ok:ee.z>0&&ee.z<1}}let F=R.createRadialGradient(L,O,l*0.21,L,O,a*0.61);if(F.addColorStop(0,"transparent"),F.addColorStop(1,this.hurt?"#b51200ed":"#000a"),I(0,0,a,l,F),this.metrics)U(Math.round(1000/this.pacing.mean)+" FPS   /   "+this.renderer.domElement.width+" PX"+(E?"   /   DUAL":""),119,l-90,12,bn);if(f){this.director.caption(R,a,l,e,f,t);return}for(let C of S){let V=sn(e,C.id)===sn(e,t),ne=-Math.cos(C.yaw)*(r.z-C.z)+Math.sin(C.yaw)*(r.x-C.x);if(!C.hp)continue;if(V){let ue=H(C.x,In(C)+0.38,C.z);if(ue.ok)U("◆ "+e.names[C.id],ue.x,ue.y,12,Bs);continue}if(C.weapon!==Ct||C.scope<=0.65||ne<=It(r,C)*0.84)continue;let ee=H(C.x,In(C),C.z);if(ee.ok&&Mi(e.mode,M.position,{x:C.x-r.x,y:In(C)-In(r),z:C.z-r.z},0,e)===1/0){let ue=(9+y*6)*(1+0.18*Math.sin(d*10)),ce=R.createRadialGradient(ee.x,ee.y,0,ee.x,ee.y,ue);ce.addColorStop(0,"#fff"),ce.addColorStop(0.17,"#ffdc85dd"),ce.addColorStop(1,"#ff872300"),I(ee.x-ue,ee.y-ue,2*ue,2*ue,ce),P(ee.x-ue,ee.y,ee.x+ue,ee.y,"#fff6")}}if(this.hurt>0){let C=Math.atan2(o.x-r.x,r.z-o.z)-n.yaw-Math.PI/2;R.beginPath(),R.arc(L,O,l*0.22,C-0.33,C+0.33),R.strokeStyle="rgba(255,64,32,"+this.hurt+")",R.lineWidth=6,R.stroke()}if(R.save(),R.translate(L,O),p&&y>0.68){let C=Math.min(L,O)*0.914;R.beginPath(),R.rect(-L,-O,a,l),R.arc(0,0,C,0,Math.PI*2,!0),R.fillStyle=E?"#03070bb5":"#020406",R.fill("evenodd");let V=R.createRadialGradient(0,0,C*0.68,0,0,C);V.addColorStop(0,"#31566208"),V.addColorStop(0.85,"#0f232947"),V.addColorStop(1,"#000d"),R.beginPath(),R.arc(0,0,C,0,Math.PI*2),R.fillStyle=V,R.fill(),R.strokeStyle="#202a2c",R.lineWidth=5,R.stroke();let ne=R.createRadialGradient(0,0,C*0.62,0,0,C);ne.addColorStop(0,"#99caff00"),ne.addColorStop(0.82,"#1a2a3944"),ne.addColorStop(0.95,"#749aa440"),ne.addColorStop(1,"#02080cee"),R.fillStyle=ne,R.fill(),R.beginPath(),R.arc(0,0,C+3,0,Math.PI*2),R.strokeStyle="#5d6a6d",R.lineWidth=1,R.stroke(),ne(R,C);let ee=l/(2*Math.tan(M.fov*Math.PI/360))*0.001,ue="#0b1113";if(this.reticle===2){P(-7,7,0,0,"#e53519",2.2),P(7,7,0,0,"#e53519",2.2),P(0,11,0,C,ue,1);for(let ce of[-1,1])P(19*ce,0,C*ce,0,ue,2)}else for(let ce=0;ce<4;ce++){if(P(0,2,0,C,ue,1),ce!==2)P(0,C*0.6,0,C,ue,4);for(let K=1;K<=(this.reticle===0?20:0)&&K*ee<C;K++){let me=K%5?2:5;P(-me,K*ee,me,K*ee,ue,1)}R.rotate(Math.PI/2)}I(-1.2,-1.2,2.4,2.4,"#fd310d"),U(r.scope>=_.ads?ro[this.zoomIndex]+"×   /   "+na[this.reticle].toUpperCase():"SETTLING",0,C*0.76,12,bn)}else if(!p&&y>0.67)R.beginPath(),R.arc(0,0,2.15,0,Math.PI*2),R.fillStyle="#ff4525",R.shadowBlur=6,R.shadowColor="red",R.fill();else if(c&&!this.minimal&&(h||e.rule!==2))for(let C=0;C<4;C++)P(0,6,0,13,"#0008",3),P(0,6,0,13,bn,1.4),R.rotate(Math.PI/2);if(this.hit>0){R.rotate(Math.PI/4);for(let C=0;C<4;C++)P(0,7,0,17,Kt,2.4),R.rotate(Math.PI/2)}if(R.restore(),this.flash>0&&!p&&y<0.68){let C=L+a*0.038,V=O+l*0.15,ne=l*this.flash*1.67,ee=R.createRadialGradient(C,V,0,C,V,ne);ee.addColorStop(0,"#fffbd6"),ee.addColorStop(0.31,"#ffb4499c"),ee.addColorStop(1,"#ff790000"),I(C-ne,V-ne,ne*2,ne*2,ee)}if(this.flash>0)I(0,0,a,l,"rgba(255,211,128,"+this.flash*1.7+")");for(let C of["flash","hit","hurt"])this[C]=Math.max(0,this[C]-i);let W=Math.max(0,Math.ceil(e.timer)),k=String(Math.floor(W/60)).padStart(2,"0")+":"+String(W%60).padStart(2,"0");if(R.shadowColor="#000b",R.shadowBlur=4,I(L-115,19,230,45,"#060c10ca"),U(e.scores[t],L-88,50,23,Bs),U(da(e,t),L+88,50,23,Kt),U(c?e.range?"RANGE":e.rule===1?"KILLS":k:"ROUND "+e.round,L,48,18),U(e.range?"TARGETS HIT":"FIRST TO "+e.goal,L,82,11),e.range)U(this.tuning,L,108,12,Bs),U("− / +   LOOK       [ / ]   SCOPE       \\   DEVICE       ESC   EXIT",L,l-72,12,bn);if(e.players.length>2)e.players.forEach((C,V)=>{let ne=32+22*V,ee=sn(e,V)===sn(e,t);I(a-207,ne-15,181,21,"#061018b0"),U((V===t?"YOU":e.names[V])+(C.hp?"":"  ×"),a-197,ne,11,C.hp?ee?Bs:bn:"#888","left"),U(e.scores[V],a-36,ne,12,ee?Bs:Kt,"right")});if(c&&e.frag&&e.time-e.frag.at<2.35){let C=e.frag;U(e.names[C.by]+"   ›   "+e.names[C.victim]+"   /   "+C.meters+" m",L,119,13,Kt)}if(c&&!r.hp)U(e.rule===1?"RESPAWN  /  "+Math.ceil(2.5-d+r.down):"OUT   /   WAITING FOR NEXT ROUND",L,O+74,16,bn);if(r.shield>0)U("SPAWN PROTECTION",L,O+78,12,Bs);let Y=e.range?"PRACTICE RANGE":h?u?"ROBBER":"HUNTER":fo[e.format].toUpperCase()+"   /   "+Hi[e.map].toUpperCase(),he=e.range?e.stats[0].hits+" hits / "+e.stats[0].shots+" shots":h?u?e.loot?"Get to the exit":"Crack the vault":e.loot?"Stop the escape":"Defend the vault":e.rule===1?"Race to 15 eliminations":e.format===1?"Eliminate the opposing team":e.format===2?"Be the last sniper standing":"Eliminate the other sniper";if(U(Y,32,43,14,Kt,"left"),U(he,32,65,15,bn,"left","Arial"),this.ping!=null)U(this.rival+"   /   "+(this.ping?this.ping+" ms":"…"),32,86,12,this.ping>160?Kt:Bs,"left");if(h&&c){let C=e.loot?e.escape:co,V=H(C.x,bt(C.x,C.z)+1.45,C.z),ne=It(C,r);if(!m&&ne>2.65){let ee=gt(V.x,70,a-70),ue=gt(V.y,110,l-115),ce=Math.atan2(C.x-r.x,r.z-C.z)-n.yaw,K=V.ok?ee:Math.sin(ce)>0?a-73:73,me=V.ok?Math.abs(ee-L)<90&&Math.abs(ue-O)<65?O-74:ue:O;I(K-52,me-15,104,25,"#081217d9"),U((e.loot?"EXIT ":"VAULT ")+Math.round(ne)+" m",K,me+2,12,Kt),U(V.ok&&K===V.x?"◇":Math.sin(ce)>0?"›":"‹",K,me-18,22,Kt)}else if(u&&ne<=2.65)I(L-132,O+50,264,35,"#0c1216ce"),U(e.loot?"HOLD E  /  EXTRACT":"HOLD E  /  OPEN VAULT",L,O+72,14),I(L-132,O+85,264*e.progress,4,Kt);if(!u&&e.progress)U(e.loot?"EXTRACTION IN PROGRESS":"VAULT BREACH",L,112,15,Kt)}if(U("+ "+r.hp,32,l-55,23,bn,"left"),U(r.winded?"EXHAUSTED":r.steady?"BREATH HELD":"STAMINA",32,l-33,11,r.winded?Kt:bn,"left"),I(32,l-24,140,4,"#ffffff44"),I(32,l-24,r.stamina*1.4,4,r.winded?Kt:Bs),c&&h){let C=cs.findIndex((V)=>Math.abs(V.x-r.x)<2.45&&Math.abs(V.z-r.z)<2.1);if(C>=0)U("E   /   "+(e.open[C]?"CLOSE":"OPEN")+" SHUTTER",L,O+102,14);if(It(r,{x:13,z:0})<2.55)U("E   /   "+(e.power?"BLACKOUT      HOLD Q   /   CAMERA":"RESTORE POWER"),L,O+102,14)}if(this.minimal&&c)return;if(h){let C=Math.min(114,(a-64)/4);for(let[V,ne]of lt.entries()){let ee=a-32-C*(4-V),ue=V===r.weapon;I(ee,a<1120?91:26,C-4,35,ue?"#101a1fef":"#0d1319aa"),I(ee,a<1120?126:61,C-4,ue?3:1,ue?Kt:"#ffffff51"),U(V+1,ee+10,a<1120?113:48,12,ue?Kt:"#b9c4c9","left"),U(ne.name.toUpperCase(),ee+C*0.56,a<1120?113:48,12,ue?bn:"#bbc7c9")}}U(_.name.toUpperCase()+"   /   "+_.tag.toUpperCase(),a-32,l-65,12,bn,"right");let le=Math.min(6,148/_.capacity);for(let C=0;C<_.capacity;C++)I(a-32-(_.capacity-C)*le,l-20,le-1,5,C<r.ammo?r.ammo<=_.capacity*0.2?Kt:bn:"#ffffff40");if(r.draw||r.reload)I(L-72,l-24,144*(1-(r.draw?r.draw/_.draw:r.reload/(r.reloadLength||_.reload))),3,Kt);if(U(String(r.ammo).padStart(2,"0")+"  /  "+String(r.spare).padStart(2,"0"),a-32,l-30,24,r.ammo?bn:Kt,"right"),c){let C=r.draw?"DRAWING":r.reload?"RELOADING":!r.ammo?r.spare?"R   RELOAD":h?"EMPTY   /   SWITCH WEAPON":"EMPTY":r.cool&&p?"CYCLING BOLT":m&&!r.steady?"SHIFT   STEADY":!m&&e.timer>(h?142:112)?"SPACE / RMB   AIM      F / LMB   FIRE":"";U(C,L,l-33,12)}else if(e.phase==="ready"||e.phase==="result"&&e.timer<3.3)I(0,O-72,a,144,"#050e13ba"),U(e.phase==="ready"?e.loading?"LOADING ARENA":Y+"    /    "+Math.max(1,W):e.winner===-1?"DRAW":sn(e,e.winner)===sn(e,t)?"ROUND WON":"ROUND LOST",L,O+3,Math.min(40,a*0.052),bn,"center","Arial"),U(e.phase==="ready"?e.loading?"Waiting for "+e.loading+" to load":he:e.reason.toUpperCase(),L,O+35,16,Kt);R.shadowBlur=0}}function wM(e,t,n,i){let[s,r,o,a]=Bl(e,1,i?.map),l=(u,d)=>Mi(e,{...u,y:(i?.map===3?bt(u.x,u.z,3):0)+0.5},{x:d.x-u.x,y:i?.map===3?bt(d.x,d.z,3)-bt(u.x,u.z,3):0,z:d.z-u.z},0.41,i)===1/0;if(l(t,n))return[n];let c=[{x:t.x,z:t.z}],h=new Set;for(let u=0;u<c.length;u++){let d=c[u];if(It(d,n)<3&&l(d,n)){let g=[n];while(d.parent)g.unshift(d),d=d.parent;while(g.length>1&&l(t,g[1]))g.shift();return g}for(let[g,f]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let _=Math.round(d.x)+g,p=Math.round(d.z)+f,m=_*1000+p;if(h.has(m)||_<s||_>r||p<o||p>a||ho(e==="duel"?ki(i?.map):kn[e].boxes,_,p,0.46))continue;if(!l(d,{x:_,z:p}))continue;c.push({x:_,z:p,parent:d}),h.add(m)}}return[n]}var Ql=["Ghost","Reaper","Sentinel","Wildcard"],Wu=(e)=>Math.atan2(Math.sin(e),Math.cos(e)),ga=(e,t,n)=>e+Math.max(-n,Math.min(n,Wu(t-e))),jl=(e,t)=>Math.atan2(t.x-e.x,e.z-t.z);function TM(e,t,n){let i=It(t,n),s={x:t.x,y:In(t),z:t.z},r=d0(s,{x:n.x,y:In(n)-0.13,z:n.z}),o=Mi(e.mode,s,r,0,e)===1/0,a=Math.abs(Wu(jl(t,n)-t.yaw)),l=o&&a<(t.scope>0.45?0.71:1.22)&&(e.mode!=="heist"||e.power||i<29||e.time-n.firedAt<0.34),c=e.time-n.firedAt<0.35?"shot":n.speed>1&&!n.low&&i<(n.speed>4?16:7)*(o?1:0.55)?"steps":null;return{seeing:l,hearing:c}}function A0(e=1,t=3){let n=0,i,s,r=[],o=0,a=null,l=0,c=0,h=0,u=0,d=0,g,f,_=0,p=0,m=0,y,M,w=[2.7,1.52,0.87][e];return(b)=>{let[S,x]=b.players,v=Pn(x);v.x=v.z=0,v.use=v.low=v.reload=v.scope=v.focus=v.run=v.held=v.fire=!1;let E=b.mode==="heist",R=E&&b.robber===1;if(v.slot=void 0,n!==b.round)n=b.round,i=t===3?Math.floor(Math.random()*3):t,s=a=null,r=[],o=l=c=h=u=d=_=m=0,M=-1,f=100,g=!1,y=Math.random()<0.5?-1:1;if(b.phase!=="live")return v;let I=b.loot?b.escape||oa:co,{seeing:U,hearing:P}=TM(b,x,S),L=lt[x.weapon],O=It(x,S);if(b.loot!==g)g=b.loot,s=null,a=null,o=0;if(o-=Je,d-=Je,u-=Je,l-=Je,m-=Je,U){let k=a;if(a={x:S.x,z:S.z,at:b.time},k&&b.time-k.at<0.04)a.vx=(S.x-k.x)/Je,a.vz=(S.z-k.z)/Je;l=3.2,h=0}else{if(P&&(P!=="shot"||M!==S.firedAt)){let k=P==="shot"?S.report:S;if(k){if(a={x:k.x+(Math.random()-0.5)*3,z:k.z+(Math.random()-0.5)*3,at:-1},P==="shot")M=S.firedAt;l=2.8,s=null}}if(h+=Je,h>0.21)c=0,_=0}if(f!==x.hp)f=x.hp,u=i===1?0.46:1.32,y*=-1,s=null;if(E&&!x.draw&&(!x.ammo&&!x.spare||U&&!x.ammo&&O<11&&x.weapon!==1&&x.inventory[1][0])){let k=[1,0,3,2].find((Y)=>Y!==x.weapon&&x.inventory[Y].some(Boolean));if(k!==void 0)return v.slot=k,v}if(v.reload=!!x.spare&&(!x.ammo||!U&&h>2&&x.ammo<L.capacity*0.24),R&&It(x,I)<2.38&&(!U||b.progress>0.5))return v.use=!0,v;if(U&&u<=0&&!x.reload&&!v.reload&&!x.draw&&d<=0){let k=O/L.velocity,Y=[0.2,0.54,0.86][e],he=Math.atan2(S.x-x.x+(a.vx||0)*k*Y,x.z-S.z-(a.vz||0)*k*Y),le=Math.atan2(In(S)-In(x)-0.235+xo*k**2*0.5,O);if(v.yaw=ga(x.yaw,he,Je*(2.2+e)),v.pitch=ga(x.pitch,le,Je*1.6),v.scope=v.focus=!0,Math.abs(Wu(v.yaw-he))<0.09)c+=Je;if(!_&&c>w*(x.weapon===Ct?1:0.69)*(i===1?0.85:1))_=x.weapon===Ct?1:x.weapon===3?5:3,p=(Math.random()-0.5)*[1.9,1,0.61][e];if(_&&x.cool<0.0001){if(v.fire=!0,v.yaw+=p/Math.max(1,O),v.pitch-=x.kick*0.77,--_===0){if(c=0,d=i===1?0.42:0.95,i===0||x.weapon===Ct)u=1.35,y*=-1,s=null}}return v}if(E&&cs.some((k,Y)=>!b.open[Y]&&Math.abs(x.x-k.x)<2.4&&Math.abs(x.z-k.z)<1.8))v.use=!0;if(U&&(u>0||x.reload||d>0))return v.yaw=ga(x.yaw,jl(x,S),0.09),v.x=y,v.low=!E||x.hp<40,v;if(!s||It(x,s)<0.7||o<0){if(!E){let k=b.map===3?[[3,-61],[14,-69],[19,-62],[-12,-58],[3,-38],[-5,-26]]:i===2?[[3,-78],[-7,-80],[10,-84]]:[[14,-73],[-9,-77],[-17,-68],[2,-79],[8,-66]],[Y,he]=k[Math.floor(Math.random()*k.length)];s={x:Y,z:he}}else if(R)s=I;else if(b.loot)s={x:I.x,z:I.z-2};else if(a&&l>0&&i!==2)s=a;else y*=-1,s={x:y*(i===2?5:11.8),z:i===2?-17:i===0?-5:9};r=wM(b.mode,x,s,b),o=R?4.2:2.8+Math.random()*2,m=0.25}while(r.length>1&&It(x,r[0])<0.55)r.shift();let H=r[0]||s,F=jl(x,H),W=l>0&&a?jl(x,a):!E?Math.PI+Math.sin(b.time*0.88)*0.34:!R&&i===2?Math.PI+Math.sin(b.time)*0.6:F;if(v.yaw=ga(x.yaw,W,Je*3.5),v.pitch=ga(x.pitch,0,0.027),It(x,H)>0.28&&m<=0)v.z=Math.cos(F-v.yaw),v.x=Math.sin(F-v.yaw),v.run=E&&(R||i===1||b.loot)&&It(x,s)>4;if(R&&It(x,I)<2.35)v.x=v.z=0,v.use=!0;return v}}var L0=document.querySelectorAll("#home button");L0.forEach((e)=>e.disabled=!0);var AM=Promise.race([Zm(),new Promise((e,t)=>setTimeout(()=>t(Error("Asset timeout")),14000))]).then(()=>document.body.dataset.kit="full").catch((e)=>{console.warn(e),document.body.dataset.kit="basic",Wt("Using lightweight models")}).finally(()=>L0.forEach((e)=>e.disabled=!1)),Xu=new cc,ba=new Lu,N0,Ma=!1,Pe=structuredClone(h0),_a=3,vr,nc,us,qu=0,Yu=0,ri="Rookie",wr="Opponent",Mr=0,sc,ya=!1,Zu,ed=new Ou,ic=()=>gr&&document.body.dataset.rooms!=="lan",td=!1,nd=!1,Sa=0,xa=!1,Tn=0,Ku=0,ks=!0,yo=!0,id=!1,sd=0,se=(e)=>document.getElementById(e),ds=se("ui"),Ai=se("panel"),bi=se("world"),Bt,j,va,Vn=!1,He,qe=0,Jt={},ze=Pn(),wi=Pn(),ec=0,rn=!1,wt="duel",Xi=0,Ju=1,rd=!1,od=!1,Tr=!1,Gs=!1,Ln=1,br=0.65,Ti=0,Ar=0,Hn,D0,E0,xr=0,R0=0,_r=0,$u=0,U0=0;try{Object.assign(Pe,JSON.parse(localStorage.getItem("cb3")||"{}")),{mute:Gs,sense:Ln,volume:br,wins:Ti,losses:Ar,chosen:Tn,toggle:ks,replays:yo,callsign:ri="Rookie"}={mute:Gs,sense:Ln,volume:br,wins:Ti,losses:Ar,chosen:Tn,toggle:ks,replays:yo,...JSON.parse(localStorage.getItem("cb1")||"{}")}}catch{}if(!ei(Tn))Tn=0;Pe.optics??=[Pe.ads.slice(),[1,1,1,1]];Pe.ads=Pe.optics[Pe.device];Pe.speeds[Pe.device]=Ln;function F0(e){Pe.device=e,Ln=Pe.speeds[e],Pe.ads=Pe.optics[e],ba.reset()}function ju(e=!1){if(innerWidth<960)return;try{N0??=new Du(se("preview")),Ma=e?"operator":"weapon",se("showcase").hidden=!1,se("caption").textContent=e?"Operator  /  "+en(ri):lt[Tn].name+"   /   "+lt[Tn].tag}catch{se("showcase").hidden=!0}}function O0(){if(se("loadout"))ju();x0(Tn,(e)=>{Tn=e,ju(),mn()})}function mn(){try{localStorage.setItem("cb3",JSON.stringify(Pe)),localStorage.setItem("cb1",JSON.stringify({mute:Gs,sense:Ln,volume:br,wins:Ti,callsign:ri,losses:Ar,chosen:Tn,toggle:ks,replays:yo}))}catch{}}function ad(){se("audio").innerHTML='<svg><use href="#'+(Gs?"muted":"sound")+'"/></svg>'}function rc(){if(!window.AudioContext)return;if(!Hn)Hn=new AudioContext,us=Hn.createBiquadFilter(),us.type="lowpass",us.frequency.value=19500,us.connect(Hn.destination),fetch("zero.mp3").then((e)=>e.arrayBuffer()).then((e)=>Hn.decodeAudioData(e)).then((e)=>nc=e).catch(()=>Wt("Extra effects unavailable")),fetch("field.mp3").then((e)=>e.arrayBuffer()).then((e)=>Hn.decodeAudioData(e)).then((e)=>D0=e).catch(()=>Wt("Audio could not load."));if(Hn.state==="suspended")Hn.resume()}function Sr(e,t,n=1,i=1,s=0,r=0,o=D0){if(!o||Gs)return;let a=Hn.createBufferSource(),l=Hn.createGain();a.buffer=o,a.playbackRate.value=i,l.gain.value=br*n;let c=Hn.createStereoPanner();c.pan.value=gt(r,-1,1),a.connect(l).connect(c).connect(us),a.start(Hn.currentTime+s,e,t)}function B0(e){let t=j.players[qe],n=e.x-t.x,i=e.z-t.z,s=Math.hypot(n,i);return[Math.min(1,12/(1+s*0.6)),Math.sin(Math.atan2(n,-i)-ze.yaw)]}function yr(e,t,n=0,i=0,s=1){if(nc)Sr(e*2,[1,0.57,1.94,0.83,1.02,1.15,1.56,1.96,1.97][e],t,s,i,n,nc)}function Qu(e){for(let t of e){Bt.effect(t,qe);let n=t.id===qe,[i,s]=Number.isFinite(t.x)?B0(t):[1,0];if(t.type==="fire"){let r=(n?1:i*0.79)*(t.slot===3?0.85:1.52);if(nc){if(yr(t.slot,r,n?0:s),yr(t.slot,r*(wt==="heist"?0.26:0.11),-s*0.55,wt==="heist"?0.082:0.26,0.82),n)yr(4,0.38,0.64,t.slot===Ct?0.93:0.35)}else Sr(0.175,0.6,r,lt[t.slot].rate);if(n&&t.slot===Ct)Sr(4.21,0.61,1.3,1,0.63)}if(t.type==="reload"&&n)Sr(4.15,0.75,1.4,0.84),Sr(4.15,0.7,1.4,0.93,lt[t.slot].reload*0.73);if(t.type==="shatter")yr(6,i,s);if(t.type==="near"&&!n)yr(5,1,s);if(t.type==="blood"&&t.victim===qe&&us){let r=Hn.currentTime;us.frequency.cancelScheduledValues(r),us.frequency.setValueAtTime(1050,r),us.frequency.exponentialRampToValueAtTime(19500,r+0.75)}if(t.type==="alarm")Wt("Vault breached   /   Cash in transit"),yr(8,0.67)}}function Wt(e){se("notice").textContent=e,clearTimeout(E0),E0=setTimeout(()=>se("notice").textContent="",3400)}function wn(e,t,n=Nn,i="Cold Bore"){if(se("showcase").hidden=!0,Ma=!1,vr=null,se("career").disabled=!!j||!!He,se("settingsBtn").disabled=!!(rn||He&&!j),se("help").disabled=!!(He&&!j),ds.hidden=!1,ds.classList.toggle("ingame",!!j),se("home").hidden=!0,Ai.hidden=!1,Ai.innerHTML='<div class="eyebrow">'+i+"</div><h2>"+e+"</h2>"+t+(n?'<button class="back" id="back">← Back</button>':""),n)se("back").onclick=n;Ai.scrollTop=0}function Nn(){if(He?.close(),He=null,oi=null,Ma=!1,se("showcase").hidden=!0,vr=null,se("career").disabled=!1,j=null,rn=!1,Vn=!1,qe=0,document.exitPointerLock?.(),ds.hidden=!1,se("settingsBtn").disabled=se("help").disabled=!1,ds.className="",Ai.hidden=!0,se("home").hidden=!1,se("record").textContent=Ti+Ar?Ti+" W   /   "+Ar+" L":"",location.hash)try{history.replaceState(null,"",location.pathname+location.search)}catch{}}var $t=(e,t="go",n="act")=>'<button class="'+n+'" id="'+t+'">'+e+"</button>",Vt=(e,t,n,i)=>"<label>"+t+'<select id="'+e+'">'+n.map((s,r)=>"<option "+(r===i?"selected":"")+">"+s+"</option>").join("")+"</select></label>",Wi={format:0,rule:0,map:3},oi,zs=[],ld=[],cd=[],C0=0,si=()=>He?.kind==="party";function z0(e){return(e?Vt("format","Players",fo,Wi.format):"")+Vt("rules","Rules",Iu,Wi.rule)+Vt("stage","Arena",Hi,Wi.map)}function k0(){for(let[e,t]of[["format","format"],["rule","rules"],["map","stage"]])if(se(t))se(t).onchange=(n)=>Wi[e]=n.target.selectedIndex}function G0(){if(wt="duel",!hd())return;qe=0,oi=Si(0,1,Wi.map,["You","Target"]),Er(),j.range=!0,j.goal=1/0,j.phase="live",j.timer=600,j.players[1].x=2,j.players[1].z=-68,Mo()}function EM(){if(j=null,oi=null,Vn=!1,qe=0,Jt={},document.exitPointerLock?.(),si())He.refresh();else Nn()}function RM(e){wt="duel",sc=null,oi=null,Mr=0,wn("Connecting","<p>Opening encrypted room…</p>"),He=i0(e,ri,{...Wi},{reset(){j=null,rn=!1,Vn=!1,Jt={},document.exitPointerLock?.()},error(t){Nn(),wn("Room closed",'<p id="connectionIssue"></p>'+$t("Private match")),se("connectionIssue").textContent=t,se("go").onclick=()=>oc()},lobby({seats:t,settings:n,id:i,key:s,host:r}){if(j?.range)return;qe=i;let o=t[qe],a=ca(n.format),l=ha(n.format)-t.length;if(!se("roster")||ds.hidden||rn)wn("Match lobby",'<p id="roomDesc"></p><div id="roster"></div>'+Vt("vote","Map vote",["Host choice",...Hi],o.vote===null?0:o.vote+1)+'<div class="share"><input id="invite" type="text" aria-label="Invite code" readonly><button class="alt" id="share">Copy invite link</button></div><p id="roomTip"></p>'+$t("Ready up")+$t("Warm up in range","warmup","alt"),Nn,"PRIVATE ROOM   /   "+fo[n.format]),se("warmup").onclick=G0,se("invite").value=s,se("share").onclick=async()=>{let c=location.protocol==="file:"?"https://drewsephski.github.io/cold-bore/":location.href.split("#")[0];try{await navigator.clipboard.writeText(c+"#"+s),Wt("Invite link copied")}catch{se("invite").select(),Wt("Copy the selected code")}},se("vote").onchange=(c)=>He.vote(c.target.selectedIndex?c.target.selectedIndex-1:null),se("go").onclick=()=>{rc(),He.ready()};se("roomDesc").textContent=Iu[n.rule]+"   /   "+Hi[Pu(t,n.map)],se("roster").replaceChildren();for(let c=0;c<a;c++){let h=document.createElement("div"),u=document.createElement("span"),d=document.createElement("kbd"),g=t[c];h.className="row seat"+(g?.ready?" ready":""),u.textContent=(n.format===1?c%2?"Bravo  ·  ":"Alpha  ·  ":"0"+(c+1)+"   ")+(g?en(g.name)+(c===i?" (you)":""):"Open seat"),d.textContent=g?g.ready?"READY":c===0?"HOST":"JOINED":"—",h.append(u,d),se("roster").append(h)}se("go").textContent=o.ready?"Cancel ready":"Ready up",se("roomTip").textContent=l>0?"Waiting for "+l+" more. Share this link privately.":"Starts when everyone is ready. Click the game to capture your mouse."},begin(t,n){if(qe=n,oi=t,wr=fo[t.format]+" · "+Hi[t.map],Er(),j.loading=t.names.length,!document.pointerLockElement)Wt("Click to capture mouse    /    Space to aim")},input(t,n){if(!j||rn||t<=0||t>=j.players.length||n.round!==j.round||n.life!==j.players[t].life)return;let i=Pn(n.input);if(zs[t]?.fire&&!i.fire)i.fire=!0,i.ray=zs[t].ray,i.shot=zs[t].shot;zs[t]=i,ld[t]=performance.now()+650,cd[t]=gt(Number(n.ping)||0,0,180)+65},state(t){if(j&&qe>0)X0({type:"state",g:t})}})}function CM(e){wt=e;let t=wt==="heist";if(wn(t?"Bank heist":"Sniper duel","<p>"+(t?"Rob the vault and extract with E, or stop the robber. Eliminations win the round. Switch weapons with 1–4.":"Deadfall opens the valley for flanking. Watch for scope glint. Press V to change magnification and B to change reticle.")+"</p>"+(t?Vt("role","Open as",["Robber","Hunter"],Xi):"")+Vt("difficulty","Bot difficulty",["Recruit","Veteran","Elite"],Ju)+Vt("personality","Bot style",Ql,_a)+(t?zu():z0(!1))+$t("Start match →")+(t?"":$t("Practice range","training","alt")),Nn,t?"Meridian Bank   /   vs bot":"Sniper   /   vs bot"),k0(),!t)se("training").onclick=G0;if(se("personality").onchange=(n)=>_a=n.target.selectedIndex,t)O0();if(t)se("role").onchange=(n)=>Xi=n.target.selectedIndex;se("difficulty").onchange=(n)=>Ju=n.target.selectedIndex,se("go").onclick=()=>{if(!hd())return;if(!t)oi=Si(0,Wi.rule,Wi.map,[en(ri),Ql[_a]]);Er(),Mo()}}function oc(e=""){if(wt="duel",wn("Private match",(document.body.dataset.rooms==="lan"?"<p>Both players must open this LAN server. Share the host’s network address and room code.</p>":"<p>Relay uses a shared test service. Game data is encrypted. Share the link with friends only. Direct exposes network addresses.</p>")+'<label>Callsign<input type="text" id="callsign" maxlength="16" autocomplete="off"></label>'+(ic()&&!e?Vt("transport","Connection",["Encrypted relay • beta","Direct"],ya?1:0):"")+Vt("mode","Mode",["Sniper battle","Bank heist"],wt==="heist"?1:0)+'<div id="side"></div>'+$t("Host match")+'<input type="text" id="code" placeholder="Room code or invite link" aria-label="Room code" maxlength="240" autocomplete="off">'+$t("Join match","join","alt")),se("callsign").value=en(ri),se("callsign").oninput=(n)=>{ri=n.target.value,mn()},se("transport"))se("transport").onchange=(n)=>{ya=!!n.target.selectedIndex,t()};let t=()=>{if(wt=se("mode").selectedIndex?"heist":"duel",se("side").innerHTML=wt==="heist"?Vt("role","Open as",["Robber","Hunter"],Xi):z0(ic()&&!ya),k0(),se("role"))se("role").onchange=(n)=>Xi=n.target.selectedIndex};if(se("mode").onchange=t,t(),se("go").onclick=()=>I0(""),se("code").value=e,e)se("go").hidden=!0,se("mode").parentElement.hidden=!0,se("side").hidden=!0,Ai.querySelector("p").textContent="Your friend sent you an invite. Join to see the mode and role. Connect only to people you trust.";se("join").onclick=()=>{let n=se("code").value.trim().split("#").pop().toUpperCase();if(!/^(?:[A-Z2-9]{8}|[A-Z2-9]{16}|[A-Z2-9]{20})$/.test(n)){Wt("Enter the full room code.");return}I0(n)},se("code").onkeydown=(n)=>{if(n.code==="Enter")se("join").click()}}function I0(e){if(!hd())return;if(e.length===20||!e&&wt==="duel"&&ic()&&!ya)return RM(e);if(!e&&wt==="duel")oi=Si(0,Wi.rule,Wi.map,[en(ri),"Guest"]);qe=e?1:0,rd=od=!1,se("settingsBtn").disabled=se("help").disabled=!0,wn("Connecting","<p>Contacting the room service…</p>"),Mr=0,wr="Opponent";let n=ic()&&(e?e.length===16:!ya)?Cu.bind(null,gr):t0;sc=bd((i)=>He?.send(i),(i)=>Mr=i),He=n(e,(i)=>{wn("Room open",'<p>Send this code to your friend and keep this tab open.</p><input id="invite" readonly type="text">'+$t("Copy invite link")+"<p>Waiting for opponent…</p>"),se("invite").value=i,se("go").onclick=async()=>{try{await navigator.clipboard.writeText((location.protocol==="file:"?"https://drewsephski.github.io/cold-bore/":location.href.split("#")[0])+"#"+i),Wt("Invite link copied")}catch{se("invite").select(),Wt("Copy the selected room code.")}}},()=>{if(He.send({type:"name",name:en(ri)}),!qe)He.send({type:"setup",mode:wt,role:Xi,options:oi,name:en(ri)}),H0()},X0,(i)=>{Nn(),wn("Disconnected",'<p id="connectionIssue"></p>'+$t("Private match"),Nn),se("connectionIssue").textContent=i,se("go").onclick=()=>oc(e)},(i)=>{if(j)return Wt(i);let s=Ai.querySelector("p");if(s)s.textContent=i})}function H0(){wn("Match lobby","<p>"+(wt==="heist"?"Bank heist. You start as the "+(Xi===qe?"robber":"hunter")+". Roles switch each round.":"Sniper battle. Ready up to start.")+"</p>"+(wt==="heist"?zu():"")+'<div class="row"><span id="players"></span><kbd id="peerStatus">IN LOBBY</kbd></div>'+$t("Ready up")),V0(),O0(),se("go").onclick=()=>{if(Mo(),se("loadout"))se("loadout").disabled=!0;if(se("go").disabled=!0,se("go").textContent="Waiting for opponent",qe)He.send({type:"ready",slot:Tn});else He.send({type:"ready",slot:Tn}),rd=!0,W0()}}function V0(){if(se("players"))se("players").textContent=en(ri)+"  /  "+wr}function W0(){if(rd&&od)He.send({type:"begin",slot:Tn}),Er()}function X0(e){if(Sa=performance.now(),sc?.accept(e,Sa))return;if(e.type==="name"||e.type==="setup")wr=en(e.name),V0();if(e.type==="ready"&&se("peerStatus"))se("peerStatus").textContent="READY";if(e.type==="rematch"&&j?.phase==="over"){nd=!0,q0();return}if(qe>0){if(e.type==="setup"&&!j){if(wt=e.mode==="heist"?"heist":"duel",Xi=e.role===1?1:0,wt==="duel"&&ua(e.options?.rule)&&Os(e.options?.map))oi=Si(0,e.options.rule,e.options.map,[wr,en(ri)]);H0()}if(e.type==="begin"&&!j)Ku=ei(e.slot)?e.slot:0,Er();if(e.type==="state"&&j&&!rn&&Array.isArray(e.g?.players)&&e.g.players.length===j.players.length&&e.g.format===j.format&&e.g.rule===j.rule&&e.g.map===j.map&&e.g.mode===wt&&e.g.players.every((t)=>ei(t?.weapon)&&[t.x,t.z,t.yaw,t.hp].every(Number.isFinite))&&Array.isArray(e.g.broken)&&Array.isArray(e.g.open)&&e.g.escape&&["live","ready","result","over"].includes(e.g.phase)&&Number.isFinite(e.g.time)&&Number.isFinite(e.g.timer)&&Array.isArray(e.g.scores)&&e.g.scores.length===j.players.length&&e.g.scores.every(Number.isInteger)&&Array.isArray(e.g.stats)&&e.g.stats.length===j.players.length&&Array.isArray(e.g.events)&&e.g.events.every((t)=>!!t&&(!["fire","reload"].includes(t.type)||ei(t.slot)))&&(!e.g.replay||ei(e.g.replay.slot))){if(e.g.time<j.time&&e.g.phase!=="ready")return;if(!Array.isArray(e.g.names)||e.g.names.length!==j.players.length||e.g.replay&&(!e.g.players[e.g.replay.victim]||!e.g.players[e.g.replay.id]))return;j=e.g,ud(),Qu(j.events),j.events=[]}}else{if(e.type==="ready"&&!j)Ku=ei(e.slot)?e.slot:0,od=!0,W0();if(e.type==="input"&&j&&e.round===j.round&&e.life===j.players[1].life){let t=Pn(e.input);if(wi.fire&&!t.fire)t.fire=!0,t.ray=wi.ray,t.shot=wi.shot;wi=t,U0=performance.now()+500}}}function hd(){rc();try{if(Bt??=new Vu,Bt.configure(Pe),wt==="heist")Bt.load(wt);return!0}catch(e){return console.error(e),Wt("WebGL 2 is required. Enable hardware acceleration or try another browser."),!1}}function ud(){if(ec===j.round&&C0===j.players[qe].life)return;if(ec!==j.round)zs=j.players.map((e)=>Pn({yaw:e.yaw})),ld=[],cd=j.players.map(()=>0);if(Xu.reset(),C0=j.players[qe].life,ed.reset(),ba.reset(),Bt.ray=null,ec=j.round,id=!1,va&&j.mode==="heist")j.loadout[1]=[0,3,1,2][(j.round-1)%4];Jt={},ze=Pn(j.players[qe]),ze.scope=!1,ze.fire=!1,ze.z=0,ze.x=0,wi=Pn({yaw:j.players[qe?0:1].yaw})}function Er(){Bt.load(wt,oi?.map,oi?.format===2),Sa=performance.now(),xa=td=nd=!1,sd=wt==="heist"?Tn:Ct;let e=[Tn,He?Ku:0];j=f0(wt,Xi,qe?e.reverse():e,oi),va=He?null:A0(Ju,_a),ed.reset(),Zu=He?new Bu:null,ec=0,rn=!1,Vn=!1,xr=0,_r=0,$u=0,qu=0,Yu=0,ud(),ds.hidden=!0}function tc(){if(Tr)return;Tr=!0,Wt("Mouse capture unavailable. Move to aim, use arrow keys to turn.")}function Mo(){rc(),Tr=!1,ba.reset();try{let e=()=>bi.requestPointerLock()?.catch(tc);if(Pe.device===1)e();else bi.requestPointerLock({unadjustedMovement:!0})?.catch((t)=>{if(t.name==="NotSupportedError")e();else tc()})}catch{tc()}}document.onpointerlockerror=()=>{if(j&&!document.pointerLockElement)tc()};function wa(){if(j?.range)return EM();if(!j||rn)return;Vn=!0,Jt={},ze=Pn({yaw:ze.yaw,pitch:ze.pitch}),wn(He?"Match live":"Paused","<p>"+(He?"The online round continues while this menu is open.":"Take a breath. The round clock is stopped.")+"</p>"+$t("Resume")+$t("Controls","guide","alt")+$t("Leave match","quit","alt"),null),se("go").onclick=()=>{Vn=!1,ds.hidden=!0,Mo()},se("guide").onclick=dd,se("quit").onclick=Nn}function q0(){if(!td||!nd)return;Xi=1-Xi,Er()}function IM(){rn=!0,document.exitPointerLock?.();let e=n0(j,qe);if(e)Ti++;else Ar++;let t=j.stats[qe];u0(Pe,wt,[j.scores[qe],da(j,qe)],t,He?wr:Ql[_a]),mn();let n=t.shots?Math.round(100*t.hits/t.shots):0,i=[["Eliminations",t.kills],["Accuracy",n+"%"],["Shots landed",t.hits+" / "+t.shots],["Headshots",t.headshots],["Damage",t.damage],["Longest elimination",t.longest||0],...j.mode==="heist"?[["Extractions",t.extractions]]:[]].map(([s,r])=>'<div class="row">'+s+"<kbd>"+String(r).replace(/[^0-9% /]/g,"")+"</kbd></div>").join("");wn(e?"Victory":"Defeat","<p>Final score &nbsp; "+j.scores[qe]+" – "+da(j,qe)+"</p>"+(si()?j.names.map((s,r)=>'<div class="row">'+en(s)+"<kbd>"+j.scores[r]+" PTS · "+j.stats[r].kills+" K</kbd></div>").join(""):"")+i+$t(si()?"Vote to return to lobby":He?"Request rematch":"Play again")+$t("Main menu","quit","alt"),null,"Match complete"),se("go").onclick=()=>{if(si()){se("go").disabled=!0,se("go").textContent="Waiting for lobby",He.rematch();return}if(Mo(),!He){Er();return}td=!0,He.send({type:"rematch"}),se("go").disabled=!0,se("go").textContent="Waiting for rematch",q0()},se("quit").onclick=Nn}function dd(){if(He&&!j)return;wn("Controls",[["Move / Look","Movement keys / Mouse or arrows"],["Inspect weapon","Hold I"],["Security booth","Hold Q / E for power"],["Shutters","E"],["Aim",(ks?"Tap":"Hold")+" Space / Hold RMB"],["Fire","F / Left click"],["Heist weapons","1  2  3  4"],["Skip shot replay","Enter"],["Sprint / Steady scope","Hold Shift"],["Crouch","Hold C"],["Reload","R"],["Vault / Extract","Hold E"],["Pause / Release mouse","Esc"]].map(([e,t])=>'<div class="row">'+e+"<kbd>"+t+"</kbd></div>").join("")+"<p>At 160 m a round takes about 0.2 s and drops 20 cm. Lead moving targets. An M-24 hit to the head or chest is lethal.</p>",j?wa:Nn),Ai.insertAdjacentHTML("afterbegin",$t("Edit bindings","bind","alt")),se("bind").onclick=vo}function vo(){wn("Key bindings",Object.keys(go).map((e)=>'<div class="row">'+go[e]+'<button class="key" data-k="'+e+'"></button></div>').join("")+$t("Restore defaults","reset","alt"),dd);for(let e of Ai.querySelectorAll(".key")){let t=e.dataset.k;e.textContent=(Pe.binds[t]||t).replace("Key",""),e.onclick=()=>{vo(),vr=t,Ai.querySelector('[data-k="'+t+'"]').textContent="PRESS KEY"}}se("reset").onclick=()=>{Pe.binds={},mn(),vo()}}function PM(){let e=Pe.totals;wn("Service record",[["Matches",Ti+Ar],["Wins",Ti],["Accuracy",Math.round(100*e.hits/Math.max(1,e.shots))+"%"],["Headshots",e.headshots],["Longest elimination",e.longest+" m"],["Extractions",e.extractions]].map(([t,n])=>'<div class="row">'+t+"<kbd>"+n+"</kbd></div>").join("")+Vt("skin","Sleeve finish",["Olive",Ti>=1?"Arctic":"Arctic · win 1",Ti>=3?"Carbon":"Carbon · win 3"],Pe.skin)+'<p>Recent matches</p><div id="recent"></div>',Nn,"Career   /   This device");for(let[t,n]of[0,1,3].entries())se("skin").options[t].disabled=Ti<n;se("skin").onchange=(t)=>{Pe.skin=t.target.selectedIndex,mn()};for(let t of Pe.past){let n=document.createElement("div");n.className="row",n.textContent=t.mode.toUpperCase()+"  /  "+t.opponent+"    "+t.score.join(" – "),se("recent").append(n)}if(ju(!0),!Pe.past.length)se("recent").textContent="Complete a match to see your history."}se("career").onclick=PM;function LM(){if(rn||He&&!j)return;wn("Settings",Vt("device","Input profile",["Mouse","Trackpad"],Pe.device)+'<label>Look speed <input id="sensitivity" type="range" min=".15" max="3" step=".05" value="'+Ln+'"></label><label>Volume<input id="volume" type="range" min="0" max="1" step=".05" value="'+br+'"></label>'+Vt("aimMode","Space to aim",["Toggle","Hold"],ks?0:1)+Vt("replays","Shot replays",["On","Off"],yo?0:1)+Vt("quality","Graphics",["Performance","Balanced","High","Cinematic"],Pe.quality)+Vt("power","Magnification",ro.map((t)=>t+"×"),Pe.zoomIndex)+Vt("reticle","Reticle",na,Pe.reticle)+Vt("metrics","Performance display",["Off","On"],+Pe.metrics)+Vt("minimal","HUD",["Standard","Minimal"],Pe.minimal?1:0)+'<label>Field of view<input id="fov" type="range" min="55" max="92" value="'+Pe.fov+'"></label>'+lt.map((t,n)=>"<label>"+t.name+' aim speed<input type="range" min=".3" max="2" step=".05" id="ads'+n+'" value="'+Pe.ads[n]+'"></label>').join("")+$t("Key bindings","bind","alt"),j?wa:Nn),se("bind").onclick=vo;function e(){mn(),Bt?.configure(Pe)}se("fov").oninput=(t)=>{Pe.fov=+t.target.value,e()},se("quality").onchange=(t)=>{Pe.quality=t.target.selectedIndex,e()},se("power").onchange=(t)=>{Pe.zoomIndex=t.target.selectedIndex,e()},se("reticle").onchange=(t)=>{Pe.reticle=t.target.selectedIndex,e()},se("metrics").onchange=(t)=>{Pe.metrics=!!t.target.selectedIndex,e()},se("minimal").onchange=(t)=>{Pe.minimal=!!t.target.selectedIndex,e()},lt.forEach((t,n)=>se("ads"+n).oninput=(i)=>{Pe.ads[n]=+i.target.value,mn()}),se("aimMode").onchange=(t)=>{ks=t.target.selectedIndex===0,Jt.aimLatch=!1,mn()},se("replays").onchange=(t)=>{yo=t.target.selectedIndex===0,mn()},se("device").onchange=(t)=>{F0(t.target.selectedIndex),lt.forEach((n,i)=>se("ads"+i).value=Pe.ads[i]),se("sensitivity").value=Ln,mn()},se("sensitivity").oninput=(t)=>{Ln=+t.target.value,Pe.speeds[Pe.device]=Ln,mn()},se("volume").oninput=(t)=>{br=+t.target.value,Gs=!br,ad(),mn()}}document.querySelectorAll("[data-go]").forEach((e)=>e.onclick=()=>e.dataset.go==="online"?oc():CM(e.dataset.go));se("help").onclick=dd;se("settingsBtn").onclick=LM;se("audio").onclick=()=>{Gs=!Gs,ad(),rc(),mn()};se("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{Wt("Fullscreen unavailable")}};window.onresize=()=>Bt?.resize();document.oncontextmenu=(e)=>{if(j)e.preventDefault()};document.onpointerlockchange=()=>{if(ba.reset(),document.pointerLockElement)Tr=!1;else if(j&&!rn&&!Tr)wa()};window.onblur=()=>{if(j&&!Vn&&!rn)document.exitPointerLock?.(),wa()};document.onkeydown=(e)=>{if(vr){if(e.preventDefault(),e.code==="Escape")return vo();if(!/^(Key[A-Z]|Space|ShiftLeft)$/.test(e.code))return Wt("Use a letter, Space or left Shift.");let i=ql(e.code,Pe.binds);if(go[i])Pe.binds[i]=Pe.binds[vr]||vr;Pe.binds[vr]=e.code,mn(),vo();return}let t=ql(e.code,Pe.binds);if(e.code==="Escape"){if(j&&!Vn&&!rn)document.exitPointerLock?.(),wa();else if(!ds.hidden&&!Ai.hidden&&se("back"))se("back").click()}let n=/^(Digit|Numpad)[1-4]$/.test(e.code)?Number(e.code.at(-1))-1:-1;if(!j&&!Ai.hidden&&se("loadout")&&!se("loadout").disabled&&n>=0){se("loadout").querySelectorAll("button")[n].click();return}if(j&&!Vn&&!rn){if(j.range&&["Minus","Equal","BracketLeft","BracketRight","Backslash"].includes(e.code)){if(e.preventDefault(),e.code==="Backslash")F0(1-Pe.device);else if(e.code.startsWith("Bracket"))Pe.ads[Ct]=gt(Pe.ads[Ct]+(e.code==="BracketLeft"?-0.05:0.05),0.3,2);else Ln=gt(Ln+(e.code==="Minus"?-0.05:0.05),0.15,3),Pe.speeds[Pe.device]=Ln;mn();return}if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&e.code!=="Tab")e.preventDefault();if(e.code==="Enter"&&j.phase==="result")id=!0;if(e.repeat)return;if(t==="KeyV"||t==="KeyB"){let i=t==="KeyV",s=i?"zoomIndex":"reticle";Bt[s]=Pe[s]=(Pe[s]+1)%3,Wt(i?ro[Pe.zoomIndex]+"× magnification":na[Pe.reticle]),mn();return}if(n>=0&&j.mode==="heist")sd=n,Jt.aimLatch=!1;if(t==="KeyF")Y0();Wm(Jt,t,ks)}};document.onkeyup=(e)=>Jt[ql(e.code,Pe.binds)]=!1;document.onmousemove=(e)=>{if(!j||Vn||rn||!Tr&&!document.pointerLockElement)return;if(j.phase==="result"||!j.players[qe].hp||ze.camera)return;let t=s0(Bt.cam.fov,Pe.fov,Pe.device,Ln,Bt.zoom,Pe.ads[j.players[qe].weapon]);ba.turn(ze,e.movementX,e.movementY,performance.now(),t)};function Y0(){if(j.phase!=="live"||!j.players[qe].hp)return;ze.fire=!0,ze.ray=Bt.ray?{...Bt.ray}:void 0}bi.onmousedown=(e)=>{if(!j||Vn||rn)return;if(!document.pointerLockElement&&!Tr){Mo();return}if(Jt["Mouse"+e.button]=!0,e.button===0)Y0()};document.onmouseup=(e)=>{Jt["Mouse"+e.button]=!1};function NM(){let e=(t)=>Number(!!Jt["Key"+t]);if(Object.assign(ze,Vm(Jt,ks)),ze.slot=sd,ze.z=e("W")-e("S"),ze.x=e("D")-e("A"),ze.run=ze.focus=!!(Jt.ShiftLeft||Jt.ShiftRight),ze.low=!!e("C"),ze.reload=!!e("R"),ze.use=!!e("E"),ze.inspect=!!e("I")&&!ze.held&&!ze.fire,ze.camera=!!e("Q")&&wt==="heist"&&j.power&&Math.hypot(j.players[qe].x-13,j.players[qe].z)<2.6,ze.camera)ze.fire=ze.held=ze.scope=!1,ze.z=ze.x=0}function Z0(e){requestAnimationFrame(Z0);let t=Math.min((e-R0)/1000,0.16);if(R0=e,Ma&&!j&&!ds.hidden)N0?.draw(e,Tn,Ma==="operator");if(!j||rn||Vn&&!He)return;if(NM(),!Vn){let r=t*(ze.scope?0.27:1.9);ze.yaw+=r*((Jt.ArrowRight?1:0)-(Jt.ArrowLeft?1:0)),ze.pitch=gt(ze.pitch+r*((Jt.ArrowUp?1:0)-(Jt.ArrowDown?1:0)),-1.47,1.47)}if(j.range){xr+=t;while(xr>=Je){let o=j.players[1];o.shield=0,o.z=-68,o.x=[2,-2,8,-11,4,-9][o.life%6],ze.reload=!j.players[0].ammo||ze.reload,j.players[0].spare=20,Zl(j,[ze,Pn({yaw:Math.PI,scope:!0})]),ze.fire=!1,xr-=Je}Qu(j.events),j.events=[],Bt.ping=null,Bt.tuning=(Pe.device?"TRACKPAD":"MOUSE")+"   /   LOOK  "+Ln.toFixed(2)+"   /   SCOPE  "+Pe.ads[Ct].toFixed(2),Bt.draw(j,0,ze,t,!1);let r=j.stats[0];bi.setAttribute("aria-label","Practice range, "+r.shots+" shots, "+r.hits+" hits, "+Bt.tuning);return}if(si())Mr=He.ping;else if(He)sc.tick(e);if(He&&(!si()||qe>0&&!j.loading)&&e-Sa>2500){if(!xa)Wt("Waiting for opponent…"),xa=!0;if(e-Sa>23000){Nn(),Wt("Connection lost. Return to Private match to reconnect.");return}if(e-_r>500)He.send({type:"heartbeat"}),_r=e;return}if(xa)xa=!1,Wt("Opponent connected");if(qe===0){if(si())j.loading=He.waiting;if(!j.loading)xr+=t;while(xr>=Je){if(He&&e>U0&&!wi.fire)wi=Pn({yaw:wi.yaw,pitch:wi.pitch});let r=va?va(j):wi;if(va&&j.mode==="heist"&&j.phase==="ready")r.slot=j.loadout[1];if(si()){let o=j.players.map((a,l)=>l===0?ze:e<ld[l]||zs[l].fire?zs[l]:Pn({yaw:a.yaw,pitch:a.pitch}));Zl(j,o.map((a,l)=>l?hc(j.players[l],a):a),Zu,cd);for(let a of zs)a.fire=!1}else Zl(j,[ze,He?hc(j.players[1],r):r],Zu,He?[0,Mr+65]:null);xr-=Je,ze.fire=wi.fire=!1,ud()}if(He&&(e-_r>(si()?66:He.kind==="relay"?78:32)||j.events.length||j.phase==="over"))He.send({type:"state",g:j}),_r=e;Qu(j.events),j.events=[]}else if(e-_r>(si()?66:He.kind==="relay"?78:28)||ze.fire)He.send({type:"input",input:Xu.packet(ze,j.players[qe].ack||0,e),round:j.round,life:j.players[qe].life}),_r=e,ze.fire=!1;let n=j.players[qe];if(n.speed>0.1&&j.time>$u&&j.phase==="live")Sr(5.2,0.42,0.43,0.84+Math.random()*0.25),$u=j.time+(n.speed>4?0.29:0.5);let i=j.players.filter((r)=>r.id!==qe&&r.hp&&r.speed>1&&!r.low).sort((r,o)=>Math.hypot(r.x-n.x,r.z-n.z)-Math.hypot(o.x-n.x,o.z-n.z))[0];if(j.phase==="live"){if(i&&j.time>Yu){let[r,o]=B0(i);if(Math.hypot(i.x-n.x,i.z-n.z)<18)Sr(5.2,0.4,r*0.45,0.92,0,o);Yu=j.time+(i.speed>4?0.29:0.51)}if(n.stamina<27&&j.time>qu)yr(7,0.66),qu=j.time+2.45}if(Bt.ping=He&&(!si()||qe)?Mr:null,Bt.rival=He?wr:"",Bt.draw(He&&qe?ed.draw(j,qe,ze,t,e,Mr):j,qe,ze,t,yo&&!id),si()&&j.loading)He.rendered();bi.dataset.ack=String(n.ack||0),bi.dataset.sent=String(Xu.serial),bi.dataset.seats=String(j.players.length),bi.dataset.rule=String(j.rule),bi.dataset.format=String(j.format);let s=`${j.mode==="heist"?"Bank heist":"Sniper duel"}, round ${j.round}, ${j.phase}, ${lt[n.weapon].name}, ${n.ammo} rounds, ${n.hp} health`;if(bi.getAttribute("aria-label")!==s)bi.setAttribute("aria-label",s);if(j.phase==="over")IM()}ad();var P0=location.hash.slice(1).toUpperCase();if(/^(?:[A-Z2-9]{8}|[A-Z2-9]{16}|[A-Z2-9]{20})$/.test(P0))AM.then(()=>oc(P0));else Nn();requestAnimationFrame(Z0);})();
