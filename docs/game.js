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
(()=>{var $h="188";var Kh=0,Go=1,jh=2;var Ki=1,Qh=2,Os=3,Bs=0,Xe=1,Jn=2,ji=0,mr=1,Ho=2,Wo=3,Vo=4,tu=5;var zs=100,eu=101,nu=102,iu=103,su=104,ru=200,au=201,ou=202,lu=203,cu=204,hu=205,uu=206,du=207,fu=208,pu=209,mu=210,gu=211,_u=212,xu=213,yu=214,vu=0,Mu=1,Su=2,Xo=3,bu=4,wu=5,Tu=6,Au=7,Eu=0,Ru=1,Cu=2,$n=0,qo=1,Yo=2,Zo=3,Jo=4,$o=5,Ko=6,jo=7;var Qi=301,Pi=302,gr=303,_r=304,ks=1000,Ea=1001,Iu=1002,un=1003,Ra=1004;var Qo=1005;var Qe=1006,Pu=1007;var Gs=1008,tl=1008,Dn=1009,Lu=1010,Du=1011,xr=1012,el=1013,Li=1014,Kn=1015,jn=1016,nl=1017,il=1018,ts=1020,Nu=35902,Uu=35899,Fu=1021,Ou=1022,gi=1023,es=1026,_i=1027,Bu=1028,sl=1029,ns=1030,rl=1031;var al=1033,Ca=33776,Ia=33777,Pa=33778,La=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,Da=37490,gl=37491,_l=37808,xl=37809,yl=37810,vl=37811,Ml=37812,Sl=37813,bl=37814,wl=37815,Tl=37816,Al=37817,El=37818,Rl=37819,Cl=37820,Il=37821,Pl=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,Na=36285,Fl=36286;var Ol=0,zu=1,is="",xi="srgb",Bl="srgb-linear",zl="linear",he="srgb";var ku=512,Gu=513,Hu=514,kl=515,Wu=516,Vu=517,Gl=518,Hl=519;var Wl="300 es",Vl=2000;function Jf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var $f={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")$f.Float16Array=Float16Array;function Kf(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function pr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Xu(){let t=pr("canvas");return t.style.display="block",t}var ph={},Us=null;function Xl(...t){let e="THREE."+t.shift();if(Us)Us("log",e,...t);else console.log(e,...t)}function qu(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Pt(...t){t=qu(t);let e="THREE."+t.shift();if(Us)Us("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Lt(...t){t=qu(t);let e="THREE."+t.shift();if(Us)Us("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function qn(...t){let e=t.join(" ");if(e in ph)return;ph[e]=!0,Pt(...t)}function Yu(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Zu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class yi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=1234567,dr=Math.PI/180,Fs=180/Math.PI;function ss(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[t&255]+We[t>>8&255]+We[t>>16&255]+We[t>>24&255]+"-"+We[e&255]+We[e>>8&255]+"-"+We[e>>16&15|64]+We[e>>24&255]+"-"+We[n&63|128]+We[n>>8&255]+"-"+We[n>>16&255]+We[n>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function Jt(t,e,n){return Math.max(e,Math.min(n,t))}function ql(t,e){return(t%e+e)%e}function jf(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Qf(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function fr(t,e,n){return(1-n)*t+n*e}function tp(t,e,n,i){return fr(t,e,1-Math.exp(-n*i))}function ep(t,e=1){return e-Math.abs(ql(t,e*2)-e)}function np(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function ip(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function sp(t,e){return t+Math.floor(Math.random()*(e-t+1))}function rp(t,e){return t+Math.random()*(e-t)}function ap(t){return t*(0.5-Math.random())}function op(t){if(t!==void 0)mh=t;let e=mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lp(t){return t*dr}function cp(t){return t*Fs}function hp(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function up(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function yr(t){return Math.pow(2,Math.floor(Math.log2(t)))}function dp(t,e,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),_=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":t.set(o*u,l*d,l*h,o*c);break;case"YZY":t.set(l*h,o*u,l*d,o*c);break;case"ZXZ":t.set(l*d,l*h,o*u,o*c);break;case"XZX":t.set(o*u,l*g,l*_,o*c);break;case"YXY":t.set(l*_,o*u,l*g,o*c);break;case"ZYZ":t.set(l*g,l*_,o*u,o*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Yl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function $u(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Yl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var Zl={DEG2RAD:dr,RAD2DEG:Fs,generateUUID:ss,clamp:Jt,euclideanModulo:ql,mapLinear:jf,inverseLerp:Qf,lerp:fr,damp:tp,pingpong:ep,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:ap,seededRandom:op,degToRad:lp,radToDeg:cp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:yr,setQuaternionFromProperEuler:dp,normalize:$u,denormalize:Ju};class Wt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],d=s[r+0],h=s[r+1],_=s[r+2],g=s[r+3];if(u!==g||o!==d||l!==h||c!==_){let y=o*d+l*h+c*_+u*g;if(y<0)d=-d,h=-h,_=-_,g=-g,y=-y;let p=1-a;if(y<0.9995){let m=Math.acos(y),S=Math.sin(m);p=Math.sin(p*m)/S,a=Math.sin(a*m)/S,o=o*p+d*a,l=l*p+h*a,c=c*p+_*a,u=u*p+g*a}else{o=o*p+d*a,l=l*p+h*a,c=c*p+_*a,u=u*p+g*a;let m=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=m,l*=m,c*=m,u*=m}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],d=s[r+1],h=s[r+2],_=s[r+3];return t[e]=a*_+c*u+o*h-l*d,t[e+1]=o*_+c*d+l*u-a*h,t[e+2]=l*_+c*h+a*d-o*u,t[e+3]=c*_-a*u-o*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,a=Math.cos,o=Math.sin,l=a(n/2),c=a(i/2),u=a(s/2),d=o(n/2),h=o(i/2),_=o(s/2);switch(r){case"XYZ":this._x=d*c*u+l*h*_,this._y=l*h*u-d*c*_,this._z=l*c*_+d*h*u,this._w=l*c*u-d*h*_;break;case"YXZ":this._x=d*c*u+l*h*_,this._y=l*h*u-d*c*_,this._z=l*c*_-d*h*u,this._w=l*c*u+d*h*_;break;case"ZXY":this._x=d*c*u-l*h*_,this._y=l*h*u+d*c*_,this._z=l*c*_+d*h*u,this._w=l*c*u-d*h*_;break;case"ZYX":this._x=d*c*u-l*h*_,this._y=l*h*u+d*c*_,this._z=l*c*_-d*h*u,this._w=l*c*u+d*h*_;break;case"YZX":this._x=d*c*u+l*h*_,this._y=l*h*u+d*c*_,this._z=l*c*_-d*h*u,this._w=l*c*u-d*h*_;break;case"XZY":this._x=d*c*u-l*h*_,this._y=l*h*u-d*c*_,this._z=l*c*_+d*h*u,this._w=l*c*u+d*h*_;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let h=0.5/Math.sqrt(d+1);this._w=0.25/h,this._x=(c-o)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-o)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-l)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(o+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,o=t.w,l=2*(r*i-a*n),c=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,r=e.x,a=e.y,o=e.z;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var go=new z,gh=new vi;class Ft{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],d=n[2],h=n[5],_=n[8],g=i[0],y=i[3],p=i[6],m=i[1],S=i[4],T=i[7],w=i[2],A=i[5],b=i[8];return s[0]=r*g+a*m+o*w,s[3]=r*y+a*S+o*A,s[6]=r*p+a*T+o*b,s[1]=l*g+c*m+u*w,s[4]=l*y+c*S+u*A,s[7]=l*p+c*T+u*b,s[2]=d*g+h*m+_*w,s[5]=d*y+h*S+_*A,s[8]=d*p+h*T+_*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*r*c-e*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],u=c*r-a*l,d=a*o-c*s,h=l*s-r*o,_=e*u+n*d+i*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(i*l-c*n)*g,t[2]=(a*n-i*r)*g,t[3]=d*g,t[4]=(c*e-i*o)*g,t[5]=(i*s-a*e)*g,t[6]=h*g,t[7]=(n*o-l*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_o.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var _o=new Ft,_h=new Ft().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),xh=new Ft().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function fp(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:_h,fromXYZ:xh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:_h,fromXYZ:xh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var Qt=fp();function mi(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Ns(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var vs;class Jl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(vs===void 0)vs=pr("canvas");vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=mi(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(mi(e[n]/255)*255);else e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var pp=0;class vr{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(xo(i[r].image));else s.push(xo(i[r]))}else s=xo(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function xo(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Jl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Pt("Texture: Unable to serialize Texture."),{}}var mp=0,yo=new z;class Be extends yi{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Be.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ss(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yo).x}get height(){return this.source.getSize(yo).y}get depth(){return this.source.getSize(yo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=300;Be.DEFAULT_ANISOTROPY=1;class ie{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,a=0.1,o=t.elements,l=o[0],c=o[4],u=o[8],d=o[1],h=o[5],_=o[9],g=o[2],y=o[6],p=o[10];if(Math.abs(c-d)<0.01&&Math.abs(u-g)<0.01&&Math.abs(_-y)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(u+g)<0.1&&Math.abs(_+y)<0.1&&Math.abs(l+h+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,T=(h+1)/2,w=(p+1)/2,A=(c+d)/4,b=(u+g)/4,f=(_+y)/4;if(S>T&&S>w)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=A/n,s=b/n;else if(T>w)if(T<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(T),n=A/i,s=f/i;else if(w<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(w),n=b/s,i=f/s;return this.set(n,i,s,e),this}let m=Math.sqrt((y-_)*(y-_)+(u-g)*(u-g)+(d-c)*(d-c));if(Math.abs(m)<0.001)m=1;return this.x=(y-_)/m,this.y=(u-g)/m,this.z=(d-c)/m,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $l extends yi{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Be({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=t,o.height=e,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends $l{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class Ua extends Be{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kl extends Be{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Zt{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,c,u,d,h,_,g,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,c,u,d,h,_,g,y)}set(t,e,n,i,s,r,a,o,l,c,u,d,h,_,g,y){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=h,p[7]=_,p[11]=g,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ms.setFromMatrixColumn(t,0).length(),s=1/Ms.setFromMatrixColumn(t,1).length(),r=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*c,h=r*u,_=a*c,g=a*u;e[0]=o*c,e[4]=-o*u,e[8]=l,e[1]=h+_*l,e[5]=d-g*l,e[9]=-a*o,e[2]=g-d*l,e[6]=_+h*l,e[10]=r*o}else if(t.order==="YXZ"){let d=o*c,h=o*u,_=l*c,g=l*u;e[0]=d+g*a,e[4]=_*a-h,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-a,e[2]=h*a-_,e[6]=g+d*a,e[10]=r*o}else if(t.order==="ZXY"){let d=o*c,h=o*u,_=l*c,g=l*u;e[0]=d-g*a,e[4]=-r*u,e[8]=_+h*a,e[1]=h+_*a,e[5]=r*c,e[9]=g-d*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let d=r*c,h=r*u,_=a*c,g=a*u;e[0]=o*c,e[4]=_*l-h,e[8]=d*l+g,e[1]=o*u,e[5]=g*l+d,e[9]=h*l-_,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let d=r*o,h=r*l,_=a*o,g=a*l;e[0]=o*c,e[4]=g-d*u,e[8]=_*u+h,e[1]=u,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=h*u+_,e[10]=d-g*u}else if(t.order==="XZY"){let d=r*o,h=r*l,_=a*o,g=a*l;e[0]=o*c,e[4]=-u,e[8]=l*c,e[1]=d*u+g,e[5]=r*c,e[9]=h*u-_,e[2]=_*u-h,e[6]=a*c,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,_p)}lookAt(t,e,n){let i=this.elements;if(cn.subVectors(t,e),cn.lengthSq()===0)cn.z=1;if(cn.normalize(),Ei.crossVectors(n,cn),Ei.lengthSq()===0){if(Math.abs(n.z)===1)cn.x+=0.0001;else cn.z+=0.0001;cn.normalize(),Ei.crossVectors(n,cn)}return Ei.normalize(),Kr.crossVectors(cn,Ei),i[0]=Ei.x,i[4]=Kr.x,i[8]=cn.x,i[1]=Ei.y,i[5]=Kr.y,i[9]=cn.y,i[2]=Ei.z,i[6]=Kr.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],d=n[9],h=n[13],_=n[2],g=n[6],y=n[10],p=n[14],m=n[3],S=n[7],T=n[11],w=n[15],A=i[0],b=i[4],f=i[8],x=i[12],R=i[1],C=i[5],P=i[9],N=i[13],O=i[2],U=i[6],X=i[10],Q=i[14],B=i[3],j=i[7],W=i[11],J=i[15];return s[0]=r*A+a*R+o*O+l*B,s[4]=r*b+a*C+o*U+l*j,s[8]=r*f+a*P+o*X+l*W,s[12]=r*x+a*N+o*Q+l*J,s[1]=c*A+u*R+d*O+h*B,s[5]=c*b+u*C+d*U+h*j,s[9]=c*f+u*P+d*X+h*W,s[13]=c*x+u*N+d*Q+h*J,s[2]=_*A+g*R+y*O+p*B,s[6]=_*b+g*C+y*U+p*j,s[10]=_*f+g*P+y*X+p*W,s[14]=_*x+g*N+y*Q+p*J,s[3]=m*A+S*R+T*O+w*B,s[7]=m*b+S*C+T*U+w*j,s[11]=m*f+S*P+T*X+w*W,s[15]=m*x+S*N+T*Q+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],c=t[2],u=t[6],d=t[10],h=t[14],_=t[3],g=t[7],y=t[11],p=t[15],m=o*h-l*d,S=a*h-l*u,T=a*d-o*u,w=r*h-l*c,A=r*d-o*c,b=r*u-a*c;return e*(g*m-y*S+p*T)-n*(_*m-y*w+p*A)+i*(_*S-g*w+p*b)-s*(_*T-g*A+y*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],u=t[9],d=t[10],h=t[11],_=t[12],g=t[13],y=t[14],p=t[15],m=e*a-n*r,S=e*o-i*r,T=e*l-s*r,w=n*o-i*a,A=n*l-s*a,b=i*l-s*o,f=c*g-u*_,x=c*y-d*_,R=c*p-h*_,C=u*y-d*g,P=u*p-h*g,N=d*p-h*y,O=m*N-S*P+T*C+w*R-A*x+b*f;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/O;return t[0]=(a*N-o*P+l*C)*U,t[1]=(i*P-n*N-s*C)*U,t[2]=(g*b-y*A+p*w)*U,t[3]=(d*A-u*b-h*w)*U,t[4]=(o*R-r*N-l*x)*U,t[5]=(e*N-i*R+s*x)*U,t[6]=(y*T-_*b-p*S)*U,t[7]=(c*b-d*T+h*S)*U,t[8]=(r*P-a*R+l*f)*U,t[9]=(n*R-e*P-s*f)*U,t[10]=(_*A-g*T+p*m)*U,t[11]=(u*T-c*A-h*m)*U,t[12]=(a*x-r*C-o*f)*U,t[13]=(e*C-n*x+i*f)*U,t[14]=(g*S-_*w-y*m)*U,t[15]=(c*w-u*S+d*m)*U,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,o=t.z,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,o=e._w,l=s+s,c=r+r,u=a+a,d=s*l,h=s*c,_=s*u,g=r*c,y=r*u,p=a*u,m=o*l,S=o*c,T=o*u,w=n.x,A=n.y,b=n.z;return i[0]=(1-(g+p))*w,i[1]=(h+T)*w,i[2]=(_-S)*w,i[3]=0,i[4]=(h-T)*A,i[5]=(1-(d+p))*A,i[6]=(y+m)*A,i[7]=0,i[8]=(_+S)*b,i[9]=(y-m)*b,i[10]=(1-(d+g))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Ms.set(i[0],i[1],i[2]).length(),a=Ms.set(i[4],i[5],i[6]).length(),o=Ms.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Cn.copy(this);let l=1/r,c=1/a,u=1/o;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i),_,g;if(o)_=s/(r-s),g=r*s/(r-s);else if(a===2000)_=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)_=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),h=-(n+i)/(n-i),_,g;if(o)_=1/(r-s),g=r/(r-s);else if(a===2000)_=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)_=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Ms=new z,Cn=new Zt,gp=new z(0,0,0),_p=new z(1,1,1),Ei=new z,Kr=new z,cn=new z,yh=new Zt,vh=new vi;class Zn{constructor(t=0,e=0,n=0,i=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],d=i[6],h=i[10];switch(e){case"XYZ":if(this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Jt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(d,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Jt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class Fa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var xp=0,Mh=new z,Ss=new vi,ci=new Zt,jr=new z,sr=new z,yp=new z,vp=new vi,Sh=new z(1,0,0),bh=new z(0,1,0),wh=new z(0,0,1),Th={type:"added"},Mp={type:"removed"},bs={type:"childadded",child:null},vo={type:"childremoved",child:null},Mo=!0,So=!0;class De extends yi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();let t=new z,e=new Zn,n=new vi,i=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Ft}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Mo,this.matrixWorldAutoUpdate=So,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(bh,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(bh,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)jr.copy(t);else jr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ci.lookAt(sr,jr,this.up);else ci.lookAt(jr,sr,this.up);if(this.quaternion.setFromRotationMatrix(ci),i)ci.extractRotation(i.matrixWorld),Ss.setFromRotationMatrix(ci),this.quaternion.premultiply(Ss.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Lt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),bs.child=t,this.dispatchEvent(bs),bs.child=null;else Lt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),vo.child=t,this.dispatchEvent(vo),vo.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld);return t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(t.shapes,u)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),h=r(t.animations),_=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(h.length>0)n.animations=h;if(_.length>0)n.nodes=_}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So=t}}De.DEFAULT_UP=new z(0,1,0);class xe extends De{constructor(){super();this.isGroup=!0,this.type="Group"}}var Sp={type:"move"};class Mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let g of t.hand.values()){let y=e.getJointPose(g,n),p=this._getHandJoint(l,g);if(y!==null)p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius;p.visible=y!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=0.02,_=0.005;if(l.inputState.pinching&&d>h+_)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=h-_)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(Sp)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function bo(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=ql(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=bo(r,s,t+0.3333333333333333),this.g=bo(r,s,t),this.b=bo(r,s,t-0.3333333333333333)}return Qt.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Pt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Ku[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Pt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Qt.workingToColorSpace(Ve.copy(this),t),Math.round(Jt(Ve.r*255,0,255))*65536+Math.round(Jt(Ve.g*255,0,255))*256+Math.round(Jt(Ve.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Ve.copy(this),e);let{r:n,g:i,b:s}=Ve,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t="srgb"){Qt.workingToColorSpace(Ve.copy(this),t);let{r:e,g:n,b:i}=Ve;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(In),t.getHSL(Xi),In.s===0)In.h=Xi.h;if(Xi.s===0)Xi.h=In.h;let n=fr(In.h,Xi.h,e),i=fr(In.s,Xi.s,e),s=fr(In.l,Xi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ve=new Ut;Ut.NAMES=Ku;class Sr{constructor(t,e=0.00025){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new Sr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Di extends De{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var Pn=new z,hi=new z,wo=new z,ui=new z,ws=new z,Ts=new z,Ah=new z,To=new z,Ao=new z,Eo=new z,Ro=new ie,Co=new ie,Io=new ie;class pi{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Pn.subVectors(t,e),i.cross(Pn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Pn.subVectors(i,e),hi.subVectors(n,e),wo.subVectors(t,e);let r=Pn.dot(Pn),a=Pn.dot(hi),o=Pn.dot(wo),l=hi.dot(hi),c=hi.dot(wo),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*o-a*c)*d,_=(r*c-a*o)*d;return s.set(1-h-_,_,h)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,ui)===null)return!1;return ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,ui)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ui.x),o.addScaledVector(r,ui.y),o.addScaledVector(a,ui.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return Ro.setScalar(0),Co.setScalar(0),Io.setScalar(0),Ro.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Io.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Ro,s.x),r.addScaledVector(Co,s.y),r.addScaledVector(Io,s.z),r}static isFrontFacing(t,e,n,i){return Pn.subVectors(n,e),hi.subVectors(t,e),Pn.cross(hi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Pn.cross(hi).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return pi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return pi.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return pi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;ws.subVectors(i,n),Ts.subVectors(s,n),To.subVectors(t,n);let o=ws.dot(To),l=Ts.dot(To);if(o<=0&&l<=0)return e.copy(n);Ao.subVectors(t,i);let c=ws.dot(Ao),u=Ts.dot(Ao);if(c>=0&&u<=c)return e.copy(i);let d=o*u-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),e.copy(n).addScaledVector(ws,r);Eo.subVectors(t,s);let h=ws.dot(Eo),_=Ts.dot(Eo);if(_>=0&&h<=_)return e.copy(s);let g=h*l-o*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Ts,a);let y=c*_-h*u;if(y<=0&&u-c>=0&&h-_>=0)return Ah.subVectors(s,i),a=(u-c)/(u-c+(h-_)),e.copy(i).addScaledVector(Ah,a);let p=1/(y+g+d);return r=g*p,a=d*p,e.copy(n).addScaledVector(ws,r).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Qn{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,Ln);else Ln.fromBufferAttribute(s,r);Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Qr.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Qr.copy(n.boundingBox)}Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(rr),ta.subVectors(this.max,rr),As.subVectors(t.a,rr),Es.subVectors(t.b,rr),Rs.subVectors(t.c,rr),!Po(bp,As,Es,Rs,ta))return!1;Ri.subVectors(Es,As),Ci.subVectors(Rs,Es),qi.subVectors(As,Rs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-qi.z,qi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,qi.z,0,-qi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-qi.y,qi.x,0];if(!Po(e,As,Es,Rs,ta))return!1;return ea.crossVectors(Ri,Ci),e=[ea.x,ea.y,ea.z],Po(e,As,Es,Rs,ta)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Ln).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var di=[new z,new z,new z,new z,new z,new z,new z,new z],Ln=new z,Qr=new Qn,As=new z,Es=new z,Rs=new z,Ri=new z,Ci=new z,qi=new z,rr=new z,ta=new z,ea=new z,Yi=new z,bp=[1,0,0,0,1,0,0,0,1];function Po(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){Yi.fromArray(t,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=e.dot(Yi),c=n.dot(Yi),u=i.dot(Yi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Te=new z,na=new Wt,wp=0;class Yn extends yi{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Yl(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$u(t,this.array)}}class Hs extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oa extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Tp=new Qn,ar=new z,Lo=new z;class ti{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Tp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);let e=ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(ar,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Lo)),this.expandByPoint(ar.copy(t.center).sub(Lo));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Ap=0,gn=new Zt,Do=new De,Cs=new z,hn=new Qn,or=new Qn,Wn=new z,ia=new z,sa=new z;class Ne extends yi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Jf(t))?Oa:Hs)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Qn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(hn.setFromBufferAttribute(s),this.morphTargetsRelative)ia.addVectors(this.boundingBox.min,hn.min),sa.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa);else this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ti;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(or.setFromBufferAttribute(a),this.morphTargetsRelative)ia.addVectors(hn.min,or.min),sa.addVectors(hn.max,or.max),hn.expandByPoint(ia),hn.expandByPoint(sa);else hn.expandByPoint(or.min),hn.expandByPoint(or.max)}hn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Wn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Wn));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Wn.fromBufferAttribute(a,l),o)Cs.fromBufferAttribute(t,l),Wn.add(Cs);i=Math.max(i,n.distanceToSquared(Wn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let x=0;x<n.count;x++)a[x]=new z,o[x]=new z;let c=new z,u=new z,d=new z,h=new Wt,_=new Wt,g=new Wt,y=new z,p=new z;function m(x,R,C){l[x]=l[R]=l[C]=1,c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,C),h.fromBufferAttribute(s,x),_.fromBufferAttribute(s,R),g.fromBufferAttribute(s,C),u.sub(c),d.sub(c),_.sub(h),g.sub(h);let P=1/(_.x*g.y-g.x*_.y);if(!isFinite(P))return;y.copy(u).multiplyScalar(g.y).addScaledVector(d,-_.y).multiplyScalar(P),p.copy(d).multiplyScalar(_.x).addScaledVector(u,-g.x).multiplyScalar(P),a[x].add(y),a[R].add(y),a[C].add(y),o[x].add(p),o[R].add(p),o[C].add(p)}let S=this.groups;if(S.length===0)S=[{start:0,count:t.count}];for(let x=0,R=S.length;x<R;++x){let C=S[x],P=C.start,N=C.count;for(let O=P,U=Math.min(t.count,P+N);O<U;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let T=new z,w=new z,A=new z,b=new z;function f(x){A.fromBufferAttribute(i,x),b.copy(A);let R=a[x];if(T.copy(R),T.sub(A.multiplyScalar(A.dot(R))).normalize(),T.lengthSq()===0){if(Math.abs(b.x)<0.9)T.set(1,0,0);else T.set(0,1,0);T.crossVectors(b,T).normalize()}w.crossVectors(b,R);let P=w.dot(o[x])<0?-1:1;r.setXYZW(x,T.x,T.y,T.z,P)}for(let x=0,R=n.count;x<R;++x)if(l[x])f(x);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new z,s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z;if(t)for(let d=0,h=t.count;d<h;d+=3){let _=t.getX(d+0),g=t.getX(d+1),y=t.getX(d+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,_),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wn.fromBufferAttribute(t,e),Wn.normalize(),t.setXYZ(e,Wn.x,Wn.y,Wn.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:u}=a,d=new l.constructor(o.length*c),h=0,_=0;for(let g=0,y=o.length;g<y;g++){if(a.isInterleavedBufferAttribute)h=o[g]*a.data.stride+a.offset;else h=o[g]*c;for(let p=0;p<c;p++)d[_++]=l[h++]}return new Yn(d,c,u)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Ne,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=t(d,n);o.push(h)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var No=new z,Ep=new z,Rp=new Ft;class Xn{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=No.subVectors(n,e).cross(Ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(No),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rp.getNormalMatrix(t),i=this.coplanarPoint(No).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var Cp=0;class ei extends yi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Ut().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new Xn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Wt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var fi=new z,Uo=new z,ra=new z,aa=new z;class br{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fi.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return fi.copy(this.origin).addScaledVector(this.direction,e),fi.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Uo.copy(t).add(e).multiplyScalar(0.5),ra.copy(e).sub(t).normalize(),aa.copy(this.origin).sub(Uo);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(ra),a=aa.dot(this.direction),o=-aa.dot(ra),l=aa.lengthSq(),c=Math.abs(1-r*r),u,d,h,_;if(c>0)if(u=r*o-a,d=r*a-o,_=s*c,u>=0)if(d>=-_)if(d<=_){let g=1/c;u*=g,d*=g,h=u*(u+r*d+2*a)+d*(r*u+d+2*o)+l}else d=s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else d=-s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else if(d<=-_)u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else if(d<=_)u=0,d=Math.min(Math.max(-s,-o),s),h=d*(d+2*o)+l;else u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(Uo).addScaledVector(ra,d);return h}intersectSphere(t,e){if(t.radius<0)return null;fi.subVectors(t.center,this.origin);let n=fi.dot(this.direction),i=fi.dot(fi)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(t.min.z-d.z)*u,o=(t.max.z-d.z)*u;else a=(t.max.z-d.z)*u,o=(t.min.z-d.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fi)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,o=a.x,l=a.y,c=a.z,u=t.x-r.x,d=t.y-r.y,h=t.z-r.z,_=e.x-r.x,g=e.y-r.y,y=e.z-r.z,p=n.x-r.x,m=n.y-r.y,S=n.z-r.z,T=Math.abs(o),w=Math.abs(l),A=Math.abs(c),b,f,x,R,C,P,N,O,U,X,Q,B;if(T>=w&&T>=A)if(x=o,P=u,U=_,B=p,o>=0)b=l,f=c,R=d,C=h,N=g,O=y,X=m,Q=S;else b=c,f=l,R=h,C=d,N=y,O=g,X=S,Q=m;else if(w>=A)if(x=l,P=d,U=g,B=m,l>=0)b=c,f=o,R=h,C=u,N=y,O=_,X=S,Q=p;else b=o,f=c,R=u,C=h,N=_,O=y,X=p,Q=S;else if(x=c,P=h,U=y,B=S,c>=0)b=o,f=l,R=u,C=d,N=_,O=g,X=p,Q=m;else b=l,f=o,R=d,C=u,N=g,O=_,X=m,Q=p;if(x===0)return null;let j=b/x,W=f/x,J=1/x,bt=R-j*P,St=C-W*P,I=N-j*U,V=O-W*U,it=X-j*B,st=Q-W*B,vt=it*V-st*I,ht=bt*st-St*it,kt=I*St-V*bt;if(i){if(vt<0||ht<0||kt<0)return null}else if((vt<0||ht<0||kt<0)&&(vt>0||ht>0||kt>0))return null;let Bt=vt+ht+kt;if(Bt===0)return null;let Gt=J*(vt*P+ht*U+kt*B);if(Bt>0?Gt<0:Gt>0)return null;return this.at(Gt/Bt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze extends ei{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Eh=new Zt,Zi=new br,oa=new ti,Rh=new z,la=new z,ca=new z,ha=new z,Ch=new z,Ih=new z,Ph=new z,ua=new Wt,da=new Wt,fa=new Wt,Fo=new ie,pa=new ie,Lh=new z,ma=new z;class ge extends De{constructor(t=new Ne,e=new ze){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){pa.setScalar(0);for(let l=0,c=r.length;l<c;l++){let u=o[l];if(u===0)continue;if(Fo.fromBufferAttribute(r[l],e),a)pa.addScaledVector(Fo,u);else pa.addScaledVector(Fo.sub(n),u)}n.add(pa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(oa.copy(n.boundingSphere),oa.applyMatrix4(s),Zi.copy(t.ray).recast(t.near),oa.containsPoint(Zi.origin)===!1){if(Zi.intersectSphere(oa,Rh)===null)return;if(Zi.origin.distanceToSquared(Rh)>(t.far-t.near)**2)return}if(Eh.copy(s).invert(),Zi.copy(t.ray).applyMatrix4(Eh),n.boundingBox!==null){if(Zi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Zi)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,g=d.length;_<g;_++){let y=d[_],p=r[y.materialIndex],m=Math.max(y.start,h.start),S=Math.min(a.count,Math.min(y.start+y.count,h.start+h.count));for(let T=m,w=S;T<w;T+=3){let A=a.getX(T),b=a.getX(T+1),f=a.getX(T+2);if(i=ga(this,p,t,n,l,c,u,A,b,f),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let _=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let y=_,p=g;y<p;y+=3){let m=a.getX(y),S=a.getX(y+1),T=a.getX(y+2);if(i=ga(this,r,t,n,l,c,u,m,S,T),i)i.faceIndex=Math.floor(y/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let _=0,g=d.length;_<g;_++){let y=d[_],p=r[y.materialIndex],m=Math.max(y.start,h.start),S=Math.min(o.count,Math.min(y.start+y.count,h.start+h.count));for(let T=m,w=S;T<w;T+=3){let A=T,b=T+1,f=T+2;if(i=ga(this,p,t,n,l,c,u,A,b,f),i)i.faceIndex=Math.floor(T/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let _=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let y=_,p=g;y<p;y+=3){let m=y,S=y+1,T=y+2;if(i=ga(this,r,t,n,l,c,u,m,S,T),i)i.faceIndex=Math.floor(y/3),e.push(i)}}}}function Ip(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;ma.copy(o),ma.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(ma);if(c<n.near||c>n.far)return null;return{distance:c,point:ma.clone(),object:t}}function ga(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,la),t.getVertexAttribute("position",l,ca),t.getVertexAttribute("position",c,ha);let u=Ip(t,e,n,i,la,ca,ha,Lh);if(u){let d=new z;if(pi.getBarycoord(Lh,la,ca,ha,d),s)t.getVertexAttribute("uv",o,ua),t.getVertexAttribute("uv",l,da),t.getVertexAttribute("uv",c,fa),u.uv=new Wt().addScaledVector(ua,d.x).addScaledVector(da,d.y).addScaledVector(fa,d.z);if(r)t.getVertexAttribute("uv1",o,ua),t.getVertexAttribute("uv1",l,da),t.getVertexAttribute("uv1",c,fa),u.uv1=new Wt().addScaledVector(ua,d.x).addScaledVector(da,d.y).addScaledVector(fa,d.z);if(a){if(t.getVertexAttribute("normal",o,Ch),t.getVertexAttribute("normal",l,Ih),t.getVertexAttribute("normal",c,Ph),u.normal=new z().addScaledVector(Ch,d.x).addScaledVector(Ih,d.y).addScaledVector(Ph,d.z),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new z,materialIndex:0};pi.getNormal(la,ca,ha,h.normal),u.face=h,u.barycoord=d}return u}var lr=new ie,Dh=new ie,Nh=new ie,Uh=new ie,cr=new ie,_a=new z,Oo=new ti,Fh=new Zt,Bo=new br;class Ba extends ge{constructor(t,e){super(t,e);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;if(this.boundingBox===null)this.boundingBox=new Qn;this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){let t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new ti;this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,_a),this.boundingSphere.expandByPoint(_a)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Oo.copy(this.boundingSphere),Oo.applyMatrix4(i),t.ray.intersectsSphere(Oo)===!1)return;if(Fh.copy(i).invert(),Bo.copy(t.ray).applyMatrix4(Fh),this.boundingBox!==null){if(Bo.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(t,e,Bo)}getVertexAttribute(t,e,n){if(super.getVertexAttribute(t,e,n),t==="position")this.applyBoneTransform(e,n);else if(t==="normal"||t==="tangent")cr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,cr),n.x=cr.x,n.y=cr.y,n.z=cr.z;return n}bind(t,e){if(this.skeleton=t,e===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld;this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ie,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();if(s!==1/0)t.multiplyScalar(s);else t.set(1,0,0,0);e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else Pt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;if(Dh.fromBufferAttribute(i.attributes.skinIndex,t),Nh.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4)lr.copy(e),e.set(0,0,0,0);else lr.set(e.x,e.y,e.z,1),e.set(0,0,0);lr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Nh.getComponent(s);if(r!==0){let a=Dh.getComponent(s);Uh.copy(lr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Uh,r)}}if(e.isVector4)e.w=lr.w;return e.applyMatrix4(this.bindMatrixInverse)}}class Ws extends De{constructor(){super();this.isBone=!0,this.type="Bone"}}class rs extends Be{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,c=1003,u,d){super(null,r,a,o,l,c,i,s,u,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Oh=new Zt,Pp=new Zt;class wr{constructor(t=[],e=[]){this.uuid=ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Pt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Zt;if(this.bones[t])n.copy(this.bones[t].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];if(n)n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=t.length;s<r;s++){let a=t[s]?t[s].matrixWorld:Pp;Oh.multiplyMatrices(a,e[s]),Oh.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new wr(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new rs(e,t,t,1023,1015);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],r=e[s];if(r===void 0)Pt("Skeleton: No bone found with UUID:",s),r=new Ws;this.bones.push(r),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let r=e[i];t.bones.push(r.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}}class Aa extends Yn{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Is=new Zt,Bh=new Zt,xa=[],zh=new Qn,Lp=new Zt,hr=new ge,ur=new ti;class Vs extends ge{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Lp)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Qn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),zh.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new ti;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),ur.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ur.copy(this.boundingSphere),ur.applyMatrix4(n),t.ray.intersectsSphere(ur)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Is),Bh.multiplyMatrices(n,Is),hr.matrixWorld=Bh,hr.raycast(t,xa);for(let r=0,a=xa.length;r<a;r++){let o=xa[r];o.instanceId=s,o.object=this,e.push(o)}xa.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new rs(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ji=new ti,Dp=new Wt(0.5,0.5),ya=new z;class $i{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,s=new Xn,r=new Xn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],_=s[8],g=s[9],y=s[10],p=s[11],m=s[12],S=s[13],T=s[14],w=s[15];if(i[0].setComponents(l-r,h-c,p-_,w-m).normalize(),i[1].setComponents(l+r,h+c,p+_,w+m).normalize(),i[2].setComponents(l+a,h+u,p+g,w+S).normalize(),i[3].setComponents(l-a,h-u,p-g,w-S).normalize(),n)i[4].setComponents(o,d,y,T).normalize(),i[5].setComponents(l-o,h-d,p-y,w-T).normalize();else if(i[4].setComponents(l-o,h-d,p-y,w-T).normalize(),e===2000)i[5].setComponents(l+o,h+d,p+y,w+T).normalize();else if(e===2001)i[5].setComponents(o,d,y,T).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=Dp.distanceTo(t.center);return Ji.radius=0.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ya.x=i.normal.x>0?t.max.x:t.min.x,ya.y=i.normal.y>0?t.max.y:t.min.y,ya.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var kh=new Zt;class za{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(kh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new $i;n[i].setFromProjectionMatrix(kh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new $i;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new za().copy(this)}}class as extends ei{constructor(t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Gh=new Zt,ko=new br,va=new ti,Ma=new z;class Xs extends De{constructor(t=new Ne,e=new as){super();this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=s,t.ray.intersectsSphere(va)===!1)return;Gh.copy(i).invert(),ko.copy(t.ray).applyMatrix4(Gh);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),h=Math.min(l.count,r.start+r.count);for(let _=d,g=h;_<g;_++){let y=l.getX(_);Ma.fromBufferAttribute(u,y),Hh(Ma,y,o,i,t,e,this)}}else{let d=Math.max(0,r.start),h=Math.min(u.count,r.start+r.count);for(let _=d,g=h;_<g;_++)Ma.fromBufferAttribute(u,_),Hh(Ma,_,o,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Hh(t,e,n,i,s,r,a){let o=ko.distanceSqToPoint(t);if(o<n){let l=new z;ko.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ka extends Be{constructor(t=[],e=301,n,i,s,r,a,o,l,c){super(t,e,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Mi extends Be{constructor(t,e,n,i,s,r,a,o,l){super(t,e,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ni extends Be{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Ga extends Ni{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ha extends Be{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class tn extends Ne{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],d=0,h=0;_("z","y","x",-1,-1,n,e,t,r,s,0),_("z","y","x",1,-1,n,e,-t,r,s,1),_("x","z","y",1,1,t,n,e,i,r,2),_("x","z","y",1,-1,t,n,-e,i,r,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(u,2));function _(g,y,p,m,S,T,w,A,b,f,x){let R=T/b,C=w/f,P=T/2,N=w/2,O=A/2,U=b+1,X=f+1,Q=0,B=0,j=new z;for(let W=0;W<X;W++){let J=W*C-N;for(let bt=0;bt<U;bt++){let St=bt*R-P;j[g]=St*m,j[y]=J*S,j[p]=O,l.push(j.x,j.y,j.z),j[g]=0,j[y]=0,j[p]=A>0?1:-1,c.push(j.x,j.y,j.z),u.push(bt/b),u.push(1-W/f),Q+=1}}for(let W=0;W<f;W++)for(let J=0;J<b;J++){let bt=d+J+U*W,St=d+J+U*(W+1),I=d+(J+1)+U*(W+1),V=d+(J+1)+U*W;o.push(bt,St,V),o.push(St,I,V),B+=6}a.addGroup(h,B,x),h+=B,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Tr extends Ne{constructor(t=1,e=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],r=[],a=[],o=[],l=new z,c=new Wt;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let u=0,d=3;u<=e;u++,d+=3){let h=n+u/e*i;l.x=t*Math.cos(h),l.y=t*Math.sin(h),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/t+1)/2,c.y=(r[d+1]/t+1)/2,o.push(c.x,c.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class os extends Ne{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],d=[],h=[],_=0,g=[],y=n/2,p=0;if(m(),r===!1){if(t>0)S(!0);if(e>0)S(!1)}this.setIndex(c),this.setAttribute("position",new pe(u,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(h,2));function m(){let T=new z,w=new z,A=0,b=(e-t)/n;for(let f=0;f<=s;f++){let x=[],R=f/s,C=R*(e-t)+t;for(let P=0;P<=i;P++){let N=P/i,O=N*o+a,U=Math.sin(O),X=Math.cos(O);w.x=C*U,w.y=-R*n+y,w.z=C*X,u.push(w.x,w.y,w.z),T.set(U,b,X).normalize(),d.push(T.x,T.y,T.z),h.push(N,1-R),x.push(_++)}g.push(x)}for(let f=0;f<i;f++)for(let x=0;x<s;x++){let R=g[x][f],C=g[x+1][f],P=g[x+1][f+1],N=g[x][f+1];if(t>0||x!==0)c.push(R,C,N),A+=3;if(e>0||x!==s-1)c.push(C,P,N),A+=3}l.addGroup(p,A,0),p+=A}function S(T){let w=_,A=new Wt,b=new z,f=0,x=T===!0?t:e,R=T===!0?1:-1;for(let P=1;P<=i;P++)u.push(0,y*R,0),d.push(0,R,0),h.push(0.5,0.5),_++;let C=_;for(let P=0;P<=i;P++){let O=P/i*o+a,U=Math.cos(O),X=Math.sin(O);b.x=x*X,b.y=y*R,b.z=x*U,u.push(b.x,b.y,b.z),d.push(0,R,0),A.x=U*0.5+0.5,A.y=X*0.5*R+0.5,h.push(A.x,A.y),_++}for(let P=0;P<i;P++){let N=w+P,O=C+P;if(T===!0)c.push(O,O+1,N);else c.push(O+1,O,N);f+=3}l.addGroup(p,f,T===!0?1:2),p+=f}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new os(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Nn extends Ne{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=t/a,d=e/o,h=[],_=[],g=[],y=[];for(let p=0;p<c;p++){let m=p*d-r;for(let S=0;S<l;S++){let T=S*u-s;_.push(T,-m,0),g.push(0,0,1),y.push(S/a),y.push(1-p/o)}}for(let p=0;p<o;p++)for(let m=0;m<a;m++){let S=m+l*p,T=m+l*(p+1),w=m+1+l*(p+1),A=m+1+l*p;h.push(S,T,A),h.push(T,w,A)}this.setIndex(h),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Si extends Ne{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new z,d=new z,h=[],_=[],g=[],y=[];for(let p=0;p<=n;p++){let m=[],S=p/n,T=r+S*a,w=t*Math.cos(T),A=Math.sqrt(t*t-w*w),b=0;if(p===0&&r===0)b=0.5/e;else if(p===n&&o===Math.PI)b=-0.5/e;for(let f=0;f<=e;f++){let x=f/e,R=i+x*s;u.x=-A*Math.cos(R),u.y=w,u.z=A*Math.sin(R),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),y.push(x+b,1-S),m.push(l++)}c.push(m)}for(let p=0;p<n;p++)for(let m=0;m<e;m++){let S=c[p][m+1],T=c[p][m],w=c[p+1][m],A=c[p+1][m+1];if(p!==0||r>0)h.push(S,T,A);if(p!==n-1||o<Math.PI)h.push(T,w,A)}this.setIndex(h),this.setAttribute("position",new pe(_,3)),this.setAttribute("normal",new pe(g,3)),this.setAttribute("uv",new pe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Si(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wa extends ei{constructor(t){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ut(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function ls(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Wh(s))if(s.isRenderTargetTexture)Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Wh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function qe(t){let e={};for(let n=0;n<t.length;n++){let i=ls(t[n]);for(let s in i)e[s]=i[s]}return e}function Wh(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Np(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function jl(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return Qt.workingColorSpace}var ju={clone:ls,merge:qe},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class dn extends ei{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Np(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ie().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Zt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Ql extends dn{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bi extends ei{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Va extends ei{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tc extends ei{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ec extends ei{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ps(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Sa(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class cs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class nc extends cs{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,_=(n-e)/(i-e),g=_*_,y=g*_,p=-d*y+2*d*g-d*_,m=(1+d)*y+(-1.5-2*d)*g+(-0.5+d)*_+1,S=(-1-h)*y+(1.5+h)*g+0.5*_,T=h*y-h*g;for(let w=0;w!==a;++w)s[w]=p*r[c+w]+m*r[l+w]+S*r[o+w]+T*r[u+w];return s}}class ic extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*u+r[o+d]*c;return s}}class sc extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class rc extends cs{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let _=(n-e)/(i-e),g=1-_;for(let y=0;y!==a;++y)s[y]=r[l+y]*g+r[o+y]*_;return s}let d=a*2,h=t-1;for(let _=0;_!==a;++_){let g=r[l+_],y=r[o+_],p=h*d+_*2,m=u[p],S=u[p+1],T=t*d+_*2,w=c[T],A=c[T+1],b=Bp(n,e,m,w,i);s[_]=Qu(b,g,S,A,y)}return s}}function Qu(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Op(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Bp(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=Qu(r,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=Op(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class xn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Sa(t.settings))n.settings={inTangents:Ps(t.settings.inTangents,Array),outTangents:Ps(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rc(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Sa(this.settings))Vh(this.settings.inTangents,t),Vh(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Sa(this.settings))Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Lt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Lt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Lt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){Lt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(Kf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Lt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(!i){let u=a*n,d=u-n,h=u+n;for(let _=0;_!==n;++_){let g=e[u+_];if(g!==e[d+_]||g!==e[h+_]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let u=a*n,d=r*n;for(let h=0;h!==n;++h)e[d+h]=e[u+h]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Sa(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Vh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Xh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=2301;class hs extends xn{constructor(t,e,n){super(t,e,n)}}hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=2300;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;class ac extends xn{constructor(t,e,n,i){super(t,e,n,i)}}ac.prototype.ValueTypeName="color";class oc extends xn{constructor(t,e,n,i){super(t,e,n,i)}}oc.prototype.ValueTypeName="number";class lc extends cs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let c=l+a;l!==c;l+=4)vi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Xa extends xn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}}Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;class us extends xn{constructor(t,e,n){super(t,e,n)}}us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=2300;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;class cc extends xn{constructor(t,e,n,i){super(t,e,n,i)}}cc.prototype.ValueTypeName="vector";class hc{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],_=l[u+1];if(h.global)h.lastIndex=0;if(h.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var td=new hc;class uc{constructor(t){if(this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}uc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ar extends De{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Ui extends Ar{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var zo=new Zt,qh=new z,Yh=new z;class qa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(zo,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);e.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var ba=new z,wa=new vi,Vn=new z;class Ya extends De{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(ba,wa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ba,wa,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(ba,wa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ba,wa,Vn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Ii=new z,Zh=new Wt,Jh=new Wt;class Ee extends Ya{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dr*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(dr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,Jh),e.subVectors(Jh,Zh)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dr*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ed extends qa{constructor(){super(new Ee(90,1,0.5,500));this.isPointLightShadow=!0}}class Za extends Ar{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ed}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Ja extends Ya{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class nd extends qa{constructor(){super(new Ja(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ni extends Ar{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new nd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var Ls=-90,Ds=1;class Er extends De{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ee(Ls,Ds,t,e);i.layers=this.layers,this.add(i);let s=new Ee(Ls,Ds,t,e);s.layers=this.layers,this.add(s);let r=new Ee(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let a=new Ee(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let o=new Ee(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let l=new Ee(Ls,Ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(t.isWebGLRenderer===!0)y=t.state.buffers.depth.getReversed();else y=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),y&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(u,d,h),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class dc extends Ee{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var fc="\\[\\]\\.:\\/",zp=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",kp="[^"+fc.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",pc),Hp=/(WCOD+)?/.source.replace("WCOD",kp),Wp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Xp=new RegExp("^"+Gp+Hp+Wp+Vp+"$"),qp=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"];class id{constructor(t,e,n){let i=n||se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class se{constructor(t,e,n){this.path=e,this.parsedPath=n||se.parseTrackName(e),this.node=se.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new se(t,e,n);else return new se.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=Xp.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(qp.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(!t)t=se.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(n)||Ta.includes(e.objectIndex)||Ta.includes(i)||Ta.includes(s)){Lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}se.Composite=id;se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};se.prototype.GetterByBindingType=[se.prototype._getValue_direct,se.prototype._getValue_array,se.prototype._getValue_arrayElement,se.prototype._getValue_toArray];se.prototype.SetterByBindingTypeAndVersioning=[[se.prototype._setValue_direct,se.prototype._setValue_direct_setNeedsUpdate,se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[se.prototype._setValue_array,se.prototype._setValue_array_setNeedsUpdate,se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[se.prototype._setValue_arrayElement,se.prototype._setValue_arrayElement_setNeedsUpdate,se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[se.prototype._setValue_fromArray,se.prototype._setValue_fromArray_setNeedsUpdate,se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);class sd{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function mc(t,e,n,i){let s=Yp(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Yp(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Pt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Ad(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Zp(t){let e=new WeakMap;function n(l,c){let{array:u,usage:d}=l,h=u.byteLength,_=t.createBuffer();t.bindBuffer(c,_),t.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=t.HALF_FLOAT;else if(u instanceof Uint16Array)g=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=t.SHORT;else if(u instanceof Uint32Array)g=t.UNSIGNED_INT;else if(u instanceof Int32Array)g=t.INT;else if(u instanceof Int8Array)g=t.BYTE;else if(u instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let{array:d,updateRanges:h}=c;if(t.bindBuffer(u,l),h.length===0)t.bufferSubData(u,0,d);else{h.sort(s);let _=0;for(let g=1;g<h.length;g++){let y=h[_],p=h[g];if(p.start<=y.start+y.count+1)y.count=Math.max(y.count,p.start+p.count-y.start);else++_,h[_]=p}h.length=_+1;for(let g=0,y=h.length;g<y;g++){let p=h[g];t.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=e.get(l);if(!d||d.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,n(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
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
#endif`,nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,im=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lm=`#ifdef USE_IRIDESCENCE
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
#endif`,cm=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,ym=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Am=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,km=`#ifdef USE_ANISOTROPY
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
#endif`,Gm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xm=`PhysicalMaterial material;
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
#endif`,qm=`uniform sampler2D dfgLUT;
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
}`,Ym=`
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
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
#endif`,c0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform float backgroundBlurriness;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,eg=`#if DEPTH_PACKING == 3200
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
}`,ng=`#define DISTANCE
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
}`,ig=`#define DISTANCE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,fg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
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
}`,gg=`#define PHONG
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
}`,_g=`#define PHONG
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
}`,xg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,vg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 color;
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
}`,Ag=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Jp,alphahash_pars_fragment:$p,alphamap_fragment:Kp,alphamap_pars_fragment:jp,alphatest_fragment:Qp,alphatest_pars_fragment:tm,aomap_fragment:em,aomap_pars_fragment:nm,batching_pars_vertex:im,batching_vertex:sm,begin_vertex:rm,beginnormal_vertex:am,bsdfs:om,iridescence_fragment:lm,bumpmap_pars_fragment:cm,clipping_planes_fragment:hm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:dm,clipping_planes_vertex:fm,color_fragment:pm,color_pars_fragment:mm,color_pars_vertex:gm,color_vertex:_m,common:xm,defaultnormal_vertex:ym,displacementmap_pars_vertex:vm,displacementmap_vertex:Mm,emissivemap_fragment:Sm,emissivemap_pars_fragment:bm,colorspace_fragment:wm,colorspace_pars_fragment:Tm,envmap_fragment:Am,envmap_common_pars_fragment:Em,envmap_pars_fragment:Rm,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:km,envmap_vertex:Im,fog_vertex:Pm,fog_pars_vertex:Lm,fog_fragment:Dm,fog_pars_fragment:Nm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Fm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Bm,lights_pars_begin:zm,lights_toon_fragment:Gm,lights_toon_pars_fragment:Hm,lights_phong_fragment:Wm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Xm,lights_physical_pars_fragment:qm,lights_fragment_begin:Ym,lights_fragment_maps:Zm,lights_fragment_end:Jm,lightprobes_pars_fragment:$m,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:Qm,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:n0,map_particle_fragment:i0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:a0,morphinstance_vertex:o0,morphcolor_vertex:l0,morphnormal_vertex:c0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:d0,normal_fragment_maps:f0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:v0,iridescence_pars_fragment:M0,opaque_fragment:S0,packing:b0,premultiplied_alpha_fragment:w0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:E0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:P0,shadowmap_vertex:L0,shadowmask_pars_fragment:D0,skinbase_vertex:N0,skinning_pars_vertex:U0,skinning_vertex:F0,skinnormal_vertex:O0,specularmap_fragment:B0,specularmap_pars_fragment:z0,tonemapping_fragment:k0,tonemapping_pars_fragment:G0,transmission_fragment:H0,transmission_pars_fragment:W0,uv_pars_fragment:V0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:Y0,background_vert:Z0,background_frag:J0,backgroundCube_vert:$0,backgroundCube_frag:K0,cube_vert:j0,cube_frag:Q0,depth_vert:tg,depth_frag:eg,distance_vert:ng,distance_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:ag,linedashed_frag:og,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:hg,meshlambert_frag:ug,meshmatcap_vert:dg,meshmatcap_frag:fg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:_g,meshphysical_vert:xg,meshphysical_frag:yg,meshtoon_vert:vg,meshtoon_frag:Mg,points_vert:Sg,points_frag:bg,shadow_vert:wg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Eg};class to extends _n{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ka(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new tn(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:ji});s.uniforms.tEquirect.value=e;let r=new ge(i,s),a=e.minFilter;if(e.minFilter===Gs)e.minFilter=Qe;return new Er(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class yc{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new ge(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Qi||t.mapping===Pi){if(this._cubemapMaterial===null)this._cubemapMaterial=ad(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=rd(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=ad(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=rd(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ja(t,e,n){return new to(t,{minFilter:Gs,generateMipmaps:e,type:jn,colorSpace:Bl,depthBuffer:n})}function qs(t,e,n){return new dn({name:t,uniforms:e,vertexShader:Vt.cube_vert,fragmentShader:n,side:Xe,blending:ji,depthTest:!1,depthWrite:!1})}function rd(t){return qs(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ad(t){return qs(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rg=256,od=256,Cg=512;class Ed{constructor(t){this._cubeMapGenerator=new yc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(yr(6/s),16),Rg),a=Math.min(2*r,od),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=ja(r,!1,!1),n.texture.minFilter=Qe;let u=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Ig();let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Qi||t.mapping===Pi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(yr(i),od),Cg);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=ja(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ig(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Wt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},si={basic:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:qe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:qe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:qe([xt.points,xt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:qe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:qe([xt.common,xt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:qe([xt.sprite,xt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:qe([xt.common,xt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:qe([xt.lights,xt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};si.physical={uniforms:qe([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var $a={r:0,b:0,g:0},Pg=new Zt,Rd=new Ft;Rd.set(-1,0,0,0,1,0,0,0,1);function Lg(t,e,n,i,s,r){let a=new Ut(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,_=new WeakMap,g=null;function y(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let f=b.mapping;if((f===Qi||f===Pi||f===gr||f===_r)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1)b=p(A);else b=e.get(b)}return b}function p(A){let b=A.background,f=_.get(A);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},_.set(A,f);let x=A.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==x){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(g===null)g=new Ed(t);if(f.renderTarget=g.fromTexture(b,x,f.renderTarget),f.texture!==b){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);b.addEventListener("dispose",f.onTextureDispose),f.texture=b}f.version=b.pmremVersion,f.blurriness=x}return f.renderTarget.texture}function m(A){let b=!1,f=y(A);if(f===null)T(a,o);else if(f&&f.isColor)T(f,1),b=!0;let x=t.xr.getEnvironmentBlendMode();if(x==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(x==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||b)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(A,b){let f=y(b);if(f&&f.isCubeTexture){if(c===void 0)c=new ge(new tn(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:ls(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Rd);if(c.material.toneMapped=Qt.getTransfer(f.colorSpace)!==he,u!==f||d!==f.version||h!==t.toneMapping)c.material.needsUpdate=!0,u=f,d=f.version,h=t.toneMapping;c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new ge(new Nn(2,2),new dn({name:"BackgroundMaterial",uniforms:ls(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(f.colorSpace)!==he,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),u!==f||d!==f.version||h!==t.toneMapping)l.material.needsUpdate=!0,u=f,d=f.version,h=t.toneMapping;l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)}}function T(A,b){A.getRGB($a,jl(t)),n.buffers.color.setClear($a.r,$a.g,$a.b,b,r)}function w(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(_=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:S,dispose:w}}function Dg(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(P,N,O,U,X){let Q=!1,B=d(P,U,O,N);if(r!==B)r=B,c(r.object);if(Q=_(P,U,O,X),Q)g(P,U,O,X);if(X!==null)e.update(X,t.ELEMENT_ARRAY_BUFFER);if(Q||a){if(a=!1,w(P,N,O,U),X!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer)}}function l(){return t.createVertexArray()}function c(P){return t.bindVertexArray(P)}function u(P){return t.deleteVertexArray(P)}function d(P,N,O,U){let X=U.wireframe===!0,Q=i[N.id];if(Q===void 0)Q={},i[N.id]=Q;let B=P.isInstancedMesh===!0?P.id:0,j=Q[B];if(j===void 0)j={},Q[B]=j;let W=j[O.id];if(W===void 0)W={},j[O.id]=W;let J=W[X];if(J===void 0)J=h(l()),W[X]=J;return J}function h(P){let N=[],O=[],U=[];for(let X=0;X<n;X++)N[X]=0,O[X]=0,U[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:U,object:P,attributes:{},index:null}}function _(P,N,O,U){let X=r.attributes,Q=N.attributes,B=0,j=O.getAttributes();for(let W in j)if(j[W].location>=0){let bt=X[W],St=Q[W];if(St===void 0){if(W==="instanceMatrix"&&P.instanceMatrix)St=P.instanceMatrix;if(W==="instanceColor"&&P.instanceColor)St=P.instanceColor}if(bt===void 0)return!0;if(bt.attribute!==St)return!0;if(St&&bt.data!==St.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==U)return!0;return!1}function g(P,N,O,U){let X={},Q=N.attributes,B=0,j=O.getAttributes();for(let W in j)if(j[W].location>=0){let bt=Q[W];if(bt===void 0){if(W==="instanceMatrix"&&P.instanceMatrix)bt=P.instanceMatrix;if(W==="instanceColor"&&P.instanceColor)bt=P.instanceColor}let St={};if(St.attribute=bt,bt&&bt.data)St.data=bt.data;X[W]=St,B++}r.attributes=X,r.attributesNum=B,r.index=U}function y(){let P=r.newAttributes;for(let N=0,O=P.length;N<O;N++)P[N]=0}function p(P){m(P,0)}function m(P,N){let{newAttributes:O,enabledAttributes:U,attributeDivisors:X}=r;if(O[P]=1,U[P]===0)t.enableVertexAttribArray(P),U[P]=1;if(X[P]!==N)t.vertexAttribDivisor(P,N),X[P]=N}function S(){let{newAttributes:P,enabledAttributes:N}=r;for(let O=0,U=N.length;O<U;O++)if(N[O]!==P[O])t.disableVertexAttribArray(O),N[O]=0}function T(P,N,O,U,X,Q,B){if(B===!0)t.vertexAttribIPointer(P,N,O,X,Q);else t.vertexAttribPointer(P,N,O,U,X,Q)}function w(P,N,O,U){y();let X=U.attributes,Q=O.getAttributes(),B=N.defaultAttributeValues;for(let j in Q){let W=Q[j];if(W.location>=0){let J=X[j];if(J===void 0){if(j==="instanceMatrix"&&P.instanceMatrix)J=P.instanceMatrix;if(j==="instanceColor"&&P.instanceColor)J=P.instanceColor}if(J!==void 0){let{normalized:bt,itemSize:St}=J,I=e.get(J);if(I===void 0)continue;let{buffer:V,type:it,bytesPerElement:st}=I,vt=it===t.INT||it===t.UNSIGNED_INT||J.gpuType===el;if(J.isInterleavedBufferAttribute){let ht=J.data,kt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Bt=J.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Gt=0;Gt<W.locationSize;Gt++)m(W.location+Gt,ht.meshPerAttribute);if(P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=ht.meshPerAttribute*ht.count}else for(let Gt=0;Gt<W.locationSize;Gt++)p(W.location+Gt);t.bindBuffer(t.ARRAY_BUFFER,V);for(let Gt=0;Gt<W.locationSize;Gt++)T(W.location+Gt,St/W.locationSize,it,bt,kt*st,(Bt+St/W.locationSize*Gt)*st,vt)}else{if(J.isInstancedBufferAttribute){for(let ht=0;ht<W.locationSize;ht++)m(W.location+ht,J.meshPerAttribute);if(P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=J.meshPerAttribute*J.count}else for(let ht=0;ht<W.locationSize;ht++)p(W.location+ht);t.bindBuffer(t.ARRAY_BUFFER,V);for(let ht=0;ht<W.locationSize;ht++)T(W.location+ht,St/W.locationSize,it,bt,St*st,St/W.locationSize*ht*st,vt)}}else if(B!==void 0){let bt=B[j];if(bt!==void 0)switch(bt.length){case 2:t.vertexAttrib2fv(W.location,bt);break;case 3:t.vertexAttrib3fv(W.location,bt);break;case 4:t.vertexAttrib4fv(W.location,bt);break;default:t.vertexAttrib1fv(W.location,bt)}}}}S()}function A(){R();for(let P in i){let N=i[P];for(let O in N){let U=N[O];for(let X in U){let Q=U[X];for(let B in Q)u(Q[B].object),delete Q[B];delete U[X]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let O in N){let U=N[O];for(let X in U){let Q=U[X];for(let B in Q)u(Q[B].object),delete Q[B];delete U[X]}}delete i[P.id]}function f(P){for(let N in i){let O=i[N];for(let U in O){let X=O[U];if(X[P.id]===void 0)continue;let Q=X[P.id];for(let B in Q)u(Q[B].object),delete Q[B];delete X[P.id]}}}function x(P){for(let N in i){let O=i[N],U=P.isInstancedMesh===!0?P.id:0,X=O[U];if(X===void 0)continue;for(let Q in X){let B=X[Q];for(let j in B)u(B[j].object),delete B[j];delete X[Q]}if(delete O[U],Object.keys(O).length===0)delete i[N]}}function R(){if(C(),a=!0,r===s)return;r=s,c(r.object)}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function Ng(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;t.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let _=0;_<u;_++)h+=c[_];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ug(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){if(f!==gi&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(f){let x=f===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(f!==Dn&&f!==Kn&&!x&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)Pt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),T=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),b=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:b}}function Fg(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Xn,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let _=d.length!==0||h||i!==0||s;return s=h,i=d.length,_},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,_){let{clippingPlanes:g,clipIntersection:y,clipShadows:p}=d,m=t.get(d);if(!s||g===null||g.length===0||r&&!p)if(r)u(null);else c();else{let S=r?0:i,T=S*4,w=m.clippingState||null;l.value=w,w=u(g,h,T,_);for(let A=0;A!==T;++A)w[A]=n[A];m.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function u(d,h,_,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=_+y*4,S=h.matrixWorldInverse;if(o.getNormalMatrix(S),p===null||p.length<m)p=new Float32Array(m);for(let T=0,w=_;T!==y;++T,w+=4)a.copy(d[T]).applyMatrix4(S,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var ld=256,Og=3,Bg=20,Cd=256,Id=16,zg=3,kg=new z,Gg=new Ut;class Qa{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:a=kg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:u,autoClearColor:d,autoClearDepth:h,autoClearStencil:_}=o,g=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)t.background=o.getClearColor(Gg);let y=new Er(n,i,c);if(y.position.copy(a),y.update(o,t),o.autoClear=u,o.autoClearColor=d,o.autoClearDepth=h,o.autoClearStencil=_,t.background=g,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ld,yr(t))}_fromTexture(t,e){if(t.mapping===Qi||t.mapping===Pi)this._setSize(t.image.length===0?ld:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ja(t,!1,!1),n=Math.log2(t)-Og;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=ja(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Hg(),this._integrationMaterial=Wg();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Id);for(let r=0;r<=n;r++){let a=Qa.lodToRoughness(r,n);if(r>n-zg)s.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=a>0?Math.log2(e)+0.5*Math.log2(6/(Cd*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Vg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Hg(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cd}u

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
	`)}function Wg(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function Vg(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bg}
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
	`)}function Xg(t){let e=new WeakMap,n=new WeakMap,i=null;function s(h,_=!1){if(h===null||h===void 0)return null;if(_)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let _=h.mapping;if(_===gr||_===_r)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new to(g.height);return y.fromEquirectangularTexture(t,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let _=h.mapping,g=_===gr||_===_r,y=_===Qi||_===Pi;if(g||y){let p=n.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m){if(i===null)i=new Qa(t);return p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture}else if(p!==void 0)return p.texture;else{let S=h.image;if(g&&S&&S.height>0||y&&S&&l(S)){if(i===null)i=new Qa(t);return p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",u),p.texture}else return null}}}return h}function o(h,_){if(_===gr)h.mapping=Qi;else if(_===_r)h.mapping=Pi;return h}function l(h){let _=0,g=6;for(let y=0;y<g;y++)if(h[y]!==void 0)_++;return _===g}function c(h){let _=h.target;_.removeEventListener("dispose",c);let g=e.get(_);if(g!==void 0)e.delete(_),g.dispose()}function u(h){let _=h.target;_.removeEventListener("dispose",u);let g=n.get(_);if(g!==void 0)n.delete(_),g.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function qg(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)qn("WebGLRenderer: "+i+" extension not supported.");return s}}}function Yg(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);if(y)e.remove(y),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function u(g){let y=g.attributes;for(let p in y)e.update(y[p],t.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let S=y!==null?y.count:p.count-1,w=new(p.count>=65535?Oa:Hs)(Math.ceil(S/3)*6,1),A=w.array;if(y!==null){let f=y.array;m=y.version;for(let x=0,R=0;x<S;x+=3){let C=f[x+0],P=f[x+1],N=f[x+2];A[R++]=C,A[R++]=P,A[R++]=P,A[R++]=N,A[R++]=N,A[R++]=C}}else{m=p.version;for(let f=0,x=0;f<S;f+=3){let R=f+0,C=f+1,P=f+2;A[x++]=R,A[x++]=C,A[x++]=C,A[x++]=P,A[x++]=P,A[x++]=R}}w.version=m;let b=r.get(g);if(b)e.remove(b);r.set(g,w)}function h(g){let y=r.get(g);if(y){let p=g.index;if(p!==null){if(y.version<p.version)d(g)}}else d(g);return r.get(g)}function _(){for(let g in s){let y=s[g].deref();if(y!==void 0)l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:_}}function Zg(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){t.drawElements(i,h,r,d*a),n.update(h,i,1)}function c(d,h,_){if(_===0)return;t.drawElementsInstanced(i,h,r,d*a,_),n.update(h,i,_)}function u(d,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,_);let y=0;for(let p=0;p<_;p++)y+=h[p];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Jg(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function $g(t,e,n){let i=new WeakMap,s=new ie;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let R=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(h!==void 0)h.texture.dispose();let _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;if(_===!0)T=1;if(g===!0)T=2;if(y===!0)T=3;let w=o.attributes.position.count*T,A=1;if(w>e.maxTextureSize)A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize;let b=new Float32Array(w*A*4*d),f=new Ua(b,w,A,d);f.type=Kn,f.needsUpdate=!0;let x=T*4;for(let C=0;C<d;C++){let P=p[C],N=m[C],O=S[C],U=w*A*4*C;for(let X=0;X<P.count;X++){let Q=X*x;if(_===!0)s.fromBufferAttribute(P,X),b[U+Q+0]=s.x,b[U+Q+1]=s.y,b[U+Q+2]=s.z,b[U+Q+3]=0;if(g===!0)s.fromBufferAttribute(N,X),b[U+Q+4]=s.x,b[U+Q+5]=s.y,b[U+Q+6]=s.z,b[U+Q+7]=0;if(y===!0)s.fromBufferAttribute(O,X),b[U+Q+8]=s.x,b[U+Q+9]=s.y,b[U+Q+10]=s.z,b[U+Q+11]=O.itemSize===4?s.w:1}}h={count:d,texture:f,size:new Wt(w,A)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let _=0;for(let y=0;y<c.length;y++)_+=c[y];let g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:r}}function Kg(t,e,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u)e.update(h),r.set(h,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let _=c.skeleton;if(r.get(_)!==u)_.update(),r.set(_,u)}return h}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var jg={[qo]:"LINEAR_TONE_MAPPING",[Yo]:"REINHARD_TONE_MAPPING",[Zo]:"CINEON_TONE_MAPPING",[Jo]:"ACES_FILMIC_TONE_MAPPING",[Ko]:"AGX_TONE_MAPPING",[jo]:"NEUTRAL_TONE_MAPPING",[$o]:"CUSTOM_TONE_MAPPING"};function Qg(t,e,n,i,s,r){let a=new _n(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ne;u.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pe([0,2,0,0,2,0],2));let d=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ge(u,d),_=new Ja(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,S=null,T=[],w=!1,A=performance.now();this.setSize=function(b,f){if(a.setSize(b,f),o!==null)o.setSize(b,f);if(l!==null)l.setSize(b,f);for(let x=0;x<T.length;x++){let R=T[x];if(R.setSize)R.setSize(b,f)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;let{width:f,height:x}=a;if(T.length>0&&o===null)o=new _n(f,x,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(f,x,{type:jn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&T.some((C)=>C.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new Ni(f,x),r===!0)c.format=_i,c.type=ts}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let C=0;C<T.length;C++){let P=T[C];if(P.setSize)P.setSize(f,x);if(R&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(c)}},this.begin=function(b,f){if(p)return!1;if(b.toneMapping===$n&&T.length===0)return!1;if(S=f,f!==null){let{width:x,height:R}=f;if(a.width!==x||a.height!==R)this.setSize(x,R)}if(w===!1)b.setRenderTarget(a);return m=b.toneMapping,b.toneMapping=$n,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=m,p=!0;let f=performance.now(),x=(f-A)/1000;A=f;let R=a,C=o;for(let P=0;P<T.length;P++){let N=T[P];if(N.enabled===!1)continue;if(N.render(b,C,R,x),N.needsSwap!==!1)R=C,C=C===o?l:o}if(g!==b.outputColorSpace||y!==b.toneMapping){if(g=b.outputColorSpace,y=b.toneMapping,d.defines={},Qt.getTransfer(g)===he)d.defines.SRGB_TRANSFER="";let P=jg[y];if(P)d.defines[P]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(S),b.render(h,_),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();u.dispose(),d.dispose()}}var Pd=new Be,Ld=new Ni(1,1),Dd=new Ga(1),Nd=new Ua,Ud=new Kl,Fd=new ka,cd=[],hd=[],ud=new Float32Array(16),dd=new Float32Array(9),fd=new Float32Array(4);function Ys(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=cd[s];if(r===void 0)r=new Float32Array(s),cd[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Re(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ce(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function eo(t,e){let n=hd[e];if(n===void 0)n=new Int32Array(e),hd[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function t_(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function e_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Re(n,e))return;t.uniform2fv(this.addr,e),Ce(n,e)}}function n_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Re(n,e))return;t.uniform3fv(this.addr,e),Ce(n,e)}}function i_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Re(n,e))return;t.uniform4fv(this.addr,e),Ce(n,e)}}function s_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Re(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ce(n,e)}else{if(Re(n,i))return;fd.set(i),t.uniformMatrix2fv(this.addr,!1,fd),Ce(n,i)}}function r_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Re(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ce(n,e)}else{if(Re(n,i))return;dd.set(i),t.uniformMatrix3fv(this.addr,!1,dd),Ce(n,i)}}function a_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Re(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ce(n,e)}else{if(Re(n,i))return;ud.set(i),t.uniformMatrix4fv(this.addr,!1,ud),Ce(n,i)}}function o_(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function l_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Re(n,e))return;t.uniform2iv(this.addr,e),Ce(n,e)}}function c_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Re(n,e))return;t.uniform3iv(this.addr,e),Ce(n,e)}}function h_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Re(n,e))return;t.uniform4iv(this.addr,e),Ce(n,e)}}function u_(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function d_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Re(n,e))return;t.uniform2uiv(this.addr,e),Ce(n,e)}}function f_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Re(n,e))return;t.uniform3uiv(this.addr,e),Ce(n,e)}}function p_(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Re(n,e))return;t.uniform4uiv(this.addr,e),Ce(n,e)}}function no(t){if(t.version===0)t.compareFunction=Hl,t.needsUpdate=!0;return t}function m_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=no(Ld);else r=Pd;n.setTexture2D(e||r,s)}function g_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Ud,s)}function __(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=no(Dd);else r=Fd;n.setTextureCube(e||r,s)}function x_(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Nd,s)}function y_(t){switch(t){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return x_}}function v_(t,e){t.uniform1fv(this.addr,e)}function M_(t,e){let n=Ys(e,this.size,2);t.uniform2fv(this.addr,n)}function S_(t,e){let n=Ys(e,this.size,3);t.uniform3fv(this.addr,n)}function b_(t,e){let n=Ys(e,this.size,4);t.uniform4fv(this.addr,n)}function w_(t,e){let n=Ys(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function T_(t,e){let n=Ys(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function A_(t,e){let n=Ys(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function E_(t,e){t.uniform1iv(this.addr,e)}function R_(t,e){t.uniform2iv(this.addr,e)}function C_(t,e){t.uniform3iv(this.addr,e)}function I_(t,e){t.uniform4iv(this.addr,e)}function P_(t,e){t.uniform1uiv(this.addr,e)}function L_(t,e){t.uniform2uiv(this.addr,e)}function D_(t,e){t.uniform3uiv(this.addr,e)}function N_(t,e){t.uniform4uiv(this.addr,e)}function U_(t,e,n){let i=this.cache,s=e.length,r=eo(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=no(Ld);else a=Pd;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function F_(t,e,n){let i=this.cache,s=e.length,r=eo(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Ud,r[a])}function O_(t,e,n){let i=this.cache,s=e.length,r=eo(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=no(Dd);else a=Fd;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function B_(t,e,n){let i=this.cache,s=e.length,r=eo(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Nd,r[a])}function z_(t){switch(t){case 5126:return v_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return w_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return E_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return I_;case 5125:return P_;case 36294:return L_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}class Od{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y_(e.type)}}class Bd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z_(e.type)}}class zd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var gc=/(\w+)(\])?(\[|\.)?/g;function pd(t,e){t.seq.push(e),t.map[e.id]=e}function k_(t,e,n){let i=t.name,s=i.length;gc.lastIndex=0;while(!0){let r=gc.exec(i),a=gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){pd(n,c===void 0?new Od(o,t,e):new Bd(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new zd(o),pd(n,d);n=d}}}class Ir{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);k_(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function md(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var G_=37297,H_=0;function W_(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var gd=new Ft;function V_(t){Qt._getMatrix(gd,Qt.workingColorSpace,t);let e=`mat3( ${gd.elements.map((n)=>n.toFixed(4))} )`;switch(Qt.getTransfer(t)){case zl:return[e,"LinearTransferOETF"];case he:return[e,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function _d(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+W_(t.getShaderSource(e),o)}else return r}function X_(t,e){let n=V_(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q_={[qo]:"Linear",[Yo]:"Reinhard",[Zo]:"Cineon",[Jo]:"ACESFilmic",[Ko]:"AgX",[jo]:"Neutral",[$o]:"Custom"};function Y_(t,e){let n=q_[e];if(n===void 0)return Pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ka=new z;function Z_(){Qt.getLuminanceCoefficients(Ka);let t=Ka.x.toFixed(4),e=Ka.y.toFixed(4),n=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function J_(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function $_(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function K_(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Cr(t){return t!==""}function xd(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function xc(t){return t.replace(j_,Q_)}function Q_(t,e){let n=Vt[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xc(n)}var tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(t){return t.replace(tx,ex)}function ex(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var nx={[Ki]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function ix(t){return nx[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sx={[Pi]:"ENVMAP_MODE_REFRACTION"};function rx(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return sx[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ax={[Eu]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function ox(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return ax[t.combine]||"ENVMAP_BLENDING_NONE"}function lx(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=ix(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rx(n),d=ox(n),h=J_(n),_=$_(r),g=s.createProgram(),y,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Cr).join(`
`),y.length>0)y+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Cr).join(`
`),p.length>0)p+=`
`}else y=[Md(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[Md(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==$n?"#define TONE_MAPPING":"",n.toneMapping!==$n?Vt.tonemapping_pars_fragment:"",n.toneMapping!==$n?Y_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,X_("linearToOutputTexel",n.outputColorSpace),Z_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Cr).join(`
`);if(a=xc(a),a=xd(a,n),a=yd(a,n),o=xc(o),o=xd(o,n),o=yd(o,n),a=vd(a),o=vd(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let S=m+y+a,T=m+p+o,w=md(s,s.VERTEX_SHADER,S),A=md(s,s.FRAGMENT_SHADER,T);if(s.attachShader(g,w),s.attachShader(g,A),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function b(C){if(t.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(A)||"",U=P.trim(),X=N.trim(),Q=O.trim(),B=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,g,w,A);else{let W=_d(s,w,"vertex"),J=_d(s,A,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+W+`
`+J)}else if(U!=="")Pt("WebGLProgram: Program Info Log:",U);else if(X===""||Q==="")j=!1;if(j)C.diagnostics={runnable:B,programLog:U,vertexShader:{log:X,prefix:y},fragmentShader:{log:Q,prefix:p}}}s.deleteShader(w),s.deleteShader(A),f=new Ir(s,g),x=K_(s,g)}let f;this.getUniforms=function(){if(f===void 0)b(this);return f};let x;this.getAttributes=function(){if(x===void 0)b(this);return x};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(g,G_);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=H_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}var cx=0;class kd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Gd(t),e.set(t,n);return n}}class Gd{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}}function hx(t){return t===ns||t===Da||t===Na}function ux(t,e,n,i,s,r){let a=new Fa,o=new kd,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function g(f,x,R,C,P,N){let O=C.fog,U=P.geometry,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?C.environment:null,Q=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,B=e.get(f.envMap||X,Q),j=h[f.type],W=i.precision;if(f.precision!==null){if(W=i.getMaxPrecision(f.precision),W!==f.precision)Pt("WebGLProgram.getParameters:",f.precision,"not supported, using",W,"instead.")}let J=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,bt=J!==void 0?J.length:0,St=0;if(U.morphAttributes.position!==void 0)St=1;if(U.morphAttributes.normal!==void 0)St=2;if(U.morphAttributes.color!==void 0)St=3;let I,V,it,st;if(j){let _t=si[j];I=_t.vertexShader,V=_t.fragmentShader}else{I=f.vertexShader,V=f.fragmentShader;let _t=o.getVertexShaderStage(f),Xt=o.getFragmentShaderStage(f);o.update(f,_t,Xt),it=_t.id,st=Xt.id}let vt=t.getRenderTarget(),ht=t.state.buffers.depth.getReversed(),kt=P.isInstancedMesh===!0,Bt=P.isBatchedMesh===!0,Gt=!!f.map,le=!!f.matcap,te=!!B,ye=te&&B.isPMREMTexture===!0,ve=!!f.aoMap,Fe=!!f.lightMap,Tn=!!f.bumpMap&&f.wireframe===!1,be=!!f.normalMap,Oe=!!f.displacementMap,ln=!!f.emissiveMap,$e=!!f.metalnessMap,An=!!f.roughnessMap,F=f.anisotropy>0,En=f.clearcoat>0,ae=f.diffuseRoughness>0,Pe=f.dispersion>0,mt=f.retroreflectivity>0,de=f.iridescence>0,Dt=f.sheen>0,zt=f.transmission>0,ke=F&&!!f.anisotropyMap,E=En&&!!f.clearcoatMap,v=En&&!!f.clearcoatNormalMap,k=En&&!!f.clearcoatRoughnessMap,nt=ae&&!!f.diffuseRoughnessMap,tt=de&&!!f.iridescenceMap,ot=de&&!!f.iridescenceThicknessMap,ut=Dt&&!!f.sheenColorMap,Y=Dt&&!!f.sheenRoughnessMap,K=!!f.specularMap,ct=!!f.specularColorMap,Ct=!!f.specularIntensityMap,L=zt&&!!f.transmissionMap,Z=zt&&!!f.thicknessMap,et=!!f.gradientMap,at=!!f.alphaMap,gt=f.alphaTest>0,yt=!!f.alphaHash,wt=!!f.extensions,lt=$n;if(f.toneMapped){if(vt===null||vt.isXRRenderTarget===!0)lt=t.toneMapping}let Ht=ye?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Rt={shaderID:j,shaderType:f.type,shaderName:f.name,vertexShader:I,fragmentShader:V,defines:f.defines,customVertexShaderID:it,customFragmentShaderID:st,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:W,batching:Bt,batchingColor:Bt&&P._colorsTexture!==null,instancing:kt,instancingColor:kt&&P.instanceColor!==null,instancingMorph:kt&&P.morphTexture!==null,outputColorSpace:vt===null?t.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Gt,matcap:le,envMap:te,envMapMode:te&&B.mapping,envMapPMREM:ye,envMapMaxLod:ye?Ht.length-1:null,envMapSize:ye?Ht[0].width:null,aoMap:ve,lightMap:Fe,bumpMap:Tn,normalMap:be,displacementMap:Oe,emissiveMap:ln,normalMapObjectSpace:be&&f.normalMapType===zu,normalMapTangentSpace:be&&f.normalMapType===Ol,packedNormalMap:be&&f.normalMapType===Ol&&hx(f.normalMap.format),metalnessMap:$e,roughnessMap:An,anisotropy:F,anisotropyMap:ke,clearcoat:En,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:ae,diffuseRoughnessMap:nt,dispersion:Pe,retroreflection:mt,iridescence:de,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:Dt,sheenColorMap:ut,sheenRoughnessMap:Y,specularMap:K,specularColorMap:ct,specularIntensityMap:Ct,transmission:zt,transmissionMap:L,thicknessMap:Z,gradientMap:et,opaque:f.transparent===!1&&f.blending===mr&&f.alphaToCoverage===!1,alphaMap:at,alphaTest:gt,alphaHash:yt,combine:f.combine,mapUv:Gt&&_(f.map.channel),aoMapUv:ve&&_(f.aoMap.channel),lightMapUv:Fe&&_(f.lightMap.channel),bumpMapUv:Tn&&_(f.bumpMap.channel),normalMapUv:be&&_(f.normalMap.channel),displacementMapUv:Oe&&_(f.displacementMap.channel),emissiveMapUv:ln&&_(f.emissiveMap.channel),metalnessMapUv:$e&&_(f.metalnessMap.channel),roughnessMapUv:An&&_(f.roughnessMap.channel),anisotropyMapUv:ke&&_(f.anisotropyMap.channel),clearcoatMapUv:E&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:v&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&_(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&_(f.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(f.sheenRoughnessMap.channel),specularMapUv:K&&_(f.specularMap.channel),specularColorMapUv:ct&&_(f.specularColorMap.channel),specularIntensityMapUv:Ct&&_(f.specularIntensityMap.channel),transmissionMapUv:L&&_(f.transmissionMap.channel),thicknessMapUv:Z&&_(f.thicknessMap.channel),alphaMapUv:at&&_(f.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(be||F),vertexNormals:!!U.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Gt||at),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||U.attributes.normal===void 0&&be===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:St,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter((_t)=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:lt,decodeVideoTexture:Gt&&f.map.isVideoTexture===!0&&Qt.getTransfer(f.map.colorSpace)===he,decodeVideoTextureEmissive:ln&&f.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(f.emissiveMap.colorSpace)===he,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Jn,flipSided:f.side===Xe,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:wt&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&f.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function y(f){let x=[];if(f.shaderID)x.push(f.shaderID);else x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let R in f.defines)x.push(R),x.push(f.defines[R]);if(f.isRawShaderMaterial===!1)p(x,f),m(x,f);return x.push(f.customProgramCacheKey),x.join()}function p(f,x){f.push(x.precision),f.push(x.outputColorSpace),f.push(x.envMapMode),f.push(x.envMapPMREM),f.push(x.envMapMaxLod),f.push(x.envMapSize),f.push(x.mapUv),f.push(x.alphaMapUv),f.push(x.lightMapUv),f.push(x.aoMapUv),f.push(x.bumpMapUv),f.push(x.normalMapUv),f.push(x.displacementMapUv),f.push(x.emissiveMapUv),f.push(x.metalnessMapUv),f.push(x.roughnessMapUv),f.push(x.anisotropyMapUv),f.push(x.clearcoatMapUv),f.push(x.clearcoatNormalMapUv),f.push(x.clearcoatRoughnessMapUv),f.push(x.diffuseRoughnessMapUv),f.push(x.iridescenceMapUv),f.push(x.iridescenceThicknessMapUv),f.push(x.sheenColorMapUv),f.push(x.sheenRoughnessMapUv),f.push(x.specularMapUv),f.push(x.specularColorMapUv),f.push(x.specularIntensityMapUv),f.push(x.transmissionMapUv),f.push(x.thicknessMapUv),f.push(x.combine),f.push(x.fogExp2),f.push(x.sizeAttenuation),f.push(x.morphTargetsCount),f.push(x.numSunLights),f.push(x.numDirLights),f.push(x.numPointLights),f.push(x.numSpotLights),f.push(x.numSpotLightMaps),f.push(x.numHemiLights),f.push(x.numRectAreaLights),f.push(x.numSunLightShadows),f.push(x.numDirLightShadows),f.push(x.numPointLightShadows),f.push(x.numSpotLightShadows),f.push(x.numSpotLightShadowsWithMaps),f.push(x.numLightProbeGrids),f.push(x.shadowMapType),f.push(x.toneMapping),f.push(x.numClippingPlanes),f.push(x.numClipIntersection),f.push(x.depthPacking)}function m(f,x){if(a.disableAll(),x.instancing)a.enable(0);if(x.instancingColor)a.enable(1);if(x.instancingMorph)a.enable(2);if(x.matcap)a.enable(3);if(x.envMap)a.enable(4);if(x.normalMapObjectSpace)a.enable(5);if(x.normalMapTangentSpace)a.enable(6);if(x.clearcoat)a.enable(7);if(x.iridescence)a.enable(8);if(x.alphaTest)a.enable(9);if(x.vertexColors)a.enable(10);if(x.vertexAlphas)a.enable(11);if(x.vertexUv1s)a.enable(12);if(x.vertexUv2s)a.enable(13);if(x.vertexUv3s)a.enable(14);if(x.vertexTangents)a.enable(15);if(x.anisotropy)a.enable(16);if(x.alphaHash)a.enable(17);if(x.batching)a.enable(18);if(x.dispersion)a.enable(19);if(x.retroreflection)a.enable(24);if(x.diffuseRoughness)a.enable(25);if(x.batchingColor)a.enable(20);if(x.gradientMap)a.enable(21);if(x.packedNormalMap)a.enable(22);if(x.vertexNormals)a.enable(23);if(f.push(a.mask),a.disableAll(),x.fog)a.enable(0);if(x.useFog)a.enable(1);if(x.flatShading)a.enable(2);if(x.logarithmicDepthBuffer)a.enable(3);if(x.reversedDepthBuffer)a.enable(4);if(x.skinning)a.enable(5);if(x.morphTargets)a.enable(6);if(x.morphNormals)a.enable(7);if(x.morphColors)a.enable(8);if(x.premultipliedAlpha)a.enable(9);if(x.shadowMapEnabled)a.enable(10);if(x.doubleSided)a.enable(11);if(x.flipSided)a.enable(12);if(x.useDepthPacking)a.enable(13);if(x.dithering)a.enable(14);if(x.transmission)a.enable(15);if(x.sheen)a.enable(16);if(x.opaque)a.enable(17);if(x.pointsUvs)a.enable(18);if(x.decodeVideoTexture)a.enable(19);if(x.decodeVideoTextureEmissive)a.enable(20);if(x.alphaToCoverage)a.enable(21);if(x.numLightProbeGrids>0)a.enable(22);if(x.hasPositionAttribute)a.enable(23);f.push(a.mask)}function S(f){let x=h[f.type],R;if(x){let C=si[x];R=ju.clone(C.uniforms)}else R=f.uniforms;return R}function T(f,x){let R=u.get(x);if(R!==void 0)++R.usedTimes;else R=new lx(t,x,f,s),c.push(R),u.set(x,R);return R}function w(f){if(--f.usedTimes===0){let x=c.indexOf(f);c[x]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function A(f){o.remove(f)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:S,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:b}}function dx(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function fx(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Sd(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function bd(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(h){let _=0;if(h.isInstancedMesh)_+=2;if(h.isSkinnedMesh)_+=1;return _}function o(h,_,g,y,p,m){let S=t[e];if(S===void 0)S={id:h.id,object:h,geometry:_,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:p,group:m},t[e]=S;else S.id=h.id,S.object=h,S.geometry=_,S.material=g,S.materialVariant=a(h),S.groupOrder=y,S.renderOrder=h.renderOrder,S.z=p,S.group=m;return e++,S}function l(h,_,g,y,p,m,S){if(S.reversedDepth===!0)p=-p;let T=o(h,_,g,y,p,m);if(g.transmission>0)i.push(T);else if(g.transparent===!0)s.push(T);else n.push(T)}function c(h,_,g,y,p,m){let S=o(h,_,g,y,p,m);if(g.transmission>0)i.unshift(S);else if(g.transparent===!0)s.unshift(S);else n.unshift(S)}function u(h,_){if(n.length>1)n.sort(h||fx);if(i.length>1)i.sort(_||Sd);if(s.length>1)s.sort(_||Sd)}function d(){for(let h=e,_=t.length;h<_;h++){let g=t[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function px(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new bd,t.set(i,[a]);else if(s>=r.length)a=new bd,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function mx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Ut};break;case"SpotLight":n={position:new z,direction:new z,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":n={color:new Ut,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function gx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var _x=0;function xx(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function yx(t){let e=new mx,n=gx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Zt,a=new Zt;function o(c){let u=0,d=0,h=0,_=0,g=0,y=0,p=0,m=0,S=0,T=0,w=0,A=0,b=0,f=0,x=0,R=0;c.sort(xx);for(let P=0,N=c.length;P<N;P++){let O=c[P],U=O.color,X=O.intensity,Q=O.distance,B=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===ns)B=O.shadow.map.texture;else B=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)u+=U.r*X,d+=U.g*X,h+=U.b*X;else if(O.isSunLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,J=n.get(O);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=B;let bt=W.getViewportCount();for(let St=0;St<bt;St++)i.sunShadowMatrix[y+St]=W.getMatrix(St),i.sunShadowCascade[y+St]=W._cascadeData[St];y+=bt,g++}i.sun[_]=j,_++}else if(O.isDirectionalLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let W=O.shadow,J=n.get(O);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=B,i.directionalShadowMatrix[p]=O.shadow.matrix,A++}i.directional[p]=j,p++}else if(O.isSpotLight){let j=e.get(O);j.position.setFromMatrixPosition(O.matrixWorld),j.color.copy(U).multiplyScalar(X),j.distance=Q,j.coneCos=Math.cos(O.angle),j.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),j.decay=O.decay,i.spot[S]=j;let W=O.shadow;if(O.map){if(i.spotLightMap[x]=O.map,x++,W.updateMatrices(O),O.castShadow)R++}if(i.spotLightMatrix[S]=W.matrix,O.castShadow){let J=n.get(O);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[S]=J,i.spotShadowMap[S]=B,f++}S++}else if(O.isRectAreaLight){let j=e.get(O);j.color.copy(U).multiplyScalar(X),j.halfWidth.set(O.width*0.5,0,0),j.halfHeight.set(0,O.height*0.5,0),i.rectArea[T]=j,T++}else if(O.isPointLight){let j=e.get(O);if(j.color.copy(O.color).multiplyScalar(O.intensity),j.distance=O.distance,j.decay=O.decay,O.castShadow){let W=O.shadow,J=n.get(O);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=O.shadow.matrix,b++}i.point[m]=j,m++}else if(O.isHemisphereLight){let j=e.get(O);j.skyColor.copy(O.color).multiplyScalar(X),j.groundColor.copy(O.groundColor).multiplyScalar(X),i.hemi[w]=j,w++}}if(T>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2;else i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;if(C.sunLength!==_||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==S||C.rectAreaLength!==T||C.hemiLength!==w||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==f||C.numSpotMaps!==x)i.sun.length=_,i.directional.length=p,i.spot.length=S,i.rectArea.length=T,i.point.length=m,i.hemi.length=w,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+x-R,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=R,C.sunLength=_,C.directionalLength=p,C.pointLength=m,C.spotLength=S,C.rectAreaLength=T,C.hemiLength=w,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=f,C.numSpotMaps=x,i.version=_x++}function l(c,u){let d=0,h=0,_=0,g=0,y=0,p=0,m=u.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let w=c[S];if(w.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(w.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(w.width*0.5,0,0),A.halfHeight.set(0,w.height*0.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let A=i.point[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),_++}else if(w.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function wd(t){let e=new yx(t),n=[],i=[],s=[];function r(d){u.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vx(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new wd(t),e.set(s,[o]);else if(r>=a.length)o=new wd(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`,bx=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],wx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Td=new Zt,Rr=new z,_c=new z;function Tx(t,e,n){let i=new $i,s=new Wt,r=new Wt,a=new ie,o=new tc,l=new ec,c={},u=n.maxTextureSize,d={[Bs]:Xe,[Xe]:Bs,[Jn]:Jn},h=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Mx,fragmentShader:Sx}),_=h.clone();_.defines.HORIZONTAL_PASS=1;let g=new Ne;g.setAttribute("position",new Yn(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new ge(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ki;let m=this.type;this.render=function(b,f,x){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(b.length===0)return;if(this.type===Qh)Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ki;let R=t.getRenderTarget(),C=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),N=t.state;if(N.setBlending(ji),N.buffers.depth.getReversed()===!0)N.buffers.color.setClear(0,0,0,0);else N.buffers.color.setClear(1,1,1,1);N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=m!==this.type;if(O)f.traverse(function(U){if(U.material)if(Array.isArray(U.material))U.material.forEach((X)=>X.needsUpdate=!0);else U.material.needsUpdate=!0});for(let U=0,X=b.length;U<X;U++){let Q=b[U],B=Q.shadow;if(B===void 0){Pt("WebGLShadowMap:",Q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();if(s.multiply(j),r.copy(B.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/j.x),s.x=r.x*j.x,B.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/j.y),s.y=r.y*j.y,B.mapSize.y=r.y}let W=t.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||O===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===Os){if(Q.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new _n(s.x,s.y,{format:ns,type:jn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),B.map.texture.name=Q.name+".shadowMap",B.map.depthTexture=new Ni(s.x,s.y,Kn),B.map.depthTexture.name=Q.name+".shadowMapDepth",B.map.depthTexture.format=es,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un}else{if(Q.isPointLight)B.map=new to(s.x),B.map.depthTexture=new Ga(s.x,Li);else B.map=new _n(s.x,s.y),B.map.depthTexture=new Ni(s.x,s.y,Li);if(B.map.depthTexture.name=Q.name+".shadowMap",B.map.depthTexture.format=es,this.type===Ki)B.map.depthTexture.compareFunction=W?Gl:kl,B.map.depthTexture.minFilter=Qe,B.map.depthTexture.magFilter=Qe;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(Q.isPointLight!==!0)B.updateMatrices(Q,x);let bt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:x.layers;for(let St=0;St<J;St++){let I=B.getCamera(St);if(Q.isPointLight){let{camera:V,matrix:it}=B,st=Q.distance||V.far;if(st!==V.far)V.far=st,V.updateProjectionMatrix();Rr.setFromMatrixPosition(Q.matrixWorld),V.position.copy(Rr),_c.copy(V.position),_c.add(bx[St]),V.up.copy(wx[St]),V.lookAt(_c),V.updateMatrixWorld(),it.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Td.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Td,V.coordinateSystem,V.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)t.setRenderTarget(B.map,St),t.clear();else{if(St===0)t.setRenderTarget(B.map),t.clear();let V=B.getViewport(St);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(a)}i=B.getFrustum(St),w(f,x,I,Q,bt,this.type)}if(B.isPointLightShadow!==!0&&this.type===Os)S(B,x);B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,t.setRenderTarget(R,C,P)};function S(b,f){let x=e.update(y);if(h.defines.VSM_SAMPLES!==b.blurSamples)h.defines.VSM_SAMPLES=b.blurSamples,_.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,_.needsUpdate=!0;if(b.mapPass===null)b.mapPass=new _n(s.x,s.y,{format:ns,type:jn});else if(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)b.mapPass.setSize(b.map.width,b.map.height);h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(f,null,x,h,y,null),_.uniforms.shadow_pass.value=b.mapPass.texture,_.uniforms.resolution.value.set(b.map.width,b.map.height),_.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(f,null,x,_,y,null)}function T(b,f,x,R){let C=null,P=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)C=P;else if(C=x.isPointLight===!0?l:o,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let N=C.uuid,O=f.uuid,U=c[N];if(U===void 0)U={},c[N]=U;let X=U[O];if(X===void 0)X=C.clone(),U[O]=X,f.addEventListener("dispose",A);C=X}if(C.visible=f.visible,C.wireframe=f.wireframe,R===Os)C.side=f.shadowSide!==null?f.shadowSide:f.side;else C.side=f.shadowSide!==null?f.shadowSide:d[f.side];if(C.alphaMap=f.alphaMap,C.alphaTest=f.alphaToCoverage===!0?0.5:f.alphaTest,C.map=f.map,C.clipShadows=f.clipShadows,C.clippingPlanes=f.clippingPlanes,C.clipIntersection=f.clipIntersection,C.displacementMap=f.displacementMap,C.displacementScale=f.displacementScale,C.displacementBias=f.displacementBias,C.wireframeLinewidth=f.wireframeLinewidth,C.linewidth=f.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=t.properties.get(C);N.light=x}return C}function w(b,f,x,R,C,P){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)){if((b.castShadow||b.receiveShadow&&P===Os)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let U=e.update(b),X=b.material;if(Array.isArray(X)){let Q=U.groups;for(let B=0,j=Q.length;B<j;B++){let W=Q[B],J=X[W.materialIndex];if(J&&J.visible){let bt=T(b,J,R,P);b.onBeforeShadow(t,b,f,x,U,bt,W),t.renderBufferDirect(x,null,U,bt,b,W),b.onAfterShadow(t,b,f,x,U,bt,W)}}}else if(X.visible){let Q=T(b,X,R,P);b.onBeforeShadow(t,b,f,x,U,Q,null),t.renderBufferDirect(x,null,U,Q,b,null),b.onAfterShadow(t,b,f,x,U,Q,null)}}}let O=b.children;for(let U=0,X=O.length;U<X;U++)w(O[U],f,x,R,C,P)}function A(b){b.target.removeEventListener("dispose",A);for(let x in c){let R=c[x],C=b.target.uuid;if(C in R)R[C].dispose(),delete R[C]}}}function Ax(t,e){function n(){let L=!1,Z=new ie,et=null,at=new ie(0,0,0,0);return{setMask:function(gt){if(et!==gt&&!L)t.colorMask(gt,gt,gt,gt),et=gt},setLocked:function(gt){L=gt},setClear:function(gt,yt,wt,lt,Ht){if(Ht===!0)gt*=lt,yt*=lt,wt*=lt;if(Z.set(gt,yt,wt,lt),at.equals(Z)===!1)t.clearColor(gt,yt,wt,lt),at.copy(Z)},reset:function(){L=!1,et=null,at.set(-1,0,0,0)}}}function i(){let L=!1,Z=!1,et=null,at=null,gt=null;return{setReversed:function(yt){if(Z!==yt){let wt=e.get("EXT_clip_control");if(yt)wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT);else wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);Z=yt;let lt=gt;gt=null,this.setClear(lt)}},getReversed:function(){return Z},setTest:function(yt){if(yt)ht(t.DEPTH_TEST);else kt(t.DEPTH_TEST)},setMask:function(yt){if(et!==yt&&!L)t.depthMask(yt),et=yt},setFunc:function(yt){if(Z)yt=Zu[yt];if(at!==yt){switch(yt){case vu:t.depthFunc(t.NEVER);break;case Mu:t.depthFunc(t.ALWAYS);break;case Su:t.depthFunc(t.LESS);break;case Xo:t.depthFunc(t.LEQUAL);break;case bu:t.depthFunc(t.EQUAL);break;case wu:t.depthFunc(t.GEQUAL);break;case Tu:t.depthFunc(t.GREATER);break;case Au:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}at=yt}},setLocked:function(yt){L=yt},setClear:function(yt){if(gt!==yt){if(gt=yt,Z)yt=1-yt;t.clearDepth(yt)}},reset:function(){L=!1,et=null,at=null,gt=null,Z=!1}}}function s(){let L=!1,Z=null,et=null,at=null,gt=null,yt=null,wt=null,lt=null,Ht=null;return{setTest:function(Rt){if(!L)if(Rt)ht(t.STENCIL_TEST);else kt(t.STENCIL_TEST)},setMask:function(Rt){if(Z!==Rt&&!L)t.stencilMask(Rt),Z=Rt},setFunc:function(Rt,_t,Xt){if(et!==Rt||at!==_t||gt!==Xt)t.stencilFunc(Rt,_t,Xt),et=Rt,at=_t,gt=Xt},setOp:function(Rt,_t,Xt){if(yt!==Rt||wt!==_t||lt!==Xt)t.stencilOp(Rt,_t,Xt),yt=Rt,wt=_t,lt=Xt},setLocked:function(Rt){L=Rt},setClear:function(Rt){if(Ht!==Rt)t.clearStencil(Rt),Ht=Rt},reset:function(){L=!1,Z=null,et=null,at=null,gt=null,yt=null,wt=null,lt=null,Ht=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,u={},d={},h={},_=new WeakMap,g=[],y=null,p=!1,m=null,S=null,T=null,w=null,A=null,b=null,f=null,x=new Ut(0,0,0),R=0,C=!1,P=null,N=null,O=null,U=null,X=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,W=t.getParameter(t.VERSION);if(W.indexOf("WebGL")!==-1)j=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=j>=1;else if(W.indexOf("OpenGL ES")!==-1)j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=j>=2;let J=null,bt={},St=t.getParameter(t.SCISSOR_BOX),I=t.getParameter(t.VIEWPORT),V=new ie().fromArray(St),it=new ie().fromArray(I);function st(L,Z,et,at){let gt=new Uint8Array(4),yt=t.createTexture();t.bindTexture(L,yt),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let wt=0;wt<et;wt++)if(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)t.texImage3D(Z,0,t.RGBA,1,1,at,0,t.RGBA,t.UNSIGNED_BYTE,gt);else t.texImage2D(Z+wt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,gt);return yt}let vt={};vt[t.TEXTURE_2D]=st(t.TEXTURE_2D,t.TEXTURE_2D,1),vt[t.TEXTURE_CUBE_MAP]=st(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[t.TEXTURE_2D_ARRAY]=st(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),vt[t.TEXTURE_3D]=st(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(t.DEPTH_TEST),a.setFunc(Xo),be(!1),Oe(Go),ht(t.CULL_FACE),Fe(ji);function ht(L){if(u[L]!==!0)t.enable(L),u[L]=!0}function kt(L){if(u[L]!==!1)t.disable(L),u[L]=!1}function Bt(L,Z){if(L===t.FRAMEBUFFER){if(h[t.DRAW_FRAMEBUFFER]===Z&&h[t.READ_FRAMEBUFFER]===Z)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,Z),h[t.DRAW_FRAMEBUFFER]=Z,h[t.READ_FRAMEBUFFER]=Z,!0}if(h[L]===Z)return!1;return t.bindFramebuffer(L,Z),h[L]=Z,!0}function Gt(L){if(L===t.FRAMEBUFFER)L=t.DRAW_FRAMEBUFFER;return h[L]||null}function le(L,Z){let et=g,at=!1;if(L){if(et=_.get(Z),et===void 0)et=[],_.set(Z,et);let gt=L.textures;if(et.length!==gt.length||et[0]!==t.COLOR_ATTACHMENT0){for(let yt=0,wt=gt.length;yt<wt;yt++)et[yt]=t.COLOR_ATTACHMENT0+yt;et.length=gt.length,at=!0}}else if(et[0]!==t.BACK)et[0]=t.BACK,at=!0;if(at)t.drawBuffers(et)}function te(L){if(y!==L)return t.useProgram(L),y=L,!0;return!1}let ye={[zs]:t.FUNC_ADD,[eu]:t.FUNC_SUBTRACT,[nu]:t.FUNC_REVERSE_SUBTRACT};ye[iu]=t.MIN,ye[su]=t.MAX;let ve={[ru]:t.ZERO,[au]:t.ONE,[ou]:t.SRC_COLOR,[cu]:t.SRC_ALPHA,[mu]:t.SRC_ALPHA_SATURATE,[fu]:t.DST_COLOR,[uu]:t.DST_ALPHA,[lu]:t.ONE_MINUS_SRC_COLOR,[hu]:t.ONE_MINUS_SRC_ALPHA,[pu]:t.ONE_MINUS_DST_COLOR,[du]:t.ONE_MINUS_DST_ALPHA,[gu]:t.CONSTANT_COLOR,[_u]:t.ONE_MINUS_CONSTANT_COLOR,[xu]:t.CONSTANT_ALPHA,[yu]:t.ONE_MINUS_CONSTANT_ALPHA};function Fe(L,Z,et,at,gt,yt,wt,lt,Ht,Rt){if(L===ji){if(p===!0)kt(t.BLEND),p=!1;return}if(p===!1)ht(t.BLEND),p=!0;if(L!==tu){if(L!==m||Rt!==C){if(S!==zs||A!==zs)t.blendEquation(t.FUNC_ADD),S=zs,A=zs;if(Rt)switch(L){case mr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ho:t.blendFunc(t.ONE,t.ONE);break;case Wo:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Vo:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Lt("WebGLState: Invalid blending: ",L);break}else switch(L){case mr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ho:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Wo:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vo:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",L);break}T=null,w=null,b=null,f=null,x.set(0,0,0),R=0,m=L,C=Rt}return}if(gt=gt||Z,yt=yt||et,wt=wt||at,Z!==S||gt!==A)t.blendEquationSeparate(ye[Z],ye[gt]),S=Z,A=gt;if(et!==T||at!==w||yt!==b||wt!==f)t.blendFuncSeparate(ve[et],ve[at],ve[yt],ve[wt]),T=et,w=at,b=yt,f=wt;if(lt.equals(x)===!1||Ht!==R)t.blendColor(lt.r,lt.g,lt.b,Ht),x.copy(lt),R=Ht;m=L,C=!1}function Tn(L,Z){L.side===Jn?kt(t.CULL_FACE):ht(t.CULL_FACE);let et=L.side===Xe;if(Z)et=!et;be(et),L.blending===mr&&L.transparent===!1?Fe(ji):Fe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let at=L.stencilWrite;if(o.setTest(at),at)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);$e(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(t.SAMPLE_ALPHA_TO_COVERAGE):kt(t.SAMPLE_ALPHA_TO_COVERAGE)}function be(L){if(P!==L){if(L)t.frontFace(t.CW);else t.frontFace(t.CCW);P=L}}function Oe(L){if(L!==Kh){if(ht(t.CULL_FACE),L!==N)if(L===Go)t.cullFace(t.BACK);else if(L===jh)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else kt(t.CULL_FACE);N=L}function ln(L){if(L!==O){if(B)t.lineWidth(L);O=L}}function $e(L,Z,et){if(L){if(ht(t.POLYGON_OFFSET_FILL),U!==Z||X!==et){if(U=Z,X=et,a.getReversed())Z=-Z,et=-et;t.polygonOffset(Z,et)}}else kt(t.POLYGON_OFFSET_FILL)}function An(L){if(L)ht(t.SCISSOR_TEST);else kt(t.SCISSOR_TEST)}function F(L){if(L===void 0)L=t.TEXTURE0+Q-1;if(J!==L)t.activeTexture(L),J=L}function En(L,Z,et){if(et===void 0)if(J===null)et=t.TEXTURE0+Q-1;else et=J;let at=bt[et];if(at===void 0)at={type:void 0,texture:void 0},bt[et]=at;if(at.type!==L||at.texture!==Z){if(J!==et)t.activeTexture(et),J=et;t.bindTexture(L,Z||vt[L]),at.type=L,at.texture=Z}}function ae(){let L=bt[J];if(L!==void 0&&L.type!==void 0)t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function Pe(){try{t.compressedTexImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function mt(){try{t.compressedTexImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function de(){try{t.texSubImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function Dt(){try{t.texSubImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function zt(){try{t.compressedTexSubImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function ke(){try{t.compressedTexSubImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function E(){try{t.texStorage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function v(){try{t.texStorage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function k(){try{t.texImage2D(...arguments)}catch(L){Lt("WebGLState:",L)}}function nt(){try{t.texImage3D(...arguments)}catch(L){Lt("WebGLState:",L)}}function tt(L){if(d[L]!==void 0)return d[L];else return t.getParameter(L)}function ot(L,Z){if(d[L]!==Z)t.pixelStorei(L,Z),d[L]=Z}function ut(L){if(V.equals(L)===!1)t.scissor(L.x,L.y,L.z,L.w),V.copy(L)}function Y(L){if(it.equals(L)===!1)t.viewport(L.x,L.y,L.z,L.w),it.copy(L)}function K(L,Z){let et=c.get(Z);if(et===void 0)et=new WeakMap,c.set(Z,et);let at=et.get(L);if(at===void 0)at=t.getUniformBlockIndex(Z,L.name),t.uniformBlockBinding(Z,at,at),et.set(L,at)}function ct(L,Z,et){let gt=c.get(Z).get(L);if(l[gt]!==et)t.bindBufferBase(t.UNIFORM_BUFFER,gt,et),l[gt]=et}function Ct(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,bt={},h={},l={},_=new WeakMap,g=[],y=null,p=!1,m=null,S=null,T=null,w=null,A=null,b=null,f=null,x=new Ut(0,0,0),R=0,C=!1,P=null,N=null,O=null,U=null,X=null,V.set(0,0,t.canvas.width,t.canvas.height),it.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:kt,bindFramebuffer:Bt,getBoundFramebuffer:Gt,drawBuffers:le,useProgram:te,setBlending:Fe,setMaterial:Tn,setFlipSided:be,setCullFace:Oe,setLineWidth:ln,setPolygonOffset:$e,setScissorTest:An,activeTexture:F,bindTexture:En,unbindTexture:ae,compressedTexImage2D:Pe,compressedTexImage3D:mt,texImage2D:k,texImage3D:nt,pixelStorei:ot,getParameter:tt,updateUBOMapping:K,uniformBlockBinding:ct,texStorage2D:E,texStorage3D:v,texSubImage2D:de,texSubImage3D:Dt,compressedTexSubImage2D:zt,compressedTexSubImage3D:ke,scissor:ut,viewport:Y,reset:Ct}}function Ex(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,u=new WeakMap,d=new Set,h,_=new WeakMap,g=new Set,y=new FinalizationRegistry((E)=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function m(E,v){return p?new OffscreenCanvas(E,v):pr("canvas")}function S(E,v,k){let nt=1,tt=ke(E);if(tt.width>k||tt.height>k)nt=k/Math.max(tt.width,tt.height);if(nt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ot=Math.floor(nt*tt.width),ut=Math.floor(nt*tt.height);if(h===void 0)h=m(ot,ut);let Y=v?m(ot,ut):h;return Y.width=ot,Y.height=ut,Y.getContext("2d").drawImage(E,0,0,ot,ut),Pt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+ut+")."),Y}else{if("data"in E)Pt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+").");return E}return E}function T(E){if(E.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return E.generateMipmaps}function w(E){t.generateMipmap(E)}function A(E){if(E.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function b(E,v,k,nt,tt,ot=!1){if(E!==null){if(t[E]!==void 0)return t[E];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ut;if(nt){if(ut=e.get("EXT_texture_norm16"),!ut)Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Y=v;if(v===t.RED){if(k===t.FLOAT)Y=t.R32F;if(k===t.HALF_FLOAT)Y=t.R16F;if(k===t.UNSIGNED_BYTE)Y=t.R8;if(k===t.UNSIGNED_SHORT&&ut)Y=ut.R16_EXT;if(k===t.SHORT&&ut)Y=ut.R16_SNORM_EXT}if(v===t.RED_INTEGER){if(k===t.UNSIGNED_BYTE)Y=t.R8UI;if(k===t.UNSIGNED_SHORT)Y=t.R16UI;if(k===t.UNSIGNED_INT)Y=t.R32UI;if(k===t.BYTE)Y=t.R8I;if(k===t.SHORT)Y=t.R16I;if(k===t.INT)Y=t.R32I}if(v===t.RG){if(k===t.FLOAT)Y=t.RG32F;if(k===t.HALF_FLOAT)Y=t.RG16F;if(k===t.UNSIGNED_BYTE)Y=t.RG8;if(k===t.UNSIGNED_SHORT&&ut)Y=ut.RG16_EXT;if(k===t.SHORT&&ut)Y=ut.RG16_SNORM_EXT}if(v===t.RG_INTEGER){if(k===t.UNSIGNED_BYTE)Y=t.RG8UI;if(k===t.UNSIGNED_SHORT)Y=t.RG16UI;if(k===t.UNSIGNED_INT)Y=t.RG32UI;if(k===t.BYTE)Y=t.RG8I;if(k===t.SHORT)Y=t.RG16I;if(k===t.INT)Y=t.RG32I}if(v===t.RGB_INTEGER){if(k===t.UNSIGNED_BYTE)Y=t.RGB8UI;if(k===t.UNSIGNED_SHORT)Y=t.RGB16UI;if(k===t.UNSIGNED_INT)Y=t.RGB32UI;if(k===t.BYTE)Y=t.RGB8I;if(k===t.SHORT)Y=t.RGB16I;if(k===t.INT)Y=t.RGB32I}if(v===t.RGBA_INTEGER){if(k===t.UNSIGNED_BYTE)Y=t.RGBA8UI;if(k===t.UNSIGNED_SHORT)Y=t.RGBA16UI;if(k===t.UNSIGNED_INT)Y=t.RGBA32UI;if(k===t.BYTE)Y=t.RGBA8I;if(k===t.SHORT)Y=t.RGBA16I;if(k===t.INT)Y=t.RGBA32I}if(v===t.RGB){if(k===t.UNSIGNED_SHORT&&ut)Y=ut.RGB16_EXT;if(k===t.SHORT&&ut)Y=ut.RGB16_SNORM_EXT;if(k===t.UNSIGNED_INT_5_9_9_9_REV)Y=t.RGB9_E5;if(k===t.UNSIGNED_INT_10F_11F_11F_REV)Y=t.R11F_G11F_B10F}if(v===t.RGBA){let K=ot?zl:Qt.getTransfer(tt);if(k===t.FLOAT)Y=t.RGBA32F;if(k===t.HALF_FLOAT)Y=t.RGBA16F;if(k===t.UNSIGNED_BYTE)Y=K===he?t.SRGB8_ALPHA8:t.RGBA8;if(k===t.UNSIGNED_SHORT&&ut)Y=ut.RGBA16_EXT;if(k===t.SHORT&&ut)Y=ut.RGBA16_SNORM_EXT;if(k===t.UNSIGNED_SHORT_4_4_4_4)Y=t.RGBA4;if(k===t.UNSIGNED_SHORT_5_5_5_1)Y=t.RGB5_A1}if(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)e.get("EXT_color_buffer_float");return Y}function f(E,v){let k;if(E){if(v===null||v===Li||v===ts)k=t.DEPTH24_STENCIL8;else if(v===Kn)k=t.DEPTH32F_STENCIL8;else if(v===xr)k=t.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===Li||v===ts)k=t.DEPTH_COMPONENT24;else if(v===Kn)k=t.DEPTH_COMPONENT32F;else if(v===xr)k=t.DEPTH_COMPONENT16;return k}function x(E,v){if(T(E)===!0||E.isFramebufferTexture&&E.minFilter!==un&&E.minFilter!==Qe)return Math.log2(Math.max(v.width,v.height))+1;else if(E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return v.mipmaps.length;else return 1}function R(E){let v=new WeakRef(E);i.get(E).__ref=v,g.add(v),y.register(E,v,v)}function C(E){let v=i.get(E).__ref;if(v===void 0)return;g.delete(v),y.unregister(v)}function P(E){O(E.target)}function N(E){U(E.target)}function O(E){if(E.removeEventListener("dispose",P),C(E),Q(E),E.isVideoTexture)u.delete(E);if(E.isHTMLTexture)d.delete(E)}function U(E){E.removeEventListener("dispose",N),C(E),j(E)}function X(){for(let E of g){let v=E.deref();if(v===void 0)continue;if(v.isRenderTarget===!0)U(v);else O(v)}g.clear(),d.clear()}function Q(E){let v=i.get(E);if(v.__webglInit===void 0)return;let k=E.source,nt=_.get(k);if(nt){let tt=nt[v.__cacheKey];if(tt.usedTimes--,tt.usedTimes===0)B(E);if(Object.keys(nt).length===0)_.delete(k)}i.remove(E)}function B(E){let v=i.get(E);t.deleteTexture(v.__webglTexture);let k=E.source,nt=_.get(k);delete nt[v.__cacheKey],a.memory.textures--}function j(E){let v=i.get(E);if(v.__depthDisposeCallback)v.__depthDisposeCallback();let k=E.depthTexture;if(k&&k.renderTarget===E)O(k);if(E.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(v.__webglFramebuffer[tt]))for(let ot=0;ot<v.__webglFramebuffer[tt].length;ot++)t.deleteFramebuffer(v.__webglFramebuffer[tt][ot]);else t.deleteFramebuffer(v.__webglFramebuffer[tt]);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer[tt])}else{if(Array.isArray(v.__webglFramebuffer))for(let tt=0;tt<v.__webglFramebuffer.length;tt++)t.deleteFramebuffer(v.__webglFramebuffer[tt]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)t.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let tt=0;tt<v.__webglColorRenderbuffer.length;tt++)if(v.__webglColorRenderbuffer[tt])t.deleteRenderbuffer(v.__webglColorRenderbuffer[tt])}if(v.__webglDepthRenderbuffer)t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let nt=E.textures;for(let tt=0,ot=nt.length;tt<ot;tt++){let ut=i.get(nt[tt]);if(ut.__webglTexture)t.deleteTexture(ut.__webglTexture),a.memory.textures--;i.remove(nt[tt])}i.remove(E)}let W=0;function J(){W=0}function bt(){return W}function St(E){W=E}function I(){let E=W;if(E>=s.maxTextures)Pt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures);return W+=1,E}function V(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function it(E,v){let k=i.get(E);if(E.isVideoTexture)Dt(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&k.__version!==E.version){let nt=E.image;if(nt===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(k,E,v);return}}else if(E.isExternalTexture)k.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+v)}function st(E,v){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Fe(k,E,v);return}else if(E.isExternalTexture)k.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+v)}function vt(E,v){let k=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){Fe(k,E,v);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+v)}function ht(E,v){let k=i.get(E);if(E.version>0&&k.__version!==E.version){Tn(k,E,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+v)}let kt={[ks]:t.REPEAT,[Ea]:t.CLAMP_TO_EDGE,[Iu]:t.MIRRORED_REPEAT},Bt={[un]:t.NEAREST,[Ra]:t.NEAREST_MIPMAP_NEAREST,[Qo]:t.NEAREST_MIPMAP_LINEAR,[Qe]:t.LINEAR,[Pu]:t.LINEAR_MIPMAP_NEAREST,[Gs]:t.LINEAR_MIPMAP_LINEAR},Gt={[ku]:t.NEVER,[Hl]:t.ALWAYS,[Gu]:t.LESS,[kl]:t.LEQUAL,[Hu]:t.EQUAL,[Gl]:t.GEQUAL,[Wu]:t.GREATER,[Vu]:t.NOTEQUAL};function le(E,v){let{magFilter:k,minFilter:nt}=v;if(v.type===Kn&&v.format!==es&&v.format!==_i&&e.has("OES_texture_float_linear")===!1){if(k!==un||nt!==un&&nt!==Ra)qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");k=un,nt=nt!==un&&nt!==Qe&&v.mipmaps.length>0?Ra:un}if(t.texParameteri(E,t.TEXTURE_WRAP_S,kt[v.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,kt[v.wrapT]),E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)t.texParameteri(E,t.TEXTURE_WRAP_R,kt[v.wrapR]);if(t.texParameteri(E,t.TEXTURE_MAG_FILTER,Bt[k]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,Bt[nt]),v.compareFunction)t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Gt[v.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===un)return;if(v.minFilter!==Qo&&v.minFilter!==Gs)return;if(v.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let tt=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function te(E,v){let k=!1;if(E.__webglInit===void 0)E.__webglInit=!0,v.addEventListener("dispose",P),R(v);let nt=v.source,tt=_.get(nt);if(tt===void 0)tt={},_.set(nt,tt);let ot=V(v);if(ot!==E.__cacheKey){if(tt[ot]===void 0)tt[ot]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,k=!0;tt[ot].usedTimes++;let ut=tt[E.__cacheKey];if(ut!==void 0){if(tt[E.__cacheKey].usedTimes--,ut.usedTimes===0)B(v)}E.__cacheKey=ot,E.__webglTexture=tt[ot].texture}return k}function ye(E,v,k){return Math.floor(Math.floor(E/k)/v)}function ve(E,v,k,nt){let ot=E.updateRanges;if(ot.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,k,nt,v.data);else{ot.sort((Ct,L)=>Ct.start-L.start);let ut=0;for(let Ct=1;Ct<ot.length;Ct++){let L=ot[ut],Z=ot[Ct],et=L.start+L.count,at=ye(Z.start,v.width,4),gt=ye(L.start,v.width,4);if(Z.start<=et+1&&at===gt&&ye(Z.start+Z.count-1,v.width,4)===at)L.count=Math.max(L.count,Z.start+Z.count-L.start);else++ut,ot[ut]=Z}ot.length=ut+1;let Y=n.getParameter(t.UNPACK_ROW_LENGTH),K=n.getParameter(t.UNPACK_SKIP_PIXELS),ct=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let Ct=0,L=ot.length;Ct<L;Ct++){let Z=ot[Ct],et=Math.floor(Z.start/4),at=Math.ceil(Z.count/4),gt=et%v.width,yt=Math.floor(et/v.width),wt=at,lt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,gt),n.pixelStorei(t.UNPACK_SKIP_ROWS,yt),n.texSubImage2D(t.TEXTURE_2D,0,gt,yt,wt,1,k,nt,v.data)}E.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Y),n.pixelStorei(t.UNPACK_SKIP_PIXELS,K),n.pixelStorei(t.UNPACK_SKIP_ROWS,ct)}}function Fe(E,v,k){let nt=t.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)nt=t.TEXTURE_2D_ARRAY;if(v.isData3DTexture)nt=t.TEXTURE_3D;let tt=te(E,v),ot=v.source;n.bindTexture(nt,E.__webglTexture,t.TEXTURE0+k);let ut=i.get(ot);if(ot.version!==ut.__version||tt===!0){if(n.activeTexture(t.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let lt=Qt.getPrimaries(Qt.workingColorSpace),Ht=v.colorSpace===is?null:Qt.getPrimaries(v.colorSpace),Rt=v.colorSpace===is||lt===Ht?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let K=S(v.image,!1,s.maxTextureSize);K=zt(v,K);let ct=r.convert(v.format,v.colorSpace),Ct=r.convert(v.type),L=b(v.internalFormat,ct,Ct,v.normalized,v.colorSpace,v.isVideoTexture);le(nt,v);let Z,et=v.mipmaps,at=v.isVideoTexture!==!0,gt=ut.__version===void 0||tt===!0,yt=ot.dataReady,wt=x(v,K);if(v.isDepthTexture){if(L=f(v.format===_i,v.type),gt)if(at)n.texStorage2D(t.TEXTURE_2D,1,L,K.width,K.height);else n.texImage2D(t.TEXTURE_2D,0,L,K.width,K.height,0,ct,Ct,null)}else if(v.isDataTexture)if(et.length>0){if(at&&gt)n.texStorage2D(t.TEXTURE_2D,wt,L,et[0].width,et[0].height);for(let lt=0,Ht=et.length;lt<Ht;lt++)if(Z=et[lt],at){if(yt)n.texSubImage2D(t.TEXTURE_2D,lt,0,0,Z.width,Z.height,ct,Ct,Z.data)}else n.texImage2D(t.TEXTURE_2D,lt,L,Z.width,Z.height,0,ct,Ct,Z.data);v.generateMipmaps=!1}else if(at){if(gt)n.texStorage2D(t.TEXTURE_2D,wt,L,K.width,K.height);if(yt)ve(v,K,ct,Ct)}else n.texImage2D(t.TEXTURE_2D,0,L,K.width,K.height,0,ct,Ct,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(at&&gt)n.texStorage3D(t.TEXTURE_2D_ARRAY,wt,L,et[0].width,et[0].height,K.depth);for(let lt=0,Ht=et.length;lt<Ht;lt++)if(Z=et[lt],v.format!==gi)if(ct!==null)if(at){if(yt)if(v.layerUpdates.size>0){let Rt=mc(Z.width,Z.height,v.format,v.type);for(let _t of v.layerUpdates){let Xt=Z.data.subarray(_t*Rt/Z.data.BYTES_PER_ELEMENT,(_t+1)*Rt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,lt,0,0,_t,Z.width,Z.height,1,ct,Xt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,K.depth,ct,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,lt,L,Z.width,Z.height,K.depth,0,Z.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(at){if(yt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,K.depth,ct,Ct,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,lt,L,Z.width,Z.height,K.depth,0,ct,Ct,Z.data);if(v.layerUpdates.size>0)v.clearLayerUpdates()}else{if(at&&gt)n.texStorage2D(t.TEXTURE_2D,wt,L,et[0].width,et[0].height);for(let lt=0,Ht=et.length;lt<Ht;lt++)if(Z=et[lt],v.format!==gi)if(ct!==null)if(at){if(yt)n.compressedTexSubImage2D(t.TEXTURE_2D,lt,0,0,Z.width,Z.height,ct,Z.data)}else n.compressedTexImage2D(t.TEXTURE_2D,lt,L,Z.width,Z.height,0,Z.data);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(at){if(yt)n.texSubImage2D(t.TEXTURE_2D,lt,0,0,Z.width,Z.height,ct,Ct,Z.data)}else n.texImage2D(t.TEXTURE_2D,lt,L,Z.width,Z.height,0,ct,Ct,Z.data)}else if(v.isDataArrayTexture)if(at){if(gt)n.texStorage3D(t.TEXTURE_2D_ARRAY,wt,L,K.width,K.height,K.depth);if(yt)if(v.layerUpdates.size>0){let lt=mc(K.width,K.height,v.format,v.type);for(let Ht of v.layerUpdates){let Rt=K.data.subarray(Ht*lt/K.data.BYTES_PER_ELEMENT,(Ht+1)*lt/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ht,K.width,K.height,1,ct,Ct,Rt)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,Ct,K.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,L,K.width,K.height,K.depth,0,ct,Ct,K.data);else if(v.isData3DTexture)if(at){if(gt)n.texStorage3D(t.TEXTURE_3D,wt,L,K.width,K.height,K.depth);if(yt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,Ct,K.data)}else n.texImage3D(t.TEXTURE_3D,0,L,K.width,K.height,K.depth,0,ct,Ct,K.data);else if(v.isFramebufferTexture){if(gt)if(at)n.texStorage2D(t.TEXTURE_2D,wt,L,K.width,K.height);else{let{width:lt,height:Ht}=K;for(let Rt=0;Rt<wt;Rt++)n.texImage2D(t.TEXTURE_2D,Rt,L,lt,Ht,0,ct,Ct,null),lt>>=1,Ht>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let lt=t.canvas;if(lt.getAttribute("content")!=="drawable")lt.setAttribute("content","drawable");if(!K.hasAttribute("drawable"))K.setAttribute("drawable","");if(K.parentNode!==lt){lt.appendChild(K),d.add(v),lt.onpaint=(Xt)=>{let we=Xt.changedElements;for(let mn of d)if(we.includes(mn.image))mn.needsUpdate=!0},lt.requestPaint();return}let Ht;try{Ht=lt.getElementImageDefaultSize(K)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;lt.requestPaint();return}let Rt=Math.ceil(Ht.width),_t=Math.ceil(Ht.height);if(Rt===0||_t===0)return;if(gt||E.__width!==Rt||E.__height!==_t)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Rt,_t,0,t.RGBA,t.UNSIGNED_BYTE,null),E.__width=Rt,E.__height=_t;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,K,{width:Rt,height:_t}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(et.length>0){if(at&&gt){let lt=ke(et[0]);n.texStorage2D(t.TEXTURE_2D,wt,L,lt.width,lt.height)}for(let lt=0,Ht=et.length;lt<Ht;lt++)if(Z=et[lt],at){if(yt)n.texSubImage2D(t.TEXTURE_2D,lt,0,0,ct,Ct,Z)}else n.texImage2D(t.TEXTURE_2D,lt,L,ct,Ct,Z);v.generateMipmaps=!1}else if(at){if(gt){let lt=ke(K);n.texStorage2D(t.TEXTURE_2D,wt,L,lt.width,lt.height)}if(yt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,ct,Ct,K)}else n.texImage2D(t.TEXTURE_2D,0,L,ct,Ct,K);if(T(v)&&v.mipmapsAutoUpdate===!0)w(nt);if(ut.__version=ot.version,v.onUpdate)v.onUpdate(v)}E.__version=v.version}function Tn(E,v,k){if(v.image.length!==6)return;let nt=te(E,v),tt=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+k);let ot=i.get(tt);if(tt.version!==ot.__version||nt===!0){n.activeTexture(t.TEXTURE0+k);let ut=Qt.getPrimaries(Qt.workingColorSpace),Y=v.colorSpace===is?null:Qt.getPrimaries(v.colorSpace),K=v.colorSpace===is||ut===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ct=v.isCompressedTexture||v.image[0].isCompressedTexture,Ct=v.image[0]&&v.image[0].isDataTexture,L=[];for(let _t=0;_t<6;_t++){if(!ct&&!Ct)L[_t]=S(v.image[_t],!0,s.maxCubemapSize);else L[_t]=Ct?v.image[_t].image:v.image[_t];L[_t]=zt(v,L[_t])}let Z=L[0],et=r.convert(v.format,v.colorSpace),at=r.convert(v.type),gt=b(v.internalFormat,et,at,v.normalized,v.colorSpace),yt=v.isVideoTexture!==!0,wt=ot.__version===void 0||nt===!0,lt=tt.dataReady,Ht=x(v,Z);le(t.TEXTURE_CUBE_MAP,v);let Rt;if(v.isDepthTexture){if(gt=f(v.format===_i,v.type),wt)if(yt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,gt,Z.width,Z.height);else for(let _t=0;_t<6;_t++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,Z.width,Z.height,0,et,at,null)}else if(ct){if(yt&&wt)n.texStorage2D(t.TEXTURE_CUBE_MAP,Ht,gt,Z.width,Z.height);for(let _t=0;_t<6;_t++){Rt=L[_t].mipmaps;for(let Xt=0;Xt<Rt.length;Xt++){let we=Rt[Xt];if(v.format!==gi)if(et!==null)if(yt){if(lt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,we.width,we.height,et,we.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,gt,we.width,we.height,0,we.data);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(yt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,0,0,we.width,we.height,et,at,we.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt,gt,we.width,we.height,0,et,at,we.data)}}}else{if(Rt=v.mipmaps,yt&&wt){if(Rt.length>0)Ht++;let _t=ke(L[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ht,gt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Ct){if(yt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,L[_t].width,L[_t].height,et,at,L[_t].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,L[_t].width,L[_t].height,0,et,at,L[_t].data);for(let Xt=0;Xt<Rt.length;Xt++){let mn=Rt[Xt].image[_t].image;if(yt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,mn.width,mn.height,et,at,mn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,gt,mn.width,mn.height,0,et,at,mn.data)}}else{if(yt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,et,at,L[_t])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,gt,et,at,L[_t]);for(let Xt=0;Xt<Rt.length;Xt++){let we=Rt[Xt];if(yt){if(lt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,0,0,et,at,we.image[_t])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Xt+1,gt,et,at,we.image[_t])}}}if(T(v)&&v.mipmapsAutoUpdate===!0)w(t.TEXTURE_CUBE_MAP);if(ot.__version=tt.version,v.onUpdate)v.onUpdate(v)}E.__version=v.version}function be(E,v,k,nt,tt,ot){let ut=r.convert(k.format,k.colorSpace),Y=r.convert(k.type),K=b(k.internalFormat,ut,Y,k.normalized,k.colorSpace),ct=i.get(v),Ct=i.get(k);if(Ct.__renderTarget=v,!ct.__hasExternalTextures){let L=Math.max(1,v.width>>ot),Z=Math.max(1,v.height>>ot);if(tt===t.TEXTURE_3D||tt===t.TEXTURE_2D_ARRAY)n.texImage3D(tt,ot,K,L,Z,v.depth,0,ut,Y,null);else n.texImage2D(tt,ot,K,L,Z,0,ut,Y,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,E),de(v))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,nt,tt,Ct.__webglTexture,0,mt(v));else if(tt===t.TEXTURE_2D||tt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,nt,tt,Ct.__webglTexture,ot);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Oe(E,v,k){if(t.bindRenderbuffer(t.RENDERBUFFER,E),v.depthBuffer){let nt=v.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,ot=f(v.stencilBuffer,tt),ut=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(de(v))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(v),ot,v.width,v.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(v),ot,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,ot,v.width,v.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,ut,t.RENDERBUFFER,E)}else{let nt=v.textures;for(let tt=0;tt<nt.length;tt++){let ot=nt[tt],ut=r.convert(ot.format,ot.colorSpace),Y=r.convert(ot.type),K=b(ot.internalFormat,ut,Y,ot.normalized,ot.colorSpace);if(de(v))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,mt(v),K,v.width,v.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,mt(v),K,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,K,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ln(E,v,k){let nt=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(v.depthTexture);tt.__renderTarget=v;let ot=nt?v.depthTexture.image[0]:v.depthTexture.image;if(!tt.__webglTexture||ot.width!==v.width||ot.height!==v.height)ot.width=v.width,ot.height=v.height,v.depthTexture.needsUpdate=!0;if(nt)ht(v.depthTexture,0);else it(v.depthTexture,0);let ut=tt.__webglTexture,Y=mt(v),K=nt?t.TEXTURE_CUBE_MAP_POSITIVE_X+k:t.TEXTURE_2D,ct=v.depthTexture.format===_i?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===es)if(de(v))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ct,K,ut,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,ct,K,ut,0);else if(v.depthTexture.format===_i)if(de(v))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ct,K,ut,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,ct,K,ut,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(E){let v=i.get(E),k=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let nt=E.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(nt){let tt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),v.__depthDisposeCallback=tt}v.__boundDepthTexture=nt}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let nt=0;nt<6;nt++)ln(v.__webglFramebuffer[nt],E,nt);else if(E.texture.mipmaps.length>0)ln(v.__webglFramebuffer[0],E,0);else ln(v.__webglFramebuffer,E,0);else if(k){v.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[nt]),v.__webglDepthbuffer[nt]===void 0)v.__webglDepthbuffer[nt]=t.createRenderbuffer(),Oe(v.__webglDepthbuffer[nt],E,!1);else{let tt=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer[nt];t.bindRenderbuffer(t.RENDERBUFFER,ot),t.framebufferRenderbuffer(t.FRAMEBUFFER,tt,t.RENDERBUFFER,ot)}}else{if(E.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Oe(v.__webglDepthbuffer,E,!1);else{let tt=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ot=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ot),t.framebufferRenderbuffer(t.FRAMEBUFFER,tt,t.RENDERBUFFER,ot)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function An(E,v,k){let nt=i.get(E);if(v!==void 0)be(nt.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(k!==void 0)$e(E)}function F(E){let v=E.texture,k=i.get(E),nt=i.get(v);E.addEventListener("dispose",N),R(E);let tt=E.textures,ot=E.isWebGLCubeRenderTarget===!0,ut=tt.length>1;if(!ut){if(nt.__webglTexture===void 0)nt.__webglTexture=t.createTexture();nt.__version=v.version,a.memory.textures++}if(ot){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let K=0;K<v.mipmaps.length;K++)k.__webglFramebuffer[Y][K]=t.createFramebuffer()}else k.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)k.__webglFramebuffer[Y]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(ut)for(let Y=0,K=tt.length;Y<K;Y++){let ct=i.get(tt[Y]);if(ct.__webglTexture===void 0)ct.__webglTexture=t.createTexture(),a.memory.textures++}if(E.samples>0&&de(E)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<tt.length;Y++){let K=tt[Y];k.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let ct=r.convert(K.format,K.colorSpace),Ct=r.convert(K.type),L=b(K.internalFormat,ct,Ct,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Z=mt(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,Z,L,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer)k.__webglDepthRenderbuffer=t.createRenderbuffer(),Oe(k.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ot){n.bindTexture(t.TEXTURE_CUBE_MAP,nt.__webglTexture),le(t.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)be(k.__webglFramebuffer[Y][K],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else be(k.__webglFramebuffer[Y],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);if(T(v))w(t.TEXTURE_CUBE_MAP);else if(v.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}else if(ut){for(let Y=0,K=tt.length;Y<K;Y++){let ct=tt[Y],Ct=i.get(ct),L=t.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)L=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(L,Ct.__webglTexture),le(L,ct),be(k.__webglFramebuffer,E,ct,t.COLOR_ATTACHMENT0+Y,L,0),T(ct))w(L)}n.unbindTexture()}else{let Y=t.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)Y=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Y,nt.__webglTexture),le(Y,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)be(k.__webglFramebuffer[K],E,v,t.COLOR_ATTACHMENT0,Y,K);else be(k.__webglFramebuffer,E,v,t.COLOR_ATTACHMENT0,Y,0);if(T(v))w(Y);else if(v.mipmaps.length>0)t.texParameteri(Y,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}if(E.depthBuffer)$e(E)}function En(E){let v=E.textures;for(let k=0,nt=v.length;k<nt;k++){let tt=v[k];if(T(tt)&&tt.mipmapsAutoUpdate===!0){let ot=A(E),ut=i.get(tt).__webglTexture;n.bindTexture(ot,ut),w(ot),n.unbindTexture()}}}let ae=[];function Pe(E){if(E.samples>0){if(de(E)===!1){let{textures:v,width:k,height:nt}=E,tt=t.COLOR_BUFFER_BIT,ot=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=i.get(E),Y=v.length>1;if(Y)for(let ct=0;ct<v.length;ct++)n.bindFramebuffer(t.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ut.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(E.resolveDepthBuffer){if(E.depthBuffer)tt|=t.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)tt|=t.STENCIL_BUFFER_BIT}if(Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let Ct=i.get(v[ct]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ct,0)}if(t.blitFramebuffer(0,0,k,nt,0,0,k,nt,tt,t.NEAREST),l===!0){if(ae.length=0,ae.push(t.COLOR_ATTACHMENT0+ct),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1)ae.push(ot);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ae)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let ct=0;ct<v.length;ct++){n.bindFramebuffer(t.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let Ct=i.get(v[ct]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ut.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.TEXTURE_2D,Ct,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function de(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Dt(E){let v=a.render.frame;if(u.get(E)!==v)u.set(E,v),E.update()}function zt(E,v){let{colorSpace:k,format:nt,type:tt}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return v;if(k!==Bl&&k!==is)if(Qt.getTransfer(k)===he){if(nt!==gi||tt!==Dn)Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Lt("WebGLTextures: Unsupported texture color space:",k);return v}function ke(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=I,this.resetTextureUnits=J,this.getTextureUnits=bt,this.setTextureUnits=St,this.setTexture2D=it,this.setTexture2DArray=st,this.setTexture3D=vt,this.setTextureCube=ht,this.rebindTextures=An,this.setupRenderTarget=F,this.updateRenderTargetMipmap=En,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=be,this.useMultisampledRTT=de,this.dispose=X}function Rx(t,e){function n(i,s=is){let r,a=Qt.getTransfer(s);if(i===Dn)return t.UNSIGNED_BYTE;if(i===nl)return t.UNSIGNED_SHORT_4_4_4_4;if(i===il)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Nu)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Uu)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lu)return t.BYTE;if(i===Du)return t.SHORT;if(i===xr)return t.UNSIGNED_SHORT;if(i===el)return t.INT;if(i===Li)return t.UNSIGNED_INT;if(i===Kn)return t.FLOAT;if(i===jn)return t.HALF_FLOAT;if(i===Fu)return t.ALPHA;if(i===Ou)return t.RGB;if(i===gi)return t.RGBA;if(i===es)return t.DEPTH_COMPONENT;if(i===_i)return t.DEPTH_STENCIL;if(i===Bu)return t.RED;if(i===sl)return t.RED_INTEGER;if(i===ns)return t.RG;if(i===rl)return t.RG_INTEGER;if(i===al)return t.RGBA_INTEGER;if(i===Ca||i===Ia||i===Pa||i===La)if(a===he)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===ll||i===cl||i===hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ul||i===dl||i===fl||i===pl||i===ml||i===Da||i===gl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ul||i===dl)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pl)return r.COMPRESSED_R11_EAC;if(i===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Da)return r.COMPRESSED_RG11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_l||i===xl||i===yl||i===vl||i===Ml||i===Sl||i===bl||i===wl||i===Tl||i===Al||i===El||i===Rl||i===Cl||i===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_l)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pl||i===Ll||i===Dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Pl)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nl||i===Ul||i===Na||i===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ts)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ix=`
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

}`;class Hd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ha(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:Cx,fragmentShader:Ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Nn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wd extends yi{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,d=null,h=null,_=null,g=typeof XRWebGLBinding<"u",y=new Hd,p={},m=e.getContextAttributes(),S=null,T=null,w=[],A=[],b=new Wt,f=null,x=null,R=new Ee;R.viewport=new ie;let C=new Ee;C.viewport=new ie;let P=[R,C],N=new dc,O=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let V=w[I];if(V===void 0)V=new Mr,w[I]=V;return V.getTargetRaySpace()},this.getControllerGrip=function(I){let V=w[I];if(V===void 0)V=new Mr,w[I]=V;return V.getGripSpace()},this.getHand=function(I){let V=w[I];if(V===void 0)V=new Mr,w[I]=V;return V.getHandSpace()};function X(I){let V=A.indexOf(I.inputSource);if(V===-1)return;let it=w[V];if(it!==void 0)it.update(I.inputSource,I.frame,l||r),it.dispatchEvent({type:I.type,data:I.inputSource})}function Q(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",B);for(let I=0;I<w.length;I++){let V=A[I];if(V===null)continue;A[I]=null,w[I].disconnect(V)}O=null,U=null,y.reset();for(let I in p)delete p[I];if(t.setRenderTarget(S),h=null,d=null,u=null,i=null,T=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(f),t.setSize(b.width,b.height,!1),x!==null){let I=x.camera;I.fov=x.fov,I.zoom=x.zoom,I.updateProjectionMatrix(),x=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){if(s=I,n.isPresenting===!0)Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){if(a=I,n.isPresenting===!0)Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){if(u===null&&g)u=new XRWebGLBinding(i,e);return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(I){if(i=I,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",B),m.xrCompatible!==!0)await e.makeXRCompatible();if(f=t.getPixelRatio(),t.getSize(b),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),T=new _n(h.framebufferWidth,h.framebufferHeight,{format:gi,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let it=null,st=null,vt=null;if(m.depth)vt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?_i:es,st=m.stencil?ts:Li;let ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new _n(d.textureWidth,d.textureHeight,{format:gi,type:Dn,depthTexture:new Ni(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),St.setContext(i),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function B(I){for(let V=0;V<I.removed.length;V++){let it=I.removed[V],st=A.indexOf(it);if(st>=0)A[st]=null,w[st].disconnect(it)}for(let V=0;V<I.added.length;V++){let it=I.added[V],st=A.indexOf(it);if(st===-1){for(let ht=0;ht<w.length;ht++)if(ht>=A.length){A.push(it),st=ht;break}else if(A[ht]===null){A[ht]=it,st=ht;break}if(st===-1)break}let vt=w[st];if(vt)vt.connect(it)}}function j(I,V){if(V===null)I.matrixWorld.copy(I.matrix);else I.matrixWorld.multiplyMatrices(V.matrixWorld,I.matrix);I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(i===null)return;let{near:V,far:it}=I;if(y.texture!==null){if(y.depthNear>0)V=y.depthNear;if(y.depthFar>0)it=y.depthFar}if(N.near=C.near=R.near=V,N.far=C.far=R.far=it,O!==N.near||U!==N.far)i.updateRenderState({depthNear:N.near,depthFar:N.far}),O=N.near,U=N.far;N.layers.mask=I.layers.mask|6,R.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let st=I.parent,vt=N.cameras;j(N,st);for(let ht=0;ht<vt.length;ht++)j(vt[ht],st);if(N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),x===null&&I.isPerspectiveCamera)x={camera:I,fov:I.fov,zoom:I.zoom};W(I,N,st)};function W(I,V,it){if(it===null)I.matrix.copy(V.matrixWorld);else I.matrix.copy(it.matrixWorld),I.matrix.invert(),I.matrix.multiply(V.matrixWorld);if(I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(V.projectionMatrix),I.projectionMatrixInverse.copy(V.projectionMatrixInverse),I.isPerspectiveCamera)I.fov=Fs*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1}this.getCamera=function(){return N},this.getFoveation=function(){if(d===null&&h===null)return;return o},this.setFoveation=function(I){if(o=I,d!==null)d.fixedFoveation=I;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=I},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(N)},this.getCameraTexture=function(I){return p[I]};let J=null;function bt(I,V){if(c=V.getViewerPose(l||r),_=V,c!==null){let it=c.views;if(h!==null)t.setRenderTargetFramebuffer(T,h.framebuffer),t.setRenderTarget(T);let st=!1;if(it.length!==N.cameras.length)N.cameras.length=0,st=!0;for(let Bt=0;Bt<it.length;Bt++){let Gt=it[Bt],le=null;if(h!==null)le=h.getViewport(Gt);else{let ye=u.getViewSubImage(d,Gt);if(le=ye.viewport,Bt===0)t.setRenderTargetTextures(T,ye.colorTexture,ye.depthStencilTexture),t.setRenderTarget(T)}let te=P[Bt];if(te===void 0)te=new Ee,te.layers.enable(Bt),te.viewport=new ie,P[Bt]=te;if(te.matrix.fromArray(Gt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Gt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(le.x,le.y,le.width,le.height),Bt===0)N.matrix.copy(te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale);if(st===!0)N.cameras.push(te)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Bt=u.getDepthInformation(it[0]);if(Bt&&Bt.isValid&&Bt.texture)y.init(Bt,i.renderState)}if(vt&&vt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<it.length;Bt++){let Gt=it[Bt].camera;if(Gt){let le=p[Gt];if(!le)le=new Ha,p[Gt]=le;let te=u.getCameraImage(Gt);le.sourceTexture=te}}}}for(let it=0;it<w.length;it++){let st=A[it],vt=w[it];if(st!==null&&vt!==void 0)vt.update(st,V,l||r)}if(J)J(I,V);if(V.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:V});_=null}let St=new Ad;St.setAnimationLoop(bt),this.setAnimationLoop=function(I){J=I},this.dispose=function(){}}}var Px=new Zt,Vd=new Ft;Vd.set(-1,0,0,0,1,0,0,0,1);function Lx(t,e){function n(p,m){if(p.matrixAutoUpdate===!0)p.updateMatrix();m.value.copy(p.matrix)}function i(p,m){if(m.color.getRGB(p.fogColor.value,jl(t)),m.isFog)p.fogNear.value=m.near,p.fogFar.value=m.far;else if(m.isFogExp2)p.fogDensity.value=m.density}function s(p,m,S,T,w){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(p,m);else if(m.isMeshLambertMaterial){if(r(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(p,m),d(p,m);else if(m.isMeshPhongMaterial){if(r(p,m),u(p,m),m.envMap)p.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(p,m),h(p,m),m.isMeshPhysicalMaterial)_(p,m,w)}else if(m.isMeshMatcapMaterial)r(p,m),g(p,m);else if(m.isMeshDepthMaterial)r(p,m);else if(m.isMeshDistanceMaterial)r(p,m),y(p,m);else if(m.isMeshNormalMaterial)r(p,m);else if(m.isLineBasicMaterial){if(a(p,m),m.isLineDashedMaterial)o(p,m)}else if(m.isPointsMaterial)l(p,m,S,T);else if(m.isSpriteMaterial)c(p,m);else if(m.isShadowMaterial)p.color.value.copy(m.color),p.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(p,m){if(p.opacity.value=m.opacity,m.color)p.diffuse.value.copy(m.color);if(m.emissive)p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.bumpMap){if(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xe)p.bumpScale.value*=-1}if(m.normalMap){if(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xe)p.normalScale.value.negate()}if(m.displacementMap)p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias;if(m.emissiveMap)p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform);if(m.specularMap)p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest;let S=e.get(m),T=S.envMap,w=S.envMapRotation;if(T){if(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Vd);p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio}if(m.lightMap)p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform);if(m.aoMap)p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform)}function a(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map)p.map.value=m.map,n(m.map,p.mapTransform)}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,T){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=T*0.5,m.map)p.map.value=m.map,n(m.map,p.uvTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function c(p,m){if(p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map)p.map.value=m.map,n(m.map,p.mapTransform);if(m.alphaMap)p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform);if(m.alphaTest>0)p.alphaTest.value=m.alphaTest}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,0.0001)}function d(p,m){if(m.gradientMap)p.gradientMap.value=m.gradientMap}function h(p,m){if(p.metalness.value=m.metalness,m.metalnessMap)p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=m.roughness,m.roughnessMap)p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform);if(m.envMap)p.envMapIntensity.value=m.envMapIntensity}function _(p,m,S){if(p.ior.value=m.ior,m.diffuseRoughness>0){if(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(m.sheen>0){if(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform);if(m.sheenRoughnessMap)p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform);if(m.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe)p.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)p.dispersion.value=m.dispersion;if(m.retroreflectivity>0)p.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform);if(m.iridescenceThicknessMap)p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(m.transmission>0){if(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap)p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=m.thickness,m.thicknessMap)p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap)p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform);if(m.specularIntensityMap)p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform)}function g(p,m){if(m.matcap)p.matcap.value=m.matcap}function y(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Dx(t,e,n,i){let s={},r={};function a(S,T){let w=T.program;i.uniformBlockBinding(S,w,s[S.id])}function o(S,T){let w=s[S.id];if(w===void 0)g(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",p);let A=T.program;i.updateUBOMapping(S,A);let b=e.render.frame;if(r[S.id]!==b)c(S),r[S.id]=b}function l(S){let T=t.createBuffer(),w=S.__size,A=S.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,w,A),t.bindBuffer(t.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],w=S.uniforms,A=S.__cache;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let b=0,f=w.length;b<f;b++){let x=w[b];if(Array.isArray(x))for(let R=0,C=x.length;R<C;R++)u(x[R],b,R,A);else u(x,b,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function u(S,T,w,A){if(h(S,T,w,A)===!0){let{__offset:b,value:f}=S;if(Array.isArray(f)){let x=0;for(let R=0;R<f.length;R++){let C=f[R],P=y(C,!0);d(C,S.__data,x),x+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,S.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,b,S.__data)}}function d(S,T,w){if(typeof S==="number"||typeof S==="boolean")T[w]=S;else if(S.isMatrix3)T[w]=S.elements[0],T[w+1]=S.elements[1],T[w+2]=S.elements[2],T[w+3]=0,T[w+4]=S.elements[3],T[w+5]=S.elements[4],T[w+6]=S.elements[5],T[w+7]=0,T[w+8]=S.elements[6],T[w+9]=S.elements[7],T[w+10]=S.elements[8],T[w+11]=0;else if(ArrayBuffer.isView(S))T.set(S.subarray(0,T.length-w),w);else S.toArray(T,w)}function h(S,T,w,A){let b=S.value,f=T+"_"+w;if(Array.isArray(b)){if(A[f]===void 0)A[f]=[];let x=A[f],R=!1;for(let C=0;C<b.length;C++)if(_(b[C],x,C)===!0)R=!0;return R}return _(b,A,f)}function _(S,T,w){if(T[w]===void 0){if(typeof S==="number"||typeof S==="boolean")T[w]=S;else if(ArrayBuffer.isView(S))T[w]=S.slice();else T[w]=S.clone();return!0}else{let A=T[w];if(typeof S==="number"||typeof S==="boolean"){if(A!==S)return T[w]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(S){let T=S.uniforms,w=0,A=16;for(let f=0,x=T.length;f<x;f++){let R=Array.isArray(T[f])?T[f]:[T[f]];for(let C=0,P=R.length;C<P;C++){let N=R[C],O=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(T[f])||Array.isArray(N.value),X=w;for(let B=0,j=O.length;B<j;B++){let W=O[B],J=y(W,U),bt=w%A,St=bt%J.boundary,I=bt+St;if(w+=St,I!==0&&A-I<J.storage)w+=A-I;if(B===0)X=w;w+=J.storage}let Q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Q((w-X)/Float32Array.BYTES_PER_ELEMENT),N.__offset=X}}let b=w%A;if(b>0)w+=A-b;return S.__size=w,S.__cache={},this}function y(S,T){let w={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")w.boundary=4,w.storage=4;else if(S.isVector2)w.boundary=8,w.storage=8;else if(S.isVector3||S.isColor)w.boundary=16,w.storage=12;else if(S.isVector4)w.boundary=16,w.storage=16;else if(S.isMatrix3)w.boundary=16,w.storage=48;else if(S.isMatrix4)w.boundary=16,w.storage=64;else if(S.isTexture)Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))w.boundary=16,w.storage=S.byteLength;else Pt("WebGLRenderer: Unsupported uniform value type.",S);if(T===!0)w.boundary=16,w.storage=Math.ceil(w.storage/16)*16;return w}function p(S){let T=S.target;T.removeEventListener("dispose",p),t.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let S in s)t.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var Nx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Ux(){if(ii===null)ii=new rs(Nx,16,16,ns,jn),ii.name="DFG_LUT",ii.minFilter=Qe,ii.magFilter=Qe,ii.wrapS=Ea,ii.wrapT=Ea,ii.generateMipmaps=!1,ii.needsUpdate=!0;return ii}class Pr{constructor(t={}){let{canvas:e=Xu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Dn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let g=h,y=new Set([al,rl,sl]),p=new Set([Dn,Li,xr,ts,nl,il]),m=new Uint32Array(4),S=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,A=null,b=[],f=[],x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,P=null,N=null,O=null,U=null;this._outputColorSpace=xi;let X=0,Q=0,B=null,j=-1,W=null,J=new ie,bt=new ie,St=null,I=new Ut(0),V=0,it=e.width,st=e.height,vt=1,ht=null,kt=null,Bt=new ie(0,0,it,st),Gt=new ie(0,0,it,st),le=!1,te=new $i,ye=new za,ve=!1,Fe=!1,Tn=new Zt,be=new z,Oe=new ie,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function An(){return B===null?vt:1}let F=n;function En(M,D){return e.getContext(M,D)}let ae,Pe,mt,de,Dt,zt,ke,E,v,k,nt,tt,ot,ut,Y,K,ct,Ct,L,Z,et,at,gt;try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${$h}`);if(e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),F===null){if(F=En("webgl2",M),F===null)if(En("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(M){throw e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Lt("WebGLRenderer: "+M.message),M}function yt(){if(ae=new qg(F),ae.init(),et=new Rx(F,ae),Pe=new Ug(F,ae,t,et),mt=new Ax(F,ae),Pe.reversedDepthBuffer&&d)mt.buffers.depth.setReversed(!0);N=F.createFramebuffer(),O=F.createFramebuffer(),U=F.createFramebuffer(),de=new Jg(F),Dt=new dx,zt=new Ex(F,ae,mt,Dt,Pe,et,de),ke=new Xg(R),E=new Zp(F),at=new Dg(F,E),v=new Yg(F,E,de,at),k=new Kg(F,v,E,at,de),Ct=new $g(F,Pe,zt),Y=new Fg(Dt),nt=new ux(R,ke,ae,Pe,at,Y),tt=new Lx(R,Dt),ot=new px,ut=new vx(ae),ct=new Lg(R,ke,mt,k,_,o),K=new Tx(R,k,Pe),gt=new Dx(F,de,Pe,mt),L=new Ng(F,ae,de),Z=new Zg(F,ae,de),de.programs=nt.programs,R.capabilities=Pe,R.extensions=ae,R.properties=Dt,R.renderLists=ot,R.shadowMap=K,R.state=mt,R.info=de}if(g!==Dn)x=new Qg(g,e.width,e.height,a,i,s);let wt=new Wd(R,F);this.xr=wt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=ae.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=ae.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(M){if(M===void 0||M===vt)return;vt=M,this.setSize(it,st,!1)},this.getSize=function(M){return M.set(it,st)},this.setSize=function(M,D,q=!0){if(wt.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(it=M,st=D,e.width=Math.floor(M*vt),e.height=Math.floor(D*vt),q===!0)e.style.width=M+"px",e.style.height=D+"px";if(x!==null)x.setSize(e.width,e.height);this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(it*vt,st*vt).floor()},this.setDrawingBufferSize=function(M,D,q){if(it=M,st=D,vt=q,e.width=Math.floor(M*q),e.height=Math.floor(D*q),x!==null)x.setSize(e.width,e.height);this.setViewport(0,0,M,D)},this.setEffects=function(M){if(g===Dn){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(J)},this.getViewport=function(M){return M.copy(Bt)},this.setViewport=function(M,D,q,G){if(M.isVector4)Bt.set(M.x,M.y,M.z,M.w);else Bt.set(M,D,q,G);mt.viewport(J.copy(Bt).multiplyScalar(An()).round())},this.getScissor=function(M){return M.copy(Gt)},this.setScissor=function(M,D,q,G){if(M.isVector4)Gt.set(M.x,M.y,M.z,M.w);else Gt.set(M,D,q,G);mt.scissor(bt.copy(Gt).multiplyScalar(An()).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(M){mt.setScissorTest(le=M)},this.setOpaqueSort=function(M){ht=M},this.setTransparentSort=function(M){kt=M},this.getClearColor=function(M){return M.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,q=!0){let G=0;if(M){let H=!1;if(B!==null){let dt=B.texture.format;H=y.has(dt)}if(H){let dt=B.texture.type,Tt=p.has(dt),ft=ct.getClearColor(),Mt=ct.getClearAlpha(),It=ft.r,Nt=ft.g,jt=ft.b;if(Tt)m[0]=It,m[1]=Nt,m[2]=jt,m[3]=Mt,F.clearBufferuiv(F.COLOR,0,m);else S[0]=It,S[1]=Nt,S[2]=jt,S[3]=Mt,F.clearBufferiv(F.COLOR,0,S)}else G|=F.COLOR_BUFFER_BIT}if(D)G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),P=M},this.dispose=function(){if(e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),x!==null)x.dispose();ct.dispose(),ot.dispose(),ut.dispose(),zt.dispose(),Dt.dispose(),ke.dispose(),k.dispose(),v.dispose(),at.dispose(),gt.dispose(),nt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",sh),wt.removeEventListener("sessionend",rh),Hi.stop()};function lt(M){M.preventDefault(),Xl("WebGLRenderer: Context Lost."),C=!0}function Ht(){Xl("WebGLRenderer: Context Restored."),C=!1;let M=de.autoReset,D=K.enabled,q=K.autoUpdate,G=K.needsUpdate,H=K.type;yt(),de.autoReset=M,K.enabled=D,K.autoUpdate=q,K.needsUpdate=G,K.type=H}function Rt(M){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _t(M){let D=M.target;D.removeEventListener("dispose",_t),Xt(D)}function Xt(M){we(M),Dt.remove(M)}function we(M){let D=Dt.get(M).programs;if(D!==void 0){if(D.forEach(function(q){nt.releaseProgram(q)}),M.isShaderMaterial||M.isNodeMaterial)nt.releaseShaderCache(M)}}this.renderBufferDirect=function(M,D,q,G,H,dt){if(D===null)D=ln;let Tt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ft=qf(M,D,q,G,H);mt.setMaterial(G,Tt);let Mt=q.index,It=1;if(G.wireframe===!0){if(Mt=v.getWireframeAttribute(q),Mt===void 0)return;It=2}let Nt=q.drawRange,jt=q.attributes.position,Et=Nt.start*It,Yt=(Nt.start+Nt.count)*It;if(dt!==null)Et=Math.max(Et,dt.start*It),Yt=Math.min(Yt,(dt.start+dt.count)*It);if(Mt!==null)Et=Math.max(Et,0),Yt=Math.min(Yt,Mt.count);else if(jt!==void 0&&jt!==null)Et=Math.max(Et,0),Yt=Math.min(Yt,jt.count);let Se=Yt-Et;if(Se<0||Se===1/0)return;at.setup(H,G,ft,q,Mt);let fe,ce=L;if(Mt!==null)fe=E.get(Mt),ce=Z,ce.setIndex(fe);if(H.isMesh)if(G.wireframe===!0)mt.setLineWidth(G.wireframeLinewidth*An()),ce.setMode(F.LINES);else ce.setMode(F.TRIANGLES);else if(H.isLine){let Ge=G.linewidth;if(Ge===void 0)Ge=1;if(mt.setLineWidth(Ge*An()),H.isLineSegments)ce.setMode(F.LINES);else if(H.isLineLoop)ce.setMode(F.LINE_LOOP);else ce.setMode(F.LINE_STRIP)}else if(H.isPoints)ce.setMode(F.POINTS);else if(H.isSprite)ce.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(!ae.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ge,_multiDrawCounts:At,_multiDrawCount:Ke}=H,ne=Mt?E.get(Mt).bytesPerElement:1,Wi=Dt.get(G).currentProgram.getUniforms();for(let He=0;He<Ke;He++)Wi.setValue(F,"_gl_DrawID",He),ce.render(Ge[He]/ne,At[He])}else ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)ce.renderInstances(Et,Se,H.count);else if(q.isInstancedBufferGeometry){let Ge=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,At=Math.min(q.instanceCount,Ge);ce.renderInstances(Et,Se,At)}else ce.render(Et,Se)};function mn(M,D,q,G){if(P!==null&&M.isNodeMaterial)P.setObject(G,M);if(ve===!0)Y.setState(M,q,!1);if(M.transparent===!0&&M.side===Jn&&M.forceSinglePass===!1)M.side=Xe,M.needsUpdate=!0,ir(M,D,G),M.side=Bs,M.needsUpdate=!0,ir(M,D,G),M.side=Jn;else ir(M,D,G)}this.compile=function(M,D,q=null){if(q===null)q=M;if(P!==null)P.renderStart(M,D,q);if(A=ut.get(q),A.init(D),f.push(A),q.traverseVisible(function(H){if(H.isLight&&H.layers.test(D.layers)){if(A.pushLight(H),H.castShadow)A.pushShadow(H)}}),M!==q)M.traverseVisible(function(H){if(H.isLight&&H.layers.test(D.layers)){if(A.pushLight(H),H.castShadow)A.pushShadow(H)}});if(A.setupLights(),P!==null)P.updateLights(A.state.lightsArray);if(Fe=this.localClippingEnabled,ve=Y.init(this.clippingPlanes,Fe),ve===!0)Y.setGlobalState(this.clippingPlanes,D);if(P!==null)K.render(A.state.shadowsArray,q,D);let G=new Set;if(M.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let ft=dt[Tt];mn(ft,q,D,H),G.add(ft)}else mn(dt,q,D,H),G.add(dt)}),A=f.pop(),P!==null)P.renderEnd();return G},this.compileAsync=function(M,D,q=null){let G=this.compile(M,D,q);return new Promise((H)=>{function dt(){if(G.forEach(function(Tt){let Mt=Dt.get(Tt).currentProgram;if(Mt===void 0||Mt.isReady())G.delete(Tt)}),G.size===0){H(M);return}setTimeout(dt,10)}if(ae.get("KHR_parallel_shader_compile")!==null)dt();else setTimeout(dt,10)})};let po=null;function Vf(M){if(po)po(M)}function sh(){Hi.stop()}function rh(){Hi.start()}let Hi=new Ad;if(Hi.setAnimationLoop(Vf),typeof self<"u")Hi.setContext(self);this.setAnimationLoop=function(M){po=M,wt.setAnimationLoop(M),M===null?Hi.stop():Hi.start()},wt.addEventListener("sessionstart",sh),wt.addEventListener("sessionend",rh),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(P!==null)P.renderStart(M,D);let q=wt.enabled===!0&&wt.isPresenting===!0,G=x!==null&&(B===null||q)&&x.begin(R,B);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(wt.enabled===!0&&wt.isPresenting===!0&&(x===null||x.isCompositing()===!1)){if(wt.cameraAutoUpdate===!0)wt.updateCamera(D);D=wt.getCamera()}if(M.isScene===!0)M.onBeforeRender(R,M,D,B);if(A=ut.get(M,f.length),A.init(D),A.state.textureUnits=zt.getTextureUnits(),f.push(A),Tn.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)ye.setFromArrayCamera(D);else te.setFromProjectionMatrix(Tn,Vl,D.reversedDepth);if(Fe=this.localClippingEnabled,ve=Y.init(this.clippingPlanes,Fe),w=ot.get(M,b.length),w.init(),b.push(w),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();if(Tt!==null)mo(Tt,D,-1/0,R.sortObjects)}if(mo(M,D,0,R.sortObjects),w.finish(),P!==null)P.updateLights(A.state.lightsArray);if(R.sortObjects===!0)w.sort(ht,kt);if($e=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,$e)ct.addToRenderList(w,M);if(this.info.autoReset===!0)this.info.reset();if(ve===!0)Y.beginShadows();let H=A.state.shadowsArray;if(K.render(H,M,D),ve===!0)Y.endShadows();if((G&&x.hasRenderPass())===!1){let{opaque:Tt,transmissive:ft}=w;if(A.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(ft.length>0)for(let It=0,Nt=Mt.length;It<Nt;It++){let jt=Mt[It];oh(Tt,ft,M,jt)}if($e)ct.render(M);for(let It=0,Nt=Mt.length;It<Nt;It++){let jt=Mt[It];ah(w,M,jt,jt.viewport)}}else{if(ft.length>0)oh(Tt,ft,M,D);if($e)ct.render(M);ah(w,M,D)}}if(B!==null&&Q===0)zt.updateMultisampleRenderTarget(B),zt.updateRenderTargetMipmap(B);if(G)x.end(R);if(M.isScene===!0)M.onAfterRender(R,M,D);if(at.resetDefaultState(),j=-1,W=null,f.pop(),f.length>0){if(A=f[f.length-1],zt.setTextureUnits(A.state.textureUnits),ve===!0)Y.setGlobalState(R.clippingPlanes,A.state.camera)}else A=null;if(b.pop(),b.length>0)w=b[b.length-1];else w=null;if(P!==null)P.renderEnd()};function mo(M,D,q,G){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(D)}else if(M.isLight){if(A.pushLight(M),M.castShadow)A.pushShadow(M)}else if(M.isSprite){let Tt=D.isArrayCamera?ye:te;if(!M.frustumCulled||M.intersectsFrustum(Tt)){if(G)Oe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Tn);let ft=k.update(M),Mt=M.material;if(Mt.visible)w.push(M,ft,Mt,q,Oe.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Tt=D.isArrayCamera?ye:te;if(!M.frustumCulled||M.intersectsFrustum(Tt)){let ft=k.update(M),Mt=M.material;if(G){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();Oe.copy(M.boundingSphere.center)}else{if(ft.boundingSphere===null)ft.computeBoundingSphere();Oe.copy(ft.boundingSphere.center)}Oe.applyMatrix4(M.matrixWorld).applyMatrix4(Tn)}if(Array.isArray(Mt)){let It=ft.groups;for(let Nt=0,jt=It.length;Nt<jt;Nt++){let Et=It[Nt],Yt=Mt[Et.materialIndex];if(Yt&&Yt.visible)w.push(M,ft,Yt,q,Oe.z,Et,D)}}else if(Mt.visible)w.push(M,ft,Mt,q,Oe.z,null,D)}}}let dt=M.children;for(let Tt=0,ft=dt.length;Tt<ft;Tt++)mo(dt[Tt],D,q,G)}function ah(M,D,q,G){let{opaque:H,transmissive:dt,transparent:Tt}=M;if(A.setupLightsView(q),ve===!0)Y.setGlobalState(R.clippingPlanes,q);if(G)mt.viewport(J.copy(G));if(H.length>0)Jr(H,D,q);if(dt.length>0)Jr(dt,D,q);if(Tt.length>0)Jr(Tt,D,q);mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function oh(M,D,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){let Et=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new _n(1,1,{generateMipmaps:!0,type:Et?jn:Dn,minFilter:Gs,samples:Math.max(4,Pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let dt=A.state.transmissionRenderTarget[G.id],Tt=G.viewport||J;dt.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),Mt=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();if(R.setRenderTarget(dt),R.getClearColor(I),V=R.getClearAlpha(),V<1)R.setClearColor(16777215,0.5);if(R.clear(),$e)ct.render(q);let Nt=R.toneMapping;R.toneMapping=$n;let jt=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(A.setupLightsView(G),ve===!0)Y.setGlobalState(R.clippingPlanes,G);if(Jr(M,q,G),zt.updateMultisampleRenderTarget(dt),zt.updateRenderTargetMipmap(dt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Yt=0,Se=D.length;Yt<Se;Yt++){let fe=D[Yt],{object:ce,geometry:Ge,material:At,group:Ke}=fe;if(At.side===Jn&&ce.layers.test(G.layers)){let ne=At.side;At.side=Xe,At.needsUpdate=!0,lh(ce,q,G,Ge,At,Ke),At.side=ne,At.needsUpdate=!0,Et=!0}}if(Et===!0)zt.updateMultisampleRenderTarget(dt),zt.updateRenderTargetMipmap(dt)}if(R.setRenderTarget(ft,Mt,It),R.setClearColor(I,V),jt!==void 0)G.viewport=jt;R.toneMapping=Nt}function Jr(M,D,q){let G=D.isScene===!0?D.overrideMaterial:null;for(let H=0,dt=M.length;H<dt;H++){let Tt=M[H],{object:ft,geometry:Mt,group:It}=Tt,Nt=Tt.material;if(Nt.allowOverride===!0&&G!==null)Nt=G;if(ft.layers.test(q.layers))lh(ft,D,q,Mt,Nt,It)}}function lh(M,D,q,G,H,dt){if(P!==null&&H.isNodeMaterial)P.setObject(M,H);if(M.onBeforeRender(R,D,q,G,H,dt),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),H.onBeforeRender(R,D,q,G,M,dt),H.transparent===!0&&H.side===Jn&&H.forceSinglePass===!1)H.side=Xe,H.needsUpdate=!0,R.renderBufferDirect(q,D,G,H,M,dt),H.side=Bs,H.needsUpdate=!0,R.renderBufferDirect(q,D,G,H,M,dt),H.side=Jn;else R.renderBufferDirect(q,D,G,H,M,dt);M.onAfterRender(R,D,q,G,H,dt)}function ch(M){let D=0;for(let q of M)if(q.texture!==null)D++;return D}function ir(M,D,q){if(D.isScene!==!0)D=ln;let G=Dt.get(M),H=A.state.lights,dt=A.state.shadowsArray,Tt=H.state.version,ft=nt.getParameters(M,H.state,dt,D,q,A.state.lightProbeGridArray),Mt=nt.getProgramCacheKey(ft),It=G.programs;G.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let Nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(G.envMap=ke.get(M.envMap||G.environment,Nt),G.envMapRotation=G.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,It===void 0)M.addEventListener("dispose",_t),It=new Map,G.programs=It,G.programVariants=new Map;let jt=It.get(Mt);if(jt!==void 0){if(G.currentProgram===jt&&G.lightsStateVersion===Tt)return uh(M,ft),jt}else{if(ft.uniforms=nt.getUniforms(M),P!==null&&M.isNodeMaterial)P.build(M,q,ft);M.onBeforeCompile(ft,R),jt=nt.acquireProgram(ft,Mt),It.set(Mt,jt),G.uniforms=ft.uniforms}let Et=G.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)Et.clippingPlanes=Y.uniform;if(uh(M,ft),G.needsLights=Zf(M),G.lightsStateVersion=Tt,G.needsLights)Et.ambientLightColor.value=H.state.ambient,Et.sunLights.value=H.state.sun,Et.sunLightShadows.value=H.state.sunShadow,Et.directionalLights.value=H.state.directional,Et.directionalLightShadows.value=H.state.directionalShadow,Et.spotLights.value=H.state.spot,Et.spotLightShadows.value=H.state.spotShadow,Et.rectAreaLights.value=H.state.rectArea,Et.ltc_1.value=H.state.rectAreaLTC1,Et.ltc_2.value=H.state.rectAreaLTC2,Et.pointLights.value=H.state.point,Et.pointLightShadows.value=H.state.pointShadow,Et.hemisphereLights.value=H.state.hemi,Et.sunShadowMatrix.value=H.state.sunShadowMatrix,Et.sunShadowCascade.value=H.state.sunShadowCascade,Et.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Et.spotLightMatrix.value=H.state.spotLightMatrix,Et.spotLightMap.value=H.state.spotLightMap,Et.pointShadowMatrix.value=H.state.pointShadowMatrix;return G.numLightProbeGrids=ch(A.state.lightProbeGridArray),G.currentProgram=jt,G.uniformsList=null,jt}function Xf(M,D,q,G,H){let dt=Dt.get(M),Tt=dt.currentProgram.id+","+G+","+H,ft=dt.programVariants.get(Tt);if(ft===void 0)ft=ir(M,D,q),dt.programVariants.set(Tt,ft);else dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=G,dt.toneMapping=H;return ft}function hh(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=Ir.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function uh(M,D){let q=Dt.get(M);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function qf(M,D,q,G,H){if(D.isScene!==!0)D=ln;zt.resetTextureUnits();let dt=D.fog,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,ft=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Qt.workingColorSpace,Mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=ke.get(G.envMap||Tt,Mt),Nt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,jt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Et=!!q.morphAttributes.position,Yt=!!q.morphAttributes.normal,Se=!!q.morphAttributes.color,fe=$n;if(G.toneMapped){if(B===null||B.isXRRenderTarget===!0)fe=R.toneMapping}let ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ge=ce!==void 0?ce.length:0,At=Dt.get(G),Ke=A.state.lights;if(ve===!0){if(Fe===!0||M!==W){let me=M===W&&G.id===j;Y.setState(G,M,me)}}let ne=!1,Wi=!1;if(G.version===At.__version){if(At.needsLights&&At.lightsStateVersion!==Ke.state.version)ne=!0;else if(H.isBatchedMesh&&At.batching===!1)ne=!0;else if(!H.isBatchedMesh&&At.batching===!0)ne=!0;else if(H.isBatchedMesh&&At.batchingColor===!0&&H._colorsTexture===null)ne=!0;else if(H.isBatchedMesh&&At.batchingColor===!1&&H._colorsTexture!==null)ne=!0;else if(H.isInstancedMesh&&At.instancing===!1)ne=!0;else if(!H.isInstancedMesh&&At.instancing===!0)ne=!0;else if(H.isSkinnedMesh&&At.skinning===!1)ne=!0;else if(!H.isSkinnedMesh&&At.skinning===!0)ne=!0;else if(H.isInstancedMesh&&At.instancingColor===!0&&H.instanceColor===null)ne=!0;else if(H.isInstancedMesh&&At.instancingColor===!1&&H.instanceColor!==null)ne=!0;else if(H.isInstancedMesh&&At.instancingMorph===!0&&H.morphTexture===null)ne=!0;else if(H.isInstancedMesh&&At.instancingMorph===!1&&H.morphTexture!==null)ne=!0;else if(At.envMap!==It)ne=!0;else if(G.fog===!0&&At.fog!==dt)ne=!0;else if(At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Y.numPlanes||At.numIntersection!==Y.numIntersection))ne=!0;else if(At.vertexAlphas!==Nt)ne=!0;else if(At.vertexTangents!==jt)ne=!0;else if(At.morphTargets!==Et)ne=!0;else if(At.morphNormals!==Yt)ne=!0;else if(At.morphColors!==Se)ne=!0;else if(At.morphTargetsCount!==Ge)ne=!0;else if(At.numLightProbeGrids!==ch(A.state.lightProbeGridArray))ne=!0;else if(At.outputColorSpace!==ft||At.toneMapping!==fe)Wi=!0}else ne=!0,At.__version=G.version;let He=At.currentProgram;if(ne===!0||Wi===!0){if(He=Wi===!0?Xf(G,D,H,ft,fe):ir(G,D,H),P&&G.isNodeMaterial)P.onUpdateProgram(G,He,At)}let $r=!1,Ai=!1,Vi=!1,ee=He.getUniforms(),Le=At.uniforms;if(mt.useProgram(He.program))$r=!0,Ai=!0,Vi=!0;if(G.id!==j)j=G.id,Ai=!0;if($r||W!==M){if(mt.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();ee.setValue(F,"projectionMatrix",M.projectionMatrix),ee.setValue(F,"viewMatrix",M.matrixWorldInverse);let Ae=ee.map.cameraPosition;if(Ae!==void 0)Ae.setValue(F,be.setFromMatrixPosition(M.matrixWorld));if(Pe.logarithmicDepthBuffer)ee.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)ee.setValue(F,"isOrthographic",M.isOrthographicCamera===!0);if(W!==M)W=M,Ai=!0,Vi=!0}if(At.needsLights){if(Ke.state.sunShadowMap.length>0)ee.setValue(F,"sunShadowMap",Ke.state.sunShadowMap,zt);if(Ke.state.directionalShadowMap.length>0)ee.setValue(F,"directionalShadowMap",Ke.state.directionalShadowMap,zt);if(Ke.state.spotShadowMap.length>0)ee.setValue(F,"spotShadowMap",Ke.state.spotShadowMap,zt);if(Ke.state.pointShadowMap.length>0)ee.setValue(F,"pointShadowMap",Ke.state.pointShadowMap,zt)}if(H.isSkinnedMesh){ee.setOptional(F,H,"bindMatrix"),ee.setOptional(F,H,"bindMatrixInverse");let me=H.skeleton;if(me){if(me.boneTexture===null)me.computeBoneTexture();ee.setValue(F,"boneTexture",me.boneTexture,zt)}}if(H.isBatchedMesh){if(ee.setOptional(F,H,"batchingTexture"),ee.setValue(F,"batchingTexture",H._matricesTexture,zt),ee.setOptional(F,H,"batchingIdTexture"),ee.setValue(F,"batchingIdTexture",H._indirectTexture,zt),ee.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null)ee.setValue(F,"batchingColorTexture",H._colorsTexture,zt)}let Rn=q.morphAttributes;if(Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)Ct.update(H,q,He);if(Ai||At.receiveShadow!==H.receiveShadow)At.receiveShadow=H.receiveShadow,ee.setValue(F,"receiveShadow",H.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null)Le.envMapIntensity.value=D.environmentIntensity;if(Le.dfgLUT!==void 0)Le.dfgLUT.value=Ux();if(Ai){if(ee.setValue(F,"toneMappingExposure",R.toneMappingExposure),At.needsLights)Yf(Le,Vi);if(dt&&G.fog===!0)tt.refreshFogUniforms(Le,dt);if(tt.refreshMaterialUniforms(Le,G,vt,st,A.state.transmissionRenderTarget[M.id]),At.needsLights&&At.numLightProbeGrids>0){let me=T,Ae=0;for(let Hn of A.state.lightProbeGridArray){if(Hn.texture===null)continue;me.textures[Ae]=Hn.texture,me.min[Ae]=Hn.boundingBox.min,me.max[Ae]=Hn.boundingBox.max,me.resolution[Ae]=Hn.resolution,me.intensity[Ae]=Hn.intensity,Ae++}for(let Hn in me)me[Hn].length=Ae;Le.probesSH.value=me.textures,Le.probesMin.value=me.min,Le.probesMax.value=me.max,Le.probesResolution.value=me.resolution,Le.probesIntensity.value=me.intensity}Ir.upload(F,hh(At),Le,zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Ir.upload(F,hh(At),Le,zt),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)ee.setValue(F,"center",H.center);if(ee.setValue(F,"modelViewMatrix",H.modelViewMatrix),ee.setValue(F,"normalMatrix",H.normalMatrix),ee.setValue(F,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let me=G.uniformsGroups;for(let Ae=0,Hn=me.length;Ae<Hn;Ae++){let fh=me[Ae];gt.update(fh,He),gt.bind(fh,He)}}return He}function Yf(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Zf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(M,D,q){let G=Dt.get(M);if(G.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;Dt.get(M.texture).__webglTexture=D,Dt.get(M.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let q=Dt.get(M);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,q=0){B=M,X=D,Q=q;let G=null,H=!1,dt=!1;if(M){let ft=Dt.get(M);if(ft.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(F.FRAMEBUFFER,ft.__webglFramebuffer),J.copy(M.viewport),bt.copy(M.scissor),St=M.scissorTest,mt.viewport(J),mt.scissor(bt),mt.setScissorTest(St),j=-1;return}else if(ft.__webglFramebuffer===void 0)zt.setupRenderTarget(M);else if(ft.__hasExternalTextures)zt.rebindTextures(M,Dt.get(M.texture).__webglTexture,Dt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Nt=M.depthTexture;if(ft.__boundDepthTexture!==Nt){if(Nt!==null&&Dt.has(Nt)&&(M.width!==Nt.image.width||M.height!==Nt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(M)}}let Mt=M.texture;if(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)dt=!0;let It=Dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(It[D]))G=It[D][q];else G=It[D];H=!0}else if(M.samples>0&&zt.useMultisampledRTT(M)===!1)G=Dt.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(It))G=It[q];else G=It;J.copy(M.viewport),bt.copy(M.scissor),St=M.scissorTest}else J.copy(Bt).multiplyScalar(vt).round(),bt.copy(Gt).multiplyScalar(vt).round(),St=le;if(q!==0)G=N;if(mt.bindFramebuffer(F.FRAMEBUFFER,G))mt.drawBuffers(M,G);if(mt.viewport(J),mt.scissor(bt),mt.setScissorTest(St),H){let ft=Dt.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,ft.__webglTexture,q)}else if(dt){let ft=D;for(let Mt=0;Mt<M.textures.length;Mt++){let It=Dt.get(M.textures[Mt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Mt,It.__webglTexture,q,ft)}}else if(M!==null&&q!==0){let ft=Dt.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ft.__webglTexture,q)}j=-1};function dh(M){let D=Dt.get(M);if(D.__readFormat!==M.format||D.__readType!==M.type)D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=Pe.textureFormatReadable(M.format),D.__typeReadable=Pe.textureTypeReadable(M.type);return D}if(this.readRenderTargetPixels=function(M,D,q,G,H,dt,Tt,ft=0){if(!(M&&M.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0)Mt=Mt[Tt];if(Array.isArray(Mt))Mt=Mt[0];if(Mt){let It=mt.getBoundFramebuffer(F.READ_FRAMEBUFFER);mt.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);try{let Nt=M.textures[ft],jt=Nt.format,Et=Nt.type;if(M.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Yt=dh(Nt);if(Yt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=M.width-G&&(q>=0&&q<=M.height-H))F.readPixels(D,q,G,H,et.convert(jt),et.convert(Et),dt)}finally{mt.bindFramebuffer(F.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(M,D,q,G,H,dt,Tt,ft=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0)Mt=Mt[Tt];if(Array.isArray(Mt))Mt=Mt[0];if(Mt)if(D>=0&&D<=M.width-G&&(q>=0&&q<=M.height-H)){let It=mt.getBoundFramebuffer(F.READ_FRAMEBUFFER);mt.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);let Nt=M.textures[ft],jt=Nt.format,Et=Nt.type;if(M.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+ft);let Yt=dh(Nt);if(Yt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.bufferData(F.PIXEL_PACK_BUFFER,dt.byteLength,F.STREAM_READ),F.readPixels(D,q,G,H,et.convert(jt),et.convert(Et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(F.READ_FRAMEBUFFER,It);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Yu(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,dt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Se),F.deleteSync(fe),dt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,q=0){let G=Math.pow(2,-q),H=Math.floor(M.image.width*G),dt=Math.floor(M.image.height*G),Tt=D!==null?D.x:0,ft=D!==null?D.y:0;zt.setTexture2D(M,0),mt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Tt,ft,H,dt),mt.unbindTexture()},this.copyTextureToTexture=function(M,D,q=null,G=null,H=0,dt=0){let Tt,ft,Mt,It,Nt,jt,Et,Yt,Se,fe=M.isCompressedTexture?M.mipmaps[dt]:M.image;if(q!==null)Tt=q.max.x-q.min.x,ft=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,It=q.min.x,Nt=q.min.y,jt=q.isBox3?q.min.z:0;else{let ee=Math.pow(2,-H);if(Tt=Math.floor(M.width*ee),ft=Math.floor(M.height*ee),M.isDataArrayTexture)Mt=fe.depth;else if(M.isData3DTexture)Mt=Math.floor(fe.depth*ee);else Mt=1;It=0,Nt=0,jt=0}if(G!==null)Et=G.x,Yt=G.y,Se=G.z;else Et=0,Yt=0,Se=0;let ce=et.convert(D.format),Ge=et.convert(D.type),At;if(D.isData3DTexture)zt.setTexture3D(D,0),At=F.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)zt.setTexture2DArray(D,0),At=F.TEXTURE_2D_ARRAY;else zt.setTexture2D(D,0),At=F.TEXTURE_2D;mt.activeTexture(F.TEXTURE0),mt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),mt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),mt.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let Ke=mt.getParameter(F.UNPACK_ROW_LENGTH),ne=mt.getParameter(F.UNPACK_IMAGE_HEIGHT),Wi=mt.getParameter(F.UNPACK_SKIP_PIXELS),He=mt.getParameter(F.UNPACK_SKIP_ROWS),$r=mt.getParameter(F.UNPACK_SKIP_IMAGES);mt.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),mt.pixelStorei(F.UNPACK_SKIP_ROWS,Nt),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,jt);let Ai=M.isDataArrayTexture||M.isData3DTexture,Vi=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let ee=Dt.get(M),Le=Dt.get(D),Rn=Dt.get(ee.__renderTarget),me=Dt.get(Le.__renderTarget);mt.bindFramebuffer(F.READ_FRAMEBUFFER,Rn.__webglFramebuffer),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ae=0;Ae<Mt;Ae++){if(Ai)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(M).__webglTexture,H,jt+Ae),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(D).__webglTexture,dt,Se+Ae);F.blitFramebuffer(It,Nt,It+Tt,Nt+ft,Et,Yt,Et+Tt,Yt+ft,F.DEPTH_BUFFER_BIT,F.NEAREST)}mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||M.isRenderTargetTexture||Dt.has(M)){let ee=Dt.get(M),Le=Dt.get(D);mt.bindFramebuffer(F.READ_FRAMEBUFFER,O),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let Rn=0;Rn<Mt;Rn++){if(Ai)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ee.__webglTexture,H,jt+Rn);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ee.__webglTexture,H);if(Vi)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Le.__webglTexture,dt,Se+Rn);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Le.__webglTexture,dt);if(H!==0)F.blitFramebuffer(It,Nt,It+Tt,Nt+ft,Et,Yt,Et+Tt,Yt+ft,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Vi)F.copyTexSubImage3D(At,dt,Et,Yt,Se+Rn,It,Nt,Tt,ft);else F.copyTexSubImage2D(At,dt,Et,Yt,It,Nt,Tt,ft)}mt.bindFramebuffer(F.READ_FRAMEBUFFER,null),mt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Vi)if(M.isDataTexture||M.isData3DTexture)F.texSubImage3D(At,dt,Et,Yt,Se,Tt,ft,Mt,ce,Ge,fe.data);else if(D.isCompressedArrayTexture)F.compressedTexSubImage3D(At,dt,Et,Yt,Se,fe.width,fe.height,Mt,ce,fe.data);else F.texSubImage3D(At,dt,Et,Yt,Se,Tt,ft,Mt,ce,Ge,fe);else if(M.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,dt,Et,Yt,Tt,ft,ce,Ge,fe.data);else if(M.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,dt,Et,Yt,fe.width,fe.height,ce,fe.data);else F.texSubImage2D(F.TEXTURE_2D,dt,Et,Yt,Tt,ft,ce,Ge,fe);if(mt.pixelStorei(F.UNPACK_ROW_LENGTH,Ke),mt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),mt.pixelStorei(F.UNPACK_SKIP_PIXELS,Wi),mt.pixelStorei(F.UNPACK_SKIP_ROWS,He),mt.pixelStorei(F.UNPACK_SKIP_IMAGES,$r),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)F.generateMipmap(At);mt.unbindTexture()},this.initRenderTarget=function(M){if(Dt.get(M).__webglFramebuffer===void 0)zt.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)zt.setTextureCube(M,0);else if(M.isData3DTexture)zt.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)zt.setTexture2DArray(M,0);else zt.setTexture2D(M,0);mt.unbindTexture()},this.resetState=function(){X=0,Q=0,B=null,mt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}function Xd(t,e,n){let i=[],s=[],r=[],a=[],o=[],l=[],c=[];for(let[h,{leg:_,calf:g}]of e.entries()){let y=new Ws,p=new Ws;y.position.copy(_.position),p.position.copy(g.position),t.add(y),y.add(p),c.push(y,p);let m=[0.126,0.133,0.13,0.123,0.122,0.112,0.108,0.096,0.092,0.101,0.099,0.094,0.087,0.085,0.081];for(let S=0;S<m.length;S++)for(let T=0;T<=16;T++){let w=T*Math.PI/8,A=S*0.053,b=m[S]+0.004*Math.cos(S*2+T*0.78),f=i.length/3;i.push(y.position.x+b*Math.cos(w),y.position.y-A,b*1.12*Math.sin(w)),s.push(Math.cos(w),0.03,Math.sin(w)),r.push(T/16,A*1.5);let x=Zl.clamp((A-0.29)/0.24,0,1);if(a.push(h*2,h*2+1,0,0),o.push(1-x,x,0,0),T&&S)l.push(f-18,f-17,f,f-18,f,f-1)}}let u=new Ne;for(let[h,_,g]of[["position",i,3],["normal",s,3],["uv",r,2],["skinWeight",o,4]])u.setAttribute(h,new pe(_,g));u.setAttribute("skinIndex",new Hs(a,4)),u.setIndex(l);let d=new Ba(u,n);return d.frustumCulled=!1,t.add(d),t.updateMatrixWorld(!0),d.bind(new wr(c)),()=>e.forEach(({leg:h,calf:_},g)=>{c[g*2].position.copy(h.position),c[g*2].quaternion.copy(h.quaternion),c[g*2+1].quaternion.copy(_.quaternion)})}var Lr=new z;function yn(t,e,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Lr.copy(e),Lr[i]=0,Lr.normalize();let c=0.5*a/(a+o),u=1-Lr.angleTo(t)/l;if(Math.sign(Lr[n])===1)return u*c;else return o/(a+o)+c+c*(1-u)}class io extends tn{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new z,l=new z,c=new z(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,_=u.length/6,g=new z,y=0.5/r;for(let p=0,m=0;p<u.length;p+=3,m+=2)switch(o.fromArray(u,p),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),u[p+0]=c.x*Math.sign(o.x)+l.x*s,u[p+1]=c.y*Math.sign(o.y)+l.y*s,u[p+2]=c.z*Math.sign(o.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/_)){case 0:g.set(1,0,0),h[m+0]=yn(g,l,"z","y",s,n),h[m+1]=1-yn(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),h[m+0]=1-yn(g,l,"z","y",s,n),h[m+1]=1-yn(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),h[m+0]=1-yn(g,l,"x","z",s,t),h[m+1]=yn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),h[m+0]=1-yn(g,l,"x","z",s,t),h[m+1]=1-yn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),h[m+0]=1-yn(g,l,"x","y",s,t),h[m+1]=1-yn(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),h[m+0]=yn(g,l,"x","y",s,t),h[m+1]=1-yn(g,l,"y","x",s,e);break}}static fromJSON(t){return new io(t.width,t.height,t.depth,t.segments,t.radius)}}var Js={x:0,z:-26},Nr={x:0,z:30},qd=[],nn=[];function en(t,e,n,i,s,r,a){t.push({x:e,z:n,w:i,d:s,h:r,kind:a})}for(let t of[-1,1]){let e=(n,i,s,r,a,o)=>en(qd,t*n,t*i,s,r,a,o);e(0,64,52,0.6,0.84,"parapet"),e(0,91,52,0.6,2.6,"wall");for(let n of[-25.8,25.8])e(n,77.5,0.5,27,1.2,"parapet");e(-12,72,6,5,3.8,"shed"),e(16,82,6,6,4.1,"shed"),e(6,69,3.4,2,1.96,"vent"),e(-3,76,4,2,1.08,"crate"),e(-19,82,4,3,2,"vent"),e(12,65,3,0.8,1.8,"crate"),e(-21,66,3,1,1.75,"crate"),e(2,87,4,1.5,1.95,"vent"),e(22,72,3,3,1.05,"crate");for(let n=-24;n<=24;n+=8)en(nn,t*8,n,1.6,1.6,12,"column");for(let n of[-17,22])en(nn,t*13,n,3,1.4,1.85,"box");for(let n of[-13,6,17])en(nn,t*4.8,n,5.5,1.4,1.18,"counter");en(nn,t*10,-28,11,2,4.5,"wall"),en(nn,t*16,0,0.5,68,12,"marble"),en(nn,t*11,33,10,1,12,"marble")}en(nn,0,-31,32,1,12,"marble");en(nn,0,33,12,1,12,"glass");en(nn,0,-29,8,2,6,"vault");en(nn,0,0,3.3,2.2,2.5,"monument");var sn={duel:{name:"Northline",boxes:qd},heist:{name:"Meridian Bank",boxes:nn}};function so(t,e){if(t==="heist")return[-15.3,15.3,-29.8,32];return e===0?[-25,25,64.75,90.2]:[-25,25,-90.2,-64.75]}function $s(t,e,n,i=0.36){return t.some((s)=>Math.abs(s.x-e)<s.w/2+i&&Math.abs(s.z-n)<s.d/2+i)}function Dr(t,e,n,i=0){let s=0,r=1;for(let[a,o]of[["x","w"],["y","h"],["z","d"]]){let l=a==="y"&&n.z>=-35&&(n.z<=-24||n.kind==="marble")?2.4:0,c=a==="y"?n.y??(n.h-l)/2:n[a],u=(n[o]+l)*0.5+i,d=c-t[a];if(Math.abs(e[a])<0.000000001){if(Math.abs(d)>u)return 1/0;continue}let h=(d-u)/e[a],_=(d+u)/e[a];if(s=Math.max(s,Math.min(h,_)),r=Math.min(r,Math.max(h,_)),s>r)return 1/0}return s}function Un(t,e,n,i=0,s){let r=1/0;for(let a of sn[t].boxes)r=Math.min(r,Dr(e,n,a,i));if(t==="heist"&&!i){for(let a of vc(s))r=Math.min(r,Dr(e,n,a));if(Math.min(e.z,e.z+n.z)<-18||Math.max(Math.abs(e.x),Math.abs(e.x+n.x))>10.45)r=Math.min(r,Fx(e,n))}return r}function Ie(t,e){if(e<-19&&e>-40)return Math.max(-2.4,(e+19)*0.4);if(Math.abs(t)>10.5&&Math.abs(e)<14)return Math.min(2.8,(14-Math.abs(e))*0.4);return 0}var Yd=[Nr,{x:-12,z:30},{x:12,z:30}],Zs=[];for(let t of[-1,1]){for(let e=-14;e<14;e++)en(nn,t*10.5,e+0.5,0.28,1,0.86+Ie(11,e+0.5),"rail");for(let e of[-13,6,17])for(let n of[-1.72,1.72])Zs.push({x:4.8*t+n,y:1.44,z:e,w:0.59,h:0.32,d:0.059,kind:"screen"});for(let e of[-8,8])Zs.push({x:t*5,y:1.4,z:e+(t<0?1:0),w:2.25,h:2.8,d:0.035,kind:"pane"})}en(nn,13,0,2.15,1.3,4.1,"desk");for(let t of[-1,1])en(nn,14.75,t*3,2.5,0.23,5.4,"office");var wi=[-1,1].map((t)=>({x:t*4.85,z:-19,w:4,d:0.22,h:3.4,kind:"door"}));function vc(t){return t?.mode==="heist"?wi.filter((e,n)=>!t.open?.[n]):[]}function Fx(t,e){let n=Math.max(1,Math.ceil(Math.hypot(e.x,e.z)/0.5)),i=(s)=>t.y+s*e.y<Ie(t.x+s*e.x,t.z+s*e.z);for(let s=1;s<=n;s++)if(i(s/n)){let r=(s-1)/n,a=s/n;for(let o=0;o<9;o++){let l=(r+a)/2;if(i(l))a=l;else r=l}return a}return 1/0}var Ox=new io(1,1,1,1,0.12);function Bx(){let t=new Uint8Array(16384);for(let n=0;n<4096;n++){let i=211+Math.round(14*Math.sin((n%64+Math.floor(n/64))*1.57)+16*Math.cos(n*2.15));t.set([i,i,i,255],4*n)}let e=new rs(t,64,64);return e.needsUpdate=!0,e.magFilter=Qe,e.generateMipmaps=!0,e.minFilter=tl,e}var Zd=Bx(),Jd=new tn,ri=new Si(1,16,12),zx=new os(1,1,1,24),Mc=new Map;function qt(t,e,n,i,s,r,a,o,l=Jd){let c=Mc.get(e);if(!c){if(c=new bi({color:e,roughness:0.72,metalness:0.16}),[5462348,3751217,4870470,5001284,2632744,2369834].includes(e))c.map=Zd,c.bumpMap=Zd,c.bumpScale=0.013,c.metalness=0;if([3357761,4015433,5726046].includes(e))c.metalness=0.48,c.roughness=0.32;Mc.set(e,c)}let u=new ge(l===Jd&&Math.min(r,a,o)>0.048?Ox:l,c);return u.position.set(n,i,s),u.scale.set(r,a,o),t.add(u),u}function Mn(t,e,n,i,s,r,a,o=!0){let l=qt(t,e,n,i,s,r,a,r,zx);if(o)l.rotation.x=Math.PI/2;return l}function kx(t=!0){let e=new xe,n=5396299,i=1646114,s=3357761,r=5726046,a=(...d)=>qt(e,...d),o=(...d)=>Mn(e,...d);a(5396299,0,0,-0.45,0.088,0.12,0.84),a(1646114,0,0.062,-0.42,0.073,0.028,0.7),a(5396299,0,-0.02,-0.03,0.106,0.17,0.29),e.userData.mag=a(1646114,0,-0.11,-0.35,0.074,0.16,0.12),o(3357761,0,0.02,-1.02,0.025,0.5),o(1646114,0,0.02,-1.31,0.045,0.28);for(let d=0;d<8;d++)o(3357761,0,0.02,-1.245-d*0.018,0.046,0.005);for(let d=0;d<22;d++)a(3357761,0,0.082,-0.15-d*0.028,0.086,0.012,0.015);for(let d of[-1,1]){for(let h=0;h<9;h++)a(1646114,0.044*d,0.008,-0.51-h*0.04,0.004,0.032,0.027);for(let h of[-0.18,-0.39])a(1646114,d*0.022,0.118,h,0.026,0.088,0.05),a(5726046,d*0.035,0.109,h,0.015,0.015,0.015)}let l=0.16;o(1646114,0,l,-0.32,0.052,0.5),o(3357761,0,l,-0.53,0.081,0.17);for(let d of[-0.61,-0.5,-0.4,-0.19,-0.12,-0.1,-0.065])o(1646114,0,l,d,d<-0.49?0.084:0.069,0.019);o(1646114,0,l,-0.098,0.08,0.12),o(5726046,0,l,-0.04,0.078,0.008),o(1646114,0,l,-0.036,0.071,0.009);let c=o(1587011,0,l,-0.03,0.063,0.005);c.material=new dn({vertexShader:`varying vec3 v;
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
      }`});for(let d=0;d<44;d++){let h=d*2*Math.PI/44;a(3357761,0.08*Math.sin(h),l+0.08*Math.cos(h),-0.12,0.006,0.006,0.048)}o(3357761,0,0.222,-0.28,0.046,0.095,!1),o(1646114,0,0.258,-0.28,0.053,0.039,!1),o(1646114,0.056,l,-0.28,0.043,0.08).rotation.z=Math.PI/2;for(let d=0;d<25;d++){let h=d*2*Math.PI/25;a(d%5===0?16116683:5726046,0.053*Math.sin(h),0.254,-0.28+0.053*Math.cos(h),0.003,d%5===0?0.018:0.009,0.003)}let u=new xe;if(e.add(u),qt(u,3357761,0.078,0.054,-0.2,0.12,0.018,0.018),qt(u,1646114,0.132,0.054,-0.2,0.033,0.03,0.03,ri),e.userData.bolt=u,t){let d=e.children.length;a(5001284,-0.19,-0.23,-0.39,0.129,0.142,0.5).rotation.set(0.69,-0.67,0.2),a(1646114,-0.075,-0.117,-0.528,0.13,0.13,0.14,ri);for(let _=0;_<4;_++)a(2567981,0.048,-0.038,-0.51-_*0.033,0.026,0.069,0.017,ri);$d(e,d),a(1646114,0.09,-0.117,-0.12,0.092,0.115,0.16,ri);for(let _=0;_<3;_++)a(3423286,0.134,-0.115,-0.15+_*0.043,0.05,0.055,0.021,ri)}return e}function Ur(t,e=!0){if(t===2)return kx(e);let n=new xe,i=t===1,s=t===3,r=1580064,a=4015433,o=2633004,l=6777703,c=2632744,u=(...p)=>qt(n,...p),d=(...p)=>Mn(n,...p),h=s?6501406:4868411,_=(p,m,S,T,w,A,b,f)=>{let x=u(4870470,p,m,S,T,w,A);return x.rotation.set(b,f,0),x},g=new xe;n.add(g),n.userData.mag=g;let y=(...p)=>qt(g,...p);if(i){y(r,0,-0.137,-0.024,0.054,0.141,0.061).rotation.x=-0.25,y(a,0,-0.202,-0.015,0.069,0.017,0.085);let p=new xe;n.add(p),n.userData.slide=p;let m=(...S)=>qt(p,...S);m(a,0,0.02,-0.14,0.062,0.059,0.28),m(r,0,0.051,-0.135,0.056,0.012,0.265),m(o,0,0.018,0.002,0.054,0.046,0.013),m(r,0,0.048,-0.18,0.038,0.021,0.046);for(let S of[-1,1]){for(let T=0;T<8;T++)m(r,S*0.031,0.018,-0.02-T*0.006,0.003,0.043,0.0025).rotation.x=0.17;m(r,S*0.019,0.064,-0.026,0.02,0.022,0.024),m(13041651,S*0.016,0.066,-0.013,0.006,0.006,0.002)}m(r,0,0.064,-0.256,0.01,0.02,0.014),m(16742957,0,0.069,-0.247,0.005,0.009,0.004),u(o,0,-0.027,-0.126,0.061,0.04,0.23),u(r,0,-0.112,-0.038,0.065,0.168,0.081).rotation.x=-0.25,u(a,0,-0.083,-0.098,0.024,0.016,0.082),u(o,0,-0.067,-0.136,0.023,0.044,0.012),d(r,0,0.019,-0.273,0.019,0.041)}else{let p=s?-0.62:-0.83;if(u(a,0,-0.006,-0.173,0.086,0.101,0.35),u(r,0,0.045,-0.167,0.09,0.031,0.34),u(o,0,-0.098,-0.08,0.069,0.16,0.087).rotation.x=-0.32,u(h,0,0.012,-0.42,0.087,0.095,s?0.22:0.38),d(r,0,0.013,p+0.125,0.024,0.33),d(a,0,0.013,p-0.027,0.034,0.09),s){d(a,0,0.065,-0.402,0.026,0.3);for(let m of[-0.33,-0.46,-0.516])u(r,0,0.024,m,0.091,0.126,0.02);for(let m=0;m<9;m++){let S=m/9;y(o,0,-0.07-0.171*S,-0.237-0.093*S*S,0.066,0.041,0.113).rotation.x=0.75*S}for(let m=0;m<8;m++)u(9062948,0,-0.021,-0.34-m*0.02,0.089,0.032,0.017);u(r,0,0.059,-0.57,0.018,0.134,0.022)}else{for(let m=0;m<8;m++)u(r,0,0.026,-0.353-m*0.03,0.091,0.014,0.02),u(l,0,-0.002,-0.353-m*0.03,0.091,0.009,0.017);y(r,0,-0.138,-0.257,0.071,0.23,0.127).rotation.x=0.17;for(let m=0;m<7;m++)y(a,0,-0.085-m*0.024,-0.247-m*0.004,0.074,0.006,0.121)}for(let m=0;m<25;m++)u(a,0,0.065,-0.015-m*0.018,0.086,0.01,0.011);for(let m of[-1,1]){for(let S=0;S<4;S++)u(l,m*0.044,-0.01,-0.05-S*0.073,0.006,0.011,0.012);u(r,m*0.026,0.087,-0.127,0.017,0.045,0.065)}if(u(r,0,0.094,-0.129,0.106,0.026,0.075),s){for(let m of[-1,1])u(a,m*0.048,0.145,-0.127,0.012,0.088,0.047);u(a,0,0.187,-0.127,0.095,0.013,0.047)}else{for(let m=0;m<20;m++){let S=m*Math.PI/10;u(m%2?r:o,0.055*Math.cos(S),0.154+0.055*Math.sin(S),-0.132,0.012,0.021,0.099).rotation.z=S}u(r,0.064,0.151,-0.13,0.038,0.044,0.049),d(a,0,0.215,-0.129,0.024,0.02,!1)}}if(e)for(let p of[-1,1]){let m=n.children.length,S=!i&&p<0,T=S?-0.425:-0.052,w=S?-0.057:p*0.044,A=S?-0.068:-0.119;_(p*0.147,-0.265,T+0.177,0.129,0.13,0.46,0.65,p*0.48),u(c,w,A,T,0.079,0.085,0.104,ri);for(let b=0;b<4;b++)u(b%2?3291701:c,S?0.022:w*0.8,A+0.046-b*0.027,T-0.055,0.055,0.021,0.041,ri);if(u(r,w,A-0.046,T+0.063,0.134,0.052,0.071).rotation.x=0.56,p<0)$d(n,m)}return n}function $d(t,e){let n=new xe;for(let i of t.children.slice(e))n.add(i);t.add(n),t.userData.support=n;for(let i=0;i<3;i++)qt(n,3423028,-0.098,-0.109-i*0.012,-0.379,0.09,0.015,0.053,ri)}function Kd(t,e,n){let{mag:i,support:s,bolt:r,slide:a}=t.userData,o=1-e.reload/(e.reloadLength||1),l=Math.min(1,n*2),c=Math.max(0,Math.sin((o-0.18)*Math.PI/0.61))*(o<0.8?1:0);if(i)i.userData.rest??=i.position.clone(),i.position.copy(i.userData.rest),i.position.y-=c*0.29,i.position.x-=c*0.065,i.rotation.z=c*(e.emptyReload?0.5:0.22);if(s)s.position.set(-c*0.05,-c*0.27-0.06*l,l*[0.19,0,0.17,0.17][e.weapon]),s.rotation.z=l*0.18;if(r)r.rotation.z=0.8*Math.max(0,1-Math.abs(e.cool-0.86)*2.3);if(a&&e.ammo===0)a.position.z=0.037}function vn(t,e,n,i,s,r,a,o=r){return qt(t,e,n,i,s,r,a,o,ri)}function Fr(){let t=new xe,e=new xe,n=new xe;t.add(e),e.add(n),n.position.set(0,1.43,0);let i=3751217,s=5462348,r=2369834,a=1448730,o=15226659,l=[];for(let g of[-1,1]){let y=new xe,p=new xe;t.add(y),y.position.set(g*0.125,0.86,0),y.add(p),p.position.y=-0.41,l.push({leg:y,calf:p}),qt(y,i,g*0.084,-0.203,0.005,0.1,0.161,0.17),vn(p,r,0,-0.023,-0.084,0.094,0.104,0.055),vn(p,a,0,-0.359,-0.046,0.11,0.105,0.182),qt(p,a,0,-0.422,-0.051,0.181,0.041,0.281),vn(n,s,g*0.237,-0.083,-0.092,0.091,0.209,0.11).rotation.x=0.48,Mn(n,o,g*0.237,-0.104,-0.096,0.1,0.062,!1).rotation.x=0.48,vn(n,i,g*0.183,-0.09,-0.311,0.075,0.088,0.229).rotation.x=0.54,vn(n,a,g*0.122,0.046,-0.468,0.081,0.076,0.112),vn(e,r,g*0.16,1.363,-0.132,0.051,0.15,0.09)}vn(e,s,0,1.14,0,0.26,0.399,0.21),qt(e,r,0,1.212,0,0.449,0.416,0.403),qt(e,i,0,1.225,0.224,0.4,0.5,0.124);for(let g=-1;g<=1;g++)qt(e,s,g*0.141,1.121,-0.21,0.131,0.218,0.092),qt(e,i,g*0.141,1.19,-0.263,0.134,0.058,0.023);for(let g=0;g<3;g++)qt(e,4409407,0,1.3+g*0.032,-0.205,0.354,0.015,0.019);vn(e,a,0,1.61,-0.047,0.157,0.201,0.164),vn(e,10121814,0,1.648,-0.189,0.114,0.038,0.022),qt(e,1318434,0,1.651,-0.206,0.193,0.035,0.022),vn(e,i,0,1.756,-0.03,0.191,0.142,0.191),qt(e,r,0,1.714,-0.058,0.35,0.045,0.377);for(let g of[-1,1])vn(e,r,0.154*g,1.64,-0.018,0.052,0.085,0.065);qt(e,i,0,1.755,-0.234,0.127,0.065,0.054);let c=[0,1,2,3].map((g)=>{let y=Ur(g,!1);return y.scale.setScalar(0.8),y.position.set(0.058,0.06,-0.258),n.add(y),y}),u=vn(n,16777215,0.066,0.12,-0.8,0.055,0.055,0.055);u.material=new ze({color:16767878});let d=qt(e,12286258,0,1.15,0.36,0.5,0.47,0.21);for(let g of[-1,1]){qt(e,5534331,g*0.057,1.652,-0.214,0.101,0.049,0.025,ri),qt(e,13293258,g*0.057,1.669,-0.235,0.069,0.005,0.006),qt(e,i,g*0.139,1.222,-0.241,0.043,0.37,0.027),qt(e,a,g*0.172,1.674,0.031,0.06,0.155,0.107);for(let y=0;y<4;y++)qt(e,r,g*0.181,1.01+y*0.051,-0.221,0.057,0.025,0.046)}for(let g=-3;g<=3;g++)qt(e,4409407,g*0.021,1.56,-0.198,0.012,0.042,0.031);let h=new ge(new Tr(0.48,22),new ze({color:463382,transparent:!0,opacity:0.33,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=0.06,t.add(h);let _=Xd(t,l,Mc.get(s));return t.traverse((g)=>{if(g.isMesh&&g!==h)g.castShadow=!0}),t.userData={upper:e,legs:l,flame:u,bag:d,rig:n,guns:c,shadow:h,skin:_},t}function Ks(t,e,n,i,s=0){let{upper:r,legs:a,flame:o,bag:l,rig:c,guns:u}=t.userData,d=t.userData,h=Math.max(0,n-(d.time??n));d.time=n;let _=h>0.3||!h?1:1-Math.exp(-h*14);d.stride=(d.stride||0)+(Math.min(1,e.speed/3)-(d.stride||0))*_,d.crouch=(d.crouch||0)+(Number(e.low)-(d.crouch||0))*_,d.shadow.visible=s<0.1;let g=d.stride,y=e.walk,p=d.crouch,m=Math.min(1,Math.max(0,1-(n-e.hitAt)/0.24));t.position.set(e.x,Ie(e.x,e.z)+0.22*s,e.z),t.rotation.set(-0.18*s,-e.yaw,s*1.46,"YXZ"),r.position.y=-0.59*p+Math.cos(y*2)*0.021*g+Math.sin(n*3)*0.006,r.rotation.set(-0.038*g+0.112*m,0.062*Math.sin(y)*g,-e.lean*0.048+0.22*m+0.24*s),a.forEach(({leg:S,calf:T},w)=>{let A=y+w*Math.PI,b=0.09+Math.max(0,Math.cos(A))*0.86*g+p*1.71+0.45*s;S.position.y=0.855-p*0.39,S.rotation.z=(w?1:-1)*(0.08+p*0.28+s*0.27)+Math.cos(A)*e.lean*0.32,S.rotation.x=b*0.5+Math.sin(A)*g*(p?0.29:0.53),T.rotation.x=-b;let f=0.05*Math.max(0,Math.cos(A))*g;S.position.y=0.84-0.32*p+f-0.07*Math.abs(Math.sin(A))*g,T.rotation.z=s*(w?-0.47:0.28)}),d.skin(),l.visible=i,c.position.y=1.43-(e.using?0.24:0)-Math.min(0.2,s*0.3),c.rotation.x=e.pitch+e.kick*2-(e.reload?0.64:e.draw?0.53:e.scope?0.005:0.19)-g*0.085-0.53*s,c.rotation.z=(e.reload?0.65:0)+Math.cos(y)*g*0.074,u.forEach((S,T)=>S.visible=T===e.weapon),o.visible=e.hp>0&&e.kick>0.017,o.position.z=[-0.99,-0.515,-1.43,-0.795][e.weapon],o.scale.setScalar(0.088)}var re=[{name:"AR-15",tag:"Semi-auto",detail:"Precise follow-up shots",capacity:30,reserve:90,reload:1.97,interval:0.15,draw:0.34,velocity:850,damage:[100,39,27],recoil:0.023,spread:0.002,hip:0.037,fov:36,scale:0.52,ads:0.16,rate:1.23},{name:"Pistol",tag:"Sidearm",detail:"Quick draw and reload",capacity:15,reserve:45,reload:1.29,interval:0.173,draw:0.18,velocity:360,damage:[100,34,22],recoil:0.041,spread:0.0048,hip:0.031,fov:48,scale:0.7,ads:0.11,rate:1.55},{name:"M-24",tag:"Sniper",detail:"8× scope · Bolt action",capacity:5,reserve:20,reload:2.65,interval:1.55,draw:0.48,velocity:785,damage:[100,100,65],recoil:0.045,spread:0.00016,hip:0.021,fov:9.6,scale:0.145,ads:0.24,rate:1},{name:"Draco",tag:"Auto",detail:"Hold fire for a burst",capacity:30,reserve:60,reload:2.3,interval:0.1,draw:0.31,velocity:630,damage:[90,32,23],recoil:0.029,spread:0.009,hip:0.054,fov:44,scale:0.64,ads:0.15,rate:1.12,auto:!0}],Ye=2,Sn=(t)=>Number.isInteger(t)&&t>=0&&t<re.length;function jd(t){let e=Sn(t)?t:2;return{weapon:e,ammo:re[e].capacity,spare:re[e].reserve,inventory:re.map((n)=>[n.capacity,n.reserve]),draw:0,hitAt:-10,walk:0,lean:0}}function Sc(t,e){if(!Sn(e)||t.weapon===e)return;t.inventory[t.weapon]=[t.ammo,t.spare],t.weapon=e,[t.ammo,t.spare]=t.inventory[e],t.reload=t.scope=t.cool=t.kick=0,t.draw=re[e].draw}function Qd(t,e){return{scope:!!(t.Mouse2||t.Space&&!e||t.aimLatch),held:!!(t.Mouse0||t.KeyF)}}function tf(t,e,n){if(e==="Space"&&n&&!t.Space)t.aimLatch=!t.aimLatch;t[e]=!0}class bc{constructor(t){this.renderer=new Pr({canvas:t,alpha:!0,antialias:!0}),this.camera=new Ee(31,1,0.01,20),this.scene=new Di;let e=new ni(16768946,3.5);e.position.set(-1,3,2);let n=new ni(11265791,5);n.position.set(1,1,-2),this.models=re.map((i,s)=>Ur(s,!1)),this.person=Fr(),this.scene.add(e,n,new Ui(13297407,5392969,1.7),...this.models,this.person)}draw(t,e,n){if(t-(this.last??-40)<40)return;this.last=t;let i=t/1000,s=this.renderer.domElement,r=s.clientWidth,a=s.clientHeight;if(!a||!r)return;if(r!==this.w||a!==this.h)this.w=r,this.h=a,this.renderer.setSize(r,a,!1),this.camera.aspect=r/a,this.camera.updateProjectionMatrix();this.person.visible=n;for(let[o,l]of this.models.entries())l.visible=o===e&&!n;if(n)this.camera.position.set(0,1.27,3.9),this.camera.lookAt(0,1,0),Ks(this.person,{x:0,z:0,walk:0,low:!1,speed:0,hp:100,hitAt:-10,weapon:e,kick:0,yaw:Math.PI-0.4+Math.sin(i*0.54)*0.4,pitch:-0.07,lean:0},i,!1);else{let o=this.models[e],l=[0.46,0.15,0.66,0.33][e],c=1.22+0.48*Math.sin(i*0.62);o.rotation.set(0.08,c,-0.12,"YXZ"),o.position.copy(new z(0,0,l).applyQuaternion(o.quaternion)),this.camera.position.set(0,0.12,[1.75,0.78,2.67,1.62][e]/Math.min(1,this.camera.aspect*0.67)),this.camera.lookAt(0,0,0)}this.renderer.render(this.scene,this.camera)}}var ef={fov:68,quality:1,minimal:!1,ads:[1,1,1,1],skin:0,binds:{},past:[],totals:{shots:0,hits:0,headshots:0,damage:0,longest:0,extractions:0}};function nf(t,e,n,i,s){for(let r of Object.keys(t.totals)){let a=Number.isFinite(i[r])?Math.max(0,i[r]):0;if(r==="longest")t.totals[r]=Math.max(a,t.totals[r]);else t.totals[r]+=a}t.past.unshift({mode:e,score:n,opponent:s}),t.past.length=Math.min(10,t.past.length)}var js={KeyW:"Forward",KeyA:"Left",KeyS:"Back",KeyD:"Right",Space:"Aim",KeyF:"Fire",KeyR:"Reload",KeyC:"Crouch",KeyE:"Interact",KeyQ:"Camera",KeyI:"Inspect",ShiftLeft:"Sprint / steady"};function ro(t,e){if(t==="ShiftRight")t="ShiftLeft";return Object.keys(js).find((n)=>(e[n]||n)===t)||(js[t]?"Unbound":t)}var $t=0.016666666666666666;var Qs=9.81,_e=(t,e,n)=>Math.min(n,Math.max(e,t)),Me=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z),bn=(t)=>Ie(t.x,t.z)+(t.low?1.04:1.64),sf=(t,e)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z});function ai(t={}){let e=(i)=>Number.isFinite(t?.[i])?t[i]:0,n={yaw:e("yaw")%(2*Math.PI),pitch:_e(e("pitch"),-1.47,1.47),x:_e(e("x"),-1,1),z:_e(e("z"),-1,1)};for(let i of["scope","held","fire","run","low","reload","use","focus"])n[i]=!!t?.[i];if(Sn(t?.slot))n.slot=t.slot;return n}function rf(t="duel",e=0,n=[Ye,Ye]){let i={mode:t,loadout:n.map((s)=>t==="heist"&&Sn(s)?s:Ye),stats:[0,1].map(()=>({shots:0,hits:0,headshots:0,extractions:0,damage:0})),robber:e,round:1,scores:[0,0],time:0,phase:"ready",timer:3,events:[]};return af(i),i}function af(t){let e=t.mode==="heist";t.players=[0,1].map((n)=>{let i=(e?t.robber===n:n===0)?1:-1;return{id:n,x:e?0:i*(t.round%2?2:-6),z:e?i===1?25:-17:i*82,yaw:i===1?0:Math.PI,pitch:0,low:!1,scope:0,stamina:100,hp:100,...jd(t.loadout[n]),cool:0,reload:0,speed:0,steady:!1,winded:!1,kick:0}}),Object.assign(t,{broken:[],open:[!1,!1],power:!0,escape:Yd[t.round===1?0:1+Math.floor(Math.random()*2)],alarmAt:0,replay:null,loot:!1,progress:0,bullets:[],timer:3,phase:"ready",reason:"",winner:-1})}function Tc(t,e){let n=(0.00145+0.003*(1-t.stamina/100)+t.speed*0.0016)*(t.low?0.68:1)*(t.steady?0.11:1);return{yaw:t.yaw+(t.drift||0)+Math.sin(1.73*e)*n,pitch:t.pitch+Math.cos(2.82*e)*n*0.64+t.kick}}function ao(t,e,n,i,s,r){t.yaw=e.yaw,t.pitch=e.pitch,t.low=e.low;let a=e.run&&e.z>0&&!t.low&&!e.scope&&!t.winded;if(t.steady=e.focus&&e.scope&&!t.winded&&!t.reload,t.stamina=_e(t.stamina+s*(a?-16:t.steady?-21:10),0,100),!t.stamina)t.winded=!0;if(t.stamina>23)t.winded=!1;t.scope=e.scope&&!t.reload&&!t.draw?t.scope+s:0;let l=(a?6.1:t.low?1.55:e.scope?1.3:3.25)*(i?0.8:1)*s/Math.max(1,Math.hypot(e.x,e.z)),c=Math.cos(e.yaw),u=Math.sin(e.yaw),[d,h,_,g]=so(n,t.id),y=_e(t.x+(e.x*c+e.z*u)*l,d,h),p=_e(t.z+(e.x*u-e.z*c)*l,_,g),m={x:t.x,z:t.z},S=r&&n==="heist"?sn[n].boxes.concat(vc(r)):sn[n].boxes;if(!$s(S,y,t.z))t.x=y;if(!$s(S,t.x,p))t.z=p;t.speed=Me(t,m)/s,t.walk+=Me(t,m)*(t.low?6:4.4),t.lean+=(e.x-t.lean)*Math.min(1,s*10)}function Gx(t,e,n){if(t.mode==="heist")Sc(e,n.slot);let i=re[e.weapon];if(e.drift=(e.drift||0)*Math.exp(-$t*9),e.kick*=Math.exp(-$t*(e.weapon===Ye?7:14)),e.cool=Math.max(0,e.cool-$t),e.draw>0){e.draw=Math.max(0,e.draw-$t);return}if(e.reload>0){if(e.reload=Math.max(0,e.reload-$t),!e.reload){let _=Math.min(e.spare,i.capacity-e.ammo);e.ammo+=_,e.spare-=_}return}if(e.cool>0.000001)return;if(n.reload&&e.ammo<i.capacity&&e.spare){e.emptyReload=!e.ammo,e.reloadLength=e.reload=i.reload*(e.emptyReload?1.14:1),e.scope=0,t.events.push({type:"reload",id:e.id,slot:e.weapon});return}if(!(n.fire||i.auto&&n.held)||!e.ammo)return;let s=Tc(e,t.time),r=e.scope>=i.ads?i.spread:i.hip,a=s.yaw+(Math.random()-0.5)*r,o=s.pitch+(Math.random()-0.5)*r,l=i.velocity*Math.cos(o),c=t.players[1-e.id],u={x:e.x,y:bn(e),z:e.z},d={...u,origin:u,id:e.id,slot:e.weapon,vx:Math.sin(a)*l,vy:Math.sin(o)*i.velocity,vz:-Math.cos(a)*l,life:0,from:{x:c.x,z:c.z,yaw:c.yaw,walk:c.walk,low:c.low}};t.bullets.push(d),t.events.push({type:"fire",id:e.id,slot:e.weapon,...u}),t.stats[e.id].shots++,e.ammo--,e.cool=i.interval;let h=[[0.13,-0.22,0.17],[-0.17,0.12],[0.08],[-0.31,0.18,0.41,-0.19,0.27,0.34,-0.45]][e.weapon];e.drift+=h[(i.capacity-e.ammo-1)%h.length]*i.recoil,e.firedAt=t.time,e.report={x:e.x,z:e.z},e.kick=Math.min(0.1,e.kick+i.recoil)}function wc(t,e,n){if(t.phase="result",t.timer=4,t.reason=n,t.winner=e,e>=0)t.scores[e]++}function Hx(t,e,n,i){let s={x:e.vx*$t,y:e.vy*$t-Qs*$t*$t*0.5,z:e.vz*$t};e.vy-=Qs*$t,e.life+=$t;let r=Un(t.mode,e,s,0,t),a="";if(s.y<0&&(t.mode==="heist"&&e.z>=-18||Math.abs(e.z)>64)&&e.y+s.y<0)r=Math.min(r,-e.y/s.y);let o=t.players[1-e.id],l=n?.lookup(1-e.id,i?.[e.id]||0)||o,c=bn(l);if(o.hp>0)for(let[u,d,h,_]of[["Headshot",c,0.34,0.36],["Chest",c-0.46,0.54,0.56],["Leg",(c+Ie(l.x,l.z)-0.74)/2,0.48,c-Ie(l.x,l.z)-0.74]]){let g=Dr(e,s,{x:l.x,y:d,z:l.z,w:h,h:_,d:h});if(g<r)r=g,a=u}if(t.mode==="heist")Zs.forEach((u,d)=>{if(t.broken.includes(d)||Dr(e,s,u)>=r)return;t.broken.push(d),t.events.push({type:"shatter",...u})});for(let u of["x","y","z"])e[u]+=s[u]*Math.min(r,1);if(!a&&!e.pass&&Me(e,o)<4&&Math.abs(e.y-c)<2.2)e.pass=!0,t.events.push({type:"near",id:e.id,x:e.x,z:e.z});if(r===1/0)return e.life<0.55;if(t.events.push({type:a?"blood":"dust",x:e.x,y:e.y,z:e.z,id:e.id}),a){let u=re[e.slot].damage[a==="Headshot"?0:a==="Chest"?1:2],d=t.stats[e.id];if(d.hits++,d.damage+=Math.min(u,o.hp),o.hitAt=t.time,o.hp=Math.max(0,o.hp-u),!o.hp){if(a==="Headshot")d.headshots++;let h=e.life-$t*(1-r),_=Math.round(Me(e,e.origin));d.longest=Math.max(d.longest||0,_),t.replay={damage:u,id:e.id,slot:e.slot,origin:e.origin,from:e.from,impact:{x:e.x,y:e.y,z:e.z},flight:h,meters:_,zone:a},wc(t,e.id,a+"  /  "+_+" m")}}return!1}function of(t,e,n,i){if(n?.record(t),t.phase==="over")return;if(t.time+=$t,t.timer-=$t,t.phase==="ready"&&t.mode==="heist")for(let s of t.players)Sc(s,e[s.id]?.slot),s.draw=0;if(t.phase!=="live"){if(t.timer<=0)if(t.phase==="ready")t.phase="live",t.timer=t.mode==="duel"?120:150;else if(Math.max(...t.scores)>=3)t.phase="over";else t.round++,t.robber=1-t.robber,af(t);return}for(let s of t.players){let r=e[s.id];if(ao(s,r,t.mode,t.loot&&s.id===t.robber,$t,t),t.mode==="heist"&&r.use&&!s.using){if(wi.forEach((a,o)=>{if(Math.abs(s.x-a.x)<2.45&&Math.abs(s.z-a.z)<2.1&&(!t.open[o]||!t.players.some((l)=>$s([a],l.x,l.z))))t.open[o]=!t.open[o]}),Me(s,{x:13,z:0})<2.55)t.power=!t.power}s.using=r.use,Gx(t,s,r)}if(t.bullets=t.bullets.filter((s)=>t.phase==="live"&&Hx(t,s,n,i)),t.phase!=="live")return;if(t.mode==="heist"){let s=t.players[t.robber],r=t.loot?t.escape:Js;if(Me(s,r)<2.65&&e[s.id].use&&s.speed<0.3){if(t.progress+=$t/(t.loot?1.5:4),t.progress>=1)if(t.loot)t.stats[t.robber].extractions++,wc(t,t.robber,"Cash extracted");else t.progress=0,t.loot=!0,t.alarmAt=t.time,t.events.push({type:"alarm"})}else t.progress=0}if(t.phase==="live"&&t.timer<=0)wc(t,t.mode==="heist"?1-t.robber:-1,t.mode==="heist"?"Bank secured":"Time expired")}class Ac{constructor(){this.reset()}reset(){this.round=0,this.time=-1,this.frames=[],this.previous=null}draw(t,e,n,i,s,r){if(t.phase!=="live")return this.reset(),t;if(t.round!==this.round)this.reset(),this.round=t.round;if(t.time!==this.time){if(this.time=t.time,this.frames.push({t:s,p:t.players[1-e]}),this.frames.length>8)this.frames.shift()}let a={...t.players[e]},o=_e((r||50)*0.001+(s-this.frames.at(-1).t)/1000,0,0.16);while(o>0)ao(a,n,t.mode,t.loot&&t.robber===e,Math.min($t,o),t),o-=$t;if(this.previous&&Me(this.previous,a)<1.3){let g={...this.previous};ao(g,n,t.mode,t.loot&&t.robber===e,Math.max(0.001,i),t);for(let y of["x","z"])a[y]+=(g[y]-a[y])*Math.exp(-i*14)}this.previous=a;let l=s-65;while(this.frames.length>2&&this.frames[1].t<l)this.frames.shift();let[c,u=c]=this.frames,d=_e((l-c.t)/Math.max(1,u.t-c.t),0,1),h={...u.p};for(let g of["x","z","walk","pitch","lean"])h[g]=c.p[g]+(u.p[g]-c.p[g])*d;let _=u.p.yaw-c.p.yaw;return h.yaw=c.p.yaw+Math.atan2(Math.sin(_),Math.cos(_))*d,{...t,players:e?[h,a]:[a,h]}}}class Ec{poses=[];record(t){if(this.round!==t.round)this.round=t.round,this.poses=[];if(this.poses.push(t.players.map(({x:e,z:n,low:i})=>({x:e,z:n,low:i}))),this.poses.length>16)this.poses.shift()}lookup(t,e){return this.poses.at(-1-Math.min(this.poses.length-1,Math.round(_e(e,0,180)/1000/$t)))?.[t]}}var ds=(t)=>String(t??"").replace(/[^a-zA-Z0-9 _-]/g,"").trim().slice(0,16)||"Rookie";function lf(t,e){let n=0,i=0,s=0;return{tick(r){if(r-i>1400)i=r,t({type:"ping",n:++s})},accept(r,a){if(r.type==="ping")return t({type:"pong",n:r.n}),!0;if(r.type!=="pong")return!1;if(r.n===s){let o=Math.max(1,Math.min(2500,a-i));n=Math.round(n?n*0.65+o*0.35:o),e(n)}return!0}}}var cf=new TextEncoder,oo=(t)=>{let e=cf.encode(t);return[e.length>>8,e.length&255,...e]};function hf(t,e,n,i,s,r){let a=e+(n?"/h":"/g"),o=e+(n?"/g":"/h"),l=(u,d=[])=>{let h=d.length,_=[u];do _.push(h&127|(h>127?128:0)),h>>=7;while(h);t.send(Uint8Array.from([..._,...d]))};t.binaryType="arraybuffer",t.onopen=()=>l(16,[...oo("MQTT"),4,2,0,30,...oo("cb3"+i)]);let c=new Uint8Array;return t.onmessage=(u)=>{let d=new Uint8Array(u.data);if(d.length+c.length>131072)return t.close();let h=new Uint8Array(c.length+d.length);h.set(c),h.set(d,c.length),c=h;while(c.length>=2){let _=0,g=1;do{if(g>=c.length)return;if(g>4)return t.close();_+=(c[g]&127)*128**(g-1)}while(c[g++]&128);if(_>65536)return t.close();if(g+_>c.length)return;let y=c[0],p=c.subarray(g,g+_);if(c=c.slice(g+_),y===32){if(p[1]!==0)return t.close();l(130,[0,1,...oo(a),0])}else if(y===144){if(p[2]!==0)return t.close();s()}else if(y===48){let m=p[0]*256+p[1],S=new TextDecoder;if(S.decode(p.subarray(2,2+m))===a)r(S.decode(p.subarray(2+m)))}}},{publish:(u)=>l(48,[...oo(o),...cf.encode(u)]),ping:()=>l(192)}}function uf(t,e,n,i,s,r){return t.onopen=s,t.onmessage=(a)=>r(a.data),{publish:(a)=>t.send(a),ping:()=>{}}}var df=new TextEncoder,Wx=new TextDecoder,Vx="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",ff=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),(t)=>Vx[t%32]).join("");async function Xx(t){let e=(s)=>crypto.subtle.digest("SHA-256",df.encode(s+t)),n="realtime:cb3-"+Array.from(new Uint8Array(await e("topic")),(s)=>s.toString(16).padStart(2,"0")).join(""),i=await crypto.subtle.importKey("raw",await e("match"),"AES-GCM",!1,["encrypt","decrypt"]);return{topic:n,async seal(s){let r=crypto.getRandomValues(new Uint8Array(12)),a=await crypto.subtle.encrypt({name:"AES-GCM",iv:r},i,df.encode(JSON.stringify(s)));return btoa(String.fromCharCode(...r,...new Uint8Array(a)))},async read(s){if(typeof s!=="string"||s.length>64000)throw Error("frame");let r=Uint8Array.from(atob(s),(a)=>a.charCodeAt(0));return JSON.parse(Wx.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:r.slice(0,12)},i,r.slice(12))))}}}function Rc(t,e,n,i,s,r,a,o){let l=e||o||ff(),c=ff(),u=!e,d,h,_,g=!1,y=!1,p,m=0,S=0,T=0,w=!1,A,b,f,x,R=0,C=Promise.resolve(),P=Promise.resolve(),N=new Map,O=new Set,U=0,X=setInterval(()=>{for(let I of N.values())W(I)},840);function Q(){y=!0,clearInterval(X),clearInterval(f),clearInterval(x),clearTimeout(b),clearTimeout(A),h?.close()}function B(I){if(!y)Q(),r(I)}function j(I){if(["name","setup","begin","ready","rematch"].includes(I.type))I={...I,packet:++U},N.set(U,I);W(I)}function W(I){if(!g||y||h.readyState!==1)return;let V=h,it={from:c,to:p,n:++S,m:I};C=C.then(async()=>{let st=await _.seal(it);if(!y&&V===h&&V.readyState===1)d.publish(st)}).catch(()=>V.close())}let J=()=>j({type:"knock"});function bt({from:I,to:V,n:it,m:st}){if(y||I===c||V&&V!==c||p&&I!==p||it<=T||!st)return;if(!p){if(st.type!==(u?"knock":"welcome"))return;p=I}if(T=it,R=Date.now(),u&&st.type==="knock")j({type:"welcome"});if(!w)w=!0,clearTimeout(b),clearInterval(x),i();if(st.type==="ack"){N.delete(st.ack);return}if(st.packet){if(j({type:"ack",ack:st.packet}),O.has(st.packet))return;O.add(st.packet)}if(!["knock","welcome","pulse"].includes(st.type))s(st)}function St(){if(y)return;let I,V=t.endsWith(".workers.dev");try{I=h=V?new WebSocket(t+"/"+_.topic.split(":")[1]+"/"+(u?"h":"g")):new WebSocket(t,"mqtt")}catch{return B("Unable to reach the room service.")}let it=setTimeout(()=>I.close(),6500);d=(V?uf:hf)(I,_.topic,u,c,()=>{if(!g&&!y&&h===I){if(g=!0,m=0,clearTimeout(it),clearTimeout(b),!w)if(u)n(l);else J(),x=setInterval(J,1100),b=setTimeout(()=>B("Room not found or already full."),o?90000:13500);else j({type:"pulse"}),a("Room connection restored.");f=setInterval(()=>{if(I.readyState!==1)return;if(d.ping(),w){if(Date.now()-R>24000)return B("Opponent disconnected.");j({type:"pulse"})}},4000)}},(st)=>{P=P.then(()=>_.read(st)).then(bt).catch(()=>{})}),I.onclose=()=>{if(clearTimeout(it),clearInterval(x),clearInterval(f),y||I!==h)return;if(g=!1,++m>4)return B("Room service unreachable. Try Direct mode.");a("Reconnecting to the room…"),A=setTimeout(St,400*2**m)},I.onerror=()=>I.close()}return b=setTimeout(()=>B("Room service unavailable. Try Direct mode."),17000),Xx(l).then((I)=>{_=I,St()}).catch(()=>B("Online rooms require HTTPS.")),{send:j,close:Q,reconnect:()=>h?.close(),kind:"relay"}}var Cc="wss://broker.emqx.io:8084/mqtt";var qx=["M6 15H24L32 11H47V8H59V12H91L96 15H109V13H115V20H95V22H63L66 36H55L51 24H41L37 34H29L32 22H23L8 27H5Z M39 11V5H51V11Z","M29 11H34V8H38V11H80V8H84V19H59L55 24H47L43 36H28L34 20H29Z M49 19V22H54L56 19Z","M3 18H26L36 15H67V17H101V15H117V20H72L62 24H48V30H39V23H34L30 33H23L26 23L3 28Z M31 8L39 9H53L61 6V14L53 12H47V16H42V12H31Z","M15 13H48L55 10H74L76 14H90V8H94V15H106V20H75L68 23H59Q59 30 68 34L56 38Q49 34 48 23H36L31 35H22L26 22H15Z M38 14V7H51V13Z"];function Ic(){return'<fieldset id="loadout"><legend>Starting weapon</legend><div>'+re.map((t,e)=>'<button type="button" data-slot="'+e+'"><b>'+(e+1)+"</b><span>"+t.name+'</span><svg viewBox="0 0 120 40" aria-hidden="true"><path d="'+qx[e]+'" fill-rule="evenodd"/></svg></button>').join("")+'</div><small id="spec"></small></fieldset>'}function pf(t,e){let n=document.getElementById("loadout");if(!n)return;let i=[...n.querySelectorAll("button")];function s(r){let a=re[r];i.forEach((o,l)=>o.setAttribute("aria-pressed",String(r===l))),n.querySelector("small").textContent=a.detail+"   /   "+a.capacity+" rounds"}i.forEach((r,a)=>r.onclick=()=>{s(a),e(a)}),s(t)}class lo{frames=[];capture(t){if(t.round!==this.round||t.time<this.end)this.frames=[],this.round=t.round,this.end=-1;if(t.phase!=="live"||t.time-this.end<0.048)return;if(this.frames.push({at:t.time,players:t.players.map((e)=>({...e}))}),this.end=t.time,this.frames.length>46)this.frames.shift()}sample(t,e){if(!this.frames.length)return null;let n=this.end-t.replay.flight-1.55*(1-e),i=this.frames.findIndex((o)=>o.at>=n);if(i===-1)i=this.frames.length-1;let s=this.frames[i],r=this.frames[Math.max(0,i-1)],a=_e((n-r.at)/Math.max(0.001,s.at-r.at),0,1);return r.players.map((o,l)=>{let c=s.players[l],u={...o};for(let h of["x","z","walk","pitch","kick","lean","speed"])u[h]+=a*(c[h]-o[h]);let d=c.yaw-o.yaw;return u.yaw+=a*Math.atan2(Math.sin(d),Math.cos(d)),u})}}function Pc(t,e){let{origin:n,impact:i,flight:s}=t;return new z(n.x+(i.x-n.x)*e,n.y+(i.y-n.y)*e+Qs*0.5*s*s*e*(1-e),n.z+(i.z-n.z)*e)}function mf(t){let e=t.replay,n=4-t.timer-0.12;if(!e||t.phase!=="result"||n<0||n>2.48)return null;let i=n/2.48,s=n<0.59,r=1-(1-_e((n-0.59)/1.15,0,1))**1.8,a=t.players[1-e.id],o=e.from,l=(d)=>o[d]+(a[d]-o[d])*r,c={...a,x:l("x"),z:l("z"),walk:l("walk"),hp:r<1?100:0,hitAt:r<1?-10:1.74,low:r<0.5?o.low:a.low},u=_e((n-1.74)/0.68,0,1);return{time:i,intro:s,elapsed:n,u:r,target:c,fall:u*u*(3-2*u),point:Pc(e,r)}}class Lc{constructor(){this.trail=new ge(new os(0.008,0.001,1,7),new ze({color:16761946,transparent:!0,opacity:0.87})),this.round=new ge(new Si(1,14,10),new bi({color:15707495,metalness:0.63,roughness:0.23,emissive:6628352}))}stage(t,e,n,i){let s=n.replay,r=Pc(s,1).sub(Pc(s,0)),a=r.length();r.normalize();let o=new z(-r.z,0,r.x).normalize(),l=(n.round+s.id+s.slot)%2?1:-1;o.multiplyScalar(l);let c=i.point;if(i.intro&&i.shooter){this.clear();let y=i.shooter,p=new z(y.x,Ie(y.x,y.z)+(y.low?0.93:1.45),y.z),m=r.clone().multiplyScalar(-1.8+i.elapsed).addScaledVector(o,0.89);m.y=0.38,e.position.copy(p).addScaledVector(m,Math.min(1,Un(n.mode,p,m,0,n)*0.9)),e.fov=46,e.lookAt(p.addScaledVector(r,1.45)),e.updateProjectionMatrix(),e.updateMatrixWorld();return}let u=Math.min(1.6,a*i.u);this.trail.visible=this.round.visible=i.u<1,this.trail.position.copy(c).addScaledVector(r,-u/2),this.trail.scale.y=u,this.trail.quaternion.setFromUnitVectors(new z(0,1,0),r),this.round.position.copy(c),this.round.scale.set(0.017,0.017,0.052),this.round.quaternion.setFromUnitVectors(new z(0,0,1),r),t.add(this.trail,this.round);let d=_e(1-(1-i.u)*a/5,0,1),h=new z().copy(r).multiplyScalar(-0.66-1.9*d);h.addScaledVector(o,0.21+0.56*d+0.47*i.fall),h.y+=0.105+0.36*d+0.29*i.fall;let _=Un(n.mode,c,h,0,n);e.position.copy(c).addScaledVector(h,Math.min(1,_*0.88)),e.position.y=Math.max(Ie(e.position.x,e.position.z)+0.24,e.position.y);let g=c.clone().addScaledVector(r,1.55*(1-d));g.y-=d*(0.15+0.66*i.fall),e.fov=39,e.lookAt(g),e.rotateZ(-0.065*(1-i.time)),e.updateProjectionMatrix(),e.updateMatrixWorld()}clear(){this.round.removeFromParent(),this.trail.removeFromParent()}caption(t,e,n,i,s,r){let a=i.replay,o=n*0.098;t.fillStyle="#060b10",t.fillRect(0,0,e,o),t.fillRect(0,n-o,e,o),t.textAlign="left",t.fillStyle="#ff7841",t.font="bold 13px monospace",t.fillText("●  SHOT REPLAY     /     "+(a.id===r?"YOUR SHOT":"OPPONENT"),e*0.05,o*0.6),t.fillStyle="white",t.font="bold 16px monospace",t.fillText(re[a.slot].name.toUpperCase()+"    /    "+a.zone.toUpperCase()+"    /    "+a.meters+" m    /    "+Math.round(a.flight*1000)+" ms    /    "+a.damage+" DMG",e*0.05,n-o*0.4),t.textAlign="right",t.font="bold 12px monospace",t.fillText("ENTER   SKIP",e*0.95,o*0.6),t.fillStyle="#ff7841",t.fillRect(0,n-o,e*s.time,2)}}function Yx(t,e){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d");i.fillStyle="#f1eadc",i.fillRect(0,0,512,512);for(let a=0;a<105;a++){i.strokeStyle=a%3?"#60534219":"#ffffff8a",i.lineWidth=e()*2,i.beginPath();let o=e()*900-150;for(let l=0;l<=512;l+=4)o+=1.5+(e()-0.5)*10,i.lineTo(o+9*Math.sin(l*0.037+a),l);i.stroke()}let s=new Mi(n);s.wrapS=s.wrapT=ks,s.repeat.set(5,8),s.colorSpace=xi,s.anisotropy=4;let r=new ge(new Nn(31.6,51.8),new bi({map:s,bumpMap:s,bumpScale:0.014,roughness:0.29,metalness:0.08,transparent:!0,opacity:0.36,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(0,0.031,7),r.renderOrder=-3,r.receiveShadow=!0,t.add(r)}function gf(t,e,n,i,s,r,a){let o=t.userData.animate,u=new xe;t.add(u);let d=t.children.find((T)=>T.isHemisphereLight),h=[],_=[],g=[],y=[];a.castShadow=!0,Object.assign(a.shadow.camera,{left:-31,right:31,top:36,bottom:-36,far:145}),a.shadow.camera.updateProjectionMatrix(),a.shadow.mapSize.set(1536,1536),a.shadow.normalBias=0.03,a.shadow.bias=-0.0003,t.add(a.target);let p=new tn,m=new Wa;m.colorWrite=!1,m.depthWrite=!1;let S=new Vs(p,m,sn[e?"heist":"duel"].boxes.length);if(sn[e?"heist":"duel"].boxes.forEach(({x:T,z:w,h:A,w:b,d:f},x)=>S.setMatrixAt(x,new Zt().makeScale(b,A,f).setPosition(T,A/2,w))),S.castShadow=!0,u.add(S),e){Yx(t,r);for(let b=0;b<24;b++){let f=-19.125-b*0.25;n(0,Ie(0,f)-0.14,f,32,0.28,0.25,7432801),n(0,Ie(0,f),f+0.11,32,0.018,0.025,12818775)}n(0,-2.55,-28,32,0.3,6,5067345),n(0,4.6,-27.46,32,0.45,5.6,2504246);for(let b of[-1,1]){n(15.79*b,-1.2,-25,0.3,2.41,12,2504246),n(8*b,3.4,-24.85,15.8,2,0.35,2504246),i(8*b,2.39,-24.82,15.4,0.039,0.19,16762499),n(13.1*b,1.38,0,5.16,2.84,14,4280402);for(let f=0;f<28;f++)for(let x of[-1,1]){let R=x*(7.125+f*0.25),C=Ie(11,R);n(13.1*b,C/2,R,5.18,C,0.25,5396567),n(13.1*b,C,R+x*0.108,5.18,0.025,0.022,12818775)}s(t,"G A L L E R Y",b*12.9,4.8,-7,6,0.64);for(let f=-18;f<32;f+=4)i(15.54*b,5,f,0.04,4.6,3.45,9940909),n(b*14.2,8.3,f,2.8,0.12,3.87,2504246)}for(let[b,f]of[0,-12,12].entries()){let x=qt(t,2412187,f,0.06,30,4,0.05,3);if(x.material=new ze({color:6750161,transparent:!0,opacity:0.16}),y.push(x),b){n(f,1.8,32.4,4,3.6,0.23,2504246),s(t,"E X I T",f,3.92,32.17,4,0.54,!0,"#adffdc");for(let R of[-1,1])n(f+R,1.65,32.23,1.87,3.25,0.13,5072485)}}for(let{x:b,z:f,w:x,h:R,d:C}of wi){let P=new xe;t.add(P),P.position.set(b,0,f),qt(P,2504246,0,R/2,0,x,R,C);for(let N=0;N<13;N++)qt(P,5858914,0,N*0.255+0.16,0,x,0.225,C+0.035);qt(P,15496739,0,0.18,0,x,0.09,C+0.058),_.push(P),n(b,3.72,f,x+0.12,0.64,0.43,2504246)}for(let b of Zs){let f=qt(t,16777215,b.x,b.y,b.z,b.w,b.h,b.d);if(f.material=b.kind==="pane"?new bi({color:10676977,transparent:!0,opacity:0.23,roughness:0.18,depthWrite:!1}):new ze({color:3634567}),g.push(f),b.kind==="pane")for(let x of[-1,1])n(b.x+x*b.w/2,b.y,b.z,0.04,b.h,0.05,12818775)}s(t,"S E C U R I T Y",13,5.45,3.2,5,0.62);for(let b of[-1,1])n(13+b*0.5,4.43,0,0.9,0.55,0.16,2504246),i(13+b*0.5,4.43,0.09,0.81,0.43,0.02,4508074);let T=new Ne,w=[];for(let b=0;b<1150;b++)w.push((r()-0.5)*27,r()*10,(r()-0.5)*53);T.setAttribute("position",new pe(w,3));let A=new Xs(T,new as({size:0.017,color:16772546,opacity:0.53,transparent:!0,depthWrite:!1}));u.add(A),u.userData.motes=A}else for(let T of[-1,1])for(let[w,A,b]of[[6,69,1.96],[-19,82,2]]){let f=new xe;f.position.set(w*T,b+0.16,A*T),u.add(f),h.push(f),Mn(f,2504246,0,0.06,0,0.17,0.15,!1);for(let x=0;x<4;x++)qt(f,2504246,0,0,0,0.21,0.045,1.76).rotation.y=x*Math.PI/4;for(let x of[-0.9,0.9])n(w*T+x,b+0.12,A*T,0.04,0.15,1.93,2504246)}t.userData.animate=(T,w,A)=>{if(o?.(T),u.visible=w>0,e){_.forEach((f,x)=>f.position.y=T.open[x]?3.35:0),g.forEach((f,x)=>f.visible=!T.broken.includes(x)),y.forEach((f)=>f.visible=T.loot&&f.position.x===T.escape.x),u.userData.motes.position.set(Math.cos(T.time*0.34),Math.sin(T.time*0.6)*0.55,0);let b=T.loot?Math.min(1,0.4+(T.time-T.alarmAt)/16):0;d.intensity=T.power?1.72-b*0.6:0.45,a.intensity=T.power?1.88-b*0.65:0.33,d.color.set(T.power?16774370:10470382).lerp(new Ut(16734777),b*(0.45+0.3*Math.sin(T.time*6)))}else{let b=T.players[A];a.target.position.set(0,0,b.z),a.position.set(54,52,b.z-28),t.userData.sky.material.uniforms.clock.value=T.time,h.forEach((f)=>f.rotation.y=T.time*3.5),t.userData.snow.position.x=Math.sin(T.time*0.31)*6}}}function _f(t,e,n,i){let s=e?32:51.6,r=e?63:26,a=document.createElement("canvas");a.width=e?768:1536,a.height=e?1536:768;let o=a.getContext("2d");if(o.scale(a.width/s,a.height/r),o.translate(s/2,r/2-n),o.fillStyle=e?"#100d16a6":"#1a33451a",o.fillRect(-s/2,n-r/2,s,r),e){o.save(),o.transform(1,-0.19,0.12,1,-1.7,0),o.shadowBlur=24,o.shadowColor="#ffe3aa9c";for(let u=-10;u<=10;u++)for(let d=-3;d<=3;d++)o.fillStyle="rgba(255,228,180,"+(0.24+i()*0.085)+")",o.fillRect(d*2,u*4,1.84,3.68);o.restore();for(let u of[-1,1])for(let d=-26;d<30;d+=4){let h=u*7.1,_=o.createRadialGradient(h,d,0,h,d,3);_.addColorStop(0,"#ffc4654a"),_.addColorStop(1,"#ffbf6000"),o.fillStyle=_,o.fillRect(h-3,d-3,6,6)}}else{for(let u=0;u<3100;u++)o.fillStyle=i()>0.6?"#f2fdff37":"#22333f11",o.fillRect(i()*s-s/2,n+(i()-0.5)*r,i()*0.52,0.012+i()*0.03);for(let u of[-23,-9,9,23])for(let d=0;d<26;d++)o.fillStyle="#233f4d20",o.fillRect(u+d%2*0.24+i()*0.08,n-10+d*0.77,0.16,0.315)}for(let u of sn[e?"heist":"duel"].boxes){if(Math.abs(u.z-n)>r/2+1)continue;let d=-u.h*(e?0.29:1.16),h=u.h*(e?0.15:0.63),_=u.x-u.w/2,g=_+u.w,y=u.z-u.d/2,p=y+u.d;o.shadowBlur=e?9:4,o.shadowColor="#12182698",o.beginPath(),o.moveTo(_,y),o.lineTo(g,y),o.lineTo(g,p),o.lineTo(g+d,p+h),o.lineTo(_+d,p+h),o.lineTo(_+d,y+h),o.closePath(),o.fillStyle=e?"#16131661":"#23354976",o.fill(),o.shadowBlur=18,o.fillStyle="#0f1a2299",o.fillRect(_,y,u.w,u.d)}if(o.shadowBlur=0,e)for(let u=0;u<144;u++){let d=(i()-0.5)*25,h=i()*55-26;o.save(),o.translate(d,h),o.rotate(i()*3),o.fillStyle=i()<0.37?"#a2ae8fdd":"#ede6d8db",o.fillRect(0,0,0.145,0.215),o.fillStyle="#493e343f",o.fillRect(0.02,0.034,0.1,0.04),o.restore()}let l=new Mi(a);l.colorSpace=xi,l.anisotropy=4;let c=new ge(new Nn(s,r),new ze({map:l,transparent:!0,depthWrite:!1}));if(c.rotation.x=-Math.PI/2,c.position.set(0,e?0.037:0.016,n),e)c.material.map.repeat.y=0.8,c.material.map.offset.y=0.15,c.scale.y=0.8,c.position.z=6.3;c.renderOrder=-2,t.add(c)}function xf(t,e,n,i,s,r){if(!e){for(let d of[-1,1]){_f(t,!1,d*77.5,r);let h=-d*49,_=-d*115;for(let g of[-0.86,0.86])n(h+g,5,_,0.26,68,0.3,8474683),n(h+6,32+g,_,46,0.24,0.32,9327680);for(let g=0;g<24;g++)n(h-17+g*2,32,_,0.16,1.8,0.25,7622981),n(h,-28+g*2.55,_,1.8,0.18,0.26,7622981);n(h-15,31,_,4,3.4,2.2,2437945),n(h+3,32,_,2.6,2.4,2.4,9591346),n(h+23,24,_,0.087,16,0.08,2437945),n(h+23,16,_,0.54,0.74,0.51,12745017),i(h,39.2,_,0.37,0.37,0.37,16738870);for(let g=0;g<2;g++){let y=d*(24.5+g*0.32);n(y,0.15,d*78,0.2,0.21,21,7174004);for(let p=0;p<6;p++)n(y,0.15,d*(68+p*3.8),0.26,0.24,0.14,2437945)}for(let g=0;g<17;g++)n(d*(g*3-24),0.46,d*64.33,0.021,0.75,0.05,4609372),n(d*(g*3-24),0.71,d*64.36,0.33,0.066,0.055,13661224);for(let g of sn.duel.boxes.filter((y)=>Math.sign(y.z)===d&&y.kind==="shed")){n(g.x,g.h+0.24,g.z,2.7,0.43,1.8,2437945),n(g.x,g.h+0.48,g.z,2.77,0.06,1.85,13951201);for(let y=0;y<6;y++)n(g.x-1.1+y*0.45,g.h+0.26,g.z,0.064,0.27,1.87,8949392)}}return}_f(t,!0,1,r);let l=[];for(let d of[-1,1]){for(let h=-24;h<=24;h+=8){let _=8*d;for(let g=0;g<7;g++)n(_-0.68+0.225*g,4.88,h,0.045,7.19,1.62,9931895);for(let g of[1.11,7.34,7.61])n(_,g,h,1.68,0.063,1.68,12096606);if(h%16===0){let g=5.96*d;n(g,6.51,h,2,3.74,0.07,931640);for(let y of[-0.94,0.94])n(g+y,6.51,h,0.04,3.74,0.08,12096606);for(let y of[-1.76,1.76])n(g,6.51+y,h,2,0.04,0.08,12096606);for(let y of[-1,1])s(t,"M",g,6.81,h+y*0.06,8.8,1.6,y<0,"#ebca92");for(let y=-1;y<=1;y++)n(g,5.72+y*0.083,h,0.77-0.1*Math.abs(y),0.019,0.088,12096606)}}for(let h=-28;h<=28;h+=4){for(let _=-2;_<=2;_++)n(15.49*d,4.8,h+_*0.64,0.11,5.64,0.033,12096606);for(let _ of[2.28,4.83,6.98])n(15.45*d,_,h,0.09,0.06,3.6,12096606);for(let _ of[6.04,7.74])n(7.1*d,_,h,0.46,0.11,0.46,12096606)}for(let[h,_]of[-13,6,17].entries()){let g=4.8*d;for(let y=-2;y<=2;y++)n(g+y,0.595,_,0.041,0.78,1.435,12096606),n(g+y,0.62,_,0.84,0.62,1.418,4796714);for(let y of[-1.72,1.72])n(g+y,1.222,_,0.62,0.036,0.36,2437945),n(g+y,1.302,_,0.21,0.14,0.14,2437945);for(let y=0;y<3;y++)n(g,1.221+y*0.049,_,0.33,0.047,0.157,9741432),n(g,1.224+y*0.049,_,0.05,0.048,0.163,15261622)}for(let h=-3;h<=3;h++)for(let _=0;_<5;_++){let g=10*d+h*1.3;n(g,1.12+_*0.54,-26.966,1.25,0.51,0.088,5593941),n(g+0.12,1.12+_*0.54,-26.915,0.23,0.041,0.033,12096606)}for(let h of[-18,18]){let _=Mn(t,16726307,d*7.08,3.13,h===18?16:-16,0.14,0.24,!1);_.material=new ze({color:13255465}),l.push(_)}}for(let d of[-1,1])s(t,"M",0,1.66,d*1.108,7,1.13,d<0);let c=new xe;c.position.set(0,0.46,-27.39);for(let d=0;d<4;d++)qt(c,15384704,0,0,0,0.09,2.33,0.13).rotation.z=d*Math.PI/4;t.add(c);let u=new Za(16725271,0,17,1.55);u.position.set(0,4.7,-23),t.add(u),t.userData.animate=(d)=>{let h=d.loot?0.55+0.45*Math.sin(d.time*9):d.progress;c.rotation.z=(d.loot?1:d.progress)*Math.PI*1.5,u.intensity=h*43,l.forEach((_)=>_.material.color.setScalar(0.12).setRGB(0.23+h,0.022+h*0.08,0.017))}}function Zx(t){return()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296}function Jx(t){let e=document.createElement("canvas");e.width=e.height=512;let n=e.getContext("2d");n.fillStyle="#e5e5e5",n.fillRect(0,0,512,512);for(let s=0;s<48000;s++)n.fillStyle=t()>0.5?"#0001":"#fff6",n.fillRect(t()*512,t()*512,t()*2+1,t()*3+1);for(let s=0;s<330;s++)n.fillStyle="#342c2a0a",n.fillRect(t()*512,t()*512,t()*7,t()*120);let i=new Mi(e);return i.colorSpace=xi,i.wrapS=i.wrapT=ks,i}function Or(t,e,n,i,s,r,a,o=!1,l="#fff3c3"){let c=document.createElement("canvas");c.width=1024,c.height=160;let u=c.getContext("2d");u.fillStyle=l,u.font="bold 118px Arial",u.textBaseline="middle",u.textAlign="center",u.fillText(e,512,82,1000);let d=new Mi(c);d.colorSpace=xi;let h=new ge(new Nn(r,a),new ze({map:d,transparent:!0,depthWrite:!1}));if(h.position.set(n,i,s),o)h.rotation.y=Math.PI;t.add(h)}function yf(t){let e=t==="heist",n=new Di,i=Zx(7281);n.background=new Ut(e?11646904:12177108),n.fog=new Sr(e?10851189:11782092,e?0.008:0.0032);let u=[],d=[],h=(p,m,S,T,w,A,b,f=!1)=>{(f?d:u).push([p,m,S,T,w,A,b])},_=(...p)=>h(...p,!0),g=new ni(e?16768423:16772040,e?1.55:2.3);g.position.set(e?18:54,52,e?-12:-28),n.add(new Ui(e?16774370:14873855,e?10849139:8426912,e?1.75:1.7),g);let y=(p,m,S,T)=>{h(p,-0.26,m,S,0.5,T,8949385),h(p,-0.012,m,S,0.023,T,15068652)};if(!e){let p=new ge(new Si(540,32,16),new dn({uniforms:{clock:{value:0}},side:Xe,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 uniform float clock;varying vec3 dir;
 void main(){
 vec3 ray=normalize(dir);float s=max(0.,dot(ray,normalize(vec3(.39,.19,-1.))));
 vec3 color=mix(vec3(.75,.83,.82),vec3(.112,.24,.34),smoothstep(-.05,.62,ray.y));
 vec2 uv=vec2(clock*.006,0.)+ray.xz/(.12+max(0.,ray.y));
 float vapor=sin(uv.x*3.+cos(uv.y*2.))*.5+sin(uv.y*6.+sin(uv.x*4.))*.25+sin(uv.y*12.+uv.x*2.)*.125;
 color+=.11*vapor*smoothstep(0.,.24,ray.y);
 color+=vec3(.65,.38,.16)*pow(s,18.)+vec3(1.,.85,.58)*pow(s,950.);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`}));n.userData.sky=p,n.add(p);for(let w=0;w<94;w++){let A=i()*Math.PI*2,b=125+i()*200,f=Math.cos(A)*b,x=Math.sin(A)*b,R=10+i()*24,C=i()*70-16,P=[4741988,6518139,7701640,3755094][w%4];if(h(f,C/2-40,x,R,80+C,18,P),h(f,C+1,x,R*0.72,2,12,P),w%3===0)h(f,C+6,x,0.28,12,0.28,2634295),_(f,C+12,x,0.55,0.55,0.55,16731175);for(let N=1;N<=14;N++)if(h(f,C-3.35*N,x,R+0.06,1.75,18.09,2702663),i()<0.45)h(f+R*(i()-0.5)*0.78,C-3.35*N,x,2.5,1.65,18.16,16763780,!0);for(let N=-5;N<=5;N++)h(f+N*R*0.088,C-24,x,0.45,48,18.21,P)}for(let w of[-1,1]){y(0,w*77.5,52,28),h(0,-40,w*77.5,51.8,79.8,27.7,8949385);for(let f=1;f<=11;f++)h(0,-3.5*f,w*77.5,51.9,2.2,27.9,3690331);for(let f=-25;f<26;f+=3.5)h(f,-23,w*77.5,0.26,45,28.15,8949385);for(let f=-24;f<=24;f+=4)h(f,0.003,w*77.5,0.022,0.008,26,10003622);for(let f=65;f<=90;f+=4)h(0,0.003,w*f,51,0.008,0.025,10200225);for(let f=0;f<65;f++)h((i()-0.5)*50,0.002,w*(65+i()*24),i()*2,0.003,i()*0.45,12766671);for(let f=0;f<7;f++)h((f-3)*9,-15,-49+f*15,24,i()*14+4,13,6385522);let A=w*22,b=w*86;for(let f=-1;f<=1;f++){h(A+f*0.4,7,b,0.065,14,0.07,4410960);for(let x=0;x<10;x++)h(A,1.36*x,b,0.93,0.055,0.08,4410960)}for(let f=0;f<3;f++)h(A-0.48,9+f*1.4,b,0.28,1.1,0.44,8949385);_(A,14,b,0.23,0.24,0.2,16729893)}let m=new Ne,S=[];for(let w=0;w<3400;w++)S.push((i()-0.5)*84,i()*35,(i()-0.5)*185);m.setAttribute("position",new pe(S,3));let T=new Xs(m,new as({size:0.045,color:16777215,transparent:!0,opacity:0.75}));n.add(T),n.userData.snow=T}else{h(0,-0.13,7,32,0.25,52,12301734);for(let p=-7;p<=7;p++)for(let m=-9;m<=16;m++)h(p*2,0,m*2,1.975,0.02,1.975,(p+m)%2?11840149:15130053);h(0,0.014,4.5,4,0.01,47,7616556);for(let p of[-1,1]){h(1.84*p,0.023,4.5,0.055,0.014,47,12423237),h(8*p,9,1,1.98,0.9,65,2634295),h(8*p,8.5,1,2,0.12,65,12423237);for(let m=-28;m<=28;m+=4)h(15.65*p,5.3,m,0.15,6.8,3.6,3556933),h(15.46*p,6,m,0.2,5,0.086,12423237),h(15.6*p,1,m,0.21,2,3.67,2634295),_(7.1*p,6.9,m,0.3,1.64,0.3,16768921),h(7.1*p,9,m,0.05,3,0.05,12423237)}for(let p=-30;p<34;p+=4)h(0,11.8,p,32,0.64,0.32,2634295),_(0,12.1,p,13,0.05,4,15003374);for(let p=-16;p<=16;p+=2)h(p,11.9,0,0.18,0.32,67,2634295);h(0,12.23,0,32,0.1,68,5589823),Or(n,"M E R I D I A N",0,8,-30.39,17,2.3),Or(n,"E X I T",0,5.6,32.25,5,1.05,!0,"#91ffd3");for(let p=-6;p<=6;p+=2)h(p,4,32.39,0.11,8,0.13,12423237);for(let p=0;p<5;p++)h(0,1+p*2,32.39,12,0.1,0.12,12423237);for(let p of[-1,1])_(2.85*p,0.03,30,0.09,0.03,4.8,6225865);for(let[p,m,S]of[[2.8,-27.96,12423237],[2.63,-27.84,2634295],[2.42,-27.74,4410960],[1.31,-27.64,12423237],[1.15,-27.6,2634295],[0.39,-27.51,12423237]])Mn(n,S,0,0.46,m,p,0.14);for(let p=0;p<16;p++){let m=p*Math.PI/8;Mn(n,12423237,2.17*Math.sin(m),0.46+2.17*Math.cos(m),-27.59,0.105,0.22)}}for(let{x:p,z:m,w:S,d:T,h:w,kind:A}of sn[t].boxes){let b={marble:12301734,monument:2634295,vault:2634295,column:12301734,box:7297345,counter:6637112,glass:7705755,crate:6511686,vent:6451832,shed:7765370},f=e&&(m<=-24||A==="marble")?2.4:0;if(h(p,(w-f)/2,m,S,w+f,T,A==="rail"?2634295:b[A]??8949385),A==="rail")h(p,w+0.025,m,0.34,0.07,1,12423237);let x=(R,C,P,N=0.04)=>h(p,R,m,S+N,C,T+N,P);if(!e){x(w,0.068,15068652,0.13),x(0.09,0.16,4410960);for(let R=0;R<3;R++)h(p-0.11+R*0.035,0.007+R*0.002,m+0.06,S+0.47-R*0.15,0.002,T+0.38-R*0.12,[12504016,10333878,8952742][R])}if(A==="column"||A==="monument")x(0.39,0.8,2634295,0.24),x(0.8,0.09,12423237,0.28),x(w-0.2,0.4,12423237,0.28),x(w-0.52,0.18,2634295,0.17);if(A==="counter"||A==="box")x(0.12,0.2,2634295),x(w-0.15,0.08,12423237),x(w,0.06,12301734,0.17);if(A==="crate"||A==="box"){for(let R of[-1,1])h(p+R*S*0.365,w*0.51,m,0.095,w*1.02,T+0.055,2634295);x(0.18,0.06,4410960),x(w-0.17,0.06,4410960)}if(A==="vent"){for(let R=0;R<10;R++)x(0.45+R*0.129,0.065,2570043);x(w-0.12,0.12,4410960);for(let R of[-1,0,1])h(p+S*R*0.42,w/2,m,0.116,w,T+0.15,4410960)}if(A==="shed"){for(let R=-2.9;R<3;R+=0.32)h(p+R,w/2,m,0.045,w,T+0.04,10067606);for(let R of[-1,1])h(p-1,1.31,m+R*(T/2+0.04),1.56,2.62,0.065,4410960),_(p-1,2.95,m+R*(T/2+0.13),1.1,0.09,0.16,16762224),h(p+1,1.9,m+R*(T/2+0.045),1.48,1.45,0.08,12077088),Or(n,m>0?"01":"02",p+1,1.9,m+R*(T/2+0.094),6,1.2,R<0)}if(A==="parapet"&&S>10)for(let R=-24;R<=24;R+=4)h(R,w/2,m,0.04,w,T+0.03,4410960)}xf(n,e,h,_,Or,i),gf(n,e,h,_,Or,i,g);for(let[p,m]of[[u,new Va({map:Jx(i)})],[d,new ze]]){let S=new Vs(new tn,m,p.length),T=new De;p.forEach(([w,A,b,f,x,R,C],P)=>{T.position.set(w,A,b),T.scale.set(f,x,R),T.updateMatrix(),S.setMatrixAt(P,T.matrix),S.setColorAt(P,new Ut(C))}),S.receiveShadow=p===u,n.add(S)}return n}var Ze="#ff793d",Dc="#c5f6fc",Fn="#f6f6ed",Br=(t,e,n)=>t+(e-t)*n;class Nc{constructor(){this.renderer=new Pr({canvas:document.querySelector("#world"),antialias:!0,powerPreference:"high-performance"}),this.renderer.autoClear=!1,this.slow=0,this.limit=2050,this.cam=new Ee(68,1,0.04,630),this.hud=document.querySelector("#hud"),this.ctx=this.hud.getContext("2d"),this.overlay=new Di,this.gunCam=new Ee(58,1,0.01,8),this.guns=re.map((e,n)=>Ur(n)),this.director=new Lc;let t=new ni(16773073,2.5);t.position.set(-2,4,-2),this.overlay.add(...this.guns,new Ui(15070975,8161677,1.75),t),this.levels={},this.actor=Fr(),this.shooter=Fr(),this.tape=new lo,this.flying=[],this.zoom=0,this.hurt=0,this.hit=0,this.flash=0,this.quality=1,this.fov=68,this.marks=[],this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ki,this.overlay.add(new ni(12182527,1.4)),this.overlay.children.at(-1).position.set(2,0.2,2),this.cameraFeed=new Ee(80,innerWidth/innerHeight,0.12,150),this.cameraFeed.position.set(0,8,27),this.cameraFeed.lookAt(0,0.3,-6),this.resize()}resize(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio,1.6,2050/t);this.renderer.setPixelRatio(Math.min(n,this.limit/t)),this.renderer.setSize(t,e,!1),this.hud.width=t*n,this.hud.height=e*n,this.ctx.setTransform(n,0,0,n,0,0);for(let i of[this.cam,this.gunCam])i.aspect=t/e,i.updateProjectionMatrix()}configure(t){for(let e of this.guns)e.traverse((n)=>{if(!n.isMesh||!n.material?.color)return;if(!n.userData.sleeve&&[5001284,4870470].includes(n.material.color.getHex()))n.userData.sleeve=!0,n.material=n.material.clone();if(n.userData.sleeve)n.material.color.setHex([5001284,12963794,1974822][t.skin])});this.fov=t.fov,this.quality=t.quality,this.minimal=t.minimal,this.limit=[1140,1728,2560][this.quality],this.renderer.shadowMap.enabled=this.quality>0,this.resize()}resetEffects(){for(let t of this.marks)t.removeFromParent();this.marks=[]}load(t){this.resetEffects(),this.lastRound=0,this.lastYaw=null,this.inertia=0;for(let e of this.flying)e.removeFromParent();this.scene=this.levels[t]??=yf(t),this.flying=[],this.tape=new lo,this.shooter.visible=!1,this.scene.add(this.actor,this.shooter),this.zoom=this.hit=this.hurt=this.flash=0}effect(t,e){if(t.type==="fire"){if(t.id===e){this.flash=0.075;let s=Mn(this.scene,13935189,0,0,0,0.006,0.038);s.position.copy(this.cam.position).add(new z(0.23,-0.135,-0.38).applyQuaternion(this.cam.quaternion)),s.userData={v:new z(1.7,1.33,-0.65).applyQuaternion(this.cam.quaternion),life:1.4,shell:!0},this.flying.push(s)}return}if(!["dust","blood","shatter"].includes(t.type))return;let n=qt(this.scene,t.type==="blood"?6626323:2367261,t.x,t.y,t.z,0.05,0.05,0.05);if(t.type==="blood")n.position.y=Ie(t.x,t.z)+0.058,n.scale.set(0.31,0.003,0.15),n.rotation.y=Math.random()*6;if(this.marks.push(n),this.marks.length>54)this.marks.shift().removeFromParent();let i=t.type==="blood";if(i)if(e===t.id)this.hit=0.3;else this.hurt=0.75;for(let s=0;s<(this.quality?18:7);s++){let r=Math.random()*0.064+0.018,a=qt(this.scene,i?9441796:t.type==="shatter"?11265774:12761504,t.x,t.y,t.z,r,r*0.71,r);a.userData={v:new z(Math.random()-0.5,Math.random()-0.25,Math.random()-0.5).multiplyScalar(5),life:0.45+Math.random()*0.4},this.flying.push(a)}}draw(t,e,n,i,s=!0){let r=t.players[e],a=t.players[1-e],o=innerWidth,l=innerHeight;if(this.cameraFeed.aspect=o/l,this.cameraFeed.updateProjectionMatrix(),this.lastRound!==t.round)this.lastRound=t.round,this.resetEffects(),this.inertia=0,this.lastYaw=n.yaw;if(i>0.06&&this.limit>740){if(++this.slow>=5)this.slow=0,this.limit=Math.max(740,this.renderer.domElement.width*0.72),this.resize()}else this.slow=0;let c=t.phase==="live",u=t.mode==="heist",d=t.robber===e,h=t.time,_=1-Math.exp(-i*18);this.tape.capture(t),this.shooter.visible=!1;let g=s?mf(t):null,y=re[r.weapon],p=r.weapon===Ye,m=n.scope&&!r.draw&&!r.reload&&(c||t.phase==="result"&&t.timer>3.3)&&r.hp>0;this.zoom=Br(this.zoom,m?1:0,_);let S=this.zoom,T=this.cam,w=Tc({...r,yaw:n.yaw,pitch:n.pitch},h);this.inertia=Br(this.inertia,_e((n.yaw-(this.lastYaw??n.yaw))*0.9,-0.052,0.052),1-Math.exp(-i*14)),this.lastYaw=n.yaw,T.fov=Br(this.fov+(r.speed>4?3:0),y.fov,S),T.updateProjectionMatrix();let A=Math.min(1,r.speed/3)*(1-S);T.position.set(r.x,bn(r)+A*Math.sin(13*h)*0.013,r.z),T.rotation.set(w.pitch-(r.hp?0:0.18),-w.yaw,r.hp?0:0.26,"YXZ"),T.updateMatrixWorld();let b=-Math.cos(a.yaw)*(r.z-a.z)+Math.sin(a.yaw)*(r.x-a.x),f=a.weapon===Ye&&a.scope>0.65&&b>Me(r,a)*0.84&&a.hp>0;if(g){if(g.intro){let I=this.tape.sample(t,g.elapsed/0.59);if(I)g.target=I[1-t.replay.id],g.shooter=I[t.replay.id],this.shooter.visible=!0,Ks(this.shooter,g.shooter,t.time,u&&t.loot&&t.robber===t.replay.id)}this.director.stage(this.scene,T,t,g),Ks(this.actor,g.target,g.intro?t.time:g.elapsed,u&&t.loot&&g.target.id===t.robber,g.fall)}else this.director.clear(),Ks(this.actor,a,h,u&&!d&&t.loot,a.hp?0:_e((4-t.timer)*2.5,0,1));this.scene.userData.animate?.(t,this.quality??1,e);let x=this.scene.userData.snow;if(x)x.position.y=-(h*1.24%19);this.flying=this.flying.filter((I)=>{let V=I.userData;V.v.y-=i*9.81,I.position.addScaledVector(V.v,i),I.rotation.x+=i*(V.shell?29:4);let it=Ie(I.position.x,I.position.z);if(V.shell&&I.position.y<it+0.065&&V.v.y<0)V.v.y*=-0.37,I.position.y=it+0.065;if((V.life-=i)>0&&I.position.y>it)return!0;return I.removeFromParent(),!1}),this.renderer.clear();let R=c&&u&&t.power&&n.camera&&Me(r,{x:13,z:0})<2.6;if(this.renderer.render(this.scene,R?this.cameraFeed:T),R){let I=this.ctx;I.clearRect(0,0,o,l),I.fillStyle="#61bcb51c",I.fillRect(0,0,o,l),I.fillStyle="#060c1255";for(let V=0;V<l;V+=4)I.fillRect(0,V,o,1);I.fillStyle="#e1ffec",I.font="bold 16px monospace",I.textAlign="center",I.fillText("●  CAM 01     /     ATRIUM     /     RELEASE Q TO RETURN",o/2,55);return}if(!g&&(!p||S<0.88)&&r.hp){let I=this.guns[r.weapon];this.guns.forEach((ve)=>ve.visible=ve===I);let V=Math.sin(Math.PI*r.reload/(r.reloadLength||y.reload)),it=Un(t.mode,T.position,{x:Math.sin(n.yaw)*1.1,y:0,z:-Math.cos(n.yaw)*1.1},0,t),st=Math.max(r.speed>4?0.74:0,Math.max(0,1-it),r.using?0.65:0)*(1-S),vt=n.inspect&&!r.scope&&!r.reload&&!r.draw&&!r.using;this.inspect=Br(this.inspect||0,vt?1:0,_);let ht=this.inspect,kt=r.draw/y.draw,Bt=[0.154,0.078,0.16,0.147][r.weapon],Gt=r.weapon===1?0.152:0.228,le=r.weapon===1?0.226:0.29,te=r.weapon===1?0.372:0.41,ye=Math.sin(r.walk)*0.011*A;if(I.position.set(Gt*(1-S)+ye-this.inertia*(1-S)+ht*0.04,-Br(le,Bt,S)+Math.cos(r.walk*2)*A*0.009-V*0.09-st*0.09+ht*0.17-kt*0.39,-te+r.kick*1.6-ht*0.24),I.rotation.set(0.044*(1-S)+r.kick*1.15-0.26*kt-st*0.59+ht*0.11,0.125*(1-S)-V*0.34+ht*(1.25+0.21*Math.sin(h*2)),-0.057*(1-S)-0.75*V-0.29*kt-r.lean*0.048+ht*0.35-st*0.4),I.userData.bolt)I.userData.bolt.position.z=Math.max(0,1-Math.abs(r.cool-0.83)*3)*0.11;if(I.userData.slide)I.userData.slide.position.z=Math.min(1,r.kick*26)*0.041;Kd(I,r,V),this.renderer.clearDepth(),this.renderer.render(this.overlay,this.gunCam)}let C=this.ctx;C.clearRect(0,0,o,l);let P=(I,V,it,st,vt)=>{C.fillStyle=vt,C.fillRect(I,V,it,st)};function N(I,V,it,st=13,vt=Fn,ht="center",kt="monospace"){C.fillStyle=vt,C.textAlign=ht,C.font="bold "+st+"px "+kt,C.fillText(I,V,it)}function O(I,V,it,st,vt,ht=1){C.beginPath(),C.moveTo(I,V),C.lineTo(it,st),C.strokeStyle=vt,C.lineWidth=ht,C.stroke()}let U=o/2,X=l/2;function Q(I,V,it){let st=new z(I,V,it).project(T);return{x:U*(1+st.x),y:X*(1-st.y),ok:st.z>0&&st.z<1}}let B=C.createRadialGradient(U,X,l*0.21,U,X,o*0.61);if(B.addColorStop(0,"transparent"),B.addColorStop(1,this.hurt?"#b51200ed":"#000a"),P(0,0,o,l,B),g){this.director.caption(C,o,l,t,g,e);return}if(f){let I=Q(a.x,bn(a),a.z);if(I.ok&&Un(t.mode,T.position,{x:a.x-r.x,y:bn(a)-bn(r),z:a.z-r.z},0,t)===1/0){let V=(9+S*6)*(1+0.18*Math.sin(h*10)),it=C.createRadialGradient(I.x,I.y,0,I.x,I.y,V);it.addColorStop(0,"#fff"),it.addColorStop(0.17,"#ffdc85dd"),it.addColorStop(1,"#ff872300"),P(I.x-V,I.y-V,2*V,2*V,it),O(I.x-V,I.y,I.x+V,I.y,"#fff6")}}if(this.hurt>0){let I=Math.atan2(a.x-r.x,r.z-a.z)-n.yaw-Math.PI/2;C.beginPath(),C.arc(U,X,l*0.22,I-0.33,I+0.33),C.strokeStyle="rgba(255,64,32,"+this.hurt+")",C.lineWidth=6,C.stroke()}if(C.save(),C.translate(U,X),p&&S>0.68){let I=Math.min(U,X)*0.914;C.beginPath(),C.rect(-U,-X,o,l),C.arc(0,0,I,0,Math.PI*2,!0),C.fillStyle="#020406",C.fill("evenodd");let V=C.createRadialGradient(0,0,I*0.68,0,0,I);V.addColorStop(0,"#31566208"),V.addColorStop(0.85,"#0f232947"),V.addColorStop(1,"#000d"),C.beginPath(),C.arc(0,0,I,0,Math.PI*2),C.fillStyle=V,C.fill(),C.strokeStyle="#202a2c",C.lineWidth=5,C.stroke();let it=l/(2*Math.tan(T.fov*Math.PI/360))*0.001,st="#0b1113";for(let vt=0;vt<4;vt++){if(O(0,2,0,I,st,1),vt!==2)O(0,I*0.6,0,I,st,4);for(let ht=1;ht<=20;ht++){let kt=ht%5?2:5;O(-kt,ht*it,kt,ht*it,st,1)}C.rotate(Math.PI/2)}P(-1.2,-1.2,2.4,2.4,"#fd310d"),N("8×   /   MRAD",0,I*0.76,12,Fn)}else if(!p&&S>0.67)C.beginPath(),C.arc(0,0,2.15,0,Math.PI*2),C.fillStyle="#ff4525",C.shadowBlur=6,C.shadowColor="red",C.fill();else if(c&&!this.minimal)for(let I=0;I<4;I++)O(0,6,0,13,"#0008",3),O(0,6,0,13,Fn,1.4),C.rotate(Math.PI/2);if(this.hit>0){C.rotate(Math.PI/4);for(let I=0;I<4;I++)O(0,7,0,17,Ze,2.4),C.rotate(Math.PI/2)}if(C.restore(),this.flash>0&&!p&&S<0.68){let I=U+o*0.038,V=X+l*0.15,it=l*this.flash*1.67,st=C.createRadialGradient(I,V,0,I,V,it);st.addColorStop(0,"#fffbd6"),st.addColorStop(0.31,"#ffb4499c"),st.addColorStop(1,"#ff790000"),P(I-it,V-it,it*2,it*2,st)}if(this.flash>0)P(0,0,o,l,"rgba(255,211,128,"+this.flash*1.7+")");for(let I of["flash","hit","hurt"])this[I]=Math.max(0,this[I]-i);let j=Math.max(0,Math.ceil(t.timer)),W=String(Math.floor(j/60)).padStart(2,"0")+":"+String(j%60).padStart(2,"0");C.shadowColor="#000b",C.shadowBlur=4,P(U-115,19,230,45,"#060c10ca"),N(t.scores[e],U-88,50,23,Dc),N(t.scores[1-e],U+88,50,23,Ze),N(c?W:"ROUND "+t.round,U,48,18),N("FIRST TO 3",U,82,11);let J=u?d?"ROBBER":"HUNTER":"SNIPER DUEL",bt=u?d?t.loot?"Get to the exit":"Crack the vault":t.loot?"Stop the escape":"Defend the vault":"Eliminate the other sniper";if(N(J,32,43,14,Ze,"left"),N(bt,32,65,15,Fn,"left","Arial"),this.ping!=null)N(this.rival+"   /   "+(this.ping?this.ping+" ms":"…"),32,86,12,this.ping>160?Ze:Dc,"left");if(u&&c){let I=t.loot?t.escape:Js,V=Q(I.x,Ie(I.x,I.z)+1.45,I.z),it=Me(I,r);if(!m&&it>2.65){let st=_e(V.x,70,o-70),vt=_e(V.y,110,l-115),ht=Math.atan2(I.x-r.x,r.z-I.z)-n.yaw,kt=V.ok?st:Math.sin(ht)>0?o-73:73,Bt=V.ok?Math.abs(st-U)<90&&Math.abs(vt-X)<65?X-74:vt:X;P(kt-52,Bt-15,104,25,"#081217d9"),N((t.loot?"EXIT ":"VAULT ")+Math.round(it)+" m",kt,Bt+2,12,Ze),N(V.ok&&kt===V.x?"◇":Math.sin(ht)>0?"›":"‹",kt,Bt-18,22,Ze)}else if(d&&it<=2.65)P(U-132,X+50,264,35,"#0c1216ce"),N(t.loot?"HOLD E  /  EXTRACT":"HOLD E  /  OPEN VAULT",U,X+72,14),P(U-132,X+85,264*t.progress,4,Ze);if(!d&&t.progress)N(t.loot?"EXTRACTION IN PROGRESS":"VAULT BREACH",U,112,15,Ze)}if(N("+ "+r.hp,32,l-55,23,Fn,"left"),N(r.winded?"EXHAUSTED":r.steady?"BREATH HELD":"STAMINA",32,l-33,11,r.winded?Ze:Fn,"left"),P(32,l-24,140,4,"#ffffff44"),P(32,l-24,r.stamina*1.4,4,r.winded?Ze:Dc),c&&u){let I=wi.findIndex((V)=>Math.abs(V.x-r.x)<2.45&&Math.abs(V.z-r.z)<2.1);if(I>=0)N("E   /   "+(t.open[I]?"CLOSE":"OPEN")+" SHUTTER",U,X+102,14);if(Me(r,{x:13,z:0})<2.55)N("E   /   "+(t.power?"BLACKOUT      HOLD Q   /   CAMERA":"RESTORE POWER"),U,X+102,14)}if(this.minimal&&c)return;if(u){let I=Math.min(114,(o-64)/4);for(let[V,it]of re.entries()){let st=o-32-I*(4-V),vt=V===r.weapon;P(st,o<1120?91:26,I-4,35,vt?"#101a1fef":"#0d1319aa"),P(st,o<1120?126:61,I-4,vt?3:1,vt?Ze:"#ffffff51"),N(V+1,st+10,o<1120?113:48,12,vt?Ze:"#b9c4c9","left"),N(it.name.toUpperCase(),st+I*0.56,o<1120?113:48,12,vt?Fn:"#bbc7c9")}}N(y.name.toUpperCase()+"   /   "+y.tag.toUpperCase(),o-32,l-65,12,Fn,"right");let St=Math.min(6,148/y.capacity);for(let I=0;I<y.capacity;I++)P(o-32-(y.capacity-I)*St,l-20,St-1,5,I<r.ammo?r.ammo<=y.capacity*0.2?Ze:Fn:"#ffffff40");if(r.draw||r.reload)P(U-72,l-24,144*(1-(r.draw?r.draw/y.draw:r.reload/(r.reloadLength||y.reload))),3,Ze);if(N(String(r.ammo).padStart(2,"0")+"  /  "+String(r.spare).padStart(2,"0"),o-32,l-30,24,r.ammo?Fn:Ze,"right"),c){let I=r.draw?"DRAWING":r.reload?"RELOADING":!r.ammo?r.spare?"R   RELOAD":u?"EMPTY   /   SWITCH WEAPON":"EMPTY":r.cool&&p?"CYCLING BOLT":m&&!r.steady?"SHIFT   STEADY":!m&&t.timer>(u?142:112)?"SPACE / RMB   AIM      F / LMB   FIRE":"";N(I,U,l-33,12)}else if(t.phase==="ready"||t.phase==="result"&&t.timer<3.3)P(0,X-72,o,144,"#050e13ba"),N(t.phase==="ready"?J+"    /    "+Math.max(1,j):t.winner===-1?"DRAW":t.winner===e?"ROUND WON":"ROUND LOST",U,X+3,Math.min(40,o*0.052),Fn,"center","Arial"),N(t.phase==="ready"?bt:t.reason.toUpperCase(),U,X+35,16,Ze);C.shadowBlur=0}}function $x(t,e,n){let[i,s,r,a]=so(t,1),o=(u,d)=>Un(t,{...u,y:0.5},{x:d.x-u.x,y:0,z:d.z-u.z},0.41)===1/0;if(o(e,n))return[n];let l=[{x:e.x,z:e.z}],c=new Set;for(let u=0;u<l.length;u++){let d=l[u];if(Me(d,n)<3&&o(d,n)){let h=[n];while(d.parent)h.unshift(d),d=d.parent;while(h.length>1&&o(e,h[1]))h.shift();return h}for(let[h,_]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let g=Math.round(d.x)+h,y=Math.round(d.z)+_,p=g*1000+y;if(c.has(p)||g<i||g>s||y<r||y>a||$s(sn[t].boxes,g,y,0.46))continue;if(!o(d,{x:g,z:y}))continue;l.push({x:g,z:y,parent:d}),c.add(p)}}return[n]}var Uc=["Ghost","Reaper","Sentinel","Wildcard"],Fc=(t)=>Math.atan2(Math.sin(t),Math.cos(t)),zr=(t,e,n)=>t+Math.max(-n,Math.min(n,Fc(e-t))),co=(t,e)=>Math.atan2(e.x-t.x,t.z-e.z);function Kx(t,e,n){let i=Me(e,n),s={x:e.x,y:bn(e),z:e.z},r=sf(s,{x:n.x,y:bn(n)-0.13,z:n.z}),a=Un(t.mode,s,r,0,t)===1/0,o=Math.abs(Fc(co(e,n)-e.yaw)),l=a&&o<(e.scope>0.45?0.71:1.22)&&(t.mode!=="heist"||t.power||i<29||t.time-n.firedAt<0.34),c=t.time-n.firedAt<0.35?"shot":n.speed>1&&!n.low&&i<(n.speed>4?16:7)*(a?1:0.55)?"steps":null;return{seeing:l,hearing:c}}function vf(t=1,e=3){let n=0,i,s,r=[],a=0,o=null,l=0,c=0,u=0,d=0,h=0,_,g,y=0,p=0,m=0,S,T,w=[2.7,1.52,0.87][t];return(A)=>{let[b,f]=A.players,x=ai(f);x.x=x.z=0,x.use=x.low=x.reload=x.scope=x.focus=x.run=x.held=x.fire=!1;let R=A.mode==="heist",C=R&&A.robber===1;if(x.slot=void 0,n!==A.round)n=A.round,i=e===3?Math.floor(Math.random()*3):e,s=o=null,r=[],a=l=c=u=d=h=y=m=0,T=-1,g=100,_=!1,S=Math.random()<0.5?-1:1;if(A.phase!=="live")return x;let P=A.loot?A.escape||Nr:Js,{seeing:N,hearing:O}=Kx(A,f,b),U=re[f.weapon],X=Me(f,b);if(A.loot!==_)_=A.loot,s=null,o=null,a=0;if(a-=$t,h-=$t,d-=$t,l-=$t,m-=$t,N){let W=o;if(o={x:b.x,z:b.z,at:A.time},W&&A.time-W.at<0.04)o.vx=(b.x-W.x)/$t,o.vz=(b.z-W.z)/$t;l=3.2,u=0}else{if(O&&(O!=="shot"||T!==b.firedAt)){let W=O==="shot"?b.report:b;if(W){if(o={x:W.x+(Math.random()-0.5)*3,z:W.z+(Math.random()-0.5)*3,at:-1},O==="shot")T=b.firedAt;l=2.8,s=null}}if(u+=$t,u>0.21)c=0,y=0}if(g!==f.hp)g=f.hp,d=i===1?0.46:1.32,S*=-1,s=null;if(R&&!f.draw&&(!f.ammo&&!f.spare||N&&!f.ammo&&X<11&&f.weapon!==1&&f.inventory[1][0])){let W=[1,0,3,2].find((J)=>J!==f.weapon&&f.inventory[J].some(Boolean));if(W!==void 0)return x.slot=W,x}if(x.reload=!!f.spare&&(!f.ammo||!N&&u>2&&f.ammo<U.capacity*0.24),C&&Me(f,P)<2.38&&(!N||A.progress>0.5))return x.use=!0,x;if(N&&d<=0&&!f.reload&&!x.reload&&!f.draw&&h<=0){let W=X/U.velocity,J=[0.2,0.54,0.86][t],bt=Math.atan2(b.x-f.x+(o.vx||0)*W*J,f.z-b.z-(o.vz||0)*W*J),St=Math.atan2(bn(b)-bn(f)-0.235+Qs*W**2*0.5,X);if(x.yaw=zr(f.yaw,bt,$t*(2.2+t)),x.pitch=zr(f.pitch,St,$t*1.6),x.scope=x.focus=!0,Math.abs(Fc(x.yaw-bt))<0.09)c+=$t;if(!y&&c>w*(f.weapon===Ye?1:0.69)*(i===1?0.85:1))y=f.weapon===Ye?1:f.weapon===3?5:3,p=(Math.random()-0.5)*[1.9,1,0.61][t];if(y&&f.cool<0.0001){if(x.fire=!0,x.yaw+=p/Math.max(1,X),x.pitch-=f.kick*0.77,--y===0){if(c=0,h=i===1?0.42:0.95,i===0||f.weapon===Ye)d=1.35,S*=-1,s=null}}return x}if(R&&wi.some((W,J)=>!A.open[J]&&Math.abs(f.x-W.x)<2.4&&Math.abs(f.z-W.z)<1.8))x.use=!0;if(N&&(d>0||f.reload||h>0))return x.yaw=zr(f.yaw,co(f,b),0.09),x.x=S,x.low=!R||f.hp<40,x;if(!s||Me(f,s)<0.7||a<0){if(!R){let W=i===2?[[3,-78],[-7,-80],[10,-84]]:[[14,-73],[-9,-77],[-17,-68],[2,-79],[8,-66]],[J,bt]=W[Math.floor(Math.random()*W.length)];s={x:J,z:bt}}else if(C)s=P;else if(A.loot)s={x:P.x,z:P.z-2};else if(o&&l>0&&i!==2)s=o;else S*=-1,s={x:S*(i===2?5:11.8),z:i===2?-17:i===0?-5:9};r=$x(A.mode,f,s),a=C?4.2:2.8+Math.random()*2,m=0.25}while(r.length>1&&Me(f,r[0])<0.55)r.shift();let Q=r[0]||s,B=co(f,Q),j=l>0&&o?co(f,o):!R?Math.PI+Math.sin(A.time*0.88)*0.34:!C&&i===2?Math.PI+Math.sin(A.time)*0.6:B;if(x.yaw=zr(f.yaw,j,$t*3.5),x.pitch=zr(f.pitch,0,0.027),Me(f,Q)>0.28&&m<=0)x.z=Math.cos(B-x.yaw),x.x=Math.sin(B-x.yaw),x.run=R&&(C||i===1||A.loot)&&Me(f,s)>4;if(C&&Me(f,P)<2.35)x.x=x.z=0,x.use=!0;return x}}function Mf(t,e,n,i,s,r){let a=new WebSocket(t),o=!1;function l(h){if(!o)u(),r(h)}let c=setTimeout(()=>l("Room server timed out."),12000);function u(){o=!0,clearTimeout(c),a.close()}function d(h){if(a.readyState===1)a.send(JSON.stringify(h))}return a.onopen=()=>d({room:e}),a.onmessage=({data:h})=>{let _=JSON.parse(h);if(_.roomStatus==="waiting")clearTimeout(c),n(_.key);else if(_.roomStatus==="connected")clearTimeout(c),i();else if(_.roomStatus==="unavailable")l("Room unavailable. Check your code.");else s(_)},a.onclose=()=>l("Connection closed. Host a new match to play again."),a.onerror=()=>l("Room server unavailable."),{send:d,close:u}}var jx="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Sf=()=>[...crypto.getRandomValues(new Uint8Array(8))].map((t)=>jx[t%32]).join("");function bf(t,e,n,i,s,r=()=>{}){if(document.body.dataset.rooms==="lan")return Mf((location.protocol==="https:"?"wss://":"ws://")+location.host+"/rooms",t,e,n,i,s);let a=!1,o,l,c=!1,u,d=!t,h="coldbore-v3-"+(t||Sf());function _(m){if(!c)g(),s(m)}function g(){c=!0,clearTimeout(u),l?.close(),o?.destroy()}function y(m){if(l||c){m.close();return}l=m;let S=!1;r(d?"Friend joining. Establishing direct connection…":"Connecting directly to the host…"),clearTimeout(u);let T=()=>{if(c||l!==m)return;if(l=null,clearTimeout(u),m.close(),S){_("Your opponent left the room.");return}if(d)r("Connection failed. This code is still valid. Your friend can try again.");else if(!a)a=!0,r("Retrying direct connection…"),u=setTimeout(()=>{if(!c)y(o.connect(h,{reliable:!0,serialization:"json"}))},1500);else _("Direct connection failed. Ask your friend to host or try the LAN server.")};u=setTimeout(T,11500),m.on("open",()=>{if(c||l!==m)return;S=!0,clearTimeout(u),n()}),m.on("data",(w)=>{if(!c&&l===m&&w&&typeof w==="object")i(w)}),m.on("close",T),m.on("error",T)}function p(){if(c)return;if(!window.Peer||!window.RTCPeerConnection)return _("WebRTC unavailable. Open the game in a desktop browser.");o=new window.Peer(d?h:"cb-guest-"+Sf(),{debug:0}),o.on("open",()=>{if(d)clearTimeout(u),e(h.slice(12));else r("Looking up the room…"),y(o.connect(h,{reliable:!0,serialization:"json"}))}),o.on("disconnected",()=>{if(c||l?.open||o.destroyed)return;if(r("Reconnecting to room service…"),o.disconnected)o.reconnect()}),o.on("connection",(m)=>d?y(m):m.close()),o.on("error",(m)=>{if(!l?.open&&!c)_(m.type==="peer-unavailable"?"Room not found. Check your code.":"Room service unavailable. Try again on another network.")})}if(u=setTimeout(()=>_("Connection timed out. Check your network or ask your friend to host."),20000),window.Peer)queueMicrotask(p);else{let m=document.createElement("script");m.src="https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js",m.onload=p,m.onerror=()=>_("Online play requires a connection to PeerJS. Bot matches work offline."),document.head.append(m)}return{send(m){if(!l?.open)return;if(l.dataChannel?.bufferedAmount>65536&&(m.type==="state"&&m.g.phase==="live"&&!m.g.events.length||m.type==="input"&&!m.input.fire))return;l.send(m)},close:g}}var Rf,Wr=!1,ue=structuredClone(ef),uo=3,ms,fo,Ti,Oc=0,Bc=0,Bi="Rookie",Xr="Opponent",Gr=0,qc,zc=!1,Cf,If=new Ac,Pf=()=>Cc&&document.body.dataset.rooms!=="lan",Yc=!1,Zc=!1,Vr=0,kr=!1,je=0,kc=0,zi=!0,tr=!0,Jc=!1,$c=0,rt=(t)=>document.getElementById(t),ki=rt("ui"),zn=rt("panel"),Lf=rt("world"),oi,pt,Hr,kn=!1,Kt,oe=0,Je={},Ot=ai(),Oi=ai(),Gc=0,on=!1,Ue="duel",li=0,Hc=1,Kc=!1,jc=!1,xs=!1,Gi=!1,er=1,_s=0.65,On=0,ys=0,fn,Df,wf,ho=0,Tf=0,fs=0,Wc=0,Nf=0;try{Object.assign(ue,JSON.parse(localStorage.getItem("cb3")||"{}"))({mute:Gi,sense:er,volume:_s,wins:On,losses:ys,chosen:je,toggle:zi,replays:tr,callsign:Bi="Rookie"}={mute:Gi,sense:er,volume:_s,wins:On,losses:ys,chosen:je,toggle:zi,replays:tr,...JSON.parse(localStorage.getItem("cb1")||"{}")})}catch{}if(!Sn(je))je=0;function Vc(t=!1){if(innerWidth<960)return;try{Rf??=new bc(rt("preview")),Wr=t?"operator":"weapon",rt("showcase").hidden=!1,rt("caption").textContent=t?"Operator  /  "+ds(Bi):re[je].name+"   /   "+re[je].tag}catch{rt("showcase").hidden=!0}}function Uf(){if(rt("loadout"))Vc();pf(je,(t)=>{je=t,Vc(),pn()})}function pn(){try{localStorage.setItem("cb3",JSON.stringify(ue)),localStorage.setItem("cb1",JSON.stringify({mute:Gi,sense:er,volume:_s,wins:On,callsign:Bi,losses:ys,chosen:je,toggle:zi,replays:tr}))}catch{}}function Qc(){rt("audio").innerHTML='<svg><use href="#'+(Gi?"muted":"sound")+'"/></svg>'}function th(){if(!window.AudioContext)return;if(!fn)fn=new AudioContext,Ti=fn.createBiquadFilter(),Ti.type="lowpass",Ti.frequency.value=19500,Ti.connect(fn.destination),fetch("zero.mp3").then((t)=>t.arrayBuffer()).then((t)=>fn.decodeAudioData(t)).then((t)=>fo=t).catch(()=>rn("Extra effects unavailable")),fetch("field.mp3").then((t)=>t.arrayBuffer()).then((t)=>fn.decodeAudioData(t)).then((t)=>Df=t).catch(()=>rn("Audio could not load."));if(fn.state==="suspended")fn.resume()}function gs(t,e,n=1,i=1,s=0,r=0,a=Df){if(!a||Gi)return;let o=fn.createBufferSource(),l=fn.createGain();o.buffer=a,o.playbackRate.value=i,l.gain.value=_s*n;let c=fn.createStereoPanner();c.pan.value=_e(r,-1,1),o.connect(l).connect(c).connect(Ti),o.start(fn.currentTime+s,t,e)}function Ff(t){let e=pt.players[oe],n=t.x-e.x,i=t.z-e.z,s=Math.hypot(n,i);return[Math.min(1,12/(1+s*0.6)),Math.sin(Math.atan2(n,-i)-Ot.yaw)]}function ps(t,e,n=0,i=0,s=1){if(fo)gs(t*2,[1,0.57,1.94,0.83,1.02,1.15,1.56,1.96,1.97][t],e,s,i,n,fo)}function Of(t){for(let e of t){oi.effect(e,oe);let n=e.id===oe,[i,s]=Number.isFinite(e.x)?Ff(e):[1,0];if(e.type==="fire"){let r=(n?1:i*0.79)*(e.slot===3?0.85:1.52);if(fo){if(ps(e.slot,r,n?0:s),ps(e.slot,r*(Ue==="heist"?0.26:0.11),-s*0.55,Ue==="heist"?0.082:0.26,0.82),n)ps(4,0.38,0.64,e.slot===Ye?0.93:0.35)}else gs(0.175,0.6,r,re[e.slot].rate);if(n&&e.slot===Ye)gs(4.21,0.61,1.3,1,0.63)}if(e.type==="reload"&&n)gs(4.15,0.75,1.4,0.84),gs(4.15,0.7,1.4,0.93,re[e.slot].reload*0.73);if(e.type==="shatter")ps(6,i,s);if(e.type==="near"&&!n)ps(5,1,s);if(e.type==="blood"&&!n&&Ti){let r=fn.currentTime;Ti.frequency.cancelScheduledValues(r),Ti.frequency.setValueAtTime(1050,r),Ti.frequency.exponentialRampToValueAtTime(19500,r+0.75)}if(e.type==="alarm")rn("Vault breached   /   Cash in transit"),ps(8,0.67)}}function rn(t){rt("notice").textContent=t,clearTimeout(wf),wf=setTimeout(()=>rt("notice").textContent="",3400)}function wn(t,e,n=Gn,i="Cold Bore"){if(rt("showcase").hidden=!0,Wr=!1,ms=null,rt("career").disabled=!!pt||!!Kt,rt("settingsBtn").disabled=!!(on||Kt&&!pt),rt("help").disabled=!!(Kt&&!pt),ki.hidden=!1,ki.classList.toggle("ingame",!!pt),rt("home").hidden=!0,zn.hidden=!1,zn.innerHTML='<div class="eyebrow">'+i+"</div><h2>"+t+"</h2>"+e+(n?'<button class="back" id="back">← Back</button>':""),n)rt("back").onclick=n;zn.scrollTop=0}function Gn(){if(Kt?.close(),Kt=null,Wr=!1,rt("showcase").hidden=!0,ms=null,rt("career").disabled=!1,pt=null,on=!1,kn=!1,oe=0,document.exitPointerLock?.(),ki.hidden=!1,rt("settingsBtn").disabled=rt("help").disabled=!1,ki.className="",zn.hidden=!0,rt("home").hidden=!1,rt("record").textContent=On+ys?On+" W   /   "+ys+" L":"",location.hash)try{history.replaceState(null,"",location.pathname+location.search)}catch{}}var an=(t,e="go",n="act")=>'<button class="'+n+'" id="'+e+'">'+t+"</button>",Bn=(t,e,n,i)=>"<label>"+e+'<select id="'+t+'">'+n.map((s,r)=>"<option "+(r===i?"selected":"")+">"+s+"</option>").join("")+"</select></label>";function Qx(t){Ue=t;let e=Ue==="heist";if(wn(e?"Bank heist":"Sniper duel","<p>"+(e?"Rob the vault and extract with E, or stop the robber. Eliminations win the round. Switch weapons with 1–4.":"Find the glint on the opposite roof. Stay scoped to line up a shot, but your lens can give you away. First to three wins.")+"</p>"+(e?Bn("role","Open as",["Robber","Hunter"],li):"")+Bn("difficulty","Bot difficulty",["Recruit","Veteran","Elite"],Hc)+Bn("personality","Bot style",Uc,uo)+(e?Ic():"")+an("Start match →"),Gn,e?"Meridian Bank   /   vs bot":"Northline    /    vs bot"),rt("personality").onchange=(n)=>uo=n.target.selectedIndex,e)Uf();if(e)rt("role").onchange=(n)=>li=n.target.selectedIndex;rt("difficulty").onchange=(n)=>Hc=n.target.selectedIndex,rt("go").onclick=()=>{if(!Gf())return;qr(),Yr()}}function eh(t=""){if(wn("Private match",(document.body.dataset.rooms==="lan"?"<p>Both players must open this LAN server. Share the host’s network address and room code.</p>":"<p>Relay uses a shared test service. Game data is encrypted with the invite code. Direct mode shares network addresses. Use a nickname and invite trusted friends only.</p>")+'<label>Callsign<input type="text" id="callsign" maxlength="16" autocomplete="off"></label>'+(Pf()&&!t?Bn("transport","Connection",["Encrypted relay • beta","Direct"],zc?1:0):"")+Bn("mode","Mode",["Sniper duel","Bank heist"],Ue==="heist"?1:0)+'<div id="side"></div>'+an("Host match")+'<input type="text" id="code" placeholder="Room code" aria-label="Room code" maxlength="16" autocomplete="off">'+an("Join match","join","alt")),rt("callsign").value=ds(Bi),rt("callsign").oninput=(n)=>{Bi=n.target.value,pn()},rt("transport"))rt("transport").onchange=(n)=>zc=!!n.target.selectedIndex;let e=()=>{if(Ue=rt("mode").selectedIndex?"heist":"duel",rt("side").innerHTML=Ue==="heist"?Bn("role","Open as",["Robber","Hunter"],li):"",rt("role"))rt("role").onchange=(n)=>li=n.target.selectedIndex};if(rt("mode").onchange=e,e(),rt("go").onclick=()=>Af(""),rt("code").value=t,t)rt("go").hidden=!0,rt("mode").parentElement.hidden=!0,rt("side").hidden=!0,zn.querySelector("p").textContent="Your friend sent you an invite. Join to see the mode and role. Connect only to people you trust.";rt("join").onclick=()=>{let n=rt("code").value.trim().toUpperCase();if(!/^(?:[A-Z2-9]{8}|[A-Z2-9]{16})$/.test(n)){rn("Enter the full room code.");return}Af(n)},rt("code").onkeydown=(n)=>{if(n.code==="Enter")rt("join").click()}}function Af(t){if(!Gf())return;oe=t?1:0,Kc=jc=!1,rt("settingsBtn").disabled=rt("help").disabled=!0,wn("Connecting","<p>Contacting the room service…</p>"),Gr=0,Xr="Opponent";let n=Pf()&&(t?t.length===16:!zc)?Rc.bind(null,Cc):bf;qc=lf((i)=>Kt?.send(i),(i)=>Gr=i),Kt=n(t,(i)=>{wn("Room open",'<p>Send this code to your friend and keep this tab open.</p><input id="invite" readonly type="text">'+an("Copy invite link")+"<p>Waiting for opponent…</p>"),rt("invite").value=i,rt("go").onclick=async()=>{try{await navigator.clipboard.writeText((location.protocol==="file:"?"https://drewsephski.github.io/cold-bore/":location.href.split("#")[0])+"#"+i),rn("Invite link copied")}catch{rt("invite").select(),rn("Copy the selected room code.")}}},()=>{if(Kt.send({type:"name",name:ds(Bi)}),!oe)Kt.send({type:"setup",mode:Ue,role:li,name:ds(Bi)}),Bf()},ty,(i)=>{Gn(),wn("Disconnected",'<p id="connectionIssue"></p>'+an("Private match"),Gn),rt("connectionIssue").textContent=i,rt("go").onclick=()=>eh(t)},(i)=>{if(pt)return rn(i);let s=zn.querySelector("p");if(s)s.textContent=i})}function Bf(){wn("Match lobby","<p>"+(Ue==="heist"?"Bank heist. You start as the "+(li===oe?"robber":"hunter")+". Roles switch each round.":"Northline rooftop duel. First to three wins.")+"</p>"+(Ue==="heist"?Ic():"")+'<div class="row"><span id="players"></span><kbd id="peerStatus">IN LOBBY</kbd></div>'+an("Ready up")),zf(),Uf(),rt("go").onclick=()=>{if(Yr(),rt("loadout"))rt("loadout").disabled=!0;if(rt("go").disabled=!0,rt("go").textContent="Waiting for opponent",oe)Kt.send({type:"ready",slot:je});else Kt.send({type:"ready",slot:je}),Kc=!0,kf()}}function zf(){if(rt("players"))rt("players").textContent=ds(Bi)+"  /  "+Xr}function kf(){if(Kc&&jc)Kt.send({type:"begin",slot:je}),qr()}function ty(t){if(Vr=performance.now(),qc?.accept(t,Vr))return;if(t.type==="name"||t.type==="setup")Xr=ds(t.name),zf();if(t.type==="ready"&&rt("peerStatus"))rt("peerStatus").textContent="READY";if(t.type==="rematch"&&pt?.phase==="over"){Zc=!0,Hf();return}if(oe===1){if(t.type==="setup"&&!pt)Ue=t.mode==="heist"?"heist":"duel",li=t.role===1?1:0,Bf();if(t.type==="begin"&&!pt)kc=Sn(t.slot)?t.slot:0,qr();if(t.type==="state"&&pt&&!on&&Array.isArray(t.g?.players)&&t.g.players.length===2&&t.g.mode===Ue&&t.g.players.every((e)=>Sn(e?.weapon)&&[e.x,e.z,e.yaw,e.hp].every(Number.isFinite))&&Array.isArray(t.g.broken)&&Array.isArray(t.g.open)&&t.g.escape&&["live","ready","result","over"].includes(t.g.phase)&&Number.isFinite(t.g.time)&&Number.isFinite(t.g.timer)&&Array.isArray(t.g.scores)&&t.g.scores.length===2&&t.g.scores.every(Number.isInteger)&&Array.isArray(t.g.stats)&&t.g.stats.length===2&&Array.isArray(t.g.events)&&t.g.events.every((e)=>!!e&&(!["fire","reload"].includes(e.type)||Sn(e.slot)))&&(!t.g.replay||Sn(t.g.replay.slot))){if(t.g.time<pt.time&&t.g.phase!=="ready")return;pt=t.g,nh(),Of(pt.events),pt.events=[]}}else{if(t.type==="ready"&&!pt)kc=Sn(t.slot)?t.slot:0,jc=!0,kf();if(t.type==="input"&&pt&&t.round===pt.round){let e=ai(t.input);e.fire||=Oi.fire,Oi=e,Nf=performance.now()+500}}}function Gf(){th();try{return oi??=new Nc,oi.configure(ue),oi.load(Ue),!0}catch(t){return console.error(t),rn("WebGL 2 is required. Enable hardware acceleration or try another browser."),!1}}function nh(){if(Gc===pt.round)return;if(Gc=pt.round,Jc=!1,Hr&&pt.mode==="heist")pt.loadout[1]=[0,3,1,2][(pt.round-1)%4];Je={},Ot=ai(pt.players[oe]),Ot.scope=!1,Ot.fire=!1,Ot.z=0,Ot.x=0,Oi=ai({yaw:pt.players[1-oe].yaw})}function qr(){oi.load(Ue),Vr=performance.now(),kr=Yc=Zc=!1,$c=Ue==="heist"?je:Ye;let t=[je,Kt?kc:0];pt=rf(Ue,li,oe?t.reverse():t),Hr=Kt?null:vf(Hc,uo),If.reset(),Cf=Kt?new Ec:null,Gc=0,on=!1,kn=!1,ho=0,fs=0,Wc=0,Oc=0,Bc=0,nh(),ki.hidden=!0}function Xc(){if(xs)return;xs=!0,rn("Mouse capture unavailable. Move to aim, use arrow keys to turn.")}function Yr(){th(),xs=!1;try{Lf.requestPointerLock()?.catch(Xc)}catch{Xc()}}document.onpointerlockerror=Xc;function Zr(){if(!pt||on)return;kn=!0,Je={},Ot=ai({yaw:Ot.yaw,pitch:Ot.pitch}),wn(Kt?"Match live":"Paused","<p>"+(Kt?"The online round continues while this menu is open.":"Take a breath. The round clock is stopped.")+"</p>"+an("Resume")+an("Controls","guide","alt")+an("Leave match","quit","alt"),null),rt("go").onclick=()=>{kn=!1,ki.hidden=!0,Yr()},rt("guide").onclick=ih,rt("quit").onclick=Gn}function Hf(){if(!Yc||!Zc)return;li=1-li,qr()}function ey(){on=!0,document.exitPointerLock?.();let t=pt.scores[oe]>=3;if(t)On++;else ys++;let e=pt.stats[oe];nf(ue,Ue,[pt.scores[oe],pt.scores[1-oe]],e,Kt?Xr:Uc[uo]),pn();let i=[["Accuracy",(e.shots?Math.round(100*e.hits/e.shots):0)+"%"],["Shots landed",e.hits+" / "+e.shots],["Headshots",e.headshots],["Damage",e.damage],["Longest elimination",e.longest||0],...pt.mode==="heist"?[["Extractions",e.extractions]]:[]].map(([s,r])=>'<div class="row">'+s+"<kbd>"+String(r).replace(/[^0-9% /]/g,"")+"</kbd></div>").join("");wn(t?"Victory":"Defeat","<p>Final score &nbsp; "+pt.scores[oe]+" – "+pt.scores[1-oe]+"</p>"+i+an(Kt?"Request rematch":"Play again")+an("Main menu","quit","alt"),null,"Match complete"),rt("go").onclick=()=>{if(Yr(),!Kt){qr();return}Yc=!0,Kt.send({type:"rematch"}),rt("go").disabled=!0,rt("go").textContent="Waiting for rematch",Hf()},rt("quit").onclick=Gn}function ih(){if(Kt&&!pt)return;wn("Controls",[["Move / Look","Movement keys / Mouse or arrows"],["Inspect weapon","Hold I"],["Security booth","Hold Q / E for power"],["Shutters","E"],["Aim",(zi?"Tap":"Hold")+" Space / Hold RMB"],["Fire","F / Left click"],["Heist weapons","1  2  3  4"],["Skip shot replay","Enter"],["Sprint / Steady scope","Hold Shift"],["Crouch","Hold C"],["Reload","R"],["Vault / Extract","Hold E"],["Pause / Release mouse","Esc"]].map(([t,e])=>'<div class="row">'+t+"<kbd>"+e+"</kbd></div>").join("")+"<p>At 160 m a round takes about 0.2 s and drops 20 cm. Lead moving targets. An M-24 hit to the head or chest is lethal.</p>",pt?Zr:Gn),zn.insertAdjacentHTML("afterbegin",an("Edit bindings","bind","alt")),rt("bind").onclick=nr}function nr(){wn("Key bindings",Object.keys(js).map((t)=>'<div class="row">'+js[t]+'<button class="key" data-k="'+t+'"></button></div>').join("")+an("Restore defaults","reset","alt"),ih);for(let t of zn.querySelectorAll(".key")){let e=t.dataset.k;t.textContent=(ue.binds[e]||e).replace("Key",""),t.onclick=()=>{nr(),ms=e,zn.querySelector('[data-k="'+e+'"]').textContent="PRESS KEY"}}rt("reset").onclick=()=>{ue.binds={},pn(),nr()}}function ny(){let t=ue.totals;wn("Service record",[["Matches",On+ys],["Wins",On],["Accuracy",Math.round(100*t.hits/Math.max(1,t.shots))+"%"],["Headshots",t.headshots],["Longest elimination",t.longest+" m"],["Extractions",t.extractions]].map(([e,n])=>'<div class="row">'+e+"<kbd>"+n+"</kbd></div>").join("")+Bn("skin","Sleeve finish",["Olive",On>=1?"Arctic":"Arctic · win 1",On>=3?"Carbon":"Carbon · win 3"],ue.skin)+'<p>Recent matches</p><div id="recent"></div>',Gn,"Career   /   This device");for(let[e,n]of[0,1,3].entries())rt("skin").options[e].disabled=On<n;rt("skin").onchange=(e)=>{ue.skin=e.target.selectedIndex,pn()};for(let e of ue.past){let n=document.createElement("div");n.className="row",n.textContent=e.mode.toUpperCase()+"  /  "+e.opponent+"    "+e.score.join(" – "),rt("recent").append(n)}if(Vc(!0),!ue.past.length)rt("recent").textContent="Complete a match to see your history."}rt("career").onclick=ny;function iy(){if(on||Kt&&!pt)return;wn("Settings",'<label>Mouse speed <input id="sensitivity" type="range" min=".15" max="3" step=".05" value="'+er+'"></label><label>Volume<input id="volume" type="range" min="0" max="1" step=".05" value="'+_s+'"></label>'+Bn("aimMode","Space to aim",["Toggle","Hold"],zi?0:1)+Bn("replays","Shot replays",["On","Off"],tr?0:1)+Bn("quality","Graphics",["Performance","Balanced","Cinematic"],ue.quality)+Bn("minimal","HUD",["Standard","Minimal"],ue.minimal?1:0)+'<label>Field of view<input id="fov" type="range" min="55" max="92" value="'+ue.fov+'"></label>'+re.map((e,n)=>"<label>"+e.name+' aim speed<input type="range" min=".3" max="2" step=".05" id="ads'+n+'" value="'+ue.ads[n]+'"></label>').join("")+an("Key bindings","bind","alt"),pt?Zr:Gn),rt("bind").onclick=nr;function t(){pn(),oi?.configure(ue)}rt("fov").oninput=(e)=>{ue.fov=+e.target.value,t()},rt("quality").onchange=(e)=>{ue.quality=e.target.selectedIndex,t()},rt("minimal").onchange=(e)=>{ue.minimal=!!e.target.selectedIndex,t()},re.forEach((e,n)=>rt("ads"+n).oninput=(i)=>{ue.ads[n]=+i.target.value,pn()}),rt("aimMode").onchange=(e)=>{zi=e.target.selectedIndex===0,Je.aimLatch=!1,pn()},rt("replays").onchange=(e)=>{tr=e.target.selectedIndex===0,pn()},rt("sensitivity").oninput=(e)=>{er=+e.target.value,pn()},rt("volume").oninput=(e)=>{_s=+e.target.value,Gi=!_s,Qc(),pn()}}document.querySelectorAll("[data-go]").forEach((t)=>t.onclick=()=>t.dataset.go==="online"?eh():Qx(t.dataset.go));rt("help").onclick=ih;rt("settingsBtn").onclick=iy;rt("audio").onclick=()=>{Gi=!Gi,Qc(),th(),pn()};rt("full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{rn("Fullscreen unavailable")}};window.onresize=()=>oi?.resize();document.oncontextmenu=(t)=>{if(pt)t.preventDefault()};document.onpointerlockchange=()=>{if(document.pointerLockElement)xs=!1;else if(pt&&!on&&!xs)Zr()};window.onblur=()=>{if(pt&&!kn&&!on)document.exitPointerLock?.(),Zr()};document.onkeydown=(t)=>{if(ms){if(t.preventDefault(),t.code==="Escape")return nr();if(!/^(Key[A-Z]|Space|ShiftLeft)$/.test(t.code))return rn("Use a letter, Space or left Shift.");let i=ro(t.code,ue.binds);if(js[i])ue.binds[i]=ue.binds[ms]||ms;ue.binds[ms]=t.code,pn(),nr();return}let e=ro(t.code,ue.binds);if(t.code==="Escape"){if(pt&&!kn&&!on)document.exitPointerLock?.(),Zr();else if(!ki.hidden&&!zn.hidden&&rt("back"))rt("back").click()}let n=/^(Digit|Numpad)[1-4]$/.test(t.code)?Number(t.code.at(-1))-1:-1;if(!pt&&!zn.hidden&&rt("loadout")&&!rt("loadout").disabled&&n>=0){rt("loadout").querySelectorAll("button")[n].click();return}if(pt&&!kn&&!on){if(!t.metaKey&&!t.ctrlKey&&!t.altKey&&t.code!=="Tab")t.preventDefault();if(t.code==="Enter"&&pt.phase==="result")Jc=!0;if(t.repeat)return;if(n>=0&&pt.mode==="heist")$c=n,Je.aimLatch=!1;if(e==="KeyF")Ot.fire=!0;tf(Je,e,zi)}};document.onkeyup=(t)=>Je[ro(t.code,ue.binds)]=!1;document.onmousemove=(t)=>{if(!pt||kn||on||!xs&&!document.pointerLockElement)return;let e=0.002*er*(Ot.scope?re[pt.players[oe].weapon].scale*ue.ads[pt.players[oe].weapon]:1);Ot.yaw+=t.movementX*e,Ot.pitch=_e(Ot.pitch-t.movementY*e,-1.47,1.47)};Lf.onmousedown=(t)=>{if(!pt||kn||on)return;if(!document.pointerLockElement&&!xs){Yr();return}if(Je["Mouse"+t.button]=!0,t.button===0)Ot.fire=!0};document.onmouseup=(t)=>{Je["Mouse"+t.button]=!1};function sy(){let t=(e)=>Number(!!Je["Key"+e]);if(Object.assign(Ot,Qd(Je,zi)),Ot.slot=$c,Ot.z=t("W")-t("S"),Ot.x=t("D")-t("A"),Ot.run=Ot.focus=!!(Je.ShiftLeft||Je.ShiftRight),Ot.low=!!t("C"),Ot.reload=!!t("R"),Ot.use=!!t("E"),Ot.inspect=!!t("I")&&!Ot.held&&!Ot.fire,Ot.camera=!!t("Q")&&Ue==="heist"&&pt.power&&Math.hypot(pt.players[oe].x-13,pt.players[oe].z)<2.6,Ot.camera)Ot.fire=Ot.held=Ot.scope=!1,Ot.z=Ot.x=0}function Wf(t){requestAnimationFrame(Wf);let e=Math.min((t-Tf)/1000,0.16);if(Tf=t,Wr&&!pt&&!ki.hidden)Rf?.draw(t,je,Wr==="operator");if(!pt||on||kn&&!Kt)return;if(sy(),!kn){let s=e*(Ot.scope?0.27:1.9);Ot.yaw+=s*((Je.ArrowRight?1:0)-(Je.ArrowLeft?1:0)),Ot.pitch=_e(Ot.pitch+s*((Je.ArrowUp?1:0)-(Je.ArrowDown?1:0)),-1.47,1.47)}if(Kt)qc.tick(t);if(Kt&&t-Vr>2500){if(!kr)rn("Waiting for opponent…"),kr=!0;if(t-Vr>23000){Gn(),rn("Connection lost. Return to Private match to reconnect.");return}if(t-fs>500)Kt.send({type:"heartbeat"}),fs=t;return}if(kr)kr=!1,rn("Opponent connected");if(oe===0){ho+=e;while(ho>=$t){if(Kt&&t>Nf)Oi=ai({yaw:Oi.yaw,pitch:Oi.pitch});let s=Hr?Hr(pt):Oi;if(Hr&&pt.mode==="heist"&&pt.phase==="ready")s.slot=pt.loadout[1];of(pt,[Ot,s],Cf,Kt?[0,Gr+65]:null),ho-=$t,Ot.fire=Oi.fire=!1,nh()}if(Kt&&(t-fs>(Kt.kind==="relay"?78:32)||pt.events.length||pt.phase==="over"))Kt.send({type:"state",g:pt}),fs=t;Of(pt.events),pt.events=[]}else if(t-fs>(Kt.kind==="relay"?78:28)||Ot.fire)Kt.send({type:"input",input:Ot,round:pt.round}),fs=t,Ot.fire=!1;let n=pt.players[oe];if(n.speed>0.1&&pt.time>Wc&&pt.phase==="live")gs(5.2,0.42,0.43,0.84+Math.random()*0.25),Wc=pt.time+(n.speed>4?0.29:0.5);let i=pt.players[1-oe];if(pt.phase==="live"){if(i.speed>1&&!i.low&&pt.time>Bc){let[s,r]=Ff(i);if(Math.hypot(i.x-n.x,i.z-n.z)<18)gs(5.2,0.4,s*0.45,0.92,0,r);Bc=pt.time+(i.speed>4?0.29:0.51)}if(n.stamina<27&&pt.time>Oc)ps(7,0.66),Oc=pt.time+2.45}if(oi.ping=Kt?Gr:null,oi.rival=Kt?Xr:"",oi.draw(Kt&&oe?If.draw(pt,oe,Ot,e,t,Gr):pt,oe,Ot,e,tr&&!Jc),pt.phase==="over")ey()}Qc();var Ef=location.hash.slice(1).toUpperCase();if(/^(?:[A-Z2-9]{8}|[A-Z2-9]{16})$/.test(Ef))eh(Ef);else Gn();requestAnimationFrame(Wf);})();
