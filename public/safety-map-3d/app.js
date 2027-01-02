var Ze=[981109.3268005924,1.8312125761633646e6];var Rf=0,_h=1,Cf=2;var Ms=1,If=2,gr=3,Vi=0,$e=1,xe=2,ai=0,xr=1,ba=2,yh=3,Mh=4,fl=5;var bs=100,Pf=101,Lf=102,Nf=103,dl=104,Df=200,Sa=201,Uf=202,Ff=203,bh=204,Sh=205,Of=206,Bf=207,zf=208,kf=209,Hf=210,Gf=211,Vf=212,Wf=213,Xf=214,Lo=0,No=1,Do=2,js=3,Uo=4,Fo=5,Oo=6,Bo=7,wh=0,qf=1,Yf=2,Ln=0,Eh=1,Th=2,Ah=3,Rh=4,wa=5,Ch=6,Ih=7;var Ph=300,wi=301,Wi=302,Ea=303,Ta=304,zo=1e3,ti=1001,ko=1002,we=1003,pl=1004;var Lh=1005;var Be=1006,$f=1007;var En=1008;var on=1009,Nh=1010,Dh=1011,vr=1012,ml=1013,Yn=1014,Ke=1015,$n=1016,gl=1017,xl=1018,Ss=1020,Uh=35902,Fh=35899,Oh=1021,Bh=1022,Tn=1023,ni=1026,oi=1027,vl=1028,_l=1029,Xi=1030,yl=1031;var Ml=1033,Aa=33776,Ra=33777,Ca=33778,Ia=33779,bl=35840,Sl=35841,wl=35842,El=35843,Tl=36196,Al=37492,Rl=37496,Cl=37488,Il=37489,Pa=37490,Pl=37491,Ll=37808,Nl=37809,Dl=37810,Ul=37811,Fl=37812,Ol=37813,Bl=37814,zl=37815,kl=37816,Hl=37817,Gl=37818,Vl=37819,Wl=37820,Xl=37821,ql=36492,Yl=36494,$l=36495,Zl=36283,Jl=36284,La=36285,Kl=36286;var Jr=2300,Ho=2301,Co=2302,oh=2303,lh=2400,ch=2401,hh=2402;var Zf=3200,zh=3201;var jl=0,Jf=1,Ei="",Ne="srgb",fs="srgb-linear",Kr="linear",_e="srgb";var Io=7680;var Kf=519,jf=512,Qf=513,td=514,kh=515,ed=516,nd=517,Hh=518,Gh=519,Vh=35044,Wh=35048;var ws="300 es",In=2e3,Qs=2001;function sm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rm.Float16Array=Float16Array);function am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function id(){let i=tr("canvas");return i.style.display="block",i}var Gu={},er=null;function jr(...i){let t="THREE."+i.shift();er?er("log",t,...i):console.log(t,...i)}function sd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=sd(i);let t="THREE."+i.shift();if(er)er("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=sd(i);let t="THREE."+i.shift();if(er)er("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ei(...i){let t=i.join(" ");t in Gu||(Gu[t]=!0,Yt(...i))}function rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ad={[Lo]:Lo,[Do]:Oo,[Uo]:Uo,[js]:Fo,[No]:No,[Oo]:Do,[Bo]:Bo,[Fo]:js},ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vu=1234567,qr=Math.PI/180,nr=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Xh(i,t){return(i%t+t)%t}function om(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lm(i,t,e){return i!==t?(e-i)/(t-i):0}function Yr(i,t,e){return(1-e)*i+e*t}function cm(i,t,e,n){return Yr(i,t,1-Math.exp(-e*n))}function hm(i,t=1){return t-Math.abs(Xh(i,t*2)-t)}function um(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function dm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function pm(i,t){return i+Math.random()*(t-i)}function mm(i){return i*(.5-Math.random())}function gm(i){i!==void 0&&(Vu=i);let t=Vu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xm(i){return i*qr}function vm(i){return i*nr}function _m(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ym(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Na(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ql(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ql(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _r={DEG2RAD:qr,RAD2DEG:nr,generateUUID:Ti,clamp:re,euclideanModulo:Xh,mapLinear:om,inverseLerp:lm,lerp:Yr,damp:cm,pingpong:hm,smoothstep:um,smootherstep:fm,randInt:dm,randFloat:pm,randFloatSpread:mm,seededRandom:gm,degToRad:xm,radToDeg:vm,isPowerOfTwo:_m,ceilPowerOfTwo:ym,floorPowerOfTwo:Na,setQuaternionFromProperEuler:Mm,normalize:Yh,denormalize:qh},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},De=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*x;g<0&&(u=-u,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+x*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fc.copy(this).projectOnVector(t),this.sub(Fc)}reflect(t){return this.sub(Fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new F,Wu=new De,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],M=s[4],b=s[7],T=s[2],S=s[5],v=s[8];return r[0]=a*x+o*_+l*T,r[3]=a*g+o*M+l*S,r[6]=a*m+o*b+l*v,r[1]=c*x+h*_+f*T,r[4]=c*g+h*M+f*S,r[7]=c*m+h*b+f*v,r[2]=u*x+d*_+p*T,r[5]=u*g+d*M+p*S,r[8]=u*m+d*b+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oc.makeScale(t,e)),this}rotate(t){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oc.makeRotation(-t)),this}translate(t,e){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new Qt,Xu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){let i={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fs]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}var fe=bm();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,Go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=tr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sm=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bc(s[a].image)):r.push(Bc(s[a]))}else r=Bc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var wm=0,zc=new F,rn=class i extends ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=Be,a=En,o=Tn,l=on,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Ti(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zo:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zo:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Ph;rn.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(d+1)/2,T=(m+1)/2,S=(h+u)/4,v=(f+x)/4,y=(p+g)/4;return M>b&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=v/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Be,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Qr=class extends Ge{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new sr(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Wo=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,x,g)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Em,t,Tm)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ni.crossVectors(n,_n),Ni.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ni.crossVectors(n,_n)),Ni.normalize(),ja.crossVectors(_n,Ni),s[0]=Ni.x,s[4]=ja.x,s[8]=_n.x,s[1]=Ni.y,s[5]=ja.y,s[9]=_n.y,s[2]=Ni.z,s[6]=ja.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],M=n[7],b=n[11],T=n[15],S=s[0],v=s[4],y=s[8],R=s[12],A=s[1],L=s[5],P=s[9],C=s[13],D=s[2],N=s[6],B=s[10],O=s[14],V=s[3],G=s[7],Z=s[11],W=s[15];return r[0]=a*S+o*A+l*D+c*V,r[4]=a*v+o*L+l*N+c*G,r[8]=a*y+o*P+l*B+c*Z,r[12]=a*R+o*C+l*O+c*W,r[1]=h*S+f*A+u*D+d*V,r[5]=h*v+f*L+u*N+d*G,r[9]=h*y+f*P+u*B+d*Z,r[13]=h*R+f*C+u*O+d*W,r[2]=p*S+x*A+g*D+m*V,r[6]=p*v+x*L+g*N+m*G,r[10]=p*y+x*P+g*B+m*Z,r[14]=p*R+x*C+g*O+m*W,r[3]=_*S+M*A+b*D+T*V,r[7]=_*v+M*L+b*N+T*G,r[11]=_*y+M*P+b*B+T*Z,r[15]=_*R+M*C+b*O+T*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=l*d-c*u,M=o*d-c*f,b=o*u-l*f,T=a*d-c*h,S=a*u-l*h,v=a*f-o*h;return e*(x*_-g*M+m*b)-n*(p*_-g*T+m*S)+s*(p*M-x*T+m*v)-r*(p*b-x*S+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*o-n*a,M=e*l-s*a,b=e*c-r*a,T=n*l-s*o,S=n*c-r*o,v=s*c-r*l,y=h*x-f*p,R=h*g-u*p,A=h*m-d*p,L=f*g-u*x,P=f*m-d*x,C=u*m-d*g,D=_*C-M*P+b*L+T*A-S*R+v*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/D;return t[0]=(o*C-l*P+c*L)*N,t[1]=(s*P-n*C-r*L)*N,t[2]=(x*v-g*S+m*T)*N,t[3]=(u*S-f*v-d*T)*N,t[4]=(l*A-a*C-c*R)*N,t[5]=(e*C-s*A+r*R)*N,t[6]=(g*b-p*v-m*M)*N,t[7]=(h*v-u*b+d*M)*N,t[8]=(a*P-o*A+c*y)*N,t[9]=(n*A-e*P-r*y)*N,t[10]=(p*S-x*b+m*_)*N,t[11]=(f*b-h*S-d*_)*N,t[12]=(o*R-a*L-l*y)*N,t[13]=(e*L-n*R+s*y)*N,t[14]=(x*M-p*T-g*_)*N,t[15]=(h*T-f*M+u*_)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,x=a*h,g=a*f,m=o*f,_=l*c,M=l*h,b=l*f,T=n.x,S=n.y,v=n.z;return s[0]=(1-(x+m))*T,s[1]=(d+b)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(u+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+M)*v,s[9]=(g-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,f=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===In)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=In,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===In)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new F,Hn=new de,Em=new F(0,0,0),Tm=new F(1,1,1),Ni=new F,ja=new F,_n=new F,Yu=new de,$u=new De,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $u.setFromEuler(this),this.setFromQuaternion($u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Am=0,Zu=new F,Bs=new De,mi=new de,Qa=new F,zr=new F,Rm=new F,Cm=new De,Ju=new F(1,0,0),Ku=new F(0,1,0),ju=new F(0,0,1),Qu={type:"added"},Im={type:"removed"},zs={type:"childadded",child:null},kc={type:"childremoved",child:null},Hc=!0,Gc=!0,mn=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Mn,n=new De,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Qt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Gc,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Ju,t)}rotateY(t){return this.rotateOnAxis(Ku,t)}rotateZ(t){return this.rotateOnAxis(ju,t)}translateOnAxis(t,e){return Zu.copy(t).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ju,t)}translateY(t){return this.translateOnAxis(Ku,t)}translateZ(t){return this.translateOnAxis(ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(zr,Qa,this.up):mi.lookAt(Qa,zr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(mi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qu),zs.child=t,this.dispatchEvent(zs),zs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Im),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Cm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc=t}};mn.DEFAULT_UP=new F(0,1,0);var be=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pm={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},as={h:0,s:0,l:0};function Vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Xh(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vc(a,r,t+1/3),this.g=Vc(a,r,t),this.b=Vc(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=od[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return fe.workingToColorSpace(sn.copy(this),t),Math.round(re(sn.r*255,0,255))*65536+Math.round(re(sn.g*255,0,255))*256+Math.round(re(sn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ne){fe.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(as),Gn.s===0&&(Gn.h=as.h),as.s===0&&(as.h=Gn.h);let n=Yr(Gn.h,as.h,e),s=Yr(Gn.s,as.s,e),r=Yr(Gn.l,as.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Bt;Bt.NAMES=od;var ea=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bn=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new F,gi=new F,Wc=new F,xi=new F,ks=new F,Hs=new F,tf=new F,Xc=new F,qc=new F,Yc=new F,$c=new ge,Zc=new ge,Jc=new ge,na=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),gi.subVectors(n,e),Wc.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(gi),l=Vn.dot(Wc),c=gi.dot(gi),h=gi.dot(Wc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return $c.setScalar(0),Zc.setScalar(0),Jc.setScalar(0),$c.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,n),Jc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($c,r.x),a.addScaledVector(Zc,r.y),a.addScaledVector(Jc,r.z),a}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),gi.subVectors(t,e),Vn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ks.subVectors(s,n),Hs.subVectors(r,n),Xc.subVectors(t,n);let l=ks.dot(Xc),c=Hs.dot(Xc);if(l<=0&&c<=0)return e.copy(n);qc.subVectors(t,s);let h=ks.dot(qc),f=Hs.dot(qc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ks,a);Yc.subVectors(t,r);let d=ks.dot(Yc),p=Hs.dot(Yc);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Hs,o);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return tf.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(tf,o);let m=1/(g+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(ks,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),eo.subVectors(this.max,kr),Gs.subVectors(t.a,kr),Vs.subVectors(t.b,kr),Ws.subVectors(t.c,kr),!Kc(Lm,Gs,Vs,Ws,eo)))return!1;Di.subVectors(Vs,Gs),Ui.subVectors(Ws,Vs),os.subVectors(Gs,Ws);let e=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-os.z,os.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,os.z,0,-os.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-os.y,os.x,0];return Kc(e,Gs,Vs,Ws,eo)?(no.crossVectors(Di,Ui),e=[no.x,no.y,no.z],Kc(e,Gs,Vs,Ws,eo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vi=[new F,new F,new F,new F,new F,new F,new F,new F],Wn=new F,to=new si,Gs=new F,Vs=new F,Ws=new F,Di=new F,Ui=new F,os=new F,kr=new F,eo=new F,no=new F,ls=new F,Lm=[1,0,0,0,1,0,0,0,1];function Kc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ls.fromArray(i,r);let o=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Oe=new F,io=new pt,Nm=0,ee=class extends ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?Ql(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yh(t,this.array)}};var ar=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var or=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dm=new si,Hr=new F,jc=new F,vn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(jc)),this.expandByPoint(Hr.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Um=0,Cn=new de,Qc=new mn,Xs=new F,yn=new si,Gr=new si,jn=new F,so=new F,ro=new F,ce=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sm(t)?or:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Qc.lookAt(t),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,yn.min),ro.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(so.addVectors(yn.min,Gr.min),ro.addVectors(yn.max,Gr.max),yn.expandByPoint(so),yn.expandByPoint(ro)):(yn.expandByPoint(Gr.min),yn.expandByPoint(Gr.max))}yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),jn.add(Xs)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new F,l[R]=new F;let h=new F,f=new F,u=new F,d=new pt,p=new pt,x=new pt,g=new F,m=new F;function _(R,A,L){c[R]=c[A]=c[L]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,L),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,L),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(P),o[R].add(g),o[A].add(g),o[L].add(g),l[R].add(m),l[A].add(m),l[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let L=M[R],P=L.start,C=L.count;for(let D=P,N=Math.min(t.count,P+C);D<N;D+=3)_(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new F,T=new F,S=new F,v=new F;function y(R){S.fromBufferAttribute(s,R),v.copy(S);let A=o[R];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),T.crossVectors(v,A);let P=T.dot(l[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,P)}for(let R=0,A=n.count;R<A;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)jn.fromBufferAttribute(t,e),jn.normalize(),t.setXYZ(e,jn.x,jn.y,jn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new ee(u,h,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ef(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ef(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ef(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var dn=new F,ds=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ql(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yh(t,this.data.array)}},th=new F,Fm=new F,Om=new Qt,Xn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=th.subVectors(n,e).cross(Fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Om.getNormalMatrix(t),s=this.coplanarPoint(th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bm=0,Mi=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=xr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=Sh,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _i=new F,eh=new F,ao=new F,oo=new F,ia=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){eh.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),oo.copy(this.origin).sub(eh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(eh).addScaledVector(ao,u),d}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,M=n.z-a.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h),v,y,R,A,L,P,C,D,N,B,O,V;if(b>=T&&b>=S?(R=l,P=f,N=p,V=m,l>=0?(v=c,y=h,A=u,L=d,C=x,D=g,B=_,O=M):(v=h,y=c,A=d,L=u,C=g,D=x,B=M,O=_)):T>=S?(R=c,P=u,N=x,V=_,c>=0?(v=h,y=l,A=d,L=f,C=g,D=p,B=M,O=m):(v=l,y=h,A=f,L=d,C=p,D=g,B=m,O=M)):(R=h,P=d,N=g,V=M,h>=0?(v=l,y=c,A=f,L=u,C=p,D=x,B=m,O=_):(v=c,y=l,A=u,L=f,C=x,D=p,B=_,O=m)),R===0)return null;let G=v/R,Z=y/R,W=1/R,it=A-G*P,St=L-Z*P,H=C-G*N,ct=D-Z*N,wt=B-G*V,zt=O-Z*V,$=wt*ct-zt*H,nt=it*zt-St*wt,Nt=H*St-ct*it;if(s){if($<0||nt<0||Nt<0)return null}else if(($<0||nt<0||Nt<0)&&($>0||nt>0||Nt>0))return null;let Pt=$+nt+Nt;if(Pt===0)return null;let Lt=W*($*P+nt*N+Nt*V);return(Pt>0?Lt<0:Lt>0)?null:this.at(Lt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bi=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nf=new de,cs=new ia,lo=new vn,sf=new F,co=new F,ho=new F,uo=new F,rf=new F,af=new F,of=new F,fo=new pt,po=new pt,mo=new pt,nh=new ge,go=new ge,lf=new F,xo=new F,$t=class extends mn{constructor(t=new ce,e=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(nh.fromBufferAttribute(a[c],e),o?go.addScaledVector(nh,f):go.addScaledVector(nh.sub(n),f))}n.add(go)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(lo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(lo,sf)===null||cs.origin.distanceToSquared(sf)>(t.far-t.near)**2))&&(nf.copy(r).invert(),cs.copy(t.ray).applyMatrix4(nf),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,T=M;b<T;b+=3){let S=o.getX(b),v=o.getX(b+1),y=o.getX(b+2);s=vo(this,m,t,n,c,h,f,S,v,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),M=o.getX(g+1),b=o.getX(g+2);s=vo(this,a,t,n,c,h,f,_,M,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,T=M;b<T;b+=3){let S=b,v=b+1,y=b+2;s=vo(this,m,t,n,c,h,f,S,v,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,M=g+1,b=g+2;s=vo(this,a,t,n,c,h,f,_,M,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function zm(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vi,o),l===null)return null;xo.copy(o),xo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xo);return c<e.near||c>e.far?null:{distance:c,point:xo.clone(),object:i}}function vo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,co),i.getVertexAttribute("position",l,ho),i.getVertexAttribute("position",c,uo);let h=zm(i,t,e,n,co,ho,uo,lf);if(h){let f=new F;na.getBarycoord(lf,co,ho,uo,f),s&&(i.getVertexAttribute("uv",o,fo),i.getVertexAttribute("uv",l,po),i.getVertexAttribute("uv",c,mo),h.uv=new pt().addScaledVector(fo,f.x).addScaledVector(po,f.y).addScaledVector(mo,f.z)),r&&(i.getVertexAttribute("uv1",o,fo),i.getVertexAttribute("uv1",l,po),i.getVertexAttribute("uv1",c,mo),h.uv1=new pt().addScaledVector(fo,f.x).addScaledVector(po,f.y).addScaledVector(mo,f.z)),a&&(i.getVertexAttribute("normal",o,rf),i.getVertexAttribute("normal",l,af),i.getVertexAttribute("normal",c,of),h.normal=new F().addScaledVector(rf,f.x).addScaledVector(af,f.y).addScaledVector(of,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};na.getNormal(co,ho,uo,u.normal),h.face=u,h.barycoord=f}return h}var ps=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=we,h=we,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new de,cf=new de,_o=[],hf=new si,km=new de,Vr=new $t,Wr=new vn,Oi=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),hf.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Wr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),cf.multiplyMatrices(n,qs),Vr.matrixWorld=cf,Vr.raycast(t,_o);for(let a=0,o=_o.length;a<o;a++){let l=_o[a];l.instanceId=r,l.object=this,e.push(l)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,vl,Ke));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hs=new vn,Hm=new pt(.5,.5),yo=new F,Bi=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],M=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,m-p,T-_).normalize(),s[1].setComponents(c+a,d+h,m+p,T+_).normalize(),s[2].setComponents(c+o,d+f,m+x,T+M).normalize(),s[3].setComponents(c-o,d-f,m-x,T-M).normalize(),n)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,d-u,m-g,T-b).normalize();else if(s[4].setComponents(c-l,d-u,m-g,T-b).normalize(),e===In)s[5].setComponents(c+l,d+u,m+g,T+b).normalize();else if(e===Qs)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=Hm.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uf=new de,Xo=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(uf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qo=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ff=new de,uh=new ia,Mo=new vn,bo=new F,sa=class extends mn{constructor(t=new ce,e=new qo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,t.ray.intersectsSphere(Mo)===!1)return;ff.copy(s).invert(),uh.copy(t.ray).applyMatrix4(ff);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let g=c.getX(p);bo.fromBufferAttribute(f,g),df(bo,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)bo.fromBufferAttribute(f,p),df(bo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function df(i,t,e,n,s,r,a){let o=uh.distanceSqToPoint(i);if(o<e){let l=new F;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ra=class extends rn{constructor(t=[],e=wi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Je=class extends rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends rn{constructor(t,e,n=Yn,s,r,a,o=we,l=we,c,h=ni,f=1){if(h!==ni&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},aa=class extends Si{constructor(t,e=Yn,n=wi,s,r,a=we,o=we,l,c=ni){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oa=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pn=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function p(x,g,m,_,M,b,T,S,v,y,R){let A=b/v,L=T/y,P=b/2,C=T/2,D=S/2,N=v+1,B=y+1,O=0,V=0,G=new F;for(let Z=0;Z<B;Z++){let W=Z*L-C;for(let it=0;it<N;it++){let St=it*A-P;G[x]=St*_,G[g]=W*M,G[m]=D,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[m]=S>0?1:-1,h.push(G.x,G.y,G.z),f.push(it/v),f.push(1-Z/y),O+=1}}for(let Z=0;Z<y;Z++)for(let W=0;W<v;W++){let it=u+W+N*Z,St=u+W+N*(Z+1),H=u+(W+1)+N*(Z+1),ct=u+(W+1)+N*Z;l.push(it,St,ct),l.push(St,H,ct),V+=6}o.addGroup(d,V,R),d+=V,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var la=class i extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new F,h=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ve=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(d,2));function _(){let b=new F,T=new F,S=0,v=(e-t)/n;for(let y=0;y<=r;y++){let R=[],A=y/r,L=A*(e-t)+t;for(let P=0;P<=s;P++){let C=P/s,D=C*l+o,N=Math.sin(D),B=Math.cos(D);T.x=L*N,T.y=-A*n+g,T.z=L*B,f.push(T.x,T.y,T.z),b.set(N,v,B).normalize(),u.push(b.x,b.y,b.z),d.push(C,1-A),R.push(p++)}x.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let A=x[R][y],L=x[R+1][y],P=x[R+1][y+1],C=x[R][y+1];(t>0||R!==0)&&(h.push(A,L,C),S+=3),(e>0||R!==r-1)&&(h.push(L,P,C),S+=3)}c.addGroup(m,S,0),m+=S}function M(b){let T=p,S=new pt,v=new F,y=0,R=b===!0?t:e,A=b===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,g*A,0),u.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let P=0;P<=s;P++){let D=P/s*l+o,N=Math.cos(D),B=Math.sin(D);v.x=R*B,v.y=g*A,v.z=R*N,f.push(v.x,v.y,v.z),u.push(0,A,0),S.x=N*.5+.5,S.y=B*.5*A+.5,d.push(S.x,S.y),p++}for(let P=0;P<s;P++){let C=T+P,D=L+P;b===!0?h.push(D,D+1,C):h.push(D+1,D,C),y+=3}c.addGroup(m,y,b===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cr=class i extends Ve{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new de;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},hr=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yo=class extends hr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var pf=new F,mf=new F,ih=new $h,sh=new $h,rh=new $h,$o=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(mf.subVectors(s[0],s[1]).add(s[0]),c=mf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),ih.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,g),sh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,g),rh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),sh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),rh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Gm(i,t){let e=1-i;return e*e*t}function Vm(i,t){return 2*(1-i)*i*t}function Wm(i,t){return i*i*t}function $r(i,t,e,n){return Gm(i,t)+Vm(i,e)+Wm(i,n)}function Xm(i,t){let e=1-i;return e*e*e*t}function qm(i,t){let e=1-i;return 3*e*e*i*t}function Ym(i,t){return 3*(1-i)*i*i*t}function $m(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return Xm(i,t)+qm(i,e)+Ym(i,n)+$m(i,s)}var ca=class extends Sn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends Sn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends Sn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Sn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Sn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Sn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y),$r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(gf(o,l.x,c.x,h.x,f.x),gf(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},fh=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:$o,CubicBezierCurve:ca,CubicBezierCurve3:Zo,EllipseCurve:hr,LineCurve:ha,LineCurve3:Jo,QuadraticBezierCurve:ua,QuadraticBezierCurve3:Ko,SplineCurve:fa}),jo=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ms=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ca(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new hr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gs=class extends ms{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ms().fromJSON(s))}return this}};function Zm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ld(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=tg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return da(r,a,e,o,l,c,0),a}function ld(i,t,e,n,s){let r;if(s===ug(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xf(a/n|0,i[a],i[a+1],r);return r&&ur(r,r.next)&&(ma(r),r=r.next),r}function xs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Ce(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function da(i,t,e,n,s,r,a){if(!i)return;!a&&r&&rg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Km(i,n,s,r):Jm(i)){t.push(l.i,i.i,c.i),ma(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=jm(xs(i),t),da(i,t,e,n,s,r,2)):a===2&&Qm(i,t,e,n,s,r):da(xs(i),t,e,n,s,r,1);break}}}function Jm(i){let t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Xr(s,o,r,l,a,c,p.x,p.y)&&Ce(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Km(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ce(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),g=Math.max(h,f,u),m=dh(d,p,t,e,n),_=dh(x,g,t,e,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=m&&b&&b.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Xr(o,h,l,f,c,u,M.x,M.y)&&Ce(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Xr(o,h,l,f,c,u,b.x,b.y)&&Ce(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Xr(o,h,l,f,c,u,M.x,M.y)&&Ce(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Xr(o,h,l,f,c,u,b.x,b.y)&&Ce(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function jm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ur(n,s)&&hd(n,e,e.next,s)&&pa(n,s)&&pa(s,n)&&(t.push(n.i,e.i,s.i),ma(e),ma(e.next),e=i=s),e=e.next}while(e!==i);return xs(e)}function Qm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lg(a,o)){let l=ud(a,o);a=xs(a,a.next),l=xs(l,l.next),da(a,t,e,n,s,r,0),da(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ld(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(og(c))}s.sort(eg);for(let r=0;r<s.length;r++)e=ng(s[r],e);return e}function eg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ng(i,t){let e=ig(i,t);if(!e)return t;let n=ud(e,i);return xs(n,n.next),xs(e,e.next)}function ig(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ur(i,e))return e;do{if(ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);pa(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&sg(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function sg(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function rg(i,t,e,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ag(s)}function ag(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function og(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&cd(i,t,e,n,s,r,a,o)}function lg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cg(i,t)&&(pa(i,t)&&pa(t,i)&&hg(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||ur(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){let s=wo(Ce(i,t,e)),r=wo(Ce(i,t,n)),a=wo(Ce(e,n,i)),o=wo(Ce(e,n,t));return!!(s!==r&&a!==o||s===0&&So(i,e,t)||r===0&&So(i,n,t)||a===0&&So(e,i,n)||o===0&&So(e,t,n))}function So(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wo(i){return i>0?1:i<0?-1:0}function cg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pa(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function hg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ud(i,t){let e=ph(i.i,i.x,i.y),n=ph(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xf(i,t,e,n){let s=ph(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ph(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ug(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var mh=class{static triangulate(t,e,n=2){return Zm(t,e,n)}},us=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];vf(t),_f(n,t);let a=t.length;e.forEach(vf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_f(n,e[l]);let o=mh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _f(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var fr=class i extends ce{constructor(t=new gs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:fg,M,b=!1,T,S,v,y;if(m){M=m.getSpacedPoints(h),b=!0,u=!1;let j=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,j),S=new F,v=new F,y=new F}u||(g=0,d=0,p=0,x=0);let R=o.extractPoints(c),A=R.shape,L=R.holes;!us.isClockWise(A)&&(A=A.reverse());for(let j=0,ut=L.length;j<ut;j++){let lt=L[j];us.isClockWise(lt)&&(L[j]=lt.reverse())}function C(j){let lt=10000000000000001e-36,vt=j[0];for(let ot=1;ot<=j.length;ot++){let te=ot%j.length,kt=j[te],ie=kt.x-vt.x,ae=kt.y-vt.y,pe=ie*ie+ae*ae,z=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(vt.x),Math.abs(vt.y)),Ie=lt*z*z;if(pe<=Ie){j.splice(te,1),ot--;continue}vt=kt}}C(A),L.forEach(C);let D=L.length,N=A;for(let j=0;j<D;j++){let ut=L[j];A=A.concat(ut)}function B(j,ut,lt){return ut||qt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ut,lt)}let O=A.length;function V(j,ut,lt){let vt,ot,te,kt=j.x-ut.x,ie=j.y-ut.y,ae=lt.x-j.x,pe=lt.y-j.y,z=kt*kt+ie*ie,Ie=kt*pe-ie*ae;if(Math.abs(Ie)>Number.EPSILON){let oe=Math.sqrt(z),ye=Math.sqrt(ae*ae+pe*pe),mt=ut.x-ie/oe,Pe=ut.y+kt/oe,Xt=lt.x-pe/ye,Kt=lt.y+ae/ye,I=((Xt-mt)*pe-(Kt-Pe)*ae)/(kt*pe-ie*ae);vt=mt+kt*I-j.x,ot=Pe+ie*I-j.y;let w=vt*vt+ot*ot;if(w<=2)return new pt(vt,ot);te=Math.sqrt(w/2)}else{let oe=!1;kt>Number.EPSILON?ae>Number.EPSILON&&(oe=!0):kt<-Number.EPSILON?ae<-Number.EPSILON&&(oe=!0):Math.sign(ie)===Math.sign(pe)&&(oe=!0),oe?(vt=-ie,ot=kt,te=Math.sqrt(z)):(vt=kt,ot=ie,te=Math.sqrt(z/2))}return new pt(vt/te,ot/te)}let G=[];for(let j=0,ut=N.length,lt=ut-1,vt=j+1;j<ut;j++,lt++,vt++)lt===ut&&(lt=0),vt===ut&&(vt=0),G[j]=V(N[j],N[lt],N[vt]);let Z=[],W,it=G.concat();for(let j=0,ut=D;j<ut;j++){let lt=L[j];W=[];for(let vt=0,ot=lt.length,te=ot-1,kt=vt+1;vt<ot;vt++,te++,kt++)te===ot&&(te=0),kt===ot&&(kt=0),W[vt]=V(lt[vt],lt[te],lt[kt]);Z.push(W),it=it.concat(W)}let St;if(g===0)St=us.triangulateShape(N,L);else{let j=[],ut=[];for(let lt=0;lt<g;lt++){let vt=lt/g,ot=d*Math.cos(vt*Math.PI/2),te=p*Math.sin(vt*Math.PI/2)+x;for(let kt=0,ie=N.length;kt<ie;kt++){let ae=B(N[kt],G[kt],te);nt(ae.x,ae.y,-ot),vt===0&&j.push(ae)}for(let kt=0,ie=D;kt<ie;kt++){let ae=L[kt];W=Z[kt];let pe=[];for(let z=0,Ie=ae.length;z<Ie;z++){let oe=B(ae[z],W[z],te);nt(oe.x,oe.y,-ot),vt===0&&pe.push(oe)}vt===0&&ut.push(pe)}}St=us.triangulateShape(j,ut)}let H=St.length,ct=p+x;for(let j=0;j<O;j++){let ut=u?B(A[j],it[j],ct):A[j];b?(v.copy(T.normals[0]).multiplyScalar(ut.x),S.copy(T.binormals[0]).multiplyScalar(ut.y),y.copy(M[0]).add(v).add(S),nt(y.x,y.y,y.z)):nt(ut.x,ut.y,0)}for(let j=1;j<=h;j++)for(let ut=0;ut<O;ut++){let lt=u?B(A[ut],it[ut],ct):A[ut];b?(v.copy(T.normals[j]).multiplyScalar(lt.x),S.copy(T.binormals[j]).multiplyScalar(lt.y),y.copy(M[j]).add(v).add(S),nt(y.x,y.y,y.z)):nt(lt.x,lt.y,f/h*j)}for(let j=g-1;j>=0;j--){let ut=j/g,lt=d*Math.cos(ut*Math.PI/2),vt=p*Math.sin(ut*Math.PI/2)+x;for(let ot=0,te=N.length;ot<te;ot++){let kt=B(N[ot],G[ot],vt);nt(kt.x,kt.y,f+lt)}for(let ot=0,te=L.length;ot<te;ot++){let kt=L[ot];W=Z[ot];for(let ie=0,ae=kt.length;ie<ae;ie++){let pe=B(kt[ie],W[ie],vt);b?nt(pe.x,pe.y+M[h-1].y,M[h-1].x+lt):nt(pe.x,pe.y,f+lt)}}}wt(),zt();function wt(){let j=s.length/3;if(u){let ut=0,lt=O*ut;for(let vt=0;vt<H;vt++){let ot=St[vt];Nt(ot[2]+lt,ot[1]+lt,ot[0]+lt)}ut=h+g*2,lt=O*ut;for(let vt=0;vt<H;vt++){let ot=St[vt];Nt(ot[0]+lt,ot[1]+lt,ot[2]+lt)}}else{for(let ut=0;ut<H;ut++){let lt=St[ut];Nt(lt[2],lt[1],lt[0])}for(let ut=0;ut<H;ut++){let lt=St[ut];Nt(lt[0]+O*h,lt[1]+O*h,lt[2]+O*h)}}n.addGroup(j,s.length/3-j,0)}function zt(){let j=s.length/3,ut=0;$(N,ut),ut+=N.length;for(let lt=0,vt=L.length;lt<vt;lt++){let ot=L[lt];$(ot,ut),ut+=ot.length}n.addGroup(j,s.length/3-j,1)}function $(j,ut){let lt=j.length;for(;--lt>=0;){let vt=lt,ot=lt-1;ot<0&&(ot=j.length-1);for(let te=0,kt=h+g*2;te<kt;te++){let ie=O*te,ae=O*(te+1),pe=ut+vt+ie,z=ut+ot+ie,Ie=ut+ot+ae,oe=ut+vt+ae;Pt(pe,z,Ie,oe)}}}function nt(j,ut,lt){l.push(j),l.push(ut),l.push(lt)}function Nt(j,ut,lt){Lt(j),Lt(ut),Lt(lt);let vt=s.length/3,ot=_.generateTopUV(n,s,vt-3,vt-2,vt-1);Tt(ot[0]),Tt(ot[1]),Tt(ot[2])}function Pt(j,ut,lt,vt){Lt(j),Lt(ut),Lt(vt),Lt(ut),Lt(lt),Lt(vt);let ot=s.length/3,te=_.generateSideWallUV(n,s,ot-6,ot-3,ot-2,ot-1);Tt(te[0]),Tt(te[1]),Tt(te[3]),Tt(te[1]),Tt(te[2]),Tt(te[3])}function Lt(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Tt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return dg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fh[s.type]().fromJSON(s)),new i(n,t.options)}},fg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-f),new pt(u,1-p),new pt(x,1-m)]:[new pt(o,1-l),new pt(h,1-f),new pt(d,1-p),new pt(g,1-m)]}};function dg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var an=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*u-a;for(let M=0;M<c;M++){let b=M*f-r;p.push(b,-_,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,b=_+c*(m+1),T=_+1+c*(m+1),S=_+1+c*m;d.push(M,b,S),d.push(b,T,S)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ga=class i extends ce{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new F,p=new pt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,M=_,b=_+n+1,T=_+n+2,S=_+1;o.push(M,b,S),o.push(b,T,S)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ri=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new F,u=new F,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],M=m/n,b=a+M*o,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let R=y/e,A=s+R*r;f.x=-S*Math.cos(A),f.y=T,f.z=S*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(R+v,1-M),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let M=h[m][_+1],b=h[m][_],T=h[m+1][_],S=h[m+1][_+1];(m!==0||a>0)&&d.push(M,b,S),(m!==n-1||l<Math.PI)&&d.push(b,T,S)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(yf(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(yf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function yf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var fd={clone:Es,merge:ln},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=pg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zi=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Re=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dr=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qo=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Eo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=t,o=2*e-n;break;case hh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=t,l=2*n-e;break;case hh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,b=d*g-d*x;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+_*a[c+T]+M*a[l+T]+b*a[f+T];return r}},el=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},nl=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},il=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*u+p*2,_=f[m],M=f[m+1],b=t*u+p*2,T=h[b],S=h[b+1],v=vg(n,e,_,T,s);r[p]=dd(v,x,M,S,g)}return r}};function dd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=dd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=xg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Eo(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ho:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Eo(this.settings)&&(Mf(this.settings.inTangents,t),Mf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Eo(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&am(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Eo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function bf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Ho;var Hi=class extends wn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Jr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="color";var rl=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="number";var al=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)De.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends wn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Jr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="vector";var Po={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Sf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Sf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ll=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pd=new ll,pr=class{constructor(t){this.manager=t!==void 0?t:pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=new WeakMap,cl=class extends pr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Po.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=$s.get(a);f===void 0&&(f=[],$s.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=tr("img");function l(){h(),e&&e(this);let f=$s.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}$s.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Po.remove(`image:${t}`);let u=$s.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}$s.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Po.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var va=class extends pr{constructor(t){super(t)}load(t,e,n,s){let r=new rn,a=new cl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},_a=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ya=class extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ah=new de,wf=new F,Ef=new F,hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(wf),Ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},To=new F,Ao=new De,Qn=new F,vs=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Ao,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,Qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(To,Ao,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new F,Tf=new pt,Af=new pt,pn=class extends vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Tf,Af),e.subVectors(Af,Tf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _s=class extends vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gh=class extends hl{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ys=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zs=-90,Js=1,mr=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new pn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let a=new pn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let o=new pn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let l=new pn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new pn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ul=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jh="\\[\\]\\.:\\/",_g=new RegExp("["+Jh+"]","g"),Kh="[^"+Jh+"]",yg="[^"+Jh.replace("\\.","")+"]",Mg=/((?:WC+[\/:])*)/.source.replace("WC",Kh),bg=/(WCOD+)?/.source.replace("WCOD",yg),Sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),Eg=new RegExp("^"+Mg+bg+Sg+wg+"$"),Tg=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],xh=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(t){let e=Eg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(e.objectIndex)||Ro.includes(s)||Ro.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=xh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i1=new Float32Array(1);var vh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function jh(i,t,e,n){let s=Ag(n);switch(e){case Oh:return i*t;case vl:return i*t/s.components*s.byteLength;case _l:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case yl:return i*t*2/s.components*s.byteLength;case Bh:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Ml:return i*t*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case El:return Math.max(i,16)*Math.max(t,8)/4;case bl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case Al:case Cl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rl:case Pa:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ql:case Yl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zl:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ag(i){switch(i){case on:case Nh:return{byteLength:1,components:1};case vr:case Dh:case $n:return{byteLength:2,components:1};case gl:case xl:return{byteLength:2,components:4};case Yn:case ml:case Ke:return{byteLength:4,components:1};case Uh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lg(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dg=`#ifdef USE_ALPHAHASH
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
#endif`,Ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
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
#endif`,kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hg=`#ifdef USE_BATCHING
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
#endif`,Gg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qg=`#ifdef USE_IRIDESCENCE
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
#endif`,Yg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n0=`#define PI 3.141592653589793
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
} // validated`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ANISOTROPY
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,I0=`uniform sampler2D dfgLUT;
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
}`,P0=`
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nx=`uniform sampler2D t2D;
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
}`,Dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform float backgroundBlurriness;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,av=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Ng,alphahash_pars_fragment:Dg,alphamap_fragment:Ug,alphamap_pars_fragment:Fg,alphatest_fragment:Og,alphatest_pars_fragment:Bg,aomap_fragment:zg,aomap_pars_fragment:kg,batching_pars_vertex:Hg,batching_vertex:Gg,begin_vertex:Vg,beginnormal_vertex:Wg,bsdfs:Xg,iridescence_fragment:qg,bumpmap_pars_fragment:Yg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Zg,clipping_planes_pars_vertex:Jg,clipping_planes_vertex:Kg,color_fragment:jg,color_pars_fragment:Qg,color_pars_vertex:t0,color_vertex:e0,common:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:a0,emissivemap_pars_fragment:o0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:f0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:w0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:x0,fog_pars_fragment:v0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:y0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:b0,lights_pars_begin:S0,lights_toon_fragment:E0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:R0,lights_physical_fragment:C0,lights_physical_pars_fragment:I0,lights_fragment_begin:P0,lights_fragment_maps:L0,lights_fragment_end:N0,lightprobes_pars_fragment:D0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:B0,map_fragment:z0,map_pars_fragment:k0,map_particle_fragment:H0,map_particle_pars_fragment:G0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:$0,morphtarget_vertex:Z0,normal_fragment_begin:J0,normal_fragment_maps:K0,normal_pars_fragment:j0,normal_pars_vertex:Q0,normal_vertex:tx,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ax,packing:ox,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:hx,dithering_pars_fragment:ux,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:vx,skinning_pars_vertex:_x,skinning_vertex:yx,skinnormal_vertex:Mx,specularmap_fragment:bx,specularmap_pars_fragment:Sx,tonemapping_fragment:wx,tonemapping_pars_fragment:Ex,transmission_fragment:Tx,transmission_pars_fragment:Ax,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Nx,backgroundCube_vert:Dx,backgroundCube_frag:Ux,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:zx,distance_vert:kx,distance_frag:Hx,equirect_vert:Gx,equirect_frag:Vx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:$x,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:Kx,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:tv,meshphong_frag:ev,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:av,points_frag:ov,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},Fa=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ai});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===En&&(e.minFilter=Be),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},nc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new $t(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===wi||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=gd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=md(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=md(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ic(i,t,e){return new Fa(i,{minFilter:En,generateMipmaps:t,type:$n,colorSpace:fs,depthBuffer:e})}function br(i,t,e){return new Ye({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:$e,blending:ai,depthTest:!1,depthWrite:!1})}function md(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gd(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fv=256,xd=256,dv=512,eu=class{constructor(t){this._cubeMapGenerator=new nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Na(6/r),16),fv),o=Math.min(2*a,xd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ic(a,!1,!1),n.texture.minFilter=Be);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pv());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wi||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Na(s),xd),dv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pv(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},ci={basic:{uniforms:ln([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ln([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ln([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ln([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ln([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ln([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ln([Ct.points,Ct.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ln([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ln([Ct.common,Ct.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ln([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ln([Ct.sprite,Ct.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:ln([Ct.common,Ct.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:ln([Ct.lights,Ct.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};ci.physical={uniforms:ln([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var tc={r:0,b:0,g:0},mv=new de,Od=new Qt;Od.set(-1,0,0,0,1,0,0,0,1);function gv(i,t,e,n,s,r){let a=new Bt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function x(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===wi||v===Wi||v===Ea||v===Ta)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let y=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==y){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new eu(i)),v.renderTarget=p.fromTexture(S,y,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function m(T){let S=!1,v=x(T);v===null?M(a,o):v&&v.isColor&&(M(v,1),S=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,S){let v=x(S);v&&v.isCubeTexture?(c===void 0&&(c=new $t(new Pn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Es(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Od),c.material.toneMapped=fe.getTransfer(v.colorSpace)!==_e,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $t(new an(2,2),new Ye({name:"BackgroundMaterial",uniforms:Es(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,S){T.getRGB(tc,Zh(i)),e.buffers.color.setClear(tc.r,tc.g,tc.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,M(a,o)},render:m,addToRenderList:_,dispose:b}}function xv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,P,C,D,N){let B=!1,O=f(L,D,C,P);r!==O&&(r=O,c(r.object)),B=d(L,D,C,N),B&&p(L,D,C,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(L,P,C,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,P,C,D){let N=D.wireframe===!0,B=n[P.id];B===void 0&&(B={},n[P.id]=B);let O=L.isInstancedMesh===!0?L.id:0,V=B[O];V===void 0&&(V={},B[O]=V);let G=V[C.id];G===void 0&&(G={},V[C.id]=G);let Z=G[N];return Z===void 0&&(Z=u(l()),G[N]=Z),Z}function u(L){let P=[],C=[],D=[];for(let N=0;N<e;N++)P[N]=0,C[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:D,object:L,attributes:{},index:null}}function d(L,P,C,D){let N=r.attributes,B=P.attributes,O=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let W=N[G],it=B[G];if(it===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),W===void 0||W.attribute!==it||it&&W.data!==it.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function p(L,P,C,D){let N={},B=P.attributes,O=0,V=C.getAttributes();for(let G in V)if(V[G].location>=0){let W=B[G];W===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let it={};it.attribute=W,W&&W.data&&(it.data=W.data),N[G]=it,O++}r.attributes=N,r.attributesNum=O,r.index=D}function x(){let L=r.newAttributes;for(let P=0,C=L.length;P<C;P++)L[P]=0}function g(L){m(L,0)}function m(L,P){let C=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;C[L]=1,D[L]===0&&(i.enableVertexAttribArray(L),D[L]=1),N[L]!==P&&(i.vertexAttribDivisor(L,P),N[L]=P)}function _(){let L=r.newAttributes,P=r.enabledAttributes;for(let C=0,D=P.length;C<D;C++)P[C]!==L[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function M(L,P,C,D,N,B,O){O===!0?i.vertexAttribIPointer(L,P,C,N,B):i.vertexAttribPointer(L,P,C,D,N,B)}function b(L,P,C,D){x();let N=D.attributes,B=C.getAttributes(),O=P.defaultAttributeValues;for(let V in B){let G=B[V];if(G.location>=0){let Z=N[V];if(Z===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),Z!==void 0){let W=Z.normalized,it=Z.itemSize,St=t.get(Z);if(St===void 0)continue;let H=St.buffer,ct=St.type,wt=St.bytesPerElement,zt=ct===i.INT||ct===i.UNSIGNED_INT||Z.gpuType===ml;if(Z.isInterleavedBufferAttribute){let $=Z.data,nt=$.isInterleavedBuffer===!0?$.stride:$.itemSize,Nt=Z.offset;if($.isInstancedInterleavedBuffer||$.isInstancedBufferAttribute){for(let Pt=0;Pt<G.locationSize;Pt++)m(G.location+Pt,$.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)g(G.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Pt=0;Pt<G.locationSize;Pt++)M(G.location+Pt,it/G.locationSize,ct,W,nt*wt,(Nt+it/G.locationSize*Pt)*wt,zt)}else{if(Z.isInstancedBufferAttribute){for(let $=0;$<G.locationSize;$++)m(G.location+$,Z.meshPerAttribute);L.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let $=0;$<G.locationSize;$++)g(G.location+$);i.bindBuffer(i.ARRAY_BUFFER,H);for(let $=0;$<G.locationSize;$++)M(G.location+$,it/G.locationSize,ct,W,it*wt,it/G.locationSize*$*wt,zt)}}else if(O!==void 0){let W=O[V];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(G.location,W);break;case 3:i.vertexAttrib3fv(G.location,W);break;case 4:i.vertexAttrib4fv(G.location,W);break;default:i.vertexAttrib1fv(G.location,W)}}}}_()}function T(){R();for(let L in n){let P=n[L];for(let C in P){let D=P[C];for(let N in D){let B=D[N];for(let O in B)h(B[O].object),delete B[O];delete D[N]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let C in P){let D=P[C];for(let N in D){let B=D[N];for(let O in B)h(B[O].object),delete B[O];delete D[N]}}delete n[L.id]}function v(L){for(let P in n){let C=n[P];for(let D in C){let N=C[D];if(N[L.id]===void 0)continue;let B=N[L.id];for(let O in B)h(B[O].object),delete B[O];delete N[L.id]}}}function y(L){for(let P in n){let C=n[P],D=L.isInstancedMesh===!0?L.id:0,N=C[D];if(N!==void 0){for(let B in N){let O=N[B];for(let V in O)h(O[V].object),delete O[V];delete N[B]}delete C[D],Object.keys(C).length===0&&delete n[P]}}}function R(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function vv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _v(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Tn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===$n&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==on&&v!==Ke&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:T,samples:S}}function yv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,M=_*4,b=m.clippingState||null;l.value=b,b=h(p,u,M,d);for(let T=0;T!==M;++T)b[T]=e[T];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,b=d;M!==x;++M,b+=4)a.copy(f[M]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var vd=256,Mv=3,bv=20,Bd=256,zd=16,Sv=3,wv=new F,Ev=new Bt,Mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=wv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Ev));let g=new mr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vd,Na(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===Wi?this._setSize(t.image.length===0?vd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ic(t,!1,!1),n=Math.log2(t)-Mv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ic(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tv(),this._integrationMaterial=Av());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Sv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Rv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Tv(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bd}u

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
	`)}function Av(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zd}},`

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
	`)}function Rv(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bv}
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
	`)}function Cv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ea||d===Ta)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Fa(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ea||d===Ta,x=d===wi||d===Wi;if(p||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Mr(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Mr(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Ea?u.mapping=wi:d===Ta&&(u.mapping=Wi),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function Pv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,M=g.count>=65535?or:ar,b=new M(Math.ceil(_/3)*6,1),T=b.array;if(x!==null){let v=x.array;m=x.version;for(let y=0,R=0;y<_;y+=3){let A=v[y+0],L=v[y+1],P=v[y+2];T[R++]=A,T[R++]=L,T[R++]=L,T[R++]=P,T[R++]=P,T[R++]=A}}else{m=g.version;for(let v=0,y=0;v<_;v+=3){let R=v+0,A=v+1,L=v+2;T[y++]=R,T[y++]=A,T[y++]=A,T[y++]=L,T[y++]=L,T[y++]=R}}b.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,b)}function u(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Lv(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Nv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dv(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*f),v=new sr(S,b,T,f);v.type=Ke,v.needsUpdate=!0;let y=M*4;for(let A=0;A<f;A++){let L=g[A],P=m[A],C=_[A],D=b*T*4*A;for(let N=0;N<L.count;N++){let B=N*y;d===!0&&(s.fromBufferAttribute(L,N),S[D+B+0]=s.x,S[D+B+1]=s.y,S[D+B+2]=s.z,S[D+B+3]=0),p===!0&&(s.fromBufferAttribute(P,N),S[D+B+4]=s.x,S[D+B+5]=s.y,S[D+B+6]=s.z,S[D+B+7]=0),x===!0&&(s.fromBufferAttribute(C,N),S[D+B+8]=s.x,S[D+B+9]=s.y,S[D+B+10]=s.z,S[D+B+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new pt(b,T)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Uv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Fv={[Eh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[wa]:"CUSTOM_TONE_MAPPING"};function Ov(i,t,e,n,s,r){let a=new Ge(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ce;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let f=new zi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $t(h,f),d=new _s(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,M=[],b=!1,T=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),l!==null&&l.setSize(S,v);for(let y=0;y<M.length;y++){let R=M[y];R.setSize&&R.setSize(S,v)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;let v=a.width,y=a.height;M.length>0&&o===null&&(o=new Ge(v,y,{type:$n,depthBuffer:!1,stencilBuffer:!1}),l=new Ge(v,y,{type:$n,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Si(v,y),r===!0&&(c.format=oi,c.type=Ss)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<M.length;A++){let L=M[A];L.setSize&&L.setSize(v,y),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(S,v){if(g||S.toneMapping===Ln&&M.length===0)return!1;if(_=v,v!==null){let y=v.width,R=v.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=Ln,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,g=!0;let v=performance.now(),y=(v-T)/1e3;T=v;let R=a,A=o;for(let L=0;L<M.length;L++){let P=M[L];P.enabled!==!1&&(P.render(S,A,R,y),P.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},fe.getTransfer(p)===_e&&(f.defines.SRGB_TRANSFER="");let L=Fv[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(_),S.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var kd=new rn,Hd=new Si(1,1),Gd=new aa(1),Vd=new sr,Wd=new Wo,Xd=new ra,_d=[],yd=[],Md=new Float32Array(16),bd=new Float32Array(9),Sd=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rc(i,t){let e=yd[t];e===void 0&&(e=new Int32Array(t),yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Sd.set(n),i.uniformMatrix2fv(this.addr,!1,Sd),Xe(e,n)}}function Vv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),Xe(e,n)}}function Wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Md.set(n),i.uniformMatrix4fv(this.addr,!1,Md),Xe(e,n)}}function Xv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function $v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function ac(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function Qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ac(Hd):r=kd,e.setTexture2D(t||r,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wd,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ac(Gd):r=Xd,e.setTextureCube(t||r,s)}function n_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vd,s)}function i_(i){switch(i){case 5126:return Bv;case 35664:return zv;case 35665:return kv;case 35666:return Hv;case 35674:return Gv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return $v;case 5125:return Zv;case 36294:return Jv;case 36295:return Kv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(i,t){i.uniform1fv(this.addr,t)}function r_(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function a_(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function o_(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function l_(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c_(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h_(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function u_(i,t){i.uniform1iv(this.addr,t)}function f_(i,t){i.uniform2iv(this.addr,t)}function d_(i,t){i.uniform3iv(this.addr,t)}function p_(i,t){i.uniform4iv(this.addr,t)}function m_(i,t){i.uniform1uiv(this.addr,t)}function g_(i,t){i.uniform2uiv(this.addr,t)}function x_(i,t){i.uniform3uiv(this.addr,t)}function v_(i,t){i.uniform4uiv(this.addr,t)}function __(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ac(Hd):a=kd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function y_(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wd,r[a])}function M_(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ac(Gd):a=Xd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function b_(i,t,e){let n=this.cache,s=t.length,r=rc(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vd,r[a])}function S_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}var nu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}},iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},su=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function wd(i,t){i.seq.push(t),i.map[t.id]=t}function w_(i,t,e){let n=i.name,s=n.length;for(Qh.lastIndex=0;;){let r=Qh.exec(n),a=Qh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wd(e,c===void 0?new nu(o,i,t):new iu(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new su(o),wd(e,f)),e=f}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);w_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ed(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var E_=37297,T_=0;function A_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Td=new Qt;function R_(i){fe._getMatrix(Td,fe.workingColorSpace,i);let t=`mat3( ${Td.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(t),o)}else return r}function C_(i,t){let e=R_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I_={[Eh]:"Linear",[Th]:"Reinhard",[Ah]:"Cineon",[Rh]:"ACESFilmic",[Ch]:"AgX",[Ih]:"Neutral",[wa]:"Custom"};function P_(i,t){let e=I_[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ec=new F;function L_(){fe.getLuminanceCoefficients(ec);let i=ec.x.toFixed(4),t=ec.y.toFixed(4),e=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function D_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ua(i){return i!==""}function Rd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(i){return i.replace(F_,O_)}function O_(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ru(e)}var B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(i){return i.replace(B_,z_)}function z_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var k_={[Ms]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function H_(i){return k_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var G_={[Wi]:"ENVMAP_MODE_REFRACTION"};function V_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":G_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[wh]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function X_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":W_[i.combine]||"ENVMAP_BLENDING_NONE"}function q_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=H_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V_(e),f=X_(e),u=N_(e),d=D_(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ua).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ua).join(`
`),g.length>0&&(g+=`
`)):(x=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),g=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?P_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),a=ru(a),a=Rd(a,e),a=Cd(a,e),o=ru(o),o=Rd(o,e),o=Cd(o,e),a=Id(a),o=Id(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ws?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ws?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,M=m+g+o,b=Ed(s,s.VERTEX_SHADER,_),T=Ed(s,s.FRAGMENT_SHADER,M);s.attachShader(p,b),s.attachShader(p,T),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(T)||"",D=L.trim(),N=P.trim(),B=C.trim(),O=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,T);else{let G=Ad(s,b,"vertex"),Z=Ad(s,T,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+G+`
`+Z)}else D!==""?Yt("WebGLProgram: Program Info Log:",D):(N===""||B==="")&&(V=!1);V&&(A.diagnostics={runnable:O,programLog:D,vertexShader:{log:N,prefix:x},fragmentShader:{log:B,prefix:g}})}s.deleteShader(b),s.deleteShader(T),v=new yr(s,p),y=U_(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,E_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=T,this}var Y_=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ou(t),e.set(t,n)),n}},ou=class{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}};function $_(i){return i===Xi||i===Pa||i===La}function Z_(i,t,e,n,s,r){let a=new ta,o=new au,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,R,A,L,P){let C=A.fog,D=L.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||N,B),V=u[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&Yt("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let Z=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,W=Z!==void 0?Z.length:0,it=0;D.morphAttributes.position!==void 0&&(it=1),D.morphAttributes.normal!==void 0&&(it=2),D.morphAttributes.color!==void 0&&(it=3);let St,H,ct,wt;if(V){let Rt=ci[V];St=Rt.vertexShader,H=Rt.fragmentShader}else{St=v.vertexShader,H=v.fragmentShader;let Rt=o.getVertexShaderStage(v),se=o.getFragmentShaderStage(v);o.update(v,Rt,se),ct=Rt.id,wt=se.id}let zt=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),nt=L.isInstancedMesh===!0,Nt=L.isBatchedMesh===!0,Pt=!!v.map,Lt=!!v.matcap,Tt=!!O,j=Tt&&O.isPMREMTexture===!0,ut=!!v.aoMap,lt=!!v.lightMap,vt=!!v.bumpMap&&v.wireframe===!1,ot=!!v.normalMap,te=!!v.displacementMap,kt=!!v.emissiveMap,ie=!!v.metalnessMap,ae=!!v.roughnessMap,pe=v.anisotropy>0,z=v.clearcoat>0,Ie=v.diffuseRoughness>0,oe=v.dispersion>0,ye=v.retroreflectivity>0,mt=v.iridescence>0,Pe=v.sheen>0,Xt=v.transmission>0,Kt=pe&&!!v.anisotropyMap,I=z&&!!v.clearcoatMap,w=z&&!!v.clearcoatNormalMap,X=z&&!!v.clearcoatRoughnessMap,st=Ie&&!!v.diffuseRoughnessMap,et=mt&&!!v.iridescenceMap,gt=mt&&!!v.iridescenceThicknessMap,yt=Pe&&!!v.sheenColorMap,Q=Pe&&!!v.sheenRoughnessMap,tt=!!v.specularMap,xt=!!v.specularColorMap,Dt=!!v.specularIntensityMap,U=Xt&&!!v.transmissionMap,K=Xt&&!!v.thicknessMap,rt=!!v.gradientMap,ft=!!v.alphaMap,Et=v.alphaTest>0,At=!!v.alphaHash,Zt=!!v.extensions,at=Ln;v.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(at=i.toneMapping);let ne=j?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Gt={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:St,fragmentShader:H,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:wt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Nt,batchingColor:Nt&&L._colorsTexture!==null,instancing:nt,instancingColor:nt&&L.instanceColor!==null,instancingMorph:nt&&L.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:Lt,envMap:Tt,envMapMode:Tt&&O.mapping,envMapPMREM:j,envMapMaxLod:j?ne.length-1:null,envMapSize:j?ne[0].width:null,aoMap:ut,lightMap:lt,bumpMap:vt,normalMap:ot,displacementMap:te,emissiveMap:kt,normalMapObjectSpace:ot&&v.normalMapType===Jf,normalMapTangentSpace:ot&&v.normalMapType===jl,packedNormalMap:ot&&v.normalMapType===jl&&$_(v.normalMap.format),metalnessMap:ie,roughnessMap:ae,anisotropy:pe,anisotropyMap:Kt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:X,diffuseRoughness:Ie,diffuseRoughnessMap:st,dispersion:oe,retroreflection:ye,iridescence:mt,iridescenceMap:et,iridescenceThicknessMap:gt,sheen:Pe,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:xt,specularIntensityMap:Dt,transmission:Xt,transmissionMap:U,thicknessMap:K,gradientMap:rt,opaque:v.transparent===!1&&v.blending===xr&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:Et,alphaHash:At,combine:v.combine,mapUv:Pt&&d(v.map.channel),aoMapUv:ut&&d(v.aoMap.channel),lightMapUv:lt&&d(v.lightMap.channel),bumpMapUv:vt&&d(v.bumpMap.channel),normalMapUv:ot&&d(v.normalMap.channel),displacementMapUv:te&&d(v.displacementMap.channel),emissiveMapUv:kt&&d(v.emissiveMap.channel),metalnessMapUv:ie&&d(v.metalnessMap.channel),roughnessMapUv:ae&&d(v.roughnessMap.channel),anisotropyMapUv:Kt&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(v.sheenRoughnessMap.channel),specularMapUv:tt&&d(v.specularMap.channel),specularColorMapUv:xt&&d(v.specularColorMap.channel),specularIntensityMapUv:Dt&&d(v.specularIntensityMap.channel),transmissionMapUv:U&&d(v.transmissionMap.channel),thicknessMapUv:K&&d(v.thicknessMap.channel),alphaMapUv:ft&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ot||pe),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Pt||ft),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&ot===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:it,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&fe.getTransfer(v.map.colorSpace)===_e,decodeVideoTextureEmissive:kt&&v.emissiveMap.isVideoTexture===!0&&fe.getTransfer(v.emissiveMap.colorSpace)===_e,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xe,flipSided:v.side===$e,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)y.push(R),y.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(y,v),m(y,v)),y.push(v.customProgramCacheKey),y.join()}function g(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let y=u[v.type],R;if(y){let A=ci[y];R=fd.clone(A.uniforms)}else R=v.uniforms;return R}function M(v,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new q_(i,y,v,s),c.push(R),h.set(y,R)),R}function b(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function J_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function K_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ld(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,g,m){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,d,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let M=o(u,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,d,p,x,g,m){let _=o(u,d,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||K_),n.length>1&&n.sort(d||Ld),s.length>1&&s.sort(d||Ld)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function j_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Nd,i.set(n,[a])):s>=r.length?(a=new Nd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Bt};break;case"SpotLight":e={position:new F,direction:new F,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function ty(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ey=0;function ny(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iy(i){let t=new Q_,e=ty(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new de,a=new de;function o(c){let h=0,f=0,u=0,d=0,p=0,x=0,g=0,m=0,_=0,M=0,b=0,T=0,S=0,v=0,y=0,R=0;c.sort(ny);for(let L=0,P=c.length;L<P;L++){let C=c[L],D=C.color,N=C.intensity,B=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Xi?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*N,f+=D.g*N,u+=D.b*N;else if(C.isSunLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=O;let W=G.getViewportCount();for(let it=0;it<W;it++)n.sunShadowMatrix[x+it]=G.getMatrix(it),n.sunShadowCascade[x+it]=G._cascadeData[it];x+=W,p++}n.sun[d]=V,d++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=C.shadow.matrix,T++}n.directional[g]=V,g++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(D).multiplyScalar(N),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[_]=V;let G=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,G.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[_]=G.matrix,C.castShadow){let Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=O,v++}_++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(D).multiplyScalar(N),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=V,M++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let G=C.shadow,Z=e.get(C);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=V,m++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(N),V.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[b]=V,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==S||A.numSpotShadows!==v||A.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=S,A.numSpotShadows=v,A.numSpotMaps=y,n.version=ey++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let b=c[_];if(b.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(b.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Dd(i){let t=new iy(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Dd(i),t.set(s,[o])):r>=a.length?(o=new Dd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ry=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ay=`uniform sampler2D shadow_pass;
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
}`,oy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ly=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ud=new de,Da=new F,tu=new F;function cy(i,t,e){let n=new Bi,s=new pt,r=new pt,a=new ge,o=new dr,l=new Qo,c={},h=e.maxTextureSize,f={[Vi]:$e,[$e]:Vi,[xe]:xe},u=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:ry,fragmentShader:ay}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ce;p.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ms;let m=this.type;this.render=function(S,v,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===If&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ms);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ai),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=m!==this.type;C&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=S.length;D<N;D++){let B=S[D],O=B.shadow;if(O===void 0){Yt("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===gr){if(B.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ge(s.x,s.y,{format:Xi,type:$n,minFilter:Be,magFilter:Be,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Si(s.x,s.y,Ke),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=ni,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=we,O.map.depthTexture.magFilter=we}else B.isPointLight?(O.map=new Fa(s.x),O.map.depthTexture=new aa(s.x,Yn)):(O.map=new Ge(s.x,s.y),O.map.depthTexture=new Si(s.x,s.y,Yn)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=ni,this.type===Ms?(O.map.depthTexture.compareFunction=G?Hh:kh,O.map.depthTexture.minFilter=Be,O.map.depthTexture.magFilter=Be):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=we,O.map.depthTexture.magFilter=we);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,y);let W=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let it=0;it<Z;it++){let St=O.getCamera(it);if(B.isPointLight){let H=O.camera,ct=O.matrix,wt=B.distance||H.far;wt!==H.far&&(H.far=wt,H.updateProjectionMatrix()),Da.setFromMatrixPosition(B.matrixWorld),H.position.copy(Da),tu.copy(H.position),tu.add(oy[it]),H.up.copy(ly[it]),H.lookAt(tu),H.updateMatrixWorld(),ct.makeTranslation(-Da.x,-Da.y,-Da.z),Ud.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ud,H.coordinateSystem,H.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,it),i.clear();else{it===0&&(i.setRenderTarget(O.map),i.clear());let H=O.getViewport(it);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),P.viewport(a)}n=O.getFrustum(it),b(v,y,St,B,W,this.type)}O.isPointLightShadow!==!0&&this.type===gr&&_(O,y),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,A,L)};function _(S,v){let y=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ge(s.x,s.y,{format:Xi,type:$n}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,y,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,y,d,x,null)}function M(S,v,y,R){let A=null,L=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)A=L;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=A.uuid,C=v.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let N=D[C];N===void 0&&(N=A.clone(),D[C]=N,v.addEventListener("dispose",T)),A=N}if(A.visible=v.visible,A.wireframe=v.wireframe,R===gr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:f[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=y}return A}function b(S,v,y,R,A,L){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===gr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let D=t.update(S),N=S.material;if(Array.isArray(N)){let B=D.groups;for(let O=0,V=B.length;O<V;O++){let G=B[O],Z=N[G.materialIndex];if(Z&&Z.visible){let W=M(S,Z,R,L);S.onBeforeShadow(i,S,v,y,D,W,G),i.renderBufferDirect(y,null,D,W,S,G),S.onAfterShadow(i,S,v,y,D,W,G)}}}else if(N.visible){let B=M(S,N,R,L);S.onBeforeShadow(i,S,v,y,D,B,null),i.renderBufferDirect(y,null,D,B,S,null),S.onAfterShadow(i,S,v,y,D,B,null)}}let C=S.children;for(let D=0,N=C.length;D<N;D++)b(C[D],v,y,R,A,L)}function T(S){S.target.removeEventListener("dispose",T);for(let y in c){let R=c[y],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function hy(i,t){function e(){let U=!1,K=new ge,rt=null,ft=new ge(0,0,0,0);return{setMask:function(Et){rt!==Et&&!U&&(i.colorMask(Et,Et,Et,Et),rt=Et)},setLocked:function(Et){U=Et},setClear:function(Et,At,Zt,at,ne){ne===!0&&(Et*=at,At*=at,Zt*=at),K.set(Et,At,Zt,at),ft.equals(K)===!1&&(i.clearColor(Et,At,Zt,at),ft.copy(K))},reset:function(){U=!1,rt=null,ft.set(-1,0,0,0)}}}function n(){let U=!1,K=!1,rt=null,ft=null,Et=null;return{setReversed:function(At){if(K!==At){let Zt=t.get("EXT_clip_control");At?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),K=At;let at=Et;Et=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(At){At?$(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(At){rt!==At&&!U&&(i.depthMask(At),rt=At)},setFunc:function(At){if(K&&(At=ad[At]),ft!==At){switch(At){case Lo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=At}},setLocked:function(At){U=At},setClear:function(At){Et!==At&&(Et=At,K&&(At=1-At),i.clearDepth(At))},reset:function(){U=!1,rt=null,ft=null,Et=null,K=!1}}}function s(){let U=!1,K=null,rt=null,ft=null,Et=null,At=null,Zt=null,at=null,ne=null;return{setTest:function(Gt){U||(Gt?$(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Gt){K!==Gt&&!U&&(i.stencilMask(Gt),K=Gt)},setFunc:function(Gt,Rt,se){(rt!==Gt||ft!==Rt||Et!==se)&&(i.stencilFunc(Gt,Rt,se),rt=Gt,ft=Rt,Et=se)},setOp:function(Gt,Rt,se){(At!==Gt||Zt!==Rt||at!==se)&&(i.stencilOp(Gt,Rt,se),At=Gt,Zt=Rt,at=se)},setLocked:function(Gt){U=Gt},setClear:function(Gt){ne!==Gt&&(i.clearStencil(Gt),ne=Gt)},reset:function(){U=!1,K=null,rt=null,ft=null,Et=null,At=null,Zt=null,at=null,ne=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,M=null,b=null,T=null,S=null,v=null,y=new Bt(0,0,0),R=0,A=!1,L=null,P=null,C=null,D=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=V>=2);let Z=null,W={},it=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),H=new ge().fromArray(it),ct=new ge().fromArray(St);function wt(U,K,rt,ft){let Et=new Uint8Array(4),At=i.createTexture();i.bindTexture(U,At),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<rt;Zt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(K+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return At}let zt={};zt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(js),ot(!1),te(_h),$(i.CULL_FACE),lt(ai);function $(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function nt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Nt(U,K){return U===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[U]===K?!1:(i.bindFramebuffer(U,K),u[U]=K,!0)}function Pt(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),u[U]||null}function Lt(U,K){let rt=p,ft=!1;if(U){rt=d.get(K),rt===void 0&&(rt=[],d.set(K,rt));let Et=U.textures;if(rt.length!==Et.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Zt=Et.length;At<Zt;At++)rt[At]=i.COLOR_ATTACHMENT0+At;rt.length=Et.length,ft=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(rt)}function Tt(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let j={[bs]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};j[Nf]=i.MIN,j[dl]=i.MAX;let ut={[Df]:i.ZERO,[Sa]:i.ONE,[Uf]:i.SRC_COLOR,[bh]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Ff]:i.ONE_MINUS_SRC_COLOR,[Sh]:i.ONE_MINUS_SRC_ALPHA,[kf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Gf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(U,K,rt,ft,Et,At,Zt,at,ne,Gt){if(U===ai){g===!0&&(nt(i.BLEND),g=!1);return}if(g===!1&&($(i.BLEND),g=!0),U!==fl){if(U!==m||Gt!==A){if((_!==bs||T!==bs)&&(i.blendEquation(i.FUNC_ADD),_=bs,T=bs),Gt)switch(U){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",U);break}else switch(U){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",U);break}M=null,b=null,S=null,v=null,y.set(0,0,0),R=0,m=U,A=Gt}return}Et=Et||K,At=At||rt,Zt=Zt||ft,(K!==_||Et!==T)&&(i.blendEquationSeparate(j[K],j[Et]),_=K,T=Et),(rt!==M||ft!==b||At!==S||Zt!==v)&&(i.blendFuncSeparate(ut[rt],ut[ft],ut[At],ut[Zt]),M=rt,b=ft,S=At,v=Zt),(at.equals(y)===!1||ne!==R)&&(i.blendColor(at.r,at.g,at.b,ne),y.copy(at),R=ne),m=U,A=!1}function vt(U,K){U.side===xe?nt(i.CULL_FACE):$(i.CULL_FACE);let rt=U.side===$e;K&&(rt=!rt),ot(rt),U.blending===xr&&U.transparent===!1?lt(ai):lt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ft=U.stencilWrite;o.setTest(ft),ft&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ie(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function te(U){U!==Rf?($(i.CULL_FACE),U!==P&&(U===_h?i.cullFace(i.BACK):U===Cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),P=U}function kt(U){U!==C&&(O&&i.lineWidth(U),C=U)}function ie(U,K,rt){U?($(i.POLYGON_OFFSET_FILL),(D!==K||N!==rt)&&(D=K,N=rt,a.getReversed()&&(K=-K,rt=-rt),i.polygonOffset(K,rt))):nt(i.POLYGON_OFFSET_FILL)}function ae(U){U?$(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function pe(U){U===void 0&&(U=i.TEXTURE0+B-1),Z!==U&&(i.activeTexture(U),Z=U)}function z(U,K,rt){rt===void 0&&(Z===null?rt=i.TEXTURE0+B-1:rt=Z);let ft=W[rt];ft===void 0&&(ft={type:void 0,texture:void 0},W[rt]=ft),(ft.type!==U||ft.texture!==K)&&(Z!==rt&&(i.activeTexture(rt),Z=rt),i.bindTexture(U,K||zt[U]),ft.type=U,ft.texture=K)}function Ie(){let U=W[Z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function mt(){try{i.texSubImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function w(){try{i.texStorage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function X(){try{i.texImage2D(...arguments)}catch(U){qt("WebGLState:",U)}}function st(){try{i.texImage3D(...arguments)}catch(U){qt("WebGLState:",U)}}function et(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function gt(U,K){f[U]!==K&&(i.pixelStorei(U,K),f[U]=K)}function yt(U){H.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),H.copy(U))}function Q(U){ct.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ct.copy(U))}function tt(U,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let ft=rt.get(U);ft===void 0&&(ft=i.getUniformBlockIndex(K,U.name),i.uniformBlockBinding(K,ft,ft),rt.set(U,ft))}function xt(U,K,rt){let Et=c.get(K).get(U);l[Et]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,rt),l[Et]=rt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,W={},u={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,M=null,b=null,T=null,S=null,v=null,y=new Bt(0,0,0),R=0,A=!1,L=null,P=null,C=null,D=null,N=null,H.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:nt,bindFramebuffer:Nt,getBoundFramebuffer:Pt,drawBuffers:Lt,useProgram:Tt,setBlending:lt,setMaterial:vt,setFlipSided:ot,setCullFace:te,setLineWidth:kt,setPolygonOffset:ie,setScissorTest:ae,activeTexture:pe,bindTexture:z,unbindTexture:Ie,compressedTexImage2D:oe,compressedTexImage3D:ye,texImage2D:X,texImage3D:st,pixelStorei:gt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:xt,texStorage2D:I,texStorage3D:w,texSubImage2D:mt,texSubImage3D:Pe,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Kt,scissor:yt,viewport:Q,reset:Dt}}function uy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return g?new OffscreenCanvas(I,w):tr("canvas")}function _(I,w,X){let st=1,et=Kt(I);if((et.width>X||et.height>X)&&(st=X/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let gt=Math.floor(st*et.width),yt=Math.floor(st*et.height);u===void 0&&(u=m(gt,yt));let Q=w?m(gt,yt):u;return Q.width=gt,Q.height=yt,Q.getContext("2d").drawImage(I,0,0,gt,yt),Yt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+gt+"x"+yt+")."),Q}else return"data"in I&&Yt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function M(I){return I.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,w,X,st,et,gt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let yt;st&&(yt=t.get("EXT_texture_norm16"),yt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),X===i.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),w===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),X===i.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(X===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),X===i.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let tt=gt?Kr:fe.getTransfer(et);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=tt===_e?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),X===i.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(I,w){let X;return I?w===null||w===Yn||w===Ss?X=i.DEPTH24_STENCIL8:w===Ke?X=i.DEPTH32F_STENCIL8:w===vr&&(X=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yn||w===Ss?X=i.DEPTH_COMPONENT24:w===Ke?X=i.DEPTH_COMPONENT32F:w===vr&&(X=i.DEPTH_COMPONENT16),X}function y(I,w){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==we&&I.minFilter!==Be?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function R(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),x.register(I,w,w)}function A(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function L(I){C(I.target)}function P(I){D(I.target)}function C(I){I.removeEventListener("dispose",L),A(I),B(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function D(I){I.removeEventListener("dispose",P),A(I),V(I)}function N(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):C(w))}p.clear(),f.clear()}function B(I){let w=n.get(I);if(w.__webglInit===void 0)return;let X=I.source,st=d.get(X);if(st){let et=st[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&O(I),Object.keys(st).length===0&&d.delete(X)}n.remove(I)}function O(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let X=I.source,st=d.get(X);delete st[w.__cacheKey],a.memory.textures--}function V(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&C(X),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let gt=0;gt<w.__webglFramebuffer[et].length;gt++)i.deleteFramebuffer(w.__webglFramebuffer[et][gt]);else i.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)i.deleteFramebuffer(w.__webglFramebuffer[et]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let st=I.textures;for(let et=0,gt=st.length;et<gt;et++){let yt=n.get(st[et]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(st[et])}n.remove(I)}let G=0;function Z(){G=0}function W(){return G}function it(I){G=I}function St(){let I=G;return I>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,I}function H(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ct(I,w){let X=n.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let st=I.image;if(st===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(X,I,w);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+w)}function wt(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){lt(X,I,w);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+w)}function zt(I,w){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){lt(X,I,w);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+w)}function $(I,w){let X=n.get(I);if(I.version>0&&X.__version!==I.version){vt(X,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+w)}let nt={[zo]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[ko]:i.MIRRORED_REPEAT},Nt={[we]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Lh]:i.NEAREST_MIPMAP_LINEAR,[Be]:i.LINEAR,[$f]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},Pt={[jf]:i.NEVER,[Gh]:i.ALWAYS,[Qf]:i.LESS,[kh]:i.LEQUAL,[td]:i.EQUAL,[Hh]:i.GEQUAL,[ed]:i.GREATER,[nd]:i.NOTEQUAL};function Lt(I,w){let X=w.magFilter,st=w.minFilter;if(w.type===Ke&&w.format!==ni&&w.format!==oi&&t.has("OES_texture_float_linear")===!1&&((X!==we||st!==we&&st!==pl)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=we,st=st!==we&&st!==Be&&w.mipmaps.length>0?pl:we),i.texParameteri(I,i.TEXTURE_WRAP_S,nt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,nt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,nt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Nt[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Nt[st]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===we||w.minFilter!==Lh&&w.minFilter!==En||w.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Tt(I,w){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),R(w));let st=w.source,et=d.get(st);et===void 0&&(et={},d.set(st,et));let gt=H(w);if(gt!==I.__cacheKey){et[gt]===void 0&&(et[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),et[gt].usedTimes++;let yt=et[I.__cacheKey];yt!==void 0&&(et[I.__cacheKey].usedTimes--,yt.usedTimes===0&&O(w)),I.__cacheKey=gt,I.__webglTexture=et[gt].texture}return X}function j(I,w,X){return Math.floor(Math.floor(I/X)/w)}function ut(I,w,X,st){let gt=I.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,X,st,w.data);else{gt.sort((Dt,U)=>Dt.start-U.start);let yt=0;for(let Dt=1;Dt<gt.length;Dt++){let U=gt[yt],K=gt[Dt],rt=U.start+U.count,ft=j(K.start,w.width,4),Et=j(U.start,w.width,4);K.start<=rt+1&&ft===Et&&j(K.start+K.count-1,w.width,4)===ft?U.count=Math.max(U.count,K.start+K.count-U.start):(++yt,gt[yt]=K)}gt.length=yt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Dt=0,U=gt.length;Dt<U;Dt++){let K=gt[Dt],rt=Math.floor(K.start/4),ft=Math.ceil(K.count/4),Et=rt%w.width,At=Math.floor(rt/w.width),Zt=ft,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,Et,At,Zt,at,X,st,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function lt(I,w,X){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);let et=Tt(I,w),gt=w.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+X);let yt=n.get(gt);if(gt.version!==yt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let at=fe.getPrimaries(fe.workingColorSpace),ne=w.colorSpace===Ei?null:fe.getPrimaries(w.colorSpace),Gt=w.colorSpace===Ei||at===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let tt=_(w.image,!1,s.maxTextureSize);tt=Xt(w,tt);let xt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),U=S(w.internalFormat,xt,Dt,w.normalized,w.colorSpace,w.isVideoTexture);Lt(st,w);let K,rt=w.mipmaps,ft=w.isVideoTexture!==!0,Et=yt.__version===void 0||et===!0,At=gt.dataReady,Zt=y(w,tt);if(w.isDepthTexture)U=v(w.format===oi,w.type),Et&&(ft?e.texStorage2D(i.TEXTURE_2D,1,U,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,U,tt.width,tt.height,0,xt,Dt,null));else if(w.isDataTexture)if(rt.length>0){ft&&Et&&e.texStorage2D(i.TEXTURE_2D,Zt,U,rt[0].width,rt[0].height);for(let at=0,ne=rt.length;at<ne;at++)K=rt[at],ft?At&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,xt,Dt,K.data):e.texImage2D(i.TEXTURE_2D,at,U,K.width,K.height,0,xt,Dt,K.data);w.generateMipmaps=!1}else ft?(Et&&e.texStorage2D(i.TEXTURE_2D,Zt,U,tt.width,tt.height),At&&ut(w,tt,xt,Dt)):e.texImage2D(i.TEXTURE_2D,0,U,tt.width,tt.height,0,xt,Dt,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,U,rt[0].width,rt[0].height,tt.depth);for(let at=0,ne=rt.length;at<ne;at++)if(K=rt[at],w.format!==Tn)if(xt!==null)if(ft){if(At)if(w.layerUpdates.size>0){let Gt=jh(K.width,K.height,w.format,w.type);for(let Rt of w.layerUpdates){let se=K.data.subarray(Rt*Gt/K.data.BYTES_PER_ELEMENT,(Rt+1)*Gt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Rt,K.width,K.height,1,xt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,tt.depth,xt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,U,K.width,K.height,tt.depth,0,K.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,tt.depth,xt,Dt,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,U,K.width,K.height,tt.depth,0,xt,Dt,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&Et&&e.texStorage2D(i.TEXTURE_2D,Zt,U,rt[0].width,rt[0].height);for(let at=0,ne=rt.length;at<ne;at++)K=rt[at],w.format!==Tn?xt!==null?ft?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,xt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,U,K.width,K.height,0,K.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?At&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,xt,Dt,K.data):e.texImage2D(i.TEXTURE_2D,at,U,K.width,K.height,0,xt,Dt,K.data)}else if(w.isDataArrayTexture)if(ft){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,U,tt.width,tt.height,tt.depth),At)if(w.layerUpdates.size>0){let at=jh(tt.width,tt.height,w.format,w.type);for(let ne of w.layerUpdates){let Gt=tt.data.subarray(ne*at/tt.data.BYTES_PER_ELEMENT,(ne+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,tt.width,tt.height,1,xt,Dt,Gt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,Dt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,U,tt.width,tt.height,tt.depth,0,xt,Dt,tt.data);else if(w.isData3DTexture)ft?(Et&&e.texStorage3D(i.TEXTURE_3D,Zt,U,tt.width,tt.height,tt.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,Dt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,U,tt.width,tt.height,tt.depth,0,xt,Dt,tt.data);else if(w.isFramebufferTexture){if(Et)if(ft)e.texStorage2D(i.TEXTURE_2D,Zt,U,tt.width,tt.height);else{let at=tt.width,ne=tt.height;for(let Gt=0;Gt<Zt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,U,at,ne,0,xt,Dt,null),at>>=1,ne>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==at){at.appendChild(tt),f.add(w),at.onpaint=se=>{let Fe=se.changedElements;for(let zn of f)Fe.includes(zn.image)&&(zn.needsUpdate=!0)},at.requestPaint();return}let ne;try{ne=at.getElementImageDefaultSize(tt)}catch(se){if(se.name!=="InvalidStateError")throw se;at.requestPaint();return}let Gt=Math.ceil(ne.width),Rt=Math.ceil(ne.height);if(Gt===0||Rt===0)return;(Et||I.__width!==Gt||I.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Gt,I.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Gt,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ft&&Et){let at=Kt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,U,at.width,at.height)}for(let at=0,ne=rt.length;at<ne;at++)K=rt[at],ft?At&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,xt,Dt,K):e.texImage2D(i.TEXTURE_2D,at,U,xt,Dt,K);w.generateMipmaps=!1}else if(ft){if(Et){let at=Kt(tt);e.texStorage2D(i.TEXTURE_2D,Zt,U,at.width,at.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Dt,tt)}else e.texImage2D(i.TEXTURE_2D,0,U,xt,Dt,tt);M(w)&&w.mipmapsAutoUpdate===!0&&b(st),yt.__version=gt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function vt(I,w,X){if(w.image.length!==6)return;let st=Tt(I,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let gt=n.get(et);if(et.version!==gt.__version||st===!0){e.activeTexture(i.TEXTURE0+X);let yt=fe.getPrimaries(fe.workingColorSpace),Q=w.colorSpace===Ei?null:fe.getPrimaries(w.colorSpace),tt=w.colorSpace===Ei||yt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let xt=w.isCompressedTexture||w.image[0].isCompressedTexture,Dt=w.image[0]&&w.image[0].isDataTexture,U=[];for(let Rt=0;Rt<6;Rt++)!xt&&!Dt?U[Rt]=_(w.image[Rt],!0,s.maxCubemapSize):U[Rt]=Dt?w.image[Rt].image:w.image[Rt],U[Rt]=Xt(w,U[Rt]);let K=U[0],rt=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),Et=S(w.internalFormat,rt,ft,w.normalized,w.colorSpace),At=w.isVideoTexture!==!0,Zt=gt.__version===void 0||st===!0,at=et.dataReady,ne=y(w,K);Lt(i.TEXTURE_CUBE_MAP,w);let Gt;if(w.isDepthTexture){if(Et=v(w.format===oi,w.type),Zt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,K.width,K.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,K.width,K.height,0,rt,ft,null)}else if(xt){At&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Et,K.width,K.height);for(let Rt=0;Rt<6;Rt++){Gt=U[Rt].mipmaps;for(let se=0;se<Gt.length;se++){let Fe=Gt[se];w.format!==Tn?rt!==null?At?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,0,0,Fe.width,Fe.height,rt,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,Et,Fe.width,Fe.height,0,Fe.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,0,0,Fe.width,Fe.height,rt,ft,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se,Et,Fe.width,Fe.height,0,rt,ft,Fe.data)}}}else{if(Gt=w.mipmaps,At&&Zt){Gt.length>0&&ne++;let Rt=Kt(U[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Et,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Dt){At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,U[Rt].width,U[Rt].height,rt,ft,U[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,U[Rt].width,U[Rt].height,0,rt,ft,U[Rt].data);for(let se=0;se<Gt.length;se++){let zn=Gt[se].image[Rt].image;At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,0,0,zn.width,zn.height,rt,ft,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,Et,zn.width,zn.height,0,rt,ft,zn.data)}}else{At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,rt,ft,U[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,rt,ft,U[Rt]);for(let se=0;se<Gt.length;se++){let Fe=Gt[se];At?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,0,0,rt,ft,Fe.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,se+1,Et,rt,ft,Fe.image[Rt])}}}M(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),gt.__version=et.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ot(I,w,X,st,et,gt){let yt=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),tt=S(X.internalFormat,yt,Q,X.normalized,X.colorSpace),xt=n.get(w),Dt=n.get(X);if(Dt.__renderTarget=w,!xt.__hasExternalTextures){let U=Math.max(1,w.width>>gt),K=Math.max(1,w.height>>gt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,gt,tt,U,K,w.depth,0,yt,Q,null):e.texImage2D(et,gt,tt,U,K,0,yt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,et,Dt.__webglTexture,0,ye(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,et,Dt.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(I,w,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let st=w.depthTexture,et=st&&st.isDepthTexture?st.type:null,gt=v(w.stencilBuffer,et),yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),gt,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),gt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,gt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,I)}else{let st=w.textures;for(let et=0;et<st.length;et++){let gt=st[et],yt=r.convert(gt.format,gt.colorSpace),Q=r.convert(gt.type),tt=S(gt.internalFormat,yt,Q,gt.normalized,gt.colorSpace);mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),tt,w.width,w.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(I,w,X){let st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(w.depthTexture);et.__renderTarget=w;let gt=st?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||gt.width!==w.width||gt.height!==w.height)&&(gt.width=w.width,gt.height=w.height,w.depthTexture.needsUpdate=!0),st?$(w.depthTexture,0):ct(w.depthTexture,0);let yt=et.__webglTexture,Q=ye(w),tt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,xt=w.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===ni)mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,tt,yt,0);else if(w.depthTexture.format===oi)mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,xt,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(I){let w=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let st=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=st}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(X)for(let st=0;st<6;st++)kt(w.__webglFramebuffer[st],I,st);else I.texture.mipmaps.length>0?kt(w.__webglFramebuffer[0],I,0):kt(w.__webglFramebuffer,I,0);else if(X){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),te(w.__webglDepthbuffer[st],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),te(w.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(I,w,X){let st=n.get(I);w!==void 0&&ot(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ie(I)}function pe(I){let w=I.texture,X=n.get(I),st=n.get(w);I.addEventListener("dispose",P),R(I);let et=I.textures,gt=I.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,a.memory.textures++),gt){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let tt=0;tt<w.mipmaps.length;tt++)X.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Q=0,tt=et.length;Q<tt;Q++){let xt=n.get(et[Q]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&mt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let xt=r.convert(tt.format,tt.colorSpace),Dt=r.convert(tt.type),U=S(tt.internalFormat,xt,Dt,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),K=ye(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),te(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)ot(X.__webglFramebuffer[Q][tt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else ot(X.__webglFramebuffer[Q],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,tt=et.length;Q<tt;Q++){let xt=et[Q],Dt=n.get(xt),U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(U,Dt.__webglTexture),Lt(U,xt),ot(X.__webglFramebuffer,I,xt,i.COLOR_ATTACHMENT0+Q,U,0),M(xt)&&b(U)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),Lt(Q,w),w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)ot(X.__webglFramebuffer[tt],I,w,i.COLOR_ATTACHMENT0,Q,tt);else ot(X.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,Q,0);M(w)?b(Q):w.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ie(I)}function z(I){let w=I.textures;for(let X=0,st=w.length;X<st;X++){let et=w[X];if(M(et)&&et.mipmapsAutoUpdate===!0){let gt=T(I),yt=n.get(et).__webglTexture;e.bindTexture(gt,yt),b(gt),e.unbindTexture()}}}let Ie=[];function oe(I){if(I.samples>0){if(mt(I)===!1){let w=I.textures,X=I.width,st=I.height,et=i.COLOR_BUFFER_BIT,gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(I),Q=w.length>1;if(Q)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Dt=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,X,st,0,0,X,st,et,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ie.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Dt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pe(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Xt(I,w){let X=I.colorSpace,st=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==fs&&X!==Ei&&(fe.getTransfer(X)===_e?(st!==Tn||et!==on)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",X)),w}function Kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=Z,this.getTextureUnits=W,this.setTextureUnits=it,this.setTexture2D=ct,this.setTexture2DArray=wt,this.setTexture3D=zt,this.setTextureCube=$,this.rebindTextures=ae,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=mt,this.dispose=N}function fy(i,t){function e(n,s=Ei){let r,a=fe.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===$n)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===Tn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Ia)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Sl||n===wl||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pa||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Yl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Jl||n===La||n===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,py=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:dy,fragmentShader:py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cu=class extends ii{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new lu,m={},_=e.getContextAttributes(),M=null,b=null,T=[],S=[],v=new pt,y=null,R=null,A=new pn;A.viewport=new ge;let L=new pn;L.viewport=new ge;let P=[A,L],C=new ul,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ct=T[H];return ct===void 0&&(ct=new rr,T[H]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(H){let ct=T[H];return ct===void 0&&(ct=new rr,T[H]=ct),ct.getGripSpace()},this.getHand=function(H){let ct=T[H];return ct===void 0&&(ct=new rr,T[H]=ct),ct.getHandSpace()};function B(H){let ct=S.indexOf(H.inputSource);if(ct===-1)return;let wt=T[ct];wt!==void 0&&(wt.update(H.inputSource,H.frame,c||a),wt.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let H=0;H<T.length;H++){let ct=S[H];ct!==null&&(S[H]=null,T[H].disconnect(ct))}D=null,N=null,g.reset();for(let H in m)delete m[H];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,b=null,St.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),R!==null){let H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,zt=null,$=null;_.depth&&($=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?oi:ni,zt=_.stencil?Ss:Yn);let nt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ge(u.textureWidth,u.textureHeight,{format:Tn,type:on,depthTexture:new Si(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ge(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),St.setContext(s),St.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(H){for(let ct=0;ct<H.removed.length;ct++){let wt=H.removed[ct],zt=S.indexOf(wt);zt>=0&&(S[zt]=null,T[zt].disconnect(wt))}for(let ct=0;ct<H.added.length;ct++){let wt=H.added[ct],zt=S.indexOf(wt);if(zt===-1){for(let nt=0;nt<T.length;nt++)if(nt>=S.length){S.push(wt),zt=nt;break}else if(S[nt]===null){S[nt]=wt,zt=nt;break}if(zt===-1)break}let $=T[zt];$&&$.connect(wt)}}function G(H,ct){ct===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ct.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let ct=H.near,wt=H.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(wt=g.depthFar)),C.near=L.near=A.near=ct,C.far=L.far=A.far=wt,(D!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,N=C.far),C.layers.mask=H.layers.mask|6,A.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let zt=H.parent,$=C.cameras;G(C,zt);for(let nt=0;nt<$.length;nt++)G($[nt],zt);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),Z(H,C,zt)};function Z(H,ct,wt){wt===null?H.matrix.copy(ct.matrixWorld):(H.matrix.copy(wt.matrixWorld),H.matrix.invert(),H.matrix.multiply(ct.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ct.projectionMatrix),H.projectionMatrixInverse.copy(ct.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=nr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(H){return m[H]};let W=null;function it(H,ct){if(h=ct.getViewerPose(c||a),p=ct,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let zt=!1;wt.length!==C.cameras.length&&(C.cameras.length=0,zt=!0);for(let Pt=0;Pt<wt.length;Pt++){let Lt=wt[Pt],Tt=null;if(d!==null)Tt=d.getViewport(Lt);else{let ut=f.getViewSubImage(u,Lt);Tt=ut.viewport,Pt===0&&(t.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(b))}let j=P[Pt];j===void 0&&(j=new pn,j.layers.enable(Pt),j.viewport=new ge,P[Pt]=j),j.matrix.fromArray(Lt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Lt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Pt===0&&(C.matrix.copy(j.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),zt===!0&&C.cameras.push(j)}let $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Pt=f.getDepthInformation(wt[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,s.renderState)}if($&&$.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Pt=0;Pt<wt.length;Pt++){let Lt=wt[Pt].camera;if(Lt){let Tt=m[Lt];Tt||(Tt=new oa,m[Lt]=Tt);let j=f.getCameraImage(Lt);Tt.sourceTexture=j}}}}for(let wt=0;wt<T.length;wt++){let zt=S[wt],$=T[wt];zt!==null&&$!==void 0&&$.update(zt,ct,c||a)}W&&W(H,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),p=null}let St=new Fd;St.setAnimationLoop(it),this.setAnimationLoop=function(H){W=H},this.dispose=function(){}}},my=new de,qd=new Qt;qd.set(-1,0,0,0,1,0,0,0,1);function gy(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Zh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,M,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,b=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(my.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xy(i,t,e,n){let s={},r={};function a(_,M){let b=M.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,M){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));let T=M.program;n.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let M=i.createBuffer(),b=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],b=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,v=b.length;S<v;S++){let y=b[S];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)h(y[R],S,R,T);else h(y,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,b,T){if(u(_,M,b,T)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let R=0;R<v.length;R++){let A=v[R],L=x(A,!0);f(A,_.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function f(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function u(_,M,b,T){let S=_.value,v=M+"_"+b;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let y=T[v],R=!1;for(let A=0;A<S.length;A++)d(S[A],y,A)===!0&&(R=!0);return R}return d(S,T,v)}function d(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let T=M[b];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let M=_.uniforms,b=0,T=16;for(let v=0,y=M.length;v<y;v++){let R=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,L=R.length;A<L;A++){let P=R[A],C=Array.isArray(P.value)?P.value:[P.value],D=Array.isArray(M[v])||Array.isArray(P.value),N=b;for(let O=0,V=C.length;O<V;O++){let G=C[O],Z=x(G,D),W=b%T,it=W%Z.boundary,St=W+it;b+=it,St!==0&&T-St<Z.storage&&(b+=T-St),O===0&&(N=b),b+=Z.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((b-N)/Float32Array.BYTES_PER_ELEMENT),P.__offset=N}}let S=b%T;return S>0&&(b+=T-S),_.__size=b,_.__cache={},this}function x(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let M=_.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function _y(){return li===null&&(li=new ps(vy,16,16,Xi,$n),li.name="DFG_LUT",li.minFilter=Be,li.magFilter=Be,li.wrapS=ti,li.wrapT=ti,li.generateMipmaps=!1,li.needsUpdate=!0),li}var sc=class{constructor(t={}){let{canvas:e=id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=on}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([Ml,yl,_l]),m=new Set([on,Yn,vr,Ss,gl,xl]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],y=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,P=null,C=null,D=null,N=null;this._outputColorSpace=Ne;let B=0,O=0,V=null,G=-1,Z=null,W=new ge,it=new ge,St=null,H=new Bt(0),ct=0,wt=e.width,zt=e.height,$=1,nt=null,Nt=null,Pt=new ge(0,0,wt,zt),Lt=new ge(0,0,wt,zt),Tt=!1,j=new Bi,ut=new Xo,lt=!1,vt=!1,ot=new de,te=new F,kt=new ge,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function pe(){return V===null?$:1}let z=n;function Ie(E,k){return e.getContext(E,k)}let oe,ye,mt,Pe,Xt,Kt,I,w,X,st,et,gt,yt,Q,tt,xt,Dt,U,K,rt,ft,Et,At;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),z===null){let k="webgl2";if(z=Ie(k,E),z===null)throw Ie(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(E){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),qt("WebGLRenderer: "+E.message),E}function Zt(){oe=new Iv(z),oe.init(),ft=new fy(z,oe),ye=new _v(z,oe,t,ft),mt=new hy(z,oe),ye.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),C=z.createFramebuffer(),D=z.createFramebuffer(),N=z.createFramebuffer(),Pe=new Nv(z),Xt=new J_,Kt=new uy(z,oe,mt,Xt,ye,ft,Pe),I=new Cv(A),w=new Lg(z),Et=new xv(z,w),X=new Pv(z,w,Pe,Et),st=new Uv(z,X,w,Et,Pe),U=new Dv(z,ye,Kt),tt=new yv(Xt),et=new Z_(A,I,oe,ye,Et,tt),gt=new gy(A,Xt),yt=new j_,Q=new sy(oe),Dt=new gv(A,I,mt,st,p,l),xt=new cy(A,st,ye),At=new xy(z,Pe,ye,mt),K=new vv(z,oe,Pe),rt=new Lv(z,oe,Pe),Pe.programs=et.programs,A.capabilities=ye,A.extensions=oe,A.properties=Xt,A.renderLists=yt,A.shadowMap=xt,A.state=mt,A.info=Pe}x!==on&&(R=new Ov(x,e.width,e.height,o,s,r));let at=new cu(A,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=oe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=oe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E===void 0||E===$||($=E,this.setSize(wt,zt,!1))},this.getSize=function(E){return E.set(wt,zt)},this.setSize=function(E,k,J=!0){if(at.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,zt=k,e.width=Math.floor(E*$),e.height=Math.floor(k*$),J===!0&&(e.style.width=E+"px",e.style.height=k+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(wt*$,zt*$).floor()},this.setDrawingBufferSize=function(E,k,J){wt=E,zt=k,$=J,e.width=Math.floor(E*J),e.height=Math.floor(k*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(x===on){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(W)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,k,J,q){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,k,J,q),mt.viewport(W.copy(Pt).multiplyScalar(pe()).round())},this.getScissor=function(E){return E.copy(Lt)},this.setScissor=function(E,k,J,q){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,k,J,q),mt.scissor(it.copy(Lt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(E){mt.setScissorTest(Tt=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){Nt=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,J=!0){let q=0;if(E){let Y=!1;if(V!==null){let Mt=V.texture.format;Y=g.has(Mt)}if(Y){let Mt=V.texture.type,Ft=m.has(Mt),bt=Dt.getClearColor(),It=Dt.getClearAlpha(),Vt=bt.r,Jt=bt.g,ue=bt.b;Ft?(_[0]=Vt,_[1]=Jt,_[2]=ue,_[3]=It,z.clearBufferuiv(z.COLOR,0,_)):(M[0]=Vt,M[1]=Jt,M[2]=ue,M[3]=It,z.clearBufferiv(z.COLOR,0,M))}else q|=z.COLOR_BUFFER_BIT}k&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),R!==null&&R.dispose(),Dt.dispose(),yt.dispose(),Q.dispose(),Kt.dispose(),Xt.dispose(),I.dispose(),st.dispose(),X.dispose(),Et.dispose(),At.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Lu),at.removeEventListener("sessionend",Nu),is.stop()};function ne(E){E.preventDefault(),jr("WebGLRenderer: Context Lost."),L=!0}function Gt(){jr("WebGLRenderer: Context Restored."),L=!1;let E=Pe.autoReset,k=xt.enabled,J=xt.autoUpdate,q=xt.needsUpdate,Y=xt.type;Zt(),Pe.autoReset=E,xt.enabled=k,xt.autoUpdate=J,xt.needsUpdate=q,xt.type=Y}function Rt(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){let k=E.target;k.removeEventListener("dispose",se),Fe(k)}function Fe(E){zn(E),Xt.remove(E)}function zn(E){let k=Xt.get(E).programs;k!==void 0&&(k.forEach(function(J){et.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,J,q,Y,Mt){k===null&&(k=ie);let Ft=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,bt=tm(E,k,J,q,Y);mt.setMaterial(q,Ft);let It=J.index,Vt=1;if(q.wireframe===!0){if(It=X.getWireframeAttribute(J),It===void 0)return;Vt=2}let Jt=J.drawRange,ue=J.attributes.position,Ht=Jt.start*Vt,le=(Jt.start+Jt.count)*Vt;Mt!==null&&(Ht=Math.max(Ht,Mt.start*Vt),le=Math.min(le,(Mt.start+Mt.count)*Vt)),It!==null?(Ht=Math.max(Ht,0),le=Math.min(le,It.count)):ue!=null&&(Ht=Math.max(Ht,0),le=Math.min(le,ue.count));let Le=le-Ht;if(Le<0||Le===1/0)return;Et.setup(Y,q,bt,J,It);let Se,Me=K;if(It!==null&&(Se=w.get(It),Me=rt,Me.setIndex(Se)),Y.isMesh)q.wireframe===!0?(mt.setLineWidth(q.wireframeLinewidth*pe()),Me.setMode(z.LINES)):Me.setMode(z.TRIANGLES);else if(Y.isLine){let tn=q.linewidth;tn===void 0&&(tn=1),mt.setLineWidth(tn*pe()),Y.isLineSegments?Me.setMode(z.LINES):Y.isLineLoop?Me.setMode(z.LINE_LOOP):Me.setMode(z.LINE_STRIP)}else Y.isPoints?Me.setMode(z.POINTS):Y.isSprite&&Me.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let tn=Y._multiDrawStarts,Ot=Y._multiDrawCounts,fn=Y._multiDrawCount,ve=It?w.get(It).bytesPerElement:1,ss=Xt.get(q).currentProgram.getUniforms();for(let en=0;en<fn;en++)ss.setValue(z,"_gl_DrawID",en),Me.render(tn[en]/ve,Ot[en])}else if(Y.isInstancedMesh)Me.renderInstances(Ht,Le,Y.count);else if(J.isInstancedBufferGeometry){let tn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ot=Math.min(J.instanceCount,tn);Me.renderInstances(Ht,Le,Ot)}else Me.render(Ht,Le)};function Pu(E,k,J,q){P!==null&&E.isNodeMaterial&&P.setObject(q,E),lt===!0&&tt.setState(E,J,!1),E.transparent===!0&&E.side===xe&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,Br(E,k,q),E.side=Vi,E.needsUpdate=!0,Br(E,k,q),E.side=xe):Br(E,k,q)}this.compile=function(E,k,J=null){J===null&&(J=E),P!==null&&P.renderStart(E,k,J),S=Q.get(J),S.init(k),y.push(S),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),E!==J&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),vt=this.localClippingEnabled,lt=tt.init(this.clippingPlanes,vt),lt===!0&&tt.setGlobalState(this.clippingPlanes,k),P!==null&&xt.render(S.state.shadowsArray,J,k);let q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Ft=0;Ft<Mt.length;Ft++){let bt=Mt[Ft];Pu(bt,J,k,Y),q.add(bt)}else Pu(Mt,J,k,Y),q.add(Mt)}),S=y.pop(),P!==null&&P.renderEnd(),q},this.compileAsync=function(E,k,J=null){let q=this.compile(E,k,J);return new Promise(Y=>{function Mt(){if(q.forEach(function(Ft){let It=Xt.get(Ft).currentProgram;(It===void 0||It.isReady())&&q.delete(Ft)}),q.size===0){Y(E);return}setTimeout(Mt,10)}oe.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Dc=null;function jp(E){Dc&&Dc(E)}function Lu(){is.stop()}function Nu(){is.start()}let is=new Fd;is.setAnimationLoop(jp),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(E){Dc=E,at.setAnimationLoop(E),E===null?is.stop():is.start()},at.addEventListener("sessionstart",Lu),at.addEventListener("sessionend",Nu),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(E,k);let J=at.enabled===!0&&at.isPresenting===!0,q=R!==null&&(V===null||J)&&R.begin(A,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(k),k=at.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,k,V),S=Q.get(E,y.length),S.init(k),S.state.textureUnits=Kt.getTextureUnits(),y.push(S),ot.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ut.setFromArrayCamera(k):j.setFromProjectionMatrix(ot,In,k.reversedDepth),vt=this.localClippingEnabled,lt=tt.init(this.clippingPlanes,vt),T=yt.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ft=A.xr.getDepthSensingMesh();Ft!==null&&Uc(Ft,k,-1/0,A.sortObjects)}Uc(E,k,0,A.sortObjects),T.finish(),P!==null&&P.updateLights(S.state.lightsArray),A.sortObjects===!0&&T.sort(nt,Nt),ae=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ae&&Dt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),lt===!0&&tt.beginShadows();let Y=S.state.shadowsArray;if(xt.render(Y,E,k),lt===!0&&tt.endShadows(),(q&&R.hasRenderPass())===!1){let Ft=T.opaque,bt=T.transmissive;if(S.setupLights(),k.isArrayCamera){let It=k.cameras;if(bt.length>0)for(let Vt=0,Jt=It.length;Vt<Jt;Vt++){let ue=It[Vt];Uu(Ft,bt,E,ue)}ae&&Dt.render(E);for(let Vt=0,Jt=It.length;Vt<Jt;Vt++){let ue=It[Vt];Du(T,E,ue,ue.viewport)}}else bt.length>0&&Uu(Ft,bt,E,k),ae&&Dt.render(E),Du(T,E,k)}V!==null&&O===0&&(Kt.updateMultisampleRenderTarget(V),Kt.updateRenderTargetMipmap(V)),q&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,k),Et.resetDefaultState(),G=-1,Z=null,y.pop(),y.length>0?(S=y[y.length-1],Kt.setTextureUnits(S.state.textureUnits),lt===!0&&tt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,P!==null&&P.renderEnd()};function Uc(E,k,J,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ft=k.isArrayCamera?ut:j;if(!E.frustumCulled||E.intersectsFrustum(Ft)){q&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ot);let bt=st.update(E),It=E.material;It.visible&&T.push(E,bt,It,J,kt.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Ft=k.isArrayCamera?ut:j;if(!E.frustumCulled||E.intersectsFrustum(Ft)){let bt=st.update(E),It=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),kt.copy(bt.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(ot)),Array.isArray(It)){let Vt=bt.groups;for(let Jt=0,ue=Vt.length;Jt<ue;Jt++){let Ht=Vt[Jt],le=It[Ht.materialIndex];le&&le.visible&&T.push(E,bt,le,J,kt.z,Ht,k)}}else It.visible&&T.push(E,bt,It,J,kt.z,null,k)}}}let Mt=E.children;for(let Ft=0,bt=Mt.length;Ft<bt;Ft++)Uc(Mt[Ft],k,J,q)}function Du(E,k,J,q){let{opaque:Y,transmissive:Mt,transparent:Ft}=E;S.setupLightsView(J),lt===!0&&tt.setGlobalState(A.clippingPlanes,J),q&&mt.viewport(W.copy(q)),Y.length>0&&Ja(Y,k,J),Mt.length>0&&Ja(Mt,k,J),Ft.length>0&&Ja(Ft,k,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Uu(E,k,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Ht=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Ge(1,1,{generateMipmaps:!0,type:Ht?$n:on,minFilter:En,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Mt=S.state.transmissionRenderTarget[q.id],Ft=q.viewport||W;Mt.setSize(Ft.z*A.transmissionResolutionScale,Ft.w*A.transmissionResolutionScale);let bt=A.getRenderTarget(),It=A.getActiveCubeFace(),Vt=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(H),ct=A.getClearAlpha(),ct<1&&A.setClearColor(16777215,.5),A.clear(),ae&&Dt.render(J);let Jt=A.toneMapping;A.toneMapping=Ln;let ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),lt===!0&&tt.setGlobalState(A.clippingPlanes,q),Ja(E,J,q),Kt.updateMultisampleRenderTarget(Mt),Kt.updateRenderTargetMipmap(Mt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let le=0,Le=k.length;le<Le;le++){let Se=k[le],{object:Me,geometry:tn,material:Ot,group:fn}=Se;if(Ot.side===xe&&Me.layers.test(q.layers)){let ve=Ot.side;Ot.side=$e,Ot.needsUpdate=!0,Fu(Me,J,q,tn,Ot,fn),Ot.side=ve,Ot.needsUpdate=!0,Ht=!0}}Ht===!0&&(Kt.updateMultisampleRenderTarget(Mt),Kt.updateRenderTargetMipmap(Mt))}A.setRenderTarget(bt,It,Vt),A.setClearColor(H,ct),ue!==void 0&&(q.viewport=ue),A.toneMapping=Jt}function Ja(E,k,J){let q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Mt=E.length;Y<Mt;Y++){let Ft=E[Y],{object:bt,geometry:It,group:Vt}=Ft,Jt=Ft.material;Jt.allowOverride===!0&&q!==null&&(Jt=q),bt.layers.test(J.layers)&&Fu(bt,k,J,It,Jt,Vt)}}function Fu(E,k,J,q,Y,Mt){P!==null&&Y.isNodeMaterial&&P.setObject(E,Y),E.onBeforeRender(A,k,J,q,Y,Mt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(A,k,J,q,E,Mt),Y.transparent===!0&&Y.side===xe&&Y.forceSinglePass===!1?(Y.side=$e,Y.needsUpdate=!0,A.renderBufferDirect(J,k,q,Y,E,Mt),Y.side=Vi,Y.needsUpdate=!0,A.renderBufferDirect(J,k,q,Y,E,Mt),Y.side=xe):A.renderBufferDirect(J,k,q,Y,E,Mt),E.onAfterRender(A,k,J,q,Y,Mt)}function Ou(E){let k=0;for(let J of E)J.texture!==null&&k++;return k}function Br(E,k,J){k.isScene!==!0&&(k=ie);let q=Xt.get(E),Y=S.state.lights,Mt=S.state.shadowsArray,Ft=Y.state.version,bt=et.getParameters(E,Y.state,Mt,k,J,S.state.lightProbeGridArray),It=et.getProgramCacheKey(bt),Vt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let Jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=I.get(E.envMap||q.environment,Jt),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",se),Vt=new Map,q.programs=Vt,q.programVariants=new Map);let ue=Vt.get(It);if(ue!==void 0){if(q.currentProgram===ue&&q.lightsStateVersion===Ft)return zu(E,bt),ue}else bt.uniforms=et.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,J,bt),E.onBeforeCompile(bt,A),ue=et.acquireProgram(bt,It),Vt.set(It,ue),q.uniforms=bt.uniforms;let Ht=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=tt.uniform),zu(E,bt),q.needsLights=nm(E),q.lightsStateVersion=Ft,q.needsLights&&(Ht.ambientLightColor.value=Y.state.ambient,Ht.sunLights.value=Y.state.sun,Ht.sunLightShadows.value=Y.state.sunShadow,Ht.directionalLights.value=Y.state.directional,Ht.directionalLightShadows.value=Y.state.directionalShadow,Ht.spotLights.value=Y.state.spot,Ht.spotLightShadows.value=Y.state.spotShadow,Ht.rectAreaLights.value=Y.state.rectArea,Ht.ltc_1.value=Y.state.rectAreaLTC1,Ht.ltc_2.value=Y.state.rectAreaLTC2,Ht.pointLights.value=Y.state.point,Ht.pointLightShadows.value=Y.state.pointShadow,Ht.hemisphereLights.value=Y.state.hemi,Ht.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ht.sunShadowCascade.value=Y.state.sunShadowCascade,Ht.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ht.spotLightMatrix.value=Y.state.spotLightMatrix,Ht.spotLightMap.value=Y.state.spotLightMap,Ht.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Ou(S.state.lightProbeGridArray),q.currentProgram=ue,q.uniformsList=null,ue}function Qp(E,k,J,q,Y){let Mt=Xt.get(E),Ft=Mt.currentProgram.id+","+q+","+Y,bt=Mt.programVariants.get(Ft);return bt===void 0?(bt=Br(E,k,J),Mt.programVariants.set(Ft,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=q,Mt.toneMapping=Y),bt}function Bu(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=yr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function zu(E,k){let J=Xt.get(E);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function tm(E,k,J,q,Y){k.isScene!==!0&&(k=ie),Kt.resetTextureUnits();let Mt=k.fog,Ft=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,bt=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:fe.workingColorSpace,It=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Vt=I.get(q.envMap||Ft,It),Jt=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ue=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ht=!!J.morphAttributes.position,le=!!J.morphAttributes.normal,Le=!!J.morphAttributes.color,Se=Ln;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Se=A.toneMapping);let Me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,tn=Me!==void 0?Me.length:0,Ot=Xt.get(q),fn=S.state.lights;if(lt===!0&&(vt===!0||E!==Z)){let Te=E===Z&&q.id===G;tt.setState(q,E,Te)}let ve=!1,ss=!1;q.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==fn.state.version||Y.isBatchedMesh&&Ot.batching===!1||!Y.isBatchedMesh&&Ot.batching===!0||Y.isBatchedMesh&&Ot.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ot.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ot.instancing===!1||!Y.isInstancedMesh&&Ot.instancing===!0||Y.isSkinnedMesh&&Ot.skinning===!1||!Y.isSkinnedMesh&&Ot.skinning===!0||Y.isInstancedMesh&&Ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ot.instancingMorph===!1&&Y.morphTexture!==null||Ot.envMap!==Vt||q.fog===!0&&Ot.fog!==Mt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==tt.numPlanes||Ot.numIntersection!==tt.numIntersection)||Ot.vertexAlphas!==Jt||Ot.vertexTangents!==ue||Ot.morphTargets!==Ht||Ot.morphNormals!==le||Ot.morphColors!==Le||Ot.morphTargetsCount!==tn||Ot.numLightProbeGrids!==Ou(S.state.lightProbeGridArray)?ve=!0:(Ot.outputColorSpace!==bt||Ot.toneMapping!==Se)&&(ss=!0):(ve=!0,Ot.__version=q.version);let en=Ot.currentProgram;(ve===!0||ss===!0)&&(en=ss===!0?Qp(q,k,Y,bt,Se):Br(q,k,Y),P&&q.isNodeMaterial&&P.onUpdateProgram(q,en,Ot));let Ka=!1,Li=!1,rs=!1,me=en.getUniforms(),qe=Ot.uniforms;if(mt.useProgram(en.program)&&(Ka=!0,Li=!0,rs=!0),q.id!==G&&(G=q.id,Li=!0),Ka||Z!==E){mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(z,"projectionMatrix",E.projectionMatrix),me.setValue(z,"viewMatrix",E.matrixWorldInverse);let He=me.map.cameraPosition;He!==void 0&&He.setValue(z,te.setFromMatrixPosition(E.matrixWorld)),ye.logarithmicDepthBuffer&&me.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),Z!==E&&(Z=E,Li=!0,rs=!0)}if(Ot.needsLights&&(fn.state.sunShadowMap.length>0&&me.setValue(z,"sunShadowMap",fn.state.sunShadowMap,Kt),fn.state.directionalShadowMap.length>0&&me.setValue(z,"directionalShadowMap",fn.state.directionalShadowMap,Kt),fn.state.spotShadowMap.length>0&&me.setValue(z,"spotShadowMap",fn.state.spotShadowMap,Kt),fn.state.pointShadowMap.length>0&&me.setValue(z,"pointShadowMap",fn.state.pointShadowMap,Kt)),Y.isSkinnedMesh){me.setOptional(z,Y,"bindMatrix"),me.setOptional(z,Y,"bindMatrixInverse");let Te=Y.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),me.setValue(z,"boneTexture",Te.boneTexture,Kt))}Y.isBatchedMesh&&(me.setOptional(z,Y,"batchingTexture"),me.setValue(z,"batchingTexture",Y._matricesTexture,Kt),me.setOptional(z,Y,"batchingIdTexture"),me.setValue(z,"batchingIdTexture",Y._indirectTexture,Kt),me.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&me.setValue(z,"batchingColorTexture",Y._colorsTexture,Kt));let kn=J.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&U.update(Y,J,en),(Li||Ot.receiveShadow!==Y.receiveShadow)&&(Ot.receiveShadow=Y.receiveShadow,me.setValue(z,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(qe.envMapIntensity.value=k.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=_y()),Li){if(me.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ot.needsLights&&em(qe,rs),Mt&&q.fog===!0&&gt.refreshFogUniforms(qe,Mt),gt.refreshMaterialUniforms(qe,q,$,zt,S.state.transmissionRenderTarget[E.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Te=b,He=0;for(let Kn of S.state.lightProbeGridArray)Kn.texture!==null&&(Te.textures[He]=Kn.texture,Te.min[He]=Kn.boundingBox.min,Te.max[He]=Kn.boundingBox.max,Te.resolution[He]=Kn.resolution,Te.intensity[He]=Kn.intensity,He++);for(let Kn in Te)Te[Kn].length=He;qe.probesSH.value=Te.textures,qe.probesMin.value=Te.min,qe.probesMax.value=Te.max,qe.probesResolution.value=Te.resolution,qe.probesIntensity.value=Te.intensity}yr.upload(z,Bu(Ot),qe,Kt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(yr.upload(z,Bu(Ot),qe,Kt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(z,"center",Y.center),me.setValue(z,"modelViewMatrix",Y.modelViewMatrix),me.setValue(z,"normalMatrix",Y.normalMatrix),me.setValue(z,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Te=q.uniformsGroups;for(let He=0,Kn=Te.length;He<Kn;He++){let Hu=Te[He];At.update(Hu,en),At.bind(Hu,en)}}return en}function em(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function nm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,k,J){let q=Xt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=k,Xt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let J=Xt.get(E);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,J=0){V=E,B=k,O=J;let q=null,Y=!1,Mt=!1;if(E){let bt=Xt.get(E);if(bt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,bt.__webglFramebuffer),W.copy(E.viewport),it.copy(E.scissor),St=E.scissorTest,mt.viewport(W),mt.scissor(it),mt.setScissorTest(St),G=-1;return}else if(bt.__webglFramebuffer===void 0)Kt.setupRenderTarget(E);else if(bt.__hasExternalTextures)Kt.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Jt=E.depthTexture;if(bt.__boundDepthTexture!==Jt){if(Jt!==null&&Xt.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(E)}}let It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Mt=!0);let Vt=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[k])?q=Vt[k][J]:q=Vt[k],Y=!0):E.samples>0&&Kt.useMultisampledRTT(E)===!1?q=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?q=Vt[J]:q=Vt,W.copy(E.viewport),it.copy(E.scissor),St=E.scissorTest}else W.copy(Pt).multiplyScalar($).round(),it.copy(Lt).multiplyScalar($).round(),St=Tt;if(J!==0&&(q=C),mt.bindFramebuffer(z.FRAMEBUFFER,q)&&mt.drawBuffers(E,q),mt.viewport(W),mt.scissor(it),mt.setScissorTest(St),Y){let bt=Xt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,J)}else if(Mt){let bt=k;for(let It=0;It<E.textures.length;It++){let Vt=Xt.get(E.textures[It]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+It,Vt.__webglTexture,J,bt)}}else if(E!==null&&J!==0){let bt=Xt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,bt.__webglTexture,J)}G=-1};function ku(E){let k=Xt.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=ye.textureFormatReadable(E.format),k.__typeReadable=ye.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,J,q,Y,Mt,Ft,bt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It){let Vt=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,It);try{let Jt=E.textures[bt],ue=Jt.format,Ht=Jt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bt);let le=ku(Jt);if(le.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&J>=0&&J<=E.height-Y&&z.readPixels(k,J,q,Y,ft.convert(ue),ft.convert(Ht),Mt)}finally{mt.bindFramebuffer(z.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(E,k,J,q,Y,Mt,Ft,bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(It=It[Ft]),Array.isArray(It)&&(It=It[0]),It)if(k>=0&&k<=E.width-q&&J>=0&&J<=E.height-Y){let Vt=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,It);let Jt=E.textures[bt],ue=Jt.format,Ht=Jt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+bt);let le=ku(Jt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Le),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),z.readPixels(k,J,q,Y,ft.convert(ue),ft.convert(Ht),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(z.READ_FRAMEBUFFER,Vt);let Se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await rd(z,Se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Le),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Le),z.deleteSync(Se),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,J=0){let q=Math.pow(2,-J),Y=Math.floor(E.image.width*q),Mt=Math.floor(E.image.height*q),Ft=k!==null?k.x:0,bt=k!==null?k.y:0;Kt.setTexture2D(E,0),mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ft,bt,Y,Mt),mt.unbindTexture()},this.copyTextureToTexture=function(E,k,J=null,q=null,Y=0,Mt=0){let Ft,bt,It,Vt,Jt,ue,Ht,le,Le,Se=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(J!==null)Ft=J.max.x-J.min.x,bt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,Vt=J.min.x,Jt=J.min.y,ue=J.isBox3?J.min.z:0;else{let me=Math.pow(2,-Y);Ft=Math.floor(E.width*me),bt=Math.floor(E.height*me),E.isDataArrayTexture?It=Se.depth:E.isData3DTexture?It=Math.floor(Se.depth*me):It=1,Vt=0,Jt=0,ue=0}q!==null?(Ht=q.x,le=q.y,Le=q.z):(Ht=0,le=0,Le=0);let Me=ft.convert(k.format),tn=ft.convert(k.type),Ot;k.isData3DTexture?(Kt.setTexture3D(k,0),Ot=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Kt.setTexture2DArray(k,0),Ot=z.TEXTURE_2D_ARRAY):(Kt.setTexture2D(k,0),Ot=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let fn=mt.getParameter(z.UNPACK_ROW_LENGTH),ve=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),ss=mt.getParameter(z.UNPACK_SKIP_PIXELS),en=mt.getParameter(z.UNPACK_SKIP_ROWS),Ka=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Vt),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,ue);let Li=E.isDataArrayTexture||E.isData3DTexture,rs=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let me=Xt.get(E),qe=Xt.get(k),kn=Xt.get(me.__renderTarget),Te=Xt.get(qe.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,kn.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let He=0;He<It;He++)Li&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,Y,ue+He),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xt.get(k).__webglTexture,Mt,Le+He)),z.blitFramebuffer(Vt,Jt,Vt+Ft,Jt+bt,Ht,le,Ht+Ft,le+bt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Xt.has(E)){let me=Xt.get(E),qe=Xt.get(k);mt.bindFramebuffer(z.READ_FRAMEBUFFER,D),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let kn=0;kn<It;kn++)Li?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,me.__webglTexture,Y,ue+kn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,me.__webglTexture,Y),rs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qe.__webglTexture,Mt,Le+kn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qe.__webglTexture,Mt),Y!==0?z.blitFramebuffer(Vt,Jt,Vt+Ft,Jt+bt,Ht,le,Ht+Ft,le+bt,z.COLOR_BUFFER_BIT,z.NEAREST):rs?z.copyTexSubImage3D(Ot,Mt,Ht,le,Le+kn,Vt,Jt,Ft,bt):z.copyTexSubImage2D(Ot,Mt,Ht,le,Vt,Jt,Ft,bt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else rs?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ot,Mt,Ht,le,Le,Ft,bt,It,Me,tn,Se.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ot,Mt,Ht,le,Le,Se.width,Se.height,It,Me,Se.data):z.texSubImage3D(Ot,Mt,Ht,le,Le,Ft,bt,It,Me,tn,Se):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Mt,Ht,le,Ft,bt,Me,tn,Se.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Mt,Ht,le,Se.width,Se.height,Me,Se.data):z.texSubImage2D(z.TEXTURE_2D,Mt,Ht,le,Ft,bt,Me,tn,Se);mt.pixelStorei(z.UNPACK_ROW_LENGTH,fn),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,ss),mt.pixelStorei(z.UNPACK_SKIP_ROWS,en),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ka),Mt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Ot),mt.unbindTexture()},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&Kt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Kt.setTextureCube(E,0):E.isData3DTexture?Kt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Kt.setTexture2DArray(E,0):Kt.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){B=0,O=0,V=null,mt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Nn=new F(-.8,.6,.06).normalize(),oc=[-Nn.x/Nn.y,-Nn.z/Nn.y],he={uNight:{value:0},uTime:{value:0},uClay:{value:0},uSnow:{value:0}},yy=new Float32Array(0),ze=i=>i.onUpload(function(){this.array=yy});jt.common+=`
#ifdef STANDARD
uniform float uClay;
#endif
`;jt.lights_physical_fragment=`if(uClay>0.){ float cl=dot(diffuseColor.rgb,vec3(.3,.6,.1)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.475,.52)*mix(.86,1.16,smoothstep(.22,.62,cl)),uClay); metalnessFactor*=1.-uClay; roughnessFactor=mix(roughnessFactor,.95,uClay); totalEmissiveRadiance*=1.-uClay; }
`+jt.lights_physical_fragment;var qi=`
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return vn(p)*.5+vn(p*2.03+7.1)*.27+vn(p*4.1+3.3)*.15+vn(p*8.3+1.7)*.08; }
float bx(float x,float a,float b,float w){ return smoothstep(a-w,a+w,x)-smoothstep(b-w,b+w,x); }
`;jt.tonemapping_pars_fragment=jt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ){
  color*=toneMappingExposure; float l0=dot(color,vec3(.2126,.7152,.0722)); color*=pow(max(l0,1e-5)/.30,.14); float x=min(color.r,min(color.g,color.b)),o=(x<.08?x-6.25*x*x:.04)*.45; color-=o; float p=max(color.r,max(color.g,color.b)); const float S=.70;
  if(p>S){ float d=1.-S,n=1.-d*d/(p+d-S); color*=n/p; float g=1.-1./(.15*(p-n)+1.); color=mix(color,vec3(n),g); } float l=dot(color,vec3(.2126,.7152,.0722)); return clamp(mix(vec3(l),color,1.06),0.,1.); }`);function lc(){let i=jt.lights_fragment_begin,t=i.indexOf("NUM_DIR_LIGHTS"),e=i.indexOf("RE_Direct(",t);return i.slice(0,e)+`directLight.color *= gSun;
		`+i.slice(e)}var Yd=`
uniform float uNight,uClay; uniform float uTime; uniform vec3 uSun; varying vec3 vD; ${qi}
vec3 sky(vec3 d){
  float y=max(d.y,0.); vec3 day=mix(vec3(.50,.70,.92),vec3(.055,.20,.60),pow(smoothstep(0.,.8,y),.55)); day=mix(vec3(.74,.83,.90),day,smoothstep(-.03,.20,d.y));
  float s=max(dot(d,uSun),0.); day+=vec3(1.,.86,.62)*(pow(s,6.)*.10+pow(s,60.)*.25+pow(s,1800.)*18.);
  if(d.y>.015){ vec2 p=d.xz/(d.y+.12)*1.35+vec2(uTime*.0016,0.); float c=fbm(p*1.1)+.35*fbm(p*3.7)-.12; float a=smoothstep(.56,.95,c)*smoothstep(.015,.16,d.y); float l=smoothstep(.5,1.15,fbm(p*1.1+uSun.xz*.16)+.35*fbm(p*3.7)); day=mix(day,mix(vec3(1.02,1.01,1.),vec3(.70,.75,.82),l),a*.82); }
  vec3 nt=mix(vec3(.026,.046,.098),vec3(.0045,.0105,.034),pow(smoothstep(0.,.7,y),.55)); nt+=vec3(.105,.074,.050)*exp(-max(d.y,0.)*11.)*.55;
  float st=h12(floor(d.xz/(abs(d.y)+.3)*260.)); nt+=step(.9988,st)*smoothstep(.12,.5,d.y)*.30;
  return mix(mix(day,nt,uNight),mix(vec3(.80,.81,.82),vec3(.90,.905,.91),smoothstep(0.,.5,d.y)),uClay);
}`;function $d(){let i=new Ye({side:$e,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{...he,uSun:{value:Nn}},vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:Yd+`void main(){ gl_FragColor=vec4(sky(normalize(vD)),1.); #include <tonemapping_fragment>
#include <colorspace_fragment>
}`.replace("#include <tone",`
#include <tone`)}),t=new $t(new ri(1,48,24),i);return t.frustumCulled=!1,t.renderOrder=-10,t}function Zd(i){let t=new Mr(i),e=[];for(let n of[0,1]){let s=new bn,r=new Ye({side:$e,depthWrite:!1,uniforms:{uNight:{value:n},uTime:{value:0},uSun:{value:Nn},uClay:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Yd+`void main(){ vec3 d=normalize(vD); vec3 c=min(sky(normalize(vec3(d.x,max(d.y,.002),d.z))),vec3(6.)); float a=atan(d.z,d.x)*9.; float k=floor(a), hh=.05+.16*h12(vec2(k,3.))*step(.25,h12(vec2(k,9.)));
        vec3 b=mix(vec3(.40,.39,.37),vec3(.55,.53,.49),h12(vec2(k,5.)))*mix(.75,1.15,step(0.,dot(normalize(vec2(d.x,d.z)),-uSun.xz))); float w=step(.45,fract(a*5.))*step(.4,fract(d.y*70.)); b*=1.-.4*w; b=mix(b,vec3(.018,.02,.03)+vec3(.9,.6,.3)*w*step(.72,h12(vec2(floor(a*5.),floor(d.y*70.))))*.5,uNight);
        if(d.y<hh) c=mix(b,c,.18); if(d.y<-.02) c=mix(vec3(.25,.26,.22),vec3(.02,.018,.017),uNight); c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,mix(.5,.9,uNight)); gl_FragColor=vec4(c,1.); }`});s.add(new $t(new ri(50,48,32),r)),e.push(t.fromScene(s,.004,.1,100).texture)}return t.dispose(),e}var Kd={spring:"\uBD04",summer:"\uC5EC\uB984",autumn:"\uAC00\uC744",winter:"\uACA8\uC6B8"},Jd=["#456a3c","#5a7f4b","#36562f"],wr={spring:{tree:[["#93b04a","#adc763","#7c9c3e"],["#f1ccd6","#fbe6ea","#e3a9ba"],["#a7c256","#bfd470","#8dab45"],["#4c7340","#64894f","#3b5d32"],["#7f9f46","#e58aa8","#98b552"]],leaf:[0,3,0,1,0],land:{0:"#97a26a",1:"#647a43",2:"#8cad56",3:"#a59a6c",4:"#97ab66",17:"#7fa04f",20:"#98a863",21:"#8a9c58"},farm:["#8f9c52","#93785a"],field:["#8d9a5b","#a3906c"],wood:["#4a6128","#8ba654"],tint:[[.9,.93,.84],[1.1,1.06,1]],litter:[.8,.55,.6,0],sun:["#fff0dc",4.5],sky:["#eef1f4","#b9ad92","#c3d4e2"],ex:.8,lit:1,shade:.85},summer:{tree:[["#6d8d3c","#88a84a","#557532"],["#769a45","#95b45a","#5f8138"],["#83a03f","#9fb956","#688534"],Jd,["#64873a","#7d9d49","#4d6c2e"]],leaf:[0,0,0,1,0],land:{},farm:null,field:null,wood:null,tint:[[.86,.9,.8],[1.12,1.08,.98]],litter:[0,0,0,0],sun:["#ffeed6",4.6],sky:["#eaf0f6","#b0a58c","#b9cfe2"],ex:.8,lit:1,shade:1},autumn:{tree:[["#cf9440","#e2b657","#b87a38"],["#cc5f3c","#e08a4c","#ad4a34"],["#ecc440","#f6da62","#d6a636"],Jd,["#c06a3c","#a3a252","#d0924c"]],leaf:[0,0,0,1,0],land:{0:"#a69b70",1:"#a08250",2:"#a7a068",3:"#c2a552",4:"#a59e6c",17:"#a08f4e",20:"#aaa060",21:"#a58d55"},farm:["#d0ad4c","#a98a4e"],field:["#c6a856","#a59a62"],wood:["#7d6034","#cf9a52"],tint:[[1.1,.84,.74],[.98,1.2,.94]],litter:[.48,.27,.075,1],sun:["#ffe9c8",4.5],sky:["#e9eff6","#b8a07c","#bccfe0"],ex:.8,lit:.9,shade:.9},winter:{tree:[["#b7a99c","#c8bbae","#a09286"],["#ad9f95","#c0b2a8","#988a81"],["#bdad9a","#cdbfad","#a69684"],["#486a40","#5b7d4e","#3a5734"],["#7d7458","#8f8566","#6a6249"]],leaf:[2,2,2,1,0],land:{0:"#a79f84",1:"#7d705c",2:"#ada380",3:"#a3947a",4:"#a89f82",17:"#a1987a",20:"#aba283",21:"#978c72"},farm:["#a3947a","#8f8068"],field:["#c9ccc8","#d9dde0"],wood:["#8d8379","#cfcdca"],tint:[[.9,.9,.92],[1.08,1.06,1.04]],litter:[0,0,0,0],sun:["#fff0dd",4],sky:["#e6eef8","#c2c4c6","#c6d5e3"],ex:.72,lit:.55,shade:.4}},jd=[1,.66,1,1,1,.8,1,1,.92,.8,.62,0,1,.2,0,.4,.34,1,.16,0,1,.92],hu=i=>new Bt(i),uu=i=>new F(i.r,i.g,i.b);Object.assign(he,{uFar:{value:Array.from({length:4},()=>new F)},uFarm:{value:[new F,new F]},uTa:{value:new F},uTb:{value:new F},uLitter:{value:new ge},uLit:{value:1}});function Qd(i){let t=wr[i];he.uSnow.value=i==="winter"?1:0,he.uLit.value=t.lit,he.uTa.value.set(...t.tint[0]),he.uTb.value.set(...t.tint[1]),he.uLitter.value.set(...t.litter);let e=t.wood&&t.wood.map(s=>uu(hu(s)).multiplyScalar(.62)),n=t.field&&t.field.map(s=>uu(hu(s)));return[n?.[0]||new F(.28,.31,.13),n?.[1]||new F(.4,.37,.19),e?.[0]||new F(.03,.05,.014),e?.[1]||new F(.085,.12,.036)].forEach((s,r)=>he.uFar.value[r].copy(s)),(t.farm?t.farm.map(s=>uu(hu(s))):[new F(.3,.33,.12),new F(.46,.38,.2)]).forEach((s,r)=>he.uFarm.value[r].copy(s)),t}var tp=i=>new Bt(i),ep=["#8a9468","#4b6239","#7f9a55","#a6a468","#8b9c66","#b9b4a8","#c9b48e","#5f9a4c","#b0583f","#c77f52","#7f8284","#3f6a70","#b7a07c","#bdb6aa","#64676b","#9a6a58","#c4baa8","#6d8a4b","#84878a","#6f6a6c","#8c9a60","#6f8350"],My=[0,0,0,0,0,.66,0,0,.33,.33,.33,1,0,.66,.33,.33,.66,0,.33,.33,0,0];var hi=5,Oa=i=>{let t=new ce;t.boundingSphere=new vn;for(let[e,[n,s]]of Object.entries(i))t.setAttribute(e,ze(new ee(n,s)));return t},np=i=>{let t=[1e9,1e9,-1e9,-1e9];for(let e=0;e<i.length;e+=2)i[e]<t[0]&&(t[0]=i[e]),i[e]>t[2]&&(t[2]=i[e]),i[e+1]<t[1]&&(t[1]=i[e+1]),i[e+1]>t[3]&&(t[3]=i[e+1]);return t},by="in vec2 position; uniform vec3 uR; out vec2 vP; void base(){ vP=position; gl_Position=vec4((position-uR.xy)/uR.z*2.,0.,1.); }",cc=class{constructor(t,e){this.r=t,this.size=e,this.stage=new bn,this.mask=new bn,this.cam=new vs,this.rect=Array.from({length:hi},()=>new F(0,0,1)),this.age=Array(hi).fill(-1),this.ver=0,this.uR={value:new F};let n=()=>{let a=new Qr(e,e,hi,{depthBuffer:!1,generateMipmaps:!0,minFilter:En,magFilter:Be,type:on});return a.texture.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),a};this.A=n(),this.B=n(),this.tmp=new Ge(e,e,{depthBuffer:!1,samples:4,generateMipmaps:!1,minFilter:Be}),this.copy=new $t(new an(2,2),new zi({glslVersion:ws,depthTest:!1,depthWrite:!1,blending:ai,uniforms:{t:{value:this.tmp.texture}},vertexShader:"in vec3 position; out vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision highp float; in vec2 v; uniform sampler2D t; out vec4 o; void main(){ o=texture(t,v); }"})),this.copy.frustumCulled=!1,this.cs=new bn,this.cs.add(this.copy),this.u={uA:{value:this.A.texture},uM:{value:this.B.texture},uRect:{value:this.rect},uNear:{value:new ge(0,0,0,0)},uSite:{value:new F},...he};let s=(a,o,l={})=>new zi({glslVersion:ws,depthTest:!1,depthWrite:!1,side:xe,blending:ai,vertexShader:"precision highp float;"+by+a,fragmentShader:"precision highp float; in vec2 vP; out vec4 o;"+qi+o,...l,uniforms:{uR:this.uR,...l.uniforms}});this.faceMat=s("in float cls; flat out int vC; void main(){ base(); vC=int(cls+.5); }",`flat in int vC; uniform vec3 uC[22]; uniform float uK[22],uSn[22]; uniform vec3 uR,uFarm[2],uKeep[96]; uniform float uRaw,uSnow;
      void main(){ vec3 c=uC[vC]; float px=uR.z/${e.toFixed(1)}; if(uRaw>.5){ o=vec4(float(vC)/255.,0.,0.,1.); return; }
        float a=fbm(vP*.012),b=vn(vP*.07+9.),d=vn(vP*.9); bool veg=vC<=4||vC==17||vC>=20;
        if(veg){ c*=.74+.5*a; c=mix(c,c*vec3(1.16,1.04,.74),smoothstep(.45,.75,b)*.55); c*=mix(1.,.84+.32*d,smoothstep(1.5,.3,px)); }
        if(vC==1){ float t=vn(vP*.16),t2=vn(vP*.33+5.); c*=.62+.75*t*t2+.2*t; }
        if(vC==3){ float ang=floor(h12(floor(vP/90.))*4.)*.7; vec2 q=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*vP; c=mix(c,mix(uFarm[0],uFarm[1],h12(floor(vP/90.)+3.)),.55); c*=mix(1.,.86+.24*step(.5,fract(q.x*.7)),smoothstep(1.,.3,px)); }
        if(vC==7){ c*=.93+.14*step(.5,fract(vP.x*.1)); }
        if(vC==14||vC==18||vC==10||vC==19){ c*=.9+.16*a+.06*b; c*=mix(1.,.93+.14*vn(vP*vec2(.35,.35)+4.),.7); }
        if(vC==13||vC==16||vC==5){ c*=.92+.14*b; }
        if(vC==11){ c*=.85+.3*a; }
        float kk=uK[vC],sn=uSn[vC]*uSnow;                                     // \uB208: \uB4E4\xB7\uC9C0\uBD95 \uC55E\uB9C8\uB2F9\uC740 \uB36E\uC774\uACE0 \uCC3B\uAE38\uC740 \uCE58\uC6E0\uB2E4. \uC6B0\uB9AC \uC2DC\uACF5 \uC790\uB9AC \uB458\uB808 \uC778\uB3C4\uB3C4 \uCE58\uC6B4 \uBAA8\uC2B5
        if(sn>0.){ if(sn<.9) for(int i=0;i<96;i++){ if(uKeep[i].z<=0.) break; sn*=smoothstep(uKeep[i].z*.6,uKeep[i].z,distance(vP,uKeep[i].xy)); } float n=fbm(vP*.05+21.)*.55+vn(vP*.42+3.)*.28+vn(vP*1.7)*.17,cv=smoothstep(-.07,.07,mix(-.02,1.02,sn)-mix(n,.5+(n-.5)*1.5,.6)); cv=sn>.95?max(cv,.93-.25*smoothstep(.62,.8,n)):cv; c=mix(c,vec3(.66,.70,.76)*(.84+.26*a)*(.95+.10*b),cv); if(cv>.5) kk=.495; }
        o=vec4(c,kk); }`,{uniforms:{uC:{value:ep.map(tp)},uK:{value:My},uSn:{value:jd},uRaw:{value:0},uFarm:he.uFarm,uSnow:he.uSnow,uKeep:{value:Array.from({length:96},()=>new F)}}}),this.markMat=s("in float cls; flat out int vC; void main(){ base(); vC=int(cls+.5); }","flat in int vC; void main(){ vec3 c=vC==0?vec3(.83,.50,.055):vC==1?vec3(.80,.80,.78):vC==2?vec3(.08,.22,.55):vC==4?vec3(.66,.40,.05):vC==5?vec3(.50,.465,.40):vec3(.42,.12,.085); if(vC==5){ o=vec4(c*(.92+.14*vn(vP*.07+9.)),.66); return; } float w=vn(vP*3.1)*.5+vn(vP*11.)*.5; o=vec4(c*(.86+.2*w),.33); }");{let o=Oa({position:[new Float32Array([-3e4,-3e4,3e4,-3e4,3e4,3e4,-3e4,-3e4,3e4,3e4,-3e4,3e4]),2],cls:[new Uint8Array(6),1]}),l=new $t(o,this.faceMat);l.frustumCulled=!1,l.renderOrder=-1,this.stage.add(l)}let r={blending:fl,blendEquation:dl,blendSrc:Sa,blendDst:Sa};this.shadeMat=s("void main(){ base(); }","void main(){ o=vec4(1.,0.,0.,0.); }",r),this.aoMat=s("in float a1; out float vA; void main(){ base(); vA=a1; }","in float vA; void main(){ o=vec4(0.,vA*vA*.62,0.,0.); }",r),this.dotMat=(a,o,l,c)=>new zi({glslVersion:ws,depthTest:!1,depthWrite:!1,side:xe,...r,uniforms:{uR:this.uR},vertexShader:`precision highp float; in vec3 position; in vec4 inst; uniform vec3 uR; out vec2 v; void main(){ v=position.xy; float s=${a==="a"?"fract(inst.w)*2.":"1."}; vec2 p=inst.xz+vec2(${l[0]},${l[1]})*s+position.xy*${o.toFixed(1)}*s; gl_Position=vec4((p-uR.xy)/uR.z*2.,0.,1.); }`,fragmentShader:`precision highp float; in vec2 v; out vec4 o; void main(){ float d=1.-min(length(v),1.); o=vec4(0.); o.${a}=${c}; }`})}season(t){let e=wr[t].land;this.faceMat.uniforms.uC.value=ep.map((n,s)=>tp(e[s]||n)),this.ver++}keep(t){this.faceMat.uniforms.uKeep.value.forEach((e,n)=>t[n]?e.set(...t[n]):e.set(0,0,0)),this.ver++}faces({cells:t}){this.cells=t.map(({k:e,p:n,c:s,i:r})=>{let a=Oa({position:[n,2],cls:[s,1]});a.setIndex(ze(new ee(n.length<131072?new Uint16Array(r):r,1)));let o=new $t(a,this.faceMat);return o.frustumCulled=!1,o.userData.k=e,o.renderOrder=0,this.stage.add(o),o}),this.ver++}paint({p:t,c:e},n=5){let s=np(t),r=new $t(Oa({position:[t,2],cls:[e,1]}),this.markMat);return r.userData.b=s,r.frustumCulled=!1,r.renderOrder=n,this.stage.add(r),this.ver++,r}shades({sp:t,ap:e,av:n}){let s=np(t),r=[new $t(Oa({position:[t,2]}),this.shadeMat),new $t(Oa({position:[e,2],a1:[n,1]}),this.aoMat)];s[0]-=6,s[1]-=6,s[2]+=6,s[3]+=6;for(let a of r)a.userData.b=s,a.frustumCulled=!1,this.mask.add(a);return this.ver++,r}drop(t){for(let e of t)e.removeFromParent(),e.geometry.dispose(),e.material.isRawShaderMaterial&&e.userData.own&&e.material.dispose();this.ver++}dots(t,e,n,s,r=[0,0],a="d",o=null){let l=new ys;l.setAttribute("position",new ee(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0]),3)),l.setAttribute("inst",t),l.instanceCount=e,l.boundingSphere=new vn;let c=new $t(l,this.dotMat(n,s,r,a));return c.frustumCulled=!1,c.userData.own=!0,o&&(c.userData.k=o),this.mask.add(c),this.ver++,c}raster(t,e){let n=Math.ceil((t[2]-t[0])/e),s=Math.ceil((t[3]-t[1])/e),r=Math.max(n,s),a=new Ge(r,r,{depthBuffer:!1,generateMipmaps:!1,minFilter:we,magFilter:we}),o=new Uint8Array(r*r*4),l=this.r;this.uR.value.set(t[0]+r*e/2,t[1]+r*e/2,r*e),this.faceMat.uniforms.uRaw.value=1;for(let u of this.stage.children)u.visible=u.renderOrder<=0;let c=l.getClearColor(new Bt),h=l.getClearAlpha();l.setClearColor(0,1),l.setRenderTarget(a),l.render(this.stage,this.cam),l.readRenderTargetPixels(a,0,0,r,r,o),l.setRenderTarget(null),l.setClearColor(c,h),this.faceMat.uniforms.uRaw.value=0;for(let u of this.stage.children)u.visible=!0;a.dispose();let f=new Uint8Array(r*r);for(let u=0;u<f.length;u++)f[u]=o[u*4];return{at:(u,d)=>{let p=(u-t[0])/e|0,x=(d-t[1])/e|0;return p<0||x<0||p>=r||x>=r?0:f[x*r+p]}}}draw(t,e,n,s){let r=this.r,a=s/this.size*8;e=Math.round(e/a)*a,n=Math.round(n/a)*a,this.uR.value.set(e,n,s);let o=s/2,l=p=>{let x=p.userData.b;x&&(p.visible=x[0]<e+o&&x[2]>e-o&&x[1]<n+o&&x[3]>n-o)};this.stage.children.forEach(l),this.mask.children.forEach(l);for(let p of this.mask.children)if(p.userData.k){let[x,g]=p.userData.k,m=512;p.visible=x*m<e+o+20&&(x+1)*m>e-o-20&&g*m<n+o+20&&(g+1)*m>n-o-20}for(let p of this.cells||[]){let[x,g]=p.userData.k,m=512;p.visible=x*m<e+o&&(x+1)*m>e-o&&g*m<n+o&&(g+1)*m>n-o}let c=r.autoClear,h=r.getClearColor(new Bt),f=r.getClearAlpha(),u=r.toneMapping;r.toneMapping=Ln,r.autoClear=!0;let d=r.shadowMap.needsUpdate;r.shadowMap.needsUpdate=!1,r.setClearColor(0,0),r.setRenderTarget(this.tmp),r.clear(),r.render(this.stage,this.cam),r.setRenderTarget(this.A,t),r.render(this.cs,this.cam),r.setClearColor(0,0),r.setRenderTarget(this.tmp),r.clear(),r.render(this.mask,this.cam),r.setRenderTarget(this.B,t),r.render(this.cs,this.cam),r.setRenderTarget(null),r.setClearColor(h,f),r.autoClear=c,r.toneMapping=u,r.shadowMap.needsUpdate=d,this.rect[t].set(e,n,s),this.age[t]=this.ver}update(t,e,n,s){let r=Math.max(-1,Math.round(Math.log2(n/64))),a=Math.min(5e3,80*2**r),[o,l,c]=this.wide,h=(c/a)**(1/(hi-1)),f=0;for(let u=0;u<hi;u++){let d=u===hi-1,p=d?c:a*h**u,x=this.rect[u],g=d?0:Math.hypot(x.x-t,x.y-e);if((this.age[u]!==this.ver||x.z!==p||g>p*.14)&&(this.draw(u,d?o:t,d?l:e,p),++f&&!s))return!0}return f>0}material(t={},e=""){let n=new Re({roughness:.95,metalness:0,...t});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,this.u),s.fragmentShader=s.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;"),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
precision highp sampler2DArray; uniform sampler2DArray uA,uM; uniform vec3 uRect[${hi}]; uniform vec4 uNear; uniform vec3 uSite; uniform vec4 uLitter; uniform float uNight,uTime; varying vec3 vW; float gSun=1.,gW=0.,gP=0.,gS=0.,gWind=.5; vec4 gA,gM; ${qi}`).replace("#include <map_fragment>",`{
          vec2 p=vW.xz,dx=dFdx(p),dy=dFdy(p); gA=vec4(.3,.36,.18,0.); gM=vec4(0.); bool hit=false; float k=0.;
          for(int i=0;i<${hi};i++){ vec3 r=uRect[i]; vec2 q=(p-r.xy)/r.z; float e=max(abs(q.x),abs(q.y)); if(e<.492){ vec3 uv=vec3(q+.5,float(i)); vec4 a=textureGrad(uA,uv,dx/r.z,dy/r.z),b=textureGrad(uM,uv,dx/r.z,dy/r.z); if(!hit){ gA=a; gM=b; hit=true; k=i==${hi-1}?0.:smoothstep(.40,.49,e); if(k<=0.) break; } else { gA=mix(gA,a,k); gM=mix(gM,b,k); break; } } }
          gW=smoothstep(.84,.97,gA.a); gP=clamp(1.-abs(gA.a-.66)*6.5,0.,1.); gS=clamp(1.-abs(gA.a-.33)*6.5,0.,1.); float veg=clamp(1.-gA.a*6.,0.,1.); vec3 c=gA.rgb; float px=length(fwidth(p));
          float f1=smoothstep(.06,.008,px),f2=smoothstep(.35,.04,px);
          c*=1.+gS*f1*(vn(p*46.)*.34-.17)+gS*f2*(vn(p*7.)*.10-.05);
          if(gP>0.){ float rg=vn(p*.0021+3.7); int kd=uSite.z>.5&&distance(p,uSite.xy)<46.?int(uSite.z+.5):0; bool red=kd==0?rg>.38&&dot(p,p)>62500.:kd<3; vec2 b,f,w; float g,id;     // \uB3D9\uB124\uB9C8\uB2E4 \uB2E4\uB978 \uBCF4\uB3C4\uBE14\uB85D: \uBD89\uC740 \uBCBD\uB3CC \uD5E4\uB9C1\uBCF8 \uB610\uB294 \uD68C\uC0C9 \uD310\uC11D
            if(red){ b=p/.115; vec2 ij=floor(b); f=b-ij; float k=mod(ij.x-ij.y,4.); vec2 z=vec2(2.,1.); if(k<.5){} else if(k<1.5){ ij.x-=1.; f.x+=1.; } else { z=vec2(1.,2.); if(k<2.5){ ij.y-=1.; f.y+=1.; } } w=fwidth(p)/.115+.02; g=min(smoothstep(0.,w.x+.05,f.x)*smoothstep(0.,w.x+.05,z.x-f.x),smoothstep(0.,w.y+.05,f.y)*smoothstep(0.,w.y+.05,z.y-f.y)); id=h12(ij+.5);
              vec3 br=kd==2?(id<.5?vec3(.33,.315,.295):id<.8?vec3(.385,.36,.335):id<.9?vec3(.235,.225,.22):vec3(.37,.30,.27)):id<.45?vec3(.335,.225,.175):id<.72?vec3(.40,.30,.235):id<.88?vec3(.27,.155,.125):vec3(.30,.25,.225); float l=dot(c,vec3(.33)); vec3 av=kd==2?vec3(.34,.322,.30):vec3(.335,.235,.185); c=mix(c,mix(av,br,f2)*(l/.47)*1.12,gP*.86); }
            else if(kd==5){ c=vec3(.135,.135,.14)*(1.+f2*(vn(p*9.)-.5)*.3+f1*(vn(p*90.)-.5)*.5); g=1.; }
            else { if(kd==3) c*=vec3(.80,.86,.96); vec2 q=kd==4?p*1.5:mat2(.7071,-.7071,.7071,.7071)*p; b=q/vec2(.60,.30); float row=floor(b.y); b.x+=mod(row,2.)*.5; f=fract(b); w=fwidth(b)+.012; g=min(smoothstep(0.,w.x+.02,f.x)*smoothstep(0.,w.x+.02,1.-f.x),smoothstep(0.,w.y+.035,f.y)*smoothstep(0.,w.y+.035,1.-f.y)); id=h12(floor(b)); c*=1.+gP*f2*(kd==4?(id<.30?-.68:id<.52?-.38:.12):id>.86?-.42:(id-.5)*.26); }
            c*=1.-gP*f2*(1.-g)*.34; c*=1.+gP*f1*(vn(p*60.)*.24-.12); }
          if(veg>0.) c*=1.+veg*(f2*(vn(p*5.)*.5+vn(p*19.)*.4-.45)+f1*(vn(p*70.)*.5-.25));
          if(uLitter.w>0.&&px<.5){ float nz=vn(p*7.)*.45+vn(p*23.)*.35+vn(p*1.3)*.2,lf=smoothstep(.66,.72,nz+gM.a*.20*(1.-gS*.8)-gS*.10)*uLitter.w*smoothstep(.5,.06,px)*(1.-gW); c=mix(c,uLitter.rgb*mix(vec3(.7,.55,.6),vec3(1.5,1.5,1.3),vn(p*31.)),lf*.85); }     // \uB5A8\uC5B4\uC9C4 \uC78E
          gSun=mix(1.-gM.r,1.,uNear.z)*(1.-gM.a*.62*uNear.w); float ao=1.-gM.g*.75; c*=ao;
          if(gW>.01){ float wd=vn(p*.0031+uTime*.004)*.6+vn(p*vec2(.011,.019)-uTime*.006)*.4; gWind=smoothstep(.34,.66,wd); c=mix(c,mix(vec3(.030,.085,.095),vec3(.085,.165,.175),gWind),gW*(1.-uNight*.7)); }
          diffuseColor.rgb=c; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.96,.82,gS),mix(.04,.16,gWind),gW);").replace("#include <normal_fragment_maps>","if(gW>.01){ vec2 q=vW.xz; float t=uTime, d=length(cameraPosition-vW), f=1./(1.+d*.0035); vec2 g=vec2(0.); for(int i=0;i<4;i++){ float fi=float(i),a=fi*1.7+.4,sc=.10*pow(2.1,fi); vec2 dr=vec2(cos(a),sin(a)); float ph=(vn(q*sc+dr*t*.35)-vn(q*sc+dr*t*.35+vec2(.35,0.))),ph2=(vn(q*sc+dr*t*.35)-vn(q*sc+dr*t*.35+vec2(0.,.35))); g+=vec2(ph,ph2)*.5; } vec3 wn=normalize(vec3(g.x*.22*f,1.,g.y*.22*f)); normal=normalize(mix(normal,(viewMatrix*vec4(wn,0.)).xyz,gW)); }").replace("#include <lights_fragment_begin>",lc()).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.4,.5,.1))),.45)*vec3(1.,.76,.48)*gM.b*mix(2.1,4.2,smoothstep(250.,1300.,length(cameraPosition-vW)))*uNight*(1.-gW)+vec3(1.,.7,.4)*gM.b*.25*gW*uNight; if(gW>.01&&uNight>.01){ vec2 p=vW.xz,d=normalize(p-cameraPosition.xz),sd=vec2(-d.y,d.x); float rip=vn(vec2(dot(p,d)*.55+uTime*.8,dot(p,sd)*.16)),acc=0.; vec3 r=uRect[LVL]; for(int i=0;i<7;i++){ float k=18.+float(i*i)*13.; vec2 s=p+d*k+sd*(rip-.5)*k*.05; vec2 uv=(s-r.xy)/r.z+.5; if(uv.x>0.&&uv.y>0.&&uv.x<1.&&uv.y<1.){ vec4 m=textureLod(uM,vec3(uv,float(LVL)),1.5); acc+=m.b*exp(-float(i)*.16); } } totalEmissiveRadiance+=vec3(1.,.66,.34)*acc*(.30+rip*1.1)*.9*pow(1.-clamp(normalize(cameraPosition-vW).y,0.,1.),5.)*uNight*gW; }".replaceAll("LVL",hi-2)),this.sh=s},n.customProgramCacheKey=()=>"ground"+e,n}};function ip(i,t){let e=new be,n=64,s={};for(let u of[1,2,4]){let d=[],p=n/u;for(let m=0;m<p;m++)for(let _=0;_<p;_++){let M=m*u*(n+1)+_*u,b=M+u,T=M+u*(n+1),S=T+u;d.push(M,T,b,b,T,S)}let x=m=>(n+1)*(n+1)+m,g=[];for(let m=0;m<p;m++){let _=m*u,M=_+u;g.push([_,M,x(_),x(M)],[n*(n+1)+M,n*(n+1)+_,x(n+1+M),x(n+1+_)],[M*(n+1),_*(n+1),x(2*(n+1)+M),x(2*(n+1)+_)],[_*(n+1)+n,M*(n+1)+n,x(3*(n+1)+_),x(3*(n+1)+M)])}for(let[m,_,M,b]of g)d.push(m,_,M,_,b,M);s[u]=ze(new ee(new Uint16Array(d),1))}let{x0:r,z0:a,st:o,nx:l,nz:c,h}=i,f=(u,d)=>h[Math.min(c-1,Math.max(0,d))*l+Math.min(l-1,Math.max(0,u))];for(let u=0;u*n<c-1;u++)for(let d=0;d*n<l-1;d++){let p=(n+1)*(n+1)+4*(n+1),x=new Float32Array(p*3),g=new Float32Array(p*3),m=0,_=(T,S,v)=>{let y=Math.min(l-1,d*n+T),R=Math.min(c-1,u*n+S),A=f(y-1,R)-f(y+1,R),L=f(y,R-1)-f(y,R+1),P=Math.hypot(A,2*o,L);x.set([r+y*o,f(y,R)-v,a+R*o],m),g.set([A/P,2*o/P,L/P],m),m+=3};for(let T=0;T<=n;T++)for(let S=0;S<=n;S++)_(S,T,0);for(let T=0;T<=n;T++)_(T,0,14);for(let T=0;T<=n;T++)_(T,n,14);for(let T=0;T<=n;T++)_(0,T,14);for(let T=0;T<=n;T++)_(n,T,14);let M=new ce;M.setAttribute("position",ze(new ee(x,3))),M.setAttribute("normal",ze(new ee(g,3))),M.setIndex(s[1]),M.computeBoundingSphere();let b=new $t(M,t);b.receiveShadow=!0,b.matrixAutoUpdate=!1,e.add(b)}return e.userData.lod=u=>{for(let d of e.children){let p=d.geometry.boundingSphere,x=u.position.distanceTo(p.center)-p.radius,g=x<900?1:x<2800?2:4;d.geometry.index!==s[g]&&d.geometry.setIndex(s[g])}},e}async function sp(i){let t=await new Response((await fetch(i)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),[e,n,s,r,a,o]=new Int32Array(t,0,6),l=new Int16Array(t,24,e*e),c=new Uint8Array(t,24+e*e*2,e*e),h=new Float32Array(e*e*3),f=new Float32Array(e*e),u=[];for(let g=0,m=0;g<e;g++){let _=m+=l[g*e];for(let M=0;M<e;M++){let b=g*e+M;M&&(_+=l[b]),h.set([s+M*a/10,_/10,r+g*o/10],b*3),f[b]=c[b]/255,M&&g&&!(M>n+3&&M<=e-n-4&&g>n+3&&g<=e-n-4)&&u.push(b-e-1,b-1,b-e,b-e,b-1,b)}}let d=new ce;d.setAttribute("position",new ee(h,3)),d.setAttribute("wood",new ee(f,1)),d.setIndex(u),d.computeVertexNormals();let p=new Re({roughness:1,envMapIntensity:.6});p.onBeforeCompile=g=>{Object.assign(g.uniforms,he),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float wood; varying float vW; varying vec2 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=wood; vP=position.xz;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float vW; varying vec2 vP; uniform vec3 uFar[4]; float fh(vec2 p){ return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5); } float fn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(fh(i),fh(i+vec2(1.,0.)),f.x),mix(fh(i+vec2(0.,1.)),fh(i+1.),f.x),f.y); }`).replace("#include <color_fragment>","float n1=fn(vP/260.),n2=fn(vP/90.),n3=fn(vP/17.); float k=smoothstep(.40,.46,vW+(n1-.5)*.55+(n2-.5)*.25); vec3 fld=mix(uFar[0],uFar[1],step(.55,fh(floor(vP/vec2(150.,95.)))))*mix(.85,1.1,n2); diffuseColor.rgb=mix(fld,mix(uFar[2],uFar[3],n3),k);")},p.customProgramCacheKey=()=>"far";let x=new $t(d,p);return x.matrixAutoUpdate=!1,x}function Sy(){let i=document.createElement("canvas");i.width=1024,i.height=128;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1024,128),t.fillStyle="#fff",t.font="700 118px Pretendard, sans-serif",t.textAlign="center",t.textBaseline="middle";for(let n=0;n<10;n++)t.fillText(n,n*102.4+51.2,68);let e=new Je(i);return e.anisotropy=8,e}var wy=`
uniform highp sampler2D uB; uniform sampler2D uDig; uniform float uNight,uTime,uPick,uSnow; varying vec3 vW,vN2,vF; flat varying vec2 vI; ${qi}
vec3 gE=vec3(0.),gNo; float gR=.86,gM=0.,gSun=1.; vec3 gT,gUp=vec3(0.,1.,0.);
vec3 tone(vec3 c){ float l=dot(c,vec3(.2126,.7152,.0722)),m=max(c.r,max(c.g,c.b)),k=(m-min(c.r,min(c.g,c.b)))/max(m,1e-3); return mix(vec3(l),c,1.-.42*k)*(1.+.55*k); }   // \uBCBD\uB3CC\xB7\uC0C9\uBCBD\uC774 \uD654\uBA74\uC5D0\uC11C \uC0AC\uC9C4\uBCF4\uB2E4 \uC9D9\uACE0 \uBD89\uC5B4\uC9C0\uB294 \uAC83\uC744 \uB418\uB3CC\uB9B0\uB2E4
vec3 hue(float h){ return clamp(abs(fract(h+vec3(0.,2./3.,1./3.))*6.-3.)-1.,0.,1.); }
`,Ey=`{
  int id=int(vI.x+.5), kind=int(vI.y+.5); ivec2 at=ivec2((id%256)*4,id/256); vec4 D0=texelFetch(uB,at,0),D1=texelFetch(uB,at+ivec2(1,0),0),D2=texelFetch(uB,at+ivec2(2,0),0);
  vec3 wall=tone(D0.rgb),acc=tone(D1.rgb); int st=int(D0.a+.5),lk=int(D1.a+.5),look=lk&15,lo=lk>>4; vec3 low=pow(vec3(float(lo>>10&31),float(lo>>5&31),float(lo&31))/31.,vec3(2.2)); float H=D2.x,FL=D2.y,sd=D2.z,dong=D2.w,S=floor(sd*255.+.5);
  gNo=normalize(vN2); vec3 N=gNo; gT=abs(N.y)>.9?vec3(1.,0.,0.):normalize(cross(gUp,N)); float u=vF.x,v=vF.y,len=vF.z; vec2 w=max(fwidth(vec2(u,v)),vec2(1e-4)); float px=max(w.x,w.y); vec2 mp=abs(N.y)>.5?vW.xz:vec2(dot(vW,gT),vW.y);
  float grain=smoothstep(.12,.01,px); vec3 col=wall;
  if(kind==0){
    float fh=(H-.3)/max(FL,1.),base=0.,bay=3.6,x0=.1,x1=.9,y0=.9,y1=2.4,ok=1.,pane=1.3,fr=.07,lit=.34,day=.16; vec3 fc=vec3(.80,.80,.78),gt=vec3(.15,.19,.21); float bal=0.,blank=0.,shop=0.,curt=0.,ribs=0.,deep=.16; bool sunny=dot(N,normalize(vec3(-.25,0.,1.)))>.25; float row,col0,n;
    if(st==0){                                                                // \uC544\uD30C\uD2B8
      fh=(H-1.4)/max(FL,1.); base=0.; row=floor(v/fh); bool gable=len<(dong>0.?15.5:12.); 
      if(gable){ bay=max(len/max(1.,floor(len/3.4)),2.2); n=floor(len/bay+.5); col0=floor(u/bay); blank=(len>8.5&&abs(col0-floor(n*.5))<.5)?0.:1.; x0=bay*.5-.55; x1=bay*.5+.55; y0=1.; y1=2.2; pane=9.; }
      else if(sunny){ n=max(1.,floor(len/3.95+.5)); bay=len/n; col0=floor(u/bay); float k=mod(col0,3.); bool liv=k==1.; x0=liv?.22:.62; x1=bay-(liv?.22:.62); y0=liv?.32:.78; y1=2.42; pane=liv?1.5:1.2; bal=liv?1.:.0; }
      else { n=max(1.,floor(len/3.3+.5)); bay=len/n; col0=floor(u/bay); float k=mod(col0+2.,7.); bool core=k==0.; x0=core?bay*.5-.75:bay*.5-.85; x1=core?bay*.5+.75:bay*.5+.85; y0=core?.5:1.; y1=core?2.6:2.3; pane=core?.75:.9; lit=core?.8:.3; }
      float stripe=gable?step(abs(col0-floor(n*.5)),.5)*step(8.5,len):step(mod(col0+floor(sd*3.),6.),.5); float top=step(FL-2.,row),low=1.-step(2.,row);
      col=mix(col,mix(wall,acc,.55),stripe*.75); col=mix(col,mix(wall,acc,.8),top*(gable?1.:.65)); col=mix(col,mix(wall*.62,acc*.9,.35),low);
      if(sunny&&!gable) col=mix(col,acc*1.05,bal*step(v-row*fh,y0)*.55);
      col*=1.-.16*(1.-smoothstep(.02,.02+w.y*1.5,abs(v-floor(v/fh+.5)*fh)))*smoothstep(1.2,.1,px); deep=.22;
      if(v>H-1.35) ok=0.;
    } else if(st==1){                                                         // \uC0C1\uAC00
      float g=5.; fh=(H-g)/max(FL-1.,1.); if(v<g){ shop=1.; row=0.; n=max(1.,floor(len/4.2+.5)); bay=len/n; col0=floor(u/bay); x0=.16; x1=bay-.16; y0=.12; y1=3.55; pane=1.4; fr=.06; lit=.92; day=.85; fc=h12(vec2(col0,S+4.))>.5?vec3(.10):vec3(.30,.31,.32); base=0.; }
      else { base=g; row=1.+floor((v-g)/fh); int ty=int(mod(S,6.)); if(look>0&&look<7) ty=look-1; if(ty==0){ n=max(1.,floor(len/3.2+.5)); bay=len/n; x0=.12; x1=bay-.12; y0=1.; y1=2.95; } else if(ty==1){ n=max(1.,floor(len/2.6+.5)); bay=len/n; x0=.42; x1=bay-.42; y0=.85; y1=3.; } else if(ty==2||ty==3){ n=max(1.,floor(len/(ty==2?1.6:1.25)+.5)); bay=len/n; x0=.04; x1=bay-.04; y0=.75; y1=fh-.02; curt=1.; ribs=ty==3?1.:0.; gt=ty==2?vec3(.13,.20,.24):vec3(.10,.15,.17); } else if(ty==4){ n=max(1.,floor(len/1.9+.5)); bay=len/n; x0=.0; x1=bay; y0=1.05; y1=2.75; fr=.04; col=mix(col,acc,step(.5,mod(row,2.))*.55); } else { n=max(1.,floor(len/2.3+.5)); bay=len/n; float of=(h12(vec2(floor(u/bay),row+S))-.5)*.5; x0=.55+of; x1=x0+1.05; y0=.35; y1=2.95; pane=9.; }
        col0=floor(u/bay); lit=.42; fc=vec3(.22,.23,.24); if(ty==1) col=mix(col,acc,step(mod(col0+S,3.),.5)*.85);
        float cn=floor(n*(.2+.6*fract(sd*5.3)));                               // \uACC4\uB2E8\uC2E4\xB7\uC2B9\uAC15\uAE30 \uC790\uB9AC\uB294 \uC704\uC544\uB798\uB85C \uC774\uC5B4\uC9C4 \uC720\uB9AC
        if(len>17.&&curt<.5&&abs(col0-cn)<1.1&&ty!=4){ x0=.05; x1=bay-.05; y0=.0; y1=fh; fr=.05; pane=1.2; gt=vec3(.12,.18,.21); col=acc; }
        else if(ty==5) col=mix(col,acc,bx(u-col0*bay,x1,x1+.42,w.x)*bx(v-base-(row-1.)*fh,y0,y1,w.y)); }
      float pil=step(mod(floor(u/max(len/max(1.,floor(len/8.4+.5)),1.)+.5),1.),.5); if(lo>0) col=mix(col,low,step(v,5.+fh+.9)); col=mix(col,acc,step(H-1.,v)*.7); if(v>H-.2) ok=0.;
    } else if(st==2||st==7){                                                  // \uC5C5\uBB34\xB7\uACF5\uACF5
      float g=4.6; if(v<g&&FL>2.){ row=0.; n=max(1.,floor(len/3.6+.5)); bay=len/n; x0=.1; x1=bay-.1; y0=.1; y1=3.7; pane=1.2; lit=.8; day=.35; } else { base=FL>2.?g:0.; fh=(H-base)/max(FL-(FL>2.?1.:0.),1.); row=1.+floor((v-base)/fh); if(st==2){ n=max(1.,floor(len/1.5+.5)); bay=len/n; x0=.05; x1=bay-.05; y0=.95; y1=fh-.04; curt=1.; gt=vec3(.11,.19,.235); ribs=step(.5,fract(sd*7.))*1.; } else { n=max(1.,floor(len/2.8+.5)); bay=len/n; x0=.3; x1=bay-.3; y0=.9; y1=2.7; } lit=.27; } col0=floor(u/bay); fc=vec3(.55,.57,.58); if(v>H-.5) ok=0.;
    } else if(st==3){ n=max(1.,floor(len/3.1+.5)); bay=len/n; row=floor(v/fh); col0=floor(u/bay); x0=.28; x1=bay-.28; y0=.9; y1=2.85; lit=.12; fc=vec3(.86); float pn=step(.72,h12(vec2(col0,S+3.))); col=mix(wall,acc,pn*step(mod(row,2.),.5)*.0+step(y1,v-row*fh)*.0+step(len,14.)*.8); vec2 bq=mp/vec2(.22,.075); bq.x+=.5*mod(floor(bq.y),2.); vec2 bf=fract(bq); float mor=max(step(bf.x,.06),step(bf.y,.14)); col*=mix(1.,1.-.22*mor+.14*(h12(floor(bq))-.5),grain); }
    else if(st==4){ n=max(1.,floor(len/3.4+.5)); bay=len/n; row=floor(v/fh); col0=floor(u/bay); ok*=step(.34,h12(vec2(col0+row*7.,S))); float ww=.5+.5*h12(vec2(col0,S+row)); x0=bay*.5-.9*ww-.2; x1=bay*.5+.9*ww+.2; y0=row<.5&&h12(vec2(col0,S+9.))>.75?.05:.95; y1=2.25; lit=.4; fc=sd>.5?vec3(.12):vec3(.82); col=mix(wall,acc,step(.6,sd)*step(v,fh)*.8); if(sd>.45&&sd<.8){ vec2 bq=mp/vec2(.23,.08); bq.x+=.5*mod(floor(bq.y),2.); vec2 bf=fract(bq); col*=mix(1.,1.-.25*max(step(bf.x,.06),step(bf.y,.14))+.16*(h12(floor(bq))-.5),grain); } }
    else if(st==5){ n=max(1.,floor(len/5.+.5)); bay=len/n; row=floor(v/max(H,1.)); col0=floor(u/bay); fh=H; x0=.5; x1=bay-.5; bool door=h12(vec2(col0,S))>.72; y0=door?.05:H*.66; y1=door?min(4.2,H*.7):H*.66+1.1; if(door){ ok=0.; float in2=bx(u-col0*bay,.6,bay-.6,w.x)*step(v,y1); col=mix(col,vec3(.55,.58,.60)*(.86+.14*step(.5,fract(v*4.))),in2); } col*=mix(1.,.9+.12*abs(sin(u*12.)),smoothstep(.2,.03,px)); lit=.1; }
    else { n=max(1.,floor(len/3.2+.5)); bay=len/n; row=floor(v/fh); col0=floor(u/bay); x0=.45; x1=bay-.45; y0=.9; y1=2.4; col=mix(wall,acc,step(v,fh)*.35); if(v>H-.3) ok=0.; }
    if(v<0.||v>H-.25) ok=0.; ok*=1.-blank; if(len<1.4) ok=0.;
    // \uBCBD \uC9C8\uAC10\uACFC \uB54C
    col*=.94+.12*fbm(mp*.35+S); float streak=vn(vec2(mp.x*1.9,mp.y*.11+S)); col*=1.-.10*smoothstep(.55,.95,streak)*smoothstep(0.,1.,v)-.13*(1.-smoothstep(0.,1.4,v)); col*=mix(1.,.95+.10*vn(mp*24.),grain);
    if(st==1||st==2||st==7){ vec2 jq=vec2(u/1.2,v/.9); vec2 jf=abs(fract(jq)-.5)*2.; float j=1.-min(smoothstep(0.,w.x*1.6+.02,(1.-jf.x)*.6),smoothstep(0.,w.y*1.6+.02,(1.-jf.y)*.45)); col*=1.-.22*j*smoothstep(.12,.02,px); col*=1.+.07*(h12(floor(jq)+S)-.5)*smoothstep(.5,.1,px); }
    float fx=u-col0*bay,fy=v-base-(row-(base>0.?1.:0.))*fh; if(st==0||st==3||st==4||st==10||st==8) fy=v-row*fh; if(shop>.5) fy=v;
    float far=smoothstep(.22,.75,max(w.x/bay*1.6,w.y/max(fh,1.)*1.6)); float inw=bx(fx,x0,x1,w.x)*bx(fy,y0,y1,w.y)*ok; vec2 room=vec2(col0+S*17.,row+S*3.1); float rh=h12(room);
    // \uCC3D\uD2C0
    float e=min(min(fx-x0,x1-fx),min(fy-y0,y1-fy)); float fm=1.-smoothstep(fr-w.x,fr+w.x,e); float np=max(1.,floor((x1-x0)/pane+.5)),mx=fract((fx-x0)/(x1-x0)*np),mw=.03*np/(x1-x0); if(np>1.5) fm=max(fm,1.-bx(mx,mw,1.-mw,w.x*np/(x1-x0))); if(bal>.5) fm=max(fm,bx(fy,y0+1.02,y0+1.1,w.y)); fm*=1.-far; float gl=inw*(1.-fm);
    // \uBC29 \uC548(\uAE4A\uC774)
    vec3 V=normalize(vW-cameraPosition); vec3 rd=vec3(dot(V,gT)/bay,V.y/max(fh,2.),dot(V,N)/5.)+vec3(1e-5,1e-5,0.); vec3 ro=vec3(fx/bay,clamp(fy/max(fh,.1),.001,.999),0.); vec2 tA=(step(0.,rd.xy)-ro.xy)/rd.xy; float tz=-1./min(rd.z,-1e-4),t=min(min(tA.x,tA.y),tz); vec3 hp=ro+rd*t; vec3 inr=mix(vec3(.66,.60,.52),vec3(.56,.59,.62),rh); float sh=.55; if(t==tz){ sh=.42+.25*step(.4,hp.y); if(shop>.5){ inr=mix(inr,mix(vec3(.72,.60,.46),hue(h12(room*3.))*.35+.45,.3),.75); vec2 g2=vec2(hp.x*15.,hp.y*11.); float side=step(.5,h12(room+8.)),sx=side>.5?hp.x:1.-hp.x; bool shelf=sx>.10&&sx<.52&&hp.y<.56; float gk=h12(floor(g2)+room); vec3 good=mix(mix(vec3(.74,.70,.62),vec3(.30,.26,.22),gk),hue(gk*7.)*.6+.2,.28); if(shelf) inr=mix(vec3(.50,.40,.30),good,step(.16,fract(g2.y))*step(.08,fract(g2.x))); sh=shelf?.8:.95; if(sx>.60&&sx<.94&&hp.y<.33){ inr=vec3(.42,.26,.15); sh=.9; } if(length((hp.xy-vec2(side>.5?.76:.24,.66))*vec2(1.,.9))<.085){ inr=vec3(1.,.95,.84); sh=1.5; } } } else if(t==tA.y){ sh=rd.y>0.?.95:.34; if(shop>.5){ inr=mix(inr,vec3(.80,.74,.64),.7); sh=rd.y>0.?mix(.55,3.2,step(abs(fract(hp.x*2.)-.5),.10)*step(abs(fract(-hp.z*3.)-.5),.34)):.62; } } inr*=sh*mix(1.,.45,clamp(-hp.z,0.,1.));
    float bl=step(.45,h12(room+7.7))*h12(room+3.1); if(shop<.5&&(fy-y0)/(y1-y0)>1.-bl*.9) inr=mix(vec3(.74,.72,.67),vec3(.62,.64,.67),h12(room+2.2))*.62; inr=mix(inr,shop>.5?vec3(.40,.37,.32):vec3(.33,.33,.32),far); float film=0.; vec3 fcol=vec3(0.); if(shop>.5){ float fk=h12(room+41.); float hk=h12(room+17.); vec3 hu=fk<.55?vec3(.80):hk<.25?vec3(.02,.20,.24):hk<.45?vec3(.70,.20,.03):hk<.62?vec3(.03,.16,.09):hk<.8?vec3(.03,.07,.18):vec3(.62,.42,.05); float fy0=fk>.72?.0:.85,fy1=fk>.72?.95:1.35; film=step(.38,fk)*bx(fy,y0+fy0+.06,y0+fy1,w.y)*(1.-far); fcol=hu; }
    // \uBC24: \uC9D1\uB9C8\uB2E4 \uB2E4\uB978 \uBD88\uBE5B
    float on=step(1.-lit*mix(.55,1.35,fract(sd*11.7)),h12(room+23.)); if(st==0&&look==9) on=1.; if(curt>.5) on=max(on*.6,step(.72,h12(vec2(row*3.,S+5.)))); vec3 lamp=mix(vec3(1.,.66,.36),vec3(1.,.86,.66),h12(room+61.)); lamp=mix(lamp,vec3(.80,.92,1.),step(st==0?.78:.35,h12(room+71.))); float pw=mix(.45,1.25,h12(room+1.3)); float avg=lit*.72; float glow=uNight*mix(on*pw,avg,far*.6);
    vec3 gc=gt; if(curt>.5) gc=mix(gt,gt*1.5+.02,h12(room+5.)); float spandrel=curt*bx(fy,0.,y0-.02,w.y)*ok*(1.-shop); col=mix(col,gt*1.25+.03,spandrel*.85);
    float shade=1.-.45*smoothstep(.0,deep*1.6,fy-(y1-deep*1.6))*inw*(1.-far); col=mix(col,fc*(.9+.1*rh),inw*fm); col=mix(col,gc,gl); col*=shade; 
    gR=mix(.84,.4,inw*fm); gR=mix(gR,mix(.06,.13,rh),gl); gR=mix(gR,.16,spandrel); gM=mix(0.,.88,gl); gM=mix(gM,.7,spandrel);
    gNo=normalize(N+(gT*(h12(room+5.1)-.5)+gUp*(h12(room+9.4)-.5))*.028*gl); gE=gl*(inr*day*(1.-uNight)*1.0+(far>.5?vec3(1.05):inr*1.5+.1)*lamp*glow*(shop>.5?2.1:1.5)); gE+=lamp*glow*.05*(1.-inw)*ok*(1.-far); if(film>0.){ float fa=film*gl*.92; col=mix(col,fcol*.75,fa); gM*=1.-fa; gR=mix(gR,.45,fa); gE=mix(gE,fcol*lamp*glow*.5,fa); }
    if(bal>.5){ float rl=bx(fx,x0,x1,w.x)*bx(fy,y0,y0+1.06,w.y)*ok*(1.-far); float bar=step(.82,fract(fx*8.)); col=mix(col,vec3(.72,.74,.75),rl*bar*.55*smoothstep(.06,.015,px)); }
    if(ribs>.5&&v>4.6){ float rb=1.-bx(fx,.06,bay-.06,w.x); col=mix(col,vec3(.74,.75,.75),rb*(1.-far)); gM=mix(gM,.2,rb*(1.-far)); gR=mix(gR,.45,rb*(1.-far)); gE*=1.-rb*(1.-far); }
    if(st==0&&dong>0.&&len<15.5&&len>6.5){ float nd=dong>999.?4.:3.,cw=1.5,hh=2.5,cx=(u-len*.5)/cw+nd*.5,cy=(v-(H-8.4))/hh; if(cx>0.&&cx<nd&&cy>0.&&cy<1.){ float k=floor(cx),dv=floor(mod(dong/pow(10.,nd-1.-k),10.)+.001); float a=textureGrad(uDig,vec2((dv+.5+(fract(cx)-.5)*.72)*.1,cy),vec2(w.x/cw*.1,0.),vec2(0.,w.y/hh)).r; a=smoothstep(.35,.65,a); col=mix(col,vec3(.93),a); gM*=1.-a; gR=mix(gR,.6,a); gE=mix(gE,vec3(.0),a); } }
  } else if(kind==1){                                                      // \uD3C9\uC9C0\uBD95
    vec3 rc=st==0?vec3(.46,.47,.46):sd<.14?vec3(.12,.19,.14):sd<.72?vec3(.36,.37,.36):vec3(.44,.42,.38); if(st==4) rc=sd<.3?vec3(.13,.20,.15):vec3(.40,.39,.36); if(st==9) rc=wall; col=rc*(.80+.36*fbm(mp*.22+S)); vec2 g=abs(fract(mp/3.)-.5)*2.; col*=1.-.10*(1.-min(smoothstep(0.,w.x+.05,1.-g.x),smoothstep(0.,w.x+.05,1.-g.y))); col*=mix(1.,.92+.16*vn(mp*9.),smoothstep(.3,.05,px)); gR=.93;
    if(look==8){ col=mix(vec3(.20,.29,.11),vec3(.33,.40,.18),fbm(mp*.3)); col*=.75+.5*vn(mp*1.4); }
  } else if(kind==2){ col=wall*.86; col*=.9+.14*fbm(mp*.4); }
  else if(kind==3){ col=mix(wall,vec3(.62,.62,.60),.35)*(.92+.1*fbm(mp*.5)); if(v>1.5){ float lv=step(.5,fract(vW.y*5.)); col*=1.-.10*lv*smoothstep(.1,.03,px)*step(.55,h12(vec2(floor(S),3.))); } }
  else { vec3 rc=st==5?mix(vec3(.24,.36,.46),vec3(.50,.52,.52),step(.5,sd)):st==6?vec3(.80,.84,.84):sd<.45?vec3(.13,.14,.155):sd<.7?vec3(.27,.16,.11):vec3(.20,.20,.20); col=rc*(.86+.26*fbm(mp*.6+S)); if(st==6){ gR=.28; col*=.93+.1*step(.5,fract((vW.x+vW.z)*.5)); } else { col*=mix(1.,.82+.24*abs(sin(vW.y*9.)),smoothstep(.15,.02,px)); gR=st==5?.5:.72; } }
  if(uSnow>0.&&kind!=0&&N.y>.35){ float q=fbm(vW.xz*.16+float(id)*.37)*.6+vn(vW.xz*.9)*.4,sn=st==6?.55:smoothstep(.16,.30,q+(N.y>.9?0.:-.04)); col=mix(col,vec3(.68,.72,.78)*(.93+.12*vn(vW.xz*.5)),sn*uSnow); gR=mix(gR,.94,sn*uSnow); }
  if(uClay>.5){ gNo=N; gE=vec3(0.); gM=0.; gR=.95; col=kind==0?vec3(.34):vec3(.38); }
  if(abs(vI.x-uPick)<.5){ float ew=max(.16,px*2.2),ed=kind==0?max(1.-smoothstep(ew*.6,ew,min(vF.x,vF.z-vF.x)),1.-smoothstep(ew*.6,ew,abs(vF.y-H+.1))):0.; vec3 lc=mix(vec3(.02,.33,.50),vec3(.60,.72,.02),clamp(vF.y/max(H,1.),0.,1.)); col=mix(col,lc,.10+.85*ed); gE=gE*(1.-ed)+lc*(.05+.9*ed); gM*=1.-ed; }
  diffuseColor.rgb=col; }`,Ty=`{
  int id=int(vI.x+.5), kind=int(vI.y+.5); ivec2 at=ivec2((id%256)*4,id/256); vec4 D0=texelFetch(uB,at,0),D1=texelFetch(uB,at+ivec2(1,0),0),D2=texelFetch(uB,at+ivec2(2,0),0);
  vec3 wall=tone(D0.rgb),acc=tone(D1.rgb),N=normalize(vN2); int st=int(D0.a+.5),look=int(D1.a+.5)&15; float H=D2.x,FL=max(D2.y,1.),sd=D2.z,u=vF.x,v=vF.y; gNo=N; vec3 col=wall; vec2 w=max(vec2(fwidth(u),fwidth(v)),1e-4);
  float apt=st==0?1.:0.,g=st==1?5.:st==2?4.6:0.,fh=max((H-g-.3-apt)/max(FL-step(.1,g),1.),2.5),cw=st==2?1.5:st==1?2.6:3.6,row=floor((v-g)/fh),n=max(1.,floor(vF.z/cw+.5)),bay=vF.z/n,c=floor(u/bay),fx=u-c*bay,fy=v-g-row*fh;
  if(kind==0){ float e=st==2?.05:st==1?.42:.75,low=step(v,g),in2=mix(bx(fx,e,bay-e,w.x)*bx(fy,.9,fh-(st==2?.04:.55),w.y),bx(fx,.15,bay-.15,w.x)*bx(v,.1,3.6,w.y),low)*step(v,H-.6)*step(1.4,vF.z); if(st>=5&&st!=7&&st!=10) in2*=.35; col=mix(col,acc,apt*(.35*step(FL-2.,row)+.3*step(abs(mod(c+floor(sd*3.),6.)),.5)));
    float on=mix(step(1.-.4*mix(.55,1.35,fract(sd*11.7)),h12(vec2(c+float(id)*17.,row+sd*700.))),1.,low); col=mix(col,vec3(.16,.20,.22),in2); gR=mix(.84,.10,in2); gM=.8*in2; gE=in2*(vec3(.05)*(1.-uNight)+vec3(1.,.80,.56)*on*uNight*1.3); }
  else if(kind==1){ col=st==9?wall:look==8?vec3(.25,.34,.14):st!=0&&sd<.14?vec3(.12,.19,.14):sd<.72?vec3(.38,.39,.38):vec3(.44,.42,.38); gR=.93; }
  else if(kind==4||kind>4){ col=st==5?vec3(.37,.44,.49):st==6?vec3(.80,.84,.84):sd<.45?vec3(.13,.14,.155):sd<.7?vec3(.27,.16,.11):vec3(.20); gR=.72; } else col=wall*.86;
  if(uSnow>0.&&kind!=0&&N.y>.35){ float q=fbm(vW.xz*.16+float(id)*.37)*.6+vn(vW.xz*.9)*.4,sn=st==6?.55:smoothstep(.16,.30,q+(N.y>.9?0.:-.04)); col=mix(col,vec3(.68,.72,.78)*(.93+.12*vn(vW.xz*.5)),sn*uSnow); gR=mix(gR,.94,sn*uSnow); }
  diffuseColor.rgb=col; }`;function fu(i,t,e){let n=e||{uB:{value:i},uDig:{value:Sy()},uPick:{value:-1},uDim:{value:0},...he},s=new Re({roughness:.85,metalness:0,envMapIntensity:1});return s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aN,aF; varying vec3 vW,vN2,vF; flat varying vec2 vI;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(aN.xyz);").replace("#include <begin_vertex>","vec3 transformed=position; vW=position; vN2=aN.xyz; vF=aF.xyz; vI=vec2(aF.w,aN.w);"),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+wy).replace("#include <color_fragment>",t?Ty:Ey).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gM;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(gNo,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=gE;").replace("#include <lights_fragment_begin>",lc())},s.customProgramCacheKey=()=>"facade"+!!t,s.userData.u=n,s}function rp(i,t){let e=new ps(i.P,i.TW*4,i.P.length/4/(i.TW*4),Tn,Ke);e.needsUpdate=!0,t.userData.u.uB.value=e}function ap({p:i,n:t,f:e,i:n},s){let r=new ce;r.setAttribute("position",new ee(i,3)),r.setAttribute("aN",ze(new ee(t,4))),r.setAttribute("aF",ze(new ee(e,4))),r.setIndex(ze(new ee(i.length/3<65536?new Uint16Array(n):n,1))),r.computeBoundingSphere(),ze(r.attributes.position);let a=new $t(r,s);return a.castShadow=a.receiveShadow=!0,a.matrixAutoUpdate=!1,a}function op({p:i,c:t,i:e}){let n=new ce,s=new lr(t,8);n.setAttribute("position",new ee(i,3)),n.computeBoundingSphere(),ze(n.attributes.position),n.setAttribute("aC",new ds(s,4,0,!0)),n.setAttribute("aT",new ds(s,4,4)),n.setIndex(ze(new ee(e,1)));let r={uWin:{value:new ge(0,0,0,0)},...he},a=new Re({roughness:.9,flatShading:!0});a.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aC,aT; uniform vec4 uWin; varying vec4 vC; varying vec3 vW;`).replace("#include <begin_vertex>","vec2 t=aT.xy-128.; bool inn=t.x>=uWin.x&&t.y>=uWin.y&&t.x<uWin.z&&t.y<uWin.w; vec3 transformed=inn?vec3(0.,-9e4,0.):position; vC=vec4(pow(aC.rgb,vec3(2.2)),aT.z/255.); vW=position;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC; varying vec3 vW; uniform float uNight,uSnow; float h3(vec3 p){ return fract(sin(dot(p,vec3(12.99,78.23,37.7)))*43758.5); }`).replace("#include <color_fragment>","float rf=step(.5,vC.a); diffuseColor.rgb=mix(vC.rgb*.80,mix(vec3(.38,.385,.38),vec3(.80,.83,.87),uSnow),rf);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(1.,.76,.48)*uNight*(1.-rf)*step(.74,h3(floor(vW/vec3(4.,3.,4.))))*.55*smoothstep(250.,900.,distance(vW,cameraPosition));")},a.customProgramCacheKey=()=>"farcity";let o=new $t(n,a);return o.frustumCulled=!1,o.matrixAutoUpdate=!1,o.userData.u=r,o}var uc=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Dn=[{h:11,tr:2.9,rx:4.3,ry:3.9,cy:7,blobs:15,cards:34,card:1.55,bark:"#6b5d50"},{h:8.4,tr:2.3,rx:2.9,ry:2.9,cy:5.3,blobs:11,cards:32,card:1.25,bark:"#5d5148"},{h:12.5,tr:2.1,rx:2.3,ry:5.2,cy:7.3,blobs:14,cards:30,card:1.2,bark:"#75675a",cone:1},{h:10.5,tr:4.2,rx:3.5,ry:2.9,cy:7.6,blobs:11,cards:32,card:1.35,bark:"#7d5238",flat:.42},{h:1.7,tr:.2,rx:1.15,ry:.85,cy:.85,blobs:6,cards:22,card:.62,bark:"#5d5148"}];function lp(i){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),n=uc(i?5:3);e.scale(2,2);for(let r=0;r<(i?260:300);r++){let a=n()*6.283,o=Math.sqrt(n())*104,l=128+Math.cos(a)*o,c=128+Math.sin(a)*o,h=150+n()*105,f=120+n()*60;e.save(),e.translate(l,c),e.rotate(i?a+(n()-.5)*1.3:n()*6.283),e.fillStyle=`rgb(${h},${h},${f*h/255})`,e.beginPath(),i?e.ellipse(0,0,21,1.2,0,0,7):(e.moveTo(-9.5,0),e.quadraticCurveTo(-2,-6.2,9.5,0),e.quadraticCurveTo(-2,6.2,-9.5,0)),e.fill(),e.restore()}let s=new Je(t);return s.anisotropy=4,s}function Ay(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=uc(9);t.scale(2,2);for(let s=0;s<190;s++){let r=e()*6.283,a=Math.sqrt(e())*108,o=128+Math.cos(r)*a,l=128+Math.sin(r)*a,c=205+e()*50,h=5.5+e()*4,f=e()*6;t.fillStyle=e()<.1?"#a9bf78":`rgb(${c},${c*(.93+e()*.07)},${c*.97})`,t.beginPath();for(let u=0;u<5;u++){let d=f+u*1.2566;t.moveTo(o,l),t.ellipse(o+Math.cos(d)*h*.62,l+Math.sin(d)*h*.62,h*.62,h*.42,d,0,7)}t.fill(),t.fillStyle="rgba(190,110,120,.8)",t.fillRect(o-.9,l-.9,1.8,1.8)}let n=new Je(i);return n.anisotropy=4,n}function Ry(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=uc(21);t.scale(2,2),t.lineCap="round";let n=(r,a,o,l,c)=>{for(let h=0;h<4;h++){let f=r+Math.cos(o)*l/4,u=a+Math.sin(o)*l/4,d=150+e()*90;t.strokeStyle=`rgb(${d},${d*.95},${d*.9})`,t.lineWidth=c,t.beginPath(),t.moveTo(r,a),t.lineTo(f,u),t.stroke(),r=f,a=u,o+=(e()-.5)*.45,c*=.88,c>.7&&l>11&&n(r,a,o+(e()<.5?1:-1)*(.45+e()*.5),l*(.42+e()*.25),c*.72)}};for(let r=0;r<9;r++)n(128,128,r/9*6.283+e()*.5,92+e()*30,3.4);let s=new Je(i);return s.anisotropy=4,s}var cp=new Bt(.8,.84,.9);function Cy(i,t,e){let n=wr[e],s=e==="winter",r=n.leaf[i]===2,a=Dn[i],o=uc(t),l=[],c=[],h=[],f=[],u=[],d=new F,p=n.tree[i].map(y=>new Bt(y)),x=new Bt(a.bark),g=new Bt,m=(y,R,A,L)=>{let P=R.clone().sub(y),C=new De().setFromUnitVectors(new F(0,1,0),P.clone().normalize()),D=l.length/3,N=6;for(let[B,O]of[[y,A],[R,L]])for(let V=0;V<N;V++){let G=V/N*6.283,Z=d.set(Math.cos(G),0,Math.sin(G)).applyQuaternion(C);l.push(B.x+Z.x*O,B.y+Z.y*O,B.z+Z.z*O),c.push(Z.x,Z.y,Z.z),g.copy(x),s&&g.lerp(cp,Math.min(.85,Math.max(0,Z.y-.25)*1.5)),h.push(g.r,g.g,g.b),f.push(-1,0)}for(let B=0;B<N;B++){let O=(B+1)%N;u.push(D+B,D+N+B,D+O,D+O,D+N+B,D+N+O)}},_=new F((o()-.5)*.5,a.tr,(o()-.5)*.5),M=new F(0,-.4,0),b=a.h*.0095+.02;i!==4&&m(M,_,b*1.25,b*.85);let T=new F(0,a.cy,0),S=[];for(let y=0;y<a.blobs;y++){let R=(y+.5)/a.blobs,A=1-2*R,L=y*2.39996+o()*.6,P=Math.sqrt(1-A*A),C=a.cone?.28+.9*(1-(A+1)/2):1,D=.52+o()*.2;S.push([new F(Math.cos(L)*P*a.rx*D*C,a.cy+A*a.ry*.68,Math.sin(L)*P*a.rx*D*C),(a.cone?.56:.5)*Math.min(a.rx,a.ry)*(.82+o()*.42)])}if(i!==4){let y=new F(_.x*.6,a.cy+a.ry*.45,_.z*.6);m(_,y,b*.8,b*.25);for(let[R]of S){let A=Math.min(.92,Math.max(0,(R.y-a.tr)/(y.y-a.tr)-.32)),L=_.clone().lerp(y,A);m(L,R,b*.42,b*.12)}}if(r)for(let[y,R]of S)for(let A=0;A<3;A++){let L=y.clone().sub(T).normalize(),P=y.clone().add(d.set(L.x+(o()-.5)*1.5,Math.abs(L.y)*.6+.35+o()*.5,L.z+(o()-.5)*1.5).normalize().multiplyScalar(R*(.9+o()*.5)));m(y,P,b*.13,b*.035)}for(let[y,R]of S)for(let A=0;A<a.cards;A++){if(r&&A%3===0){o();continue}let L=1-2*(A+.5)/a.cards,P=A*2.39996+o(),C=Math.sqrt(1-L*L),D=new F(Math.cos(P)*C,L,Math.sin(P)*C),N=R*(.62+o()*.42),B=y.clone().add(d.copy(D).multiplyScalar(N).multiply(new F(1,a.flat||1,1))),O=new De().setFromUnitVectors(new F(0,0,1),D.clone().add(new F(o()-.5,o()-.5,o()-.5).multiplyScalar(1.1)).normalize()).multiply(new De().setFromAxisAngle(new F(0,0,1),o()*6.283)),V=a.card*(r?1.5:1)*(.75+o()*.5)/2,G=B.clone().sub(T).divide(new F(a.rx,a.ry,a.rx)),Z=Math.min(1,G.length()),W=D.multiplyScalar(.75).add(G.clone().normalize().multiplyScalar(.7)).add(new F(0,.22,0)).normalize(),it=(.6+.4*Z*Z)*(.8+.2*Math.min(1,Math.max(0,(B.y-(a.cy-a.ry))/(2*a.ry))*1.5)),St=p[o()<.5?0:o()<.6?1:2],H=l.length/3;g.copy(St).multiplyScalar(it),s&&g.lerp(cp,r?o()<.16?.45:0:Math.min(.92,Math.max(0,W.y*.85-.12+(o()-.4)*.55)));for(let[ct,wt]of[[-1,-1],[1,-1],[1,1],[-1,1]])d.set(ct*V,wt*V,0).applyQuaternion(O).add(B),l.push(d.x,d.y,d.z),c.push(W.x,W.y,W.z),h.push(g.r,g.g,g.b),f.push(ct/2+.5,wt/2+.5);u.push(H,H+1,H+2,H,H+2,H+3)}let v=new ce;return v.setAttribute("position",new Wt(l,3)),v.setAttribute("normal",new Wt(c,3)),v.setAttribute("color",new Wt(h,3)),v.setAttribute("uv",new Wt(f,2)),v.setIndex(u),v}var Ai=4,Ri=[4,32,62],du=12,hp="float hh(vec2 p){ return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5); }",up=i=>`mix(uTa,uTb,${i})*mix(.9,1.08,fract(${i}*7.3))`,Iy="float tSize(float w){ return .62+.72*fract(w); }",fp=`{ float bk=pow(max(dot(-normalize(vViewPosition),normalize((viewMatrix*vec4(${Nn.x.toFixed(4)},${Nn.y.toFixed(4)},${Nn.z.toFixed(4)},0.)).xyz)),0.),3.); totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(1.12,1.02,.92),vec3(1.15,1.2,.55),smoothstep(-.02,.03,diffuseColor.g-diffuseColor.r))*(.17+.55*bk)*(1.-uNight)*gLeaf*uLit; }`,hc=class{constructor(t,e,n){this.r=t,this.tex=[],this.tx=Dn.map(()=>({value:null})),this.cut=Dn.map(()=>({value:.42})),this.px=e,this.dress(n),this.group=new be,this.near=[],this.u={uNearR:{value:70},uGrow:{value:1},...he};for(let s=0;s<Dn.length;s++){let r=new Oi(this.g[s].clone(),this.mat(s),260);r.count=0,r.frustumCulled=!1,r.castShadow=!0,r.receiveShadow=!0,r.instanceMatrix.setUsage(Wh),r.customDepthMaterial=new dr({depthPacking:zh,alphaTest:.4,side:xe}),r.customDepthMaterial.onBeforeCompile=a=>{a.uniforms.uT=this.tx[s],a.uniforms.uCut=this.cut[s],a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uT; uniform float uCut; varying vec2 vU;`).replace("#include <alphatest_fragment>","if(vU.x>=0.&&texture2D(uT,vU).a<uCut) discard;")},this.group.add(r),this.near.push(r)}this.imat=this.impostor(),this.tiles=[]}dress(t){let e=wr[t],n=[()=>lp(!1),()=>lp(!0),Ry,Ay];e.leaf.forEach((s,r)=>{this.tx[r].value=this.tex[s]||=n[s](),this.cut[r].value=s===2?.34:.42}),this.g?.forEach(s=>s.dispose()),this.g=Dn.map((s,r)=>Cy(r,11+r*7,t)),this.bake(this.px)}season(t){this.dress(t),this.near.forEach((e,n)=>{e.geometry.dispose(),e.geometry=this.g[n].clone()}),this.last=null}mat(t){let e=new Re({vertexColors:!0,roughness:.82,side:xe,envMapIntensity:.7});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,he,{uT:this.tx[t],uCut:this.cut[t]}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vU; varying vec3 vT; uniform float uTime; uniform vec3 uTa,uTb; ${hp}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv; { vec4 ip=instanceMatrix[3]; vT=${up("hh(ip.xz)")}; float sw=sin(uTime*1.3+ip.x*.3+position.y*.5)*.5+sin(uTime*2.9+ip.z+position.x*1.3)*.25; transformed.xz+=sw*.035*max(0.,position.y-1.5)*.35; }`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uT; uniform float uNight,uCut,uLit; varying vec2 vU; varying vec3 vT; float gLeaf=0.,gSun=1.;`).replace("#include <color_fragment>",`#include <color_fragment>
if(vU.x>=0.){ vec4 t=texture2D(uT,vU); if(t.a<uCut) discard; diffuseColor.rgb*=t.rgb*1.18*vT; gLeaf=1.; }`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>",fp)},e.customProgramCacheKey=()=>"leaf",e}bake(t){let e=this.r,n=Ai*Ri.length,s=Dn.length,r=()=>new Ge(n*t,s*t,{generateMipmaps:!0,minFilter:En,magFilter:Be,anisotropy:4});this.A||=r(),this.N||=r();let a=new bn,o=new _s(-1,1,1,-1,.1,100),l="attribute vec3 color; varying vec3 vC,vN; varying vec2 vU; void main(){ vC=color; vN=normalize(normalMatrix*normal); vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",c=g=>`varying vec3 vC,vN; varying vec2 vU; uniform sampler2D uT; uniform float uCut; void main(){ vec3 c=vC; if(vU.x>=0.){ vec4 t=texture2D(uT,vU); if(t.a<uCut) discard; c*=t.rgb*1.18; } ${g} }`,h=new Ye({uniforms:{uT:{value:null},uCut:{value:.42}},vertexShader:l,fragmentShader:c("gl_FragColor=vec4(sqrt(c),1.);"),side:xe}),f=new Ye({uniforms:{uT:{value:null},uCut:{value:.42}},vertexShader:l,fragmentShader:c("gl_FragColor=vec4(normalize(vN)*.5+.5,1.);"),side:xe}),u=new $t(this.g[0],h);a.add(u);let d=e.autoClear,p=e.getClearColor(new Bt),x=e.getClearAlpha();e.autoClear=!1;for(let[g,m,_]of[[this.A,h,"#000"],[this.N,f,"#8080ff"]]){u.material=m,g.scissorTest=!1,e.setClearColor(new Bt().setStyle(_,fs),0),e.setRenderTarget(g),e.clear();for(let M=0;M<s;M++){let b=Dn[M].h*1.06,T=b/2;u.geometry=this.g[M],m.uniforms.uT.value=this.tx[M].value,m.uniforms.uCut.value=this.cut[M].value,o.left=-T,o.right=T,o.top=T,o.bottom=-T,o.updateProjectionMatrix();for(let S=0;S<Ri.length;S++)for(let v=0;v<Ai;v++){let y=v/Ai*6.28318,R=Ri[S]*Math.PI/180;o.position.set(Math.cos(y)*Math.cos(R)*40,b/2+Math.sin(R)*40,Math.sin(y)*Math.cos(R)*40),o.lookAt(0,b/2,0),g.viewport.set((S*Ai+v)*t,M*t,t,t),e.setRenderTarget(g),e.render(a,o)}}g.viewport.set(0,0,n*t,s*t)}h.dispose(),f.dispose(),e.setRenderTarget(null),e.autoClear=d,e.setClearColor(p,x);for(let g of[this.A,this.N]){e.initTexture(g.texture);let m=e.getContext();e.setRenderTarget(g);let _=e.properties.get(g.texture).__webglTexture;e.state.bindTexture(m.TEXTURE_2D,_),m.generateMipmap(m.TEXTURE_2D),e.state.unbindTexture()}e.setRenderTarget(null)}impostor(){let t=new Re({roughness:.85,envMapIntensity:.7,side:xe,alphaToCoverage:!0}),e=Dn.map(n=>(n.h*1.06).toFixed(2)).join(",");return t.onBeforeCompile=n=>{Object.assign(n.uniforms,this.u,{uA:{value:this.A.texture},uNn:{value:this.N.texture}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 inst; uniform float uNearR,uGrow; varying vec2 vU; varying vec4 vF2; varying vec3 vTint; varying mat3 vB; ${Iy} uniform vec3 uTa,uTb; ${hp}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);").replace("#include <begin_vertex>",`float Hs[5]=float[5](${e}); int k=int(inst.w); float h=Hs[k]*tSize(inst.w)*uGrow; vec3 c=inst.xyz+vec3(0.,h*.5-.15,0.); vec3 toC=cameraPosition-c; float dist=length(toC); vec3 f=toC/dist; float el=degrees(asin(clamp(f.y,-1.,1.))); vec3 rt=normalize(vec3(f.z,0.,-f.x)+vec3(1e-5,0.,0.)),up=cross(f,rt); vec3 transformed=c+(rt*position.x+up*position.y)*h; float rnd=hh(inst.xz);
          float e1=clamp((el-${Ri[0]}.)/${Ri[1]-Ri[0]}.,0.,1.)+clamp((el-${Ri[1]}.)/${Ri[2]-Ri[1]}.,0.,1.); float e0=min(floor(e1),1.); float az=atan(f.z,f.x)/6.28318*${Ai}.+floor(rnd*4.)+${Ai}.5; az=mod(floor(az),${Ai}.); vec2 q=position.xy+.5; vU=q; vF2=vec4(e0*${Ai}.+az,(e0+1.)*${Ai}.+az,float(k),e1-e0); vTint=${up("rnd")}; vB=mat3(viewMatrix)*mat3(rt,up,f); if(dist<uNearR) transformed=vec3(0.,-1e5,0.);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uA,uNn; uniform float uNight,uSnow,uLit; varying vec2 vU; varying vec4 vF2; varying vec3 vTint; varying mat3 vB; float gLeaf=1.,gSun=1.; vec2 cell(float c,vec2 dx){ vec2 m=vec2(.006); return (vec2(c,vF2.z)+clamp(vU,m,1.-m))/vec2(${du}.,${Dn.length}.); }`).replace("#include <color_fragment>",`vec2 dx=dFdx(vU)/vec2(${du}.,${Dn.length}.),dy=dFdy(vU)/vec2(${du}.,${Dn.length}.); vec2 c0=cell(vF2.x,dx),c1=cell(vF2.y,dx); vec4 t0=textureGrad(uA,c0,dx*.7,dy*.7),t1=textureGrad(uA,c1,dx*.7,dy*.7); vec4 t=mix(t0,t1,vF2.w); float lod=clamp(length(dx)*1600.,0.,1.); float bare=uSnow*step(vF2.z,2.5); if(t.a<mix(mix(.46,.30,lod),.10,bare)) discard; diffuseColor.a=mix(1.,smoothstep(.06,1.05,t.a),bare); vec3 tc=t.rgb/max(t.a,.01); diffuseColor.rgb=tc*tc*vTint*(1.+bare*.22);     // \uC78E \uC9C4 \uB098\uBB34\uB294 \uC0AC\uC774\uB85C \uB4A4\uAC00 \uBE44\uCE5C\uB2E4
          vec3 tn=mix(textureGrad(uNn,c0,dx,dy).rgb,textureGrad(uNn,c1,dx,dy).rgb,vF2.w)*2.-1.;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vB*tn); vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>",fp)},t.customProgramCacheKey=()=>"impostor",t}add(t){let e=new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]);for(let{k:n,f:s}of t){let r=new ys;r.setAttribute("position",new ee(e,3)),r.setAttribute("normal",new ee(new Float32Array(12),3)),r.setIndex([0,1,2,0,2,3]);let a=new qn(s,4);r.setAttribute("inst",a);let o=s.length/4;r.instanceCount=o;let l=1e9,c=-1e9;for(let u=1;u<s.length;u+=4)l=Math.min(l,s[u]),c=Math.max(c,s[u]);let h=512;r.boundingSphere=new vn(new F((n[0]+.5)*h,(l+c)/2+6,(n[1]+.5)*h),Math.hypot(h*.72,(c-l)/2+9));let f=new $t(r,this.imat);f.matrixAutoUpdate=!1,f.receiveShadow=!0,f.userData={k:n,f:s,n:o,a},f.onBeforeRender=()=>{this.u.uGrow.value=f.userData.grow,this.imat.uniformsNeedUpdate=!0},this.group.add(f),this.tiles.push(f)}this.last=null}drop(t){let e=this.tiles.findIndex(s=>s.userData.k.join()===t);if(e<0)return;let[n]=this.tiles.splice(e,1);n.removeFromParent(),n.geometry.dispose(),this.last=null}update(t,e=70,n=1){for(let d of this.tiles){let p=d.geometry.boundingSphere,x=Math.max(0,t.position.distanceTo(p.center)-p.radius)*n,g=x<900?1:x<2200?.55:x<4500?.28:.16;d.geometry.instanceCount=Math.ceil(d.userData.n*g),d.userData.grow=g===1?1:g>.5?1.18:g>.2?1.5:1.85}this.u.uNearR.value=e;let s=t.position;if(this.last&&this.last.distanceTo(s)<3&&this.ln===e)return!1;(this.last||=new F).copy(s),this.ln=e;let r=[0,0,0,0,0],a=new de,o=new De,l=new F(0,1,0),c=new F,h=new F,f=Dn.map(d=>d.h),u=512;if(e>0)for(let d of this.tiles){let[p,x]=d.userData.k;if(s.x<p*u-e||s.x>(p+1)*u+e||s.z<x*u-e||s.z>(x+1)*u+e)continue;let g=d.userData.f;for(let m=0;m<g.length;m+=4){let _=g[m+3]|0,M=.62+.72*(g[m+3]-_),b=g[m]-s.x,T=g[m+2]-s.z,S=g[m+1]+f[_]*1.06*M/2-.15-s.y;if(b*b+T*T+S*S<e*e&&r[_]<260){let v=Math.abs(Math.sin(g[m]*12.9+g[m+2]*78.2))*6.283;a.compose(c.set(g[m],g[m+1]-.1,g[m+2]),o.setFromAxisAngle(l,v),h.setScalar(M)),this.near[_].setMatrixAt(r[_]++,a)}}}return this.near.forEach((d,p)=>{d.count=r[p],d.instanceMatrix.needsUpdate=!0}),!0}};function cn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ce;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=dp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let p=dp(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function dp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Ke:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ee(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Py=new Float64Array(1),SS=new Int32Array(Py.buffer);var je=F,gn=i=>new Bt(i),Ee=(i,t,e=0)=>{i=i.index?i.toNonIndexed():i;let n=i.attributes.position.count,s=gn(t),r=new Float32Array(n*3),a=new Float32Array(n);for(let o=0;o<n;o++)s.toArray(r,o*3),a[o]=e;return i.setAttribute("color",new ee(r,3)),i.setAttribute("glow",new ee(a,1)),i.deleteAttribute("uv"),i},Ut=(i,t,e,n,s,r,a,o)=>Ee(new Pn(i,t,e).translate(n,s,r),a,o),hn=(i,t,e,n,s,r,a,o=8,l)=>Ee(new Ve(i,t,e,o).translate(n,s+e/2,r),a,l),Er=(i,t,e,n,s=6,r)=>{let a=new je().subVectors(t,i),o=new Ve(e,e,a.length(),s).applyQuaternion(new De().setFromUnitVectors(new je(0,1,0),a.clone().normalize())).translate((i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2);return Ee(o,n,r)};function Ts(i={}){let t=new Re({vertexColors:!0,roughness:.55,metalness:.05,...i});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,he),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float glow; varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=glow;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vG; uniform float uNight;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vG*(.08+uNight);")},t.customProgramCacheKey=()=>"glow",t}var Ly=i=>{let t=Ts(i),e=t.onBeforeCompile;return t.onBeforeCompile=n=>{e(n),n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
#ifdef USE_INSTANCING_COLOR
if(min(color.r,min(color.g,color.b))<.97) vColor.rgb=color;
#endif`)},t.customProgramCacheKey=()=>"car",t};function pp(i,t){let e=[],n=[],s=[],r=[],a=[],o=[],l=new Map,c=(P,C,D,N,B,O,V=0)=>{for(let G of[P,C,D,P,D,N])n.push(G[0],G[1],G[2]),s.push(...B),r.push(O.r,O.g,O.b),a.push(V)},h=gn("#5d6064"),f=gn("#b9b7b0"),u=gn("#8f8d87"),d=gn("#d6d6d0"),p=gn("#d9a21c"),x=gn("#b0a08c"),g=gn("#aab0b3"),m=(P,C)=>Math.floor(P/6)+","+Math.floor(C/6),_={},M=[];for(let P of i){let C=[];P.p.forEach(($,nt)=>{if(!nt)return C.push($);let Nt=P.p[nt-1],Pt=Math.hypot($[0]-Nt[0],$[1]-Nt[1]),Lt=Math.max(1,Math.ceil(Pt/9));for(let Tt=1;Tt<=Lt;Tt++)C.push([Nt[0]+($[0]-Nt[0])*Tt/Lt,Nt[1]+($[1]-Nt[1])*Tt/Lt])});let D=[0];for(let $=1;$<C.length;$++)D.push(D[$-1]+Math.hypot(C[$][0]-C[$-1][0],C[$][1]-C[$-1][1]));let N=D.at(-1);if(N<4)continue;let B=P.n==="\uC774\uC751\uB2E4\uB9AC",O=P.a,V=P.b,G=0;if(B)O=V=Math.max(O,V,21)+(P.w>4?0:4.2);else{let $=0,nt=P.k===2?3.4:4.2;for(let Nt=1;Nt<C.length-1;Nt++){let Pt=D[Nt]/N,Lt=t(C[Nt][0],C[Nt][1]);$=Math.max($,(nt-(O+(V-O)*Pt-Lt))*Math.min(1,4*Pt*(1-Pt)+.15))}G=Math.min($,N*.05,6)}let Z=$=>{let nt=D[$]/N;return O+(V-O)*nt+(B?0:G*Math.sin(Math.PI*nt)**1.3)+.03},W=P.w/2+(P.k===2?.2:.55),it=P.k===2?.55:N>120?2.1:1,St=[];for(let $=0;$<C.length;$++){let nt=C[Math.max(0,$-1)],Nt=C[Math.min(C.length-1,$+1)],Pt=Math.hypot(Nt[0]-nt[0],Nt[1]-nt[1])||1;St.push([-(Nt[1]-nt[1])/Pt,(Nt[0]-nt[0])/Pt]);let Lt=m(...C[$]);(l.get(Lt)||l.set(Lt,[]).get(Lt)).push([C[$][0],C[$][1],Z($),W])}let H=($,nt,Nt)=>[C[$][0]+St[$][0]*nt,Z($)+Nt,C[$][1]+St[$][1]*nt],ct=P.k===2?B?P.w>4?gn("#a7553f"):x:gn("#a98272"):h,wt=P.k===2?[]:P.o?[[-W+.5,d,0],[W-.5,d,0],...Array.from({length:P.l-1},($,nt)=>[(nt+1-P.l/2)*(P.w-.9)/P.l,d,1])]:[[-.16,p,0],[.16,p,0],[-W+.5,d,0],[W-.5,d,0]];for(let $=0;$<C.length-1;$++){let nt=$+1,Nt=[St[$][0],0,St[$][1]],Pt=[-Nt[0],0,-Nt[2]];c(H($,-W,0),H($,W,0),H(nt,W,0),H(nt,-W,0),[0,1,0],ct),c(H($,W,-it),H($,-W,-it),H(nt,-W,-it),H(nt,W,-it),[0,-1,0],u);let Lt=P.k===2?.18:.85;for(let Tt of[1,-1]){let j=Tt>0?Nt:Pt,ut=Tt>0?Pt:Nt;c(H($,W*Tt,-it),H(nt,W*Tt,-it),H(nt,W*Tt,Lt),H($,W*Tt,Lt),j,f),c(H(nt,W*Tt,-it),H($,W*Tt,-it),H($,W*Tt,Lt),H(nt,W*Tt,Lt),j,f),c(H($,(W-.25)*Tt,0),H(nt,(W-.25)*Tt,0),H(nt,(W-.25)*Tt,Lt),H($,(W-.25)*Tt,Lt),ut,f),c(H(nt,(W-.25)*Tt,0),H($,(W-.25)*Tt,0),H($,(W-.25)*Tt,Lt),H(nt,(W-.25)*Tt,Lt),ut,f),c(H($,(W-.25)*Tt,Lt),H($,W*Tt,Lt),H(nt,W*Tt,Lt),H(nt,(W-.25)*Tt,Lt),[0,1,0],f),c(H($,W*Tt,Lt),H($,(W-.25)*Tt,Lt),H(nt,(W-.25)*Tt,Lt),H(nt,W*Tt,Lt),[0,1,0],f);let lt=P.k===2?1.2:1.15;for(let vt of P.k===2?[lt,.72]:[lt]){let ot=(W-.12)*Tt;c(H($,ot-.04,vt),H($,ot+.04,vt),H(nt,ot+.04,vt),H(nt,ot-.04,vt),[0,1,0],g,B?14:0),c(H($,ot,vt-.07),H(nt,ot,vt-.07),H(nt,ot,vt),H($,ot,vt),j,g,B?14:0),c(H(nt,ot,vt-.07),H($,ot,vt-.07),H($,ot,vt),H(nt,ot,vt),ut,g,B?14:0)}}for(let[Tt,j,ut]of wt){if(ut&&$%2)continue;let lt=.08,vt=ut?.4:1,ot=(te,kt,ie)=>{let ae=H($,kt,.025),pe=H(nt,kt,.025);return ae.map((z,Ie)=>z+(pe[Ie]-z)*ie)};c(ot(0,Tt-lt,0),ot(0,Tt+lt,0),ot(0,Tt+lt,vt),ot(0,Tt-lt,vt),[0,1,0],j)}}let zt=B?52:P.n==="\uC808\uC7AC\uB85C"?62:44;if(N>46&&(P.k!==2||B))for(let $=zt/2;$<N;$+=zt){let nt=D.findIndex(j=>j>=$);if(nt<0)break;let Nt=t(...C[nt])-3,Pt=Z(nt)-it;if(Pt-Nt<3.5)continue;let Lt=Math.atan2(St[nt][0],St[nt][1]),Tt=j=>M.push(j.rotateY(Lt).translate(C[nt][0],0,C[nt][1]));if(P.n==="\uC808\uC7AC\uB85C"){for(let j of[-1,1]){let ut=new je(j*3,Nt,0),lt=new je(j*15,Pt,0);Tt(Er(ut,lt,1.3,"#c4c1b8",8))}Tt(Ut(8,2,4,0,Nt+2.2,0,"#b5b2a9"))}else Tt(hn(1.15,1.35,Pt-Nt-1.3,0,Nt,0,B?"#dcdcd8":"#c4c1b8",12)),Tt(Ut(1.8,1.4,Math.max(3,P.w*.82),0,Pt-.7,0,B?"#dcdcd8":"#c4c1b8"))}if(B&&P.w>4)for(let $=0;$<N;$+=7){let nt=Math.max(0,D.findIndex(Nt=>Nt>=$));for(let Nt of[1,-1])e.push(...H(nt,W*Nt,1))}else if(P.k!==2&&N>300)for(let $=0;$<N;$+=34){let nt=Math.max(0,D.findIndex(Nt=>Nt>=$));for(let Nt of[1,-1])e.push(...H(nt,W*Nt,9))}N>500&&!B&&P.k!==2&&(_[P.n]||=[]).push({pts:C,S:D,len:N,Y:Z,w:W}),o.push({n:P.n,len:N})}let b=(P,C)=>M.push(Er(P,C,.11,"#eef0ee",4,.8)),T=(P,C)=>{let D=new je,N=new je,B=0,O=0;for(let W of P){let it=Math.min(W.pts.length-2,Math.max(0,W.S.findIndex(St=>St>=W.len*C)))}let V=P[0],G=V.pts[0],Z=V.pts.at(-1);N.set(Z[0]-G[0],0,Z[1]-G[1]).normalize();for(let W of P){let it=W.pts[0],St=W.pts.at(-1),H=(St[0]-it[0])*N.x+(St[1]-it[1])*N.z>0,ct=H?C:1-C,wt=Math.max(0,W.S.findIndex(zt=>zt>=W.len*ct));D.x+=W.pts[wt][0],D.y+=W.Y(wt),D.z+=W.pts[wt][1],B++}D.divideScalar(B);for(let W of P)for(let it of[W.pts[W.pts.length>>1]]){let St=P[0].pts[P[0].pts.length>>1];O=Math.max(O,Math.abs(-(it[0]-St[0])*N.z+(it[1]-St[1])*N.x))}return{c:D,d:N,n:new je(-N.z,0,N.x),w:O+9}},S=_.\uC138\uC885\uB85C;if(S){let P=T(S,.36),C=P.w/2+2.5,D=58,N=(O,V)=>P.c.clone().addScaledVector(P.n,O).setY(P.c.y+V),B=[[-C*.55,-22],[-C*.95,-12],[-C*1.06,0],[-C*1.02,12],[-C*.84,26],[-C*.55,40],[-C*.24,51],[0,D]];for(let O of[1,-1])for(let V=0;V<B.length-1;V++)M.push(Er(N(B[V][0]*O,B[V][1]),N(B[V+1][0]*O,B[V+1][1]),1.5-V*.1,"#e9ece8",8,.9));for(let O=1;O<=11;O++)for(let V of[1,-1])for(let G of[1,-1]){let Z=3+O*.36,W=C*Math.max(.1,.5-O*.035);b(N(W*G,42+O*1.1),P.c.clone().addScaledVector(P.d,V*(12+O*9)).addScaledVector(P.n,G*C*.9).setY(P.c.y+.8))}}let v=_.\uD55C\uB204\uB9AC\uB300\uB85C&&[_.\uD55C\uB204\uB9AC\uB300\uB85C.filter(P=>P.pts[0][0]<-1e3),_.\uD55C\uB204\uB9AC\uB300\uB85C.filter(P=>P.pts[0][0]>3e3)],y=(P,C,D,N,B,O)=>{for(let V of C){let G=T(P,V),Z=G.w/2+1;for(let W of[1,-1]){let it=G.c.clone().addScaledVector(G.n,W*Z),St=it.clone().addScaledVector(G.n,W*O);St.y+=D;let H=it.clone();H.y-=22,M.push(Er(H,it,1.9,"#d9d9d3",8)),M.push(Ee(new Ve(.9,1.55,D,4).rotateY(Math.PI/4).applyQuaternion(new De().setFromUnitVectors(new je(0,1,0),St.clone().sub(it).normalize())).translate((it.x+St.x)/2,(it.y+St.y)/2,(it.z+St.z)/2),"#e6e7e2",.9));for(let ct=1;ct<=N;ct++)for(let wt of[1,-1])b(it.clone().lerp(St,.45+.5*ct/N),it.clone().addScaledVector(G.d,wt*B*(.22+.78*ct/N)).setY(it.y+.8))}}};v&&(v[0].length&&y(v[0],[.2,.5,.8],17,9,62,1.4),v[1].length&&y(v[1],[.32,.68],54,15,128,.8));let R=new ce;R.setAttribute("position",new Wt(n,3)),R.setAttribute("normal",new Wt(s,3)),R.setAttribute("color",new Wt(r,3)),R.setAttribute("glow",new Wt(a,1)),n.length=s.length=r.length=a.length=0;let A=new $t(cn([R,...M]),Ts({roughness:.8}));return M.length=0,A.castShadow=A.receiveShadow=!0,{mesh:A,deck:(P,C)=>{let D=null,N=1e9,B=Math.floor(P/6),O=Math.floor(C/6);for(let V=-2;V<=2;V++)for(let G=-2;G<=2;G++)for(let Z of l.get(B+V+","+(O+G))||[]){let W=Math.hypot(Z[0]-P,Z[1]-C);W<N&&(N=W,D=Z)}return D&&N<D[3]+5?D[2]:null},lights:e}}function mp(i,t){let e=[],n=[],s=[],r=[],a=h=>(h<1.2?.02+.11*Math.max(0,h)/1.2:.13)+.004;for(let[h,f,u,d]of i){let p=Math.cos(u),x=Math.sin(u);for(let[g,m,_,M,b]of[[.3,.9,-d+.15,d-.15,0],[.9,3.6,-.3,.3,1]]){let T=b?[.9,1.2,2,2.8,3.6]:[.3,.9],S=b?1:Math.ceil((M-_)/1.5),v=e.length/3;for(let y of T)for(let R=0;R<=S;R++){let A=_+(M-_)*R/S,L=h+p*y-x*A,P=f+x*y+p*A;e.push(L,t(L,P)+a(y),P),n.push(A-_,y-g),r.push(b,p,x)}for(let y=0;y<T.length-1;y++)for(let R=0;R<S;R++){let A=v+y*(S+1)+R,L=A+1,P=A+S+1,C=P+1;s.push(A,L,P,L,C,P)}}}let o=new ce;o.setAttribute("position",new Wt(e,3)),o.setAttribute("uv",new Wt(n,2)),o.setAttribute("aK",new Wt(r,3)),o.setAttribute("normal",new Wt(e.map((h,f)=>f%3===1?1:0),3)),o.setIndex(s),o.computeBoundingSphere();let l=new Re({roughness:.86,side:xe,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});l.onBeforeCompile=h=>{Object.assign(h.uniforms,he),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aK; varying vec3 vK; varying vec2 vQ; varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK=aK; vQ=uv; vW=position;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vK,vW; varying vec2 vQ; vec3 gN2=vec3(0.,1.,0.); uniform float uNight; float tB=0.; ${qi}`).replace("#include <normal_fragment_begin>","vec3 normal=normalize((viewMatrix*vec4(gN2,0.)).xyz); vec3 nonPerturbedNormal=normal;").replace("#include <color_fragment>",`{ vec2 q=vQ,tl=q/.3,tf=fract(tl); float px=length(fwidth(q)),near=smoothstep(.022,.006,px); float id=h12(floor(tl)+floor(vW.xz*.1)); vec3 c=mix(vec3(.60,.345,.045),vec3(.50,.285,.05),id); c*=.80+.34*fbm(vW.xz*1.7); vec2 e=min(tf,1.-tf); float jo=smoothstep(.0,.02+px*3.,min(e.x,e.y)); c*=mix(.62,1.,mix(.7,jo,smoothstep(.05,.012,px)));
        vec2 n=vec2(0.); float h=0.; if(vK.x<.5){ vec2 b=(fract(q/.05)-.5)*.05; float r=length(b); h=1.-smoothstep(.0105,.0165,r); n=(r>.009&&r<.0175)?b/r*.75:vec2(0.); } else { float b=(fract(q.x/.075)-.5)*.075; float l=abs(fract(q.y/.3)-.5); h=(1.-smoothstep(.0125,.019,abs(b)))*step(l,.455); n=(abs(b)>.011&&abs(b)<.02)?vec2(sign(b)*.75*step(l,.455),0.):vec2(0.); }
        c*=mix(1.,mix(.74,1.14,h),near); vec2 a=vec2(vK.y,vK.z); vec3 wn=vec3(-a.y*n.x+a.x*n.y,1.,a.x*n.x+a.y*n.y); gN2=normalize(mix(vec3(0.,1.,0.),wn,near)); tB=uNight*.40; c*=mix(1.,.86+.28*vn(vW.xz*60.),near); diffuseColor.rgb=c; }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.80,.54)*tB;")},l.customProgramCacheKey=()=>"tactile";let c=new $t(o,l);return c.receiveShadow=!0,c.renderOrder=2,c.matrixAutoUpdate=!1,c}var Un=class{constructor(t,e,n,s){this.m=new Oi(t,e,n),this.m.count=0,this.m.frustumCulled=!1,this.m.castShadow=this.m.receiveShadow=!0,this.R=s,this.max=n,this.cell=new Map,this.S=128,this.n=0}add(t,e,n,s=0,r=1,a=null,o=null){let l=Math.floor(t/this.S)+","+Math.floor(n/this.S);(this.cell.get(l)||this.cell.set(l,[]).get(l)).push([t,e,n,s,r,a,o]),this.n++}update(t){let e=this.S,n=this.R,s=new de,r=new De,a=new je(0,1,0),o=new je,l=new je,c=0;for(let h=Math.floor((t.x-n)/e);h<=Math.floor((t.x+n)/e);h++)for(let f=Math.floor((t.z-n)/e);f<=Math.floor((t.z+n)/e);f++)for(let u of this.cell.get(h+","+f)||[])Math.hypot(u[0]-t.x,u[1]-t.y,u[2]-t.z)>n||c>=this.max||(this.m.setMatrixAt(c,u[6]||s.compose(o.set(u[0],u[1],u[2]),r.setFromAxisAngle(a,u[3]),l.setScalar(u[4]))),u[5]&&this.m.setColorAt(c,u[5]),c++);this.m.count=c,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor&&(this.m.instanceColor.needsUpdate=!0)}};function gp(){let i="#54565a",t="#3c3e42",e="#b4c2c4",n=[],s=l=>{let c=Math.sin(l*127.1)*43758.5;return c-Math.floor(c)},r=(l,c)=>3.66+.13*Math.sin(l*.33+.6)+.1*(c>0?(c/2.5)**2*2.4:0),a=(l,c,h,f,u,d,p,x)=>{let g=new an(l,c,u,d).rotateX(-Math.PI/2).translate(h,0,f),m=g.attributes.position;for(let _=0;_<m.count;_++)m.setY(_,r(m.getX(_),m.getZ(_))+p);return g.computeVertexNormals(),Ee(g,x)};n.push(Ut(42,.07,4.1,0,0,0,"#8b908f",.9),Ut(42,.3,.18,0,-.1,2.02,"#b3b4ae"),Ut(38.6,.014,.3,0,.04,.5,"#c48b12",.9));for(let l=0;l<84;l++)n.push(Ut(.9,.012,.42,-20+s(l)*40,.037,-1.6+Math.floor(s(l+99)*8)*.45,l%3?"#5b6164":"#a9aead",.9));for(let l=0;l<=12;l++)n.push(Ut(.14,3,.18,-19.2+l*3.2,1.5,1.62,i),Ut(.14,3,.16,-19.2+l*3.2,1.5,-1.76,i,1.6));for(let l=0;l<12;l++){let c=-17.6+l*3.2;if(l===5){n.push(Ut(3.06,2.75,.12,c,1.4,1.64,i));for(let f=0;f<4;f++)for(let u of[1.45,2])n.push(Ee(new Ve(.17,.17,.15,16).rotateX(Math.PI/2).translate(c-.78+f*.52,u,1.64),"#17191c"));continue}let h=l%3===1?.62:0;for(let[f,u]of[[-.77,1.62],[.77-h*1.9,1.74]])n.push(Ut(1.52,1.16,.08,c+f,.66,u,i,.5),Ut(1.12,.6,.1,c+f,.72,u,e,.3))}n.push(Ut(38.5,.1,.12,0,2.3,1.62,i),Ut(38.6,.62,.16,0,2.95,1.62,i,.5),Ut(38.4,.05,.3,0,3.07,1.35,"#fff6e2",3),Ut(38.5,.28,.12,0,.2,-1.76,i),Ut(38.6,.5,.16,0,3,-1.76,i,1.6));for(let l=0;l<48;l++)n.push(Ut(.055,2.5,.11,-18.8+l*.8,1.5,-1.76,i,1.6));n.push(Ut(38.4,.06,3.2,0,3.12,-.08,"#f2f0e8",1.3),a(41.4,4.75,0,.2,44,6,.05,i));{let l=a(41.4,4.75,0,.2,44,6,-.04,"#45474b"),c=l.attributes.position,h=l.attributes.normal;for(let f=0;f<c.count;f+=3){let u=[c.getX(f),c.getY(f),c.getZ(f)];c.setXYZ(f,c.getX(f+1),c.getY(f+1),c.getZ(f+1)),c.setXYZ(f+1,...u)}for(let f=0;f<h.count;f++)h.setXYZ(f,-h.getX(f),-h.getY(f),-h.getZ(f));n.push(l)}for(let l=0;l<6;l++)n.push(a(5.4,2.1,-15.5+l*6.2,-.9,8,1,.1,"#14203a"));for(let l=0;l<24;l++)n.push(Ut(.06,.34,.95,-18.4+l*1.6,3.46,1.95,t));n.push(Ut(38.4,.45,.1,0,3.4,-1.76,t),Ut(38.4,.45,.1,0,3.4,1.55,t));for(let l of[1,-1]){let c=new gs([[19.2,0],[19.72,0],[21.35,3.05],[21.6,4.1],[19.2,3.72]].map(f=>new pt(f[0]*l,f[1]))),h=new ms([[19.5,1.25],[19.5,2.8],[20.62,2.8],[19.86,1.25]].map(f=>new pt(f[0]*l,f[1])));c.holes.push(h);for(let f of[-1.86,1.66])n.push(Ee(new fr(c,{depth:.18,bevelEnabled:!1}).translate(0,0,f),i,.5));n.push(Ee(new Pn(2.3,.74,3.72).rotateZ(l*.09).translate(l*20.5,3.68,0),i),Ee(new Pn(.05,.56,3.3).rotateZ(l*.09).translate(l*21.63,3.78,0),"#08090b"))}for(let l of[-13.6,-4.6,8.4,14.8])n.push(Ut(2.3,.08,.46,l,.5,-1.36,"#8d6c4c",1),Ut(.07,.46,.4,l-.9,.25,-1.36,t),Ut(.07,.46,.4,l+.9,.25,-1.36,t));for(let l of[-10,2,13])n.push(Ut(.09,.5,1,l,2.52,.1,"#1d2023"),Ut(.11,.42,.9,l,2.52,.1,"#3f7fd6",2),Ut(.05,.4,.05,l,2.94,.1,t));for(let[l,c]of[[-8.4,"#dfe9ea"],[4,"#cfe3e6"],[11.2,"#e7ecdc"]])n.push(Ut(1.5,2.1,.06,l,1.5,-1.66,c,.9));for(let l of[-9.6,9.6])n.push(Ut(17.3,.01,3.1,l,-.1,4.2,"#dcdcd6"),Ut(17,.012,2.84,l,-.094,4.2,"#a8742f",.5));let o=cn([new an(38.4,1).translate(0,1.76,1.6),new an(38.4,2.4).translate(0,1.5,-1.78)]);return[cn(n),o]}var Yi={lamp:()=>cn([hn(.07,.12,8.6,0,0,0,"#c3c7c8",7),hn(.2,.24,.35,0,0,0,"#8d9294",8),Er(new je(0,8.2,0),new je(1.9,8.95,0),.045,"#c3c7c8",5),Ut(.85,.1,.3,2.2,8.98,0,"#9aa0a2"),Ut(.7,.03,.24,2.2,8.92,0,"#fff1d6",9)]),post:()=>cn([hn(.05,.07,3.9,0,0,0,"#3c4144",7),hn(.14,.16,.25,0,0,0,"#3c4144",8),hn(.26,.2,.1,0,3.95,0,"#3c4144",10),hn(.2,.2,.06,0,3.88,0,"#ffe7bd",10,8)]),signal:()=>cn([hn(.1,.15,6.4,0,0,0,"#3c4144",8),Er(new je(0,6,0),new je(6.4,6.35,0),.07,"#3c4144",6),...[4.6,6.2].flatMap(i=>[Ut(1.5,.48,.2,i,6,0,"#23272a"),...["#3a1512","#3a300f","#2a3a1a","#1fd07a"].map((t,e)=>Ee(new Ve(.15,.15,.05,10).rotateX(Math.PI/2).translate(i-.54+e*.36,6,.12),t,e===3?6:0))]),Ut(.34,.72,.2,0,2.75,.16,"#23272a"),Ee(new an(.24,.28).translate(0,2.91,.27),"#ff4b3a",5),Ee(new an(.24,.28).translate(0,2.59,.27),"#12301c",0)]),bollard:()=>cn([hn(.049,.051,.93,0,0,0,"#34393c",16),Ee(new ri(.049,16,6,0,6.3,0,1.6).scale(1,.6,1).translate(0,.93,0),"#34393c"),hn(.0515,.0515,.022,0,.885,0,"#c9cfd1",16),hn(.0515,.0515,.012,0,.855,0,"#c9cfd1",16),hn(.085,.092,.035,0,0,0,"#4a4f52",16)]),fence:()=>cn([...[-.98,.98].map(i=>Ut(.07,1.12,.07,i,.56,0,"#33383a")),...[1.02,.2].map(i=>Ut(1.96,.05,.05,0,i,0,"#33383a")),...Array.from({length:13},(i,t)=>Ut(.022,.8,.022,-.84+t*.14,.61,0,"#3a4043"))]),shade:()=>cn([hn(.06,.07,3,0,0,0,"#e9ebeb",8),hn(.3,.32,.12,0,0,0,"#b9bdbf",12),Ee(new cr(2.4,.75,8,1,!0).translate(0,3.1,0),"#2f7a63"),Ee(new cr(2.4,.75,8,1,!0).scale(-1,1,1).translate(0,3.09,0),"#27624f")]),stop:()=>cn([Ut(5,.1,1.9,0,2.6,0,"#4c5457"),Ut(4.9,.05,1.8,0,2.53,0,"#fff6e2",2.5),...[-2.3,2.3].flatMap(i=>[hn(.05,.05,2.6,i,0,-.75,"#4c5457",6),hn(.05,.05,2.6,i,0,.6,"#4c5457",6)]),Ut(4.5,1.9,.03,0,1.3,-.8,"#9db9c2"),Ut(.9,1.9,.1,2,1.25,-.72,"#f2f5f5",2.2),Ut(2.6,.08,.42,-.5,.46,-.5,"#a9835d"),Ut(.06,.42,.4,-1.6,.22,-.5,"#4c5457"),Ut(.06,.42,.4,.6,.22,-.5,"#4c5457")])};function Ny(i){let t={sedan:{l:4.75,w:.92,belt:.93,top:[[-2.37,.7],[-2.28,.95],[-1.85,1.04],[-1,1.4],[-.3,1.46],[.35,1.41],[1.2,.97],[1.9,.86],[2.28,.74],[2.37,.58]]},suv:{l:4.6,w:.95,belt:1.06,top:[[-2.3,.74],[-2.24,1.12],[-2,1.42],[-1.65,1.64],[-.4,1.71],[.5,1.63],[1.2,1.13],[1.85,1.03],[2.2,.9],[2.3,.66]]},truck:{l:5.2,w:.9,belt:1.25,top:[[-2.6,.8],[-2.55,.86],[1,.86],[1.06,1.9],[1.3,1.98],[2.1,1.95],[2.5,1.2],[2.6,.8]]}}[i],e=30,n=t.l/2,s=[],r=m=>{let _=t.top,M=1;for(;M<_.length-1&&_[M][0]<m;)M++;let b=Math.min(1,Math.max(0,(m-_[M-1][0])/(_[M][0]-_[M-1][0])));return _[M-1][1]+(_[M][1]-_[M-1][1])*b};for(let m=0;m<=e;m++){let _=m/e,M=-n+t.l*(_<.12?_*.5:_>.88?1-(1-_)*.5:.06+(_-.12)/.76*.88),b=(r(M-.05)+r(M)*2+r(M+.05))/4,T=Math.max(0,Math.abs(M)-n+.62)/.62,S=t.w*(1-.17*T*T),v=Math.min(t.belt-.03*(M/n),b-.05),y=Math.min(1,Math.max(0,(b-v-.05)/.3)),R=(A,L)=>A+(L-A)*y;s.push({x:M,y:b,b:v,k:y,q:[[S*.9,.2+T*.06],[S*.985,.33],[S,.54*(1-T*.1)],[S*.985,v-.09],[S*.955,v],[S*R(.88,.74),R(b-.02,b-.07)],[S*R(.7,.6),b-.006],[S*.34,b+.012],[0,b+.018]]})}let a=[],o=[],l=[];for(let m of[1,-1]){let _=a.length/3;for(let M of s)for(let[b,T]of M.q)a.push(M.x,T,b*m);for(let M=0;M<e;M++)for(let b=0;b<8;b++){let T=_+M*9+b,S=T+9,v=s[M],y=s[M+1],R=Math.abs(y.y-v.y)/(y.x-v.x),A=Math.min(v.k,y.k),L=b===4?A>.28:b>5?R>.3&&Math.max(v.k,y.k)>.1&&(i!=="truck"||v.x>1.2):!1,P=L?2:b===0?1:0;m>0?o.push(T,S,T+1,T+1,S,S+1):o.push(T,T+1,S,S,T+1,S+1),l.push(P,P)}for(let M of[0,e])for(let b=0;b<8;b++){let T=_+M*9+b,S=_+M*9+8;m>0==(M===e)?o.push(T,S,T+1):o.push(T,T+1,S),l.push(0)}}for(let m of[0,e]){let _=m*9,M=(e+1)*9+_;m?o.push(_,M,_+8):o.push(M,_,_+8),l.push(0)}let c=new ce;c.setAttribute("position",new Wt(a,3)),c.setIndex(o),c.computeVertexNormals();let h=c.toNonIndexed(),f=[gn("#ffffff"),gn("#24292c"),gn("#10161a")],u=new Float32Array(l.length*9);l.forEach((m,_)=>{for(let M=0;M<3;M++)f[m].toArray(u,(_*3+M)*3)}),h.setAttribute("color",new ee(u,3)),h.setAttribute("glow",new ee(new Float32Array(l.length*3),1));let d=Ut(1,1,1,0,0,0,"#fff");for(let m of Object.keys(h.attributes))d.attributes[m]||h.deleteAttribute(m);let p=[h],x={sedan:.66,suv:.8,truck:.72}[i],g=t.l*.295;for(let m of[1,-1])for(let _ of[1,-1]){let M=(b,T,S,v,y)=>Ee(new Ve(b,b,T,y).rotateX(Math.PI/2).translate(m*g,.33,_*S),v);p.push(M(.395,.03,t.w-.004,"#0c0f10",20),M(.325,.2,t.w-.085,"#17191a",18),M(.215,.21,t.w-.085,"#aab0b2",12),M(.07,.22,t.w-.085,"#3b4144",8)),p.push(Ut(.16,.1,.4,m*(n-.1),x,_*(t.w-.36),m>0?"#fff6e0":"#b3160f",m>0?9:5))}p.push(Ut(t.l*.94,.06,t.w*1.66,0,.21,0,"#101314"),Ut(.06,.15,.8,n-.01,.42,0,"#171b1d"),Ut(.03,.11,.46,-n-.005,x-.04,0,"#eef0ee"),Ut(.03,.11,.46,n+.025,.42,0,"#eef0ee"));for(let m of[1,-1])i!=="truck"&&p.push(Ut(.14,.1,.16,.82,t.belt+.06,m*(t.w+.05),"#ffffff"));i==="truck"&&p.push(Ut(3.55,1.35,1.82,-.8,1.62,0,"#e8eaea"));for(let m of p)for(let _ of Object.keys(m.attributes))h.attributes[_]||m.deleteAttribute(_);return cn(p.map(m=>m.index?m.toNonIndexed():m))}var Dy=()=>{let n=new gs;n.moveTo(-1.25,0),n.lineTo(1.25,0),n.lineTo(1.25,2.95-.34),n.quadraticCurveTo(1.25,2.95,1.25-.34,2.95),n.lineTo(-1.25+.34,2.95),n.quadraticCurveTo(-1.25,2.95,-1.25,2.95-.34);let s=Ee(new fr(n,{depth:17.6,bevelEnabled:!0,bevelSize:0,bevelThickness:.14,bevelSegments:2,curveSegments:5}).translate(0,.36,-8.8).rotateY(Math.PI/2),"#ffffff");return cn([s,Ut(17.7,1.2,2.524,0,.97,0,"#20428f"),Ut(.06,2.5,2.1,-8.93,1.66,0,"#20428f"),Ut(1.1,.62,2.522,-5.6,2.9,0,"#a5c832"),Ut(3.1,.62,2.522,-7.5,2.9,0,"#20428f"),Ut(17.4,1.12,2.53,0,2.1,0,"#11181c",.35),Ut(.05,1.5,2.2,8.95,2.1,0,"#11181c",.1),Ut(.05,.9,2.1,-8.95,2.35,0,"#11181c",.1),Ut(1.5,2.3,2.56,-1.2,1.8,0,"#23292c"),Ut(17,.22,2.1,0,3.4,0,"#dfe2e2"),Ut(.07,.24,1.5,8.97,3,0,"#ffb13a",5),...[-6.8,1.2,6.2].flatMap(r=>[1,-1].flatMap(a=>[Ee(new Ve(.58,.58,.03,18).rotateX(Math.PI/2).translate(r,.5,a*1.245),"#0c0f10"),Ee(new Ve(.48,.48,.3,18).rotateX(Math.PI/2).translate(r,.48,a*1.13),"#17191a"),Ee(new Ve(.27,.27,.31,12).rotateX(Math.PI/2).translate(r,.48,a*1.13),"#9aa0a2")])),...[1,-1].flatMap(r=>[Ut(.06,.2,.5,8.96,.85,r*.85,"#fff6e0",9),Ut(.06,.25,.3,-8.96,1,r*1,"#b3160f",5)])].map(r=>{let a=r.index?r.toNonIndexed():r;for(let o of Object.keys(a.attributes))["position","normal","color","glow","uv"].includes(o)||a.deleteAttribute(o);return a}))},fc=class{constructor(t,e,n){this.L=[],this.ends=new Map;let s=[3.5,3.2,3.2,3.2,3.1,3.3,3.6];for(let u of t){let d=u.p,p=d.length/3,x=new Float32Array(p);for(let m=0;m<p;m++){if(u.bridge){let _=e(d[m*3],d[m*3+2]);_!=null&&(d[m*3+1]=_)}m&&(x[m]=x[m-1]+Math.hypot(d[m*3]-d[m*3-3],d[m*3+2]-d[m*3-1]))}if(x[p-1]<3)continue;let g={...u,S:x,len:x[p-1],m:p,bus:u.k===6};this.L.push(g);for(let m of[0,1]){let _=m?p-1:0,M=Math.round(d[_*3])+","+Math.round(d[_*3+2]);(this.ends.get(M)||this.ends.set(M,[]).get(M)).push([g,m])}}let r=this.L.filter(u=>!u.bus&&u.k!==1),a=this.L.filter(u=>u.bus),o=r.map(u=>u.len*u.n*(u.k===1?.15:1)),l=o.reduce((u,d)=>u+d,0),c=[];o.reduce((u,d,p)=>c[p]=u+d,0),this.cars=[];let h=["#f2f3f2","#f2f3f2","#e9eae8","#17191b","#1d2023","#8d9396","#b9bdbe","#5b6166","#23324a","#6e1d1c","#3e5a6d","#c9c2b2"].map(gn),f=Ly({roughness:.28,metalness:.15,envMapIntensity:1.1});this.types=["sedan","suv","truck"].map(u=>Ny(u)).concat(Dy()),this.mesh=this.types.map((u,d)=>{let p=new Oi(u,f,d===3?30:n);return p.frustumCulled=!1,p.castShadow=!0,p.count=0,p});for(let u=0;u<n;u++){let d=Math.random()*l,p=0,x=c.length-1;for(;p<x;){let g=p+x>>1;c[g]<d?p=g+1:x=g}this.spawn(r[p],Math.random()<.55?0:Math.random()<.85?1:2,h[Math.random()*h.length|0])}for(let u=0;u<Math.min(26,a.length);u++)this.spawn(a[Math.random()*a.length|0],3,gn("#ffffff"));this.LW=s}spawn(t,e,n){let s=t.one||Math.random()<.5?1:-1,r=t.one?t.n:Math.max(1,t.n>>1);this.cars.push({l:t,dir:s,s:Math.random()*t.len,lane:Math.random()*r|0,t:e,c:n,v:8+Math.random()*6,h:null,off:null})}update(t,e,n=900){let s=[0,0,0,0],r=this.M||=new de,a=this.q||=new De,o=this.e||=new Mn(0,0,0,"YZX"),l=this.a||=new je,c=this.o||=new je(1,1,1);this.pos=[];for(let h of this.cars){if(h.s+=h.v*t,h.s>h.l.len){let N=h.l,B=h.dir>0?N.m-1:0,O=(this.ends.get(Math.round(N.p[B*3])+","+Math.round(N.p[B*3+2]))||[]).filter(([V,G])=>V!==N&&(G===0||!V.one)&&V.bus===N.bus);if(O.length){let V=O.filter(([W])=>W.k===N.k),[G,Z]=(V.length&&Math.random()<.8?V:O)[Math.random()*(V.length?V.length:O.length)%O.length|0]||O[0];h.s-=N.len,h.l=G,h.dir=Z?-1:1,h.lane=Math.min(h.lane,Math.max(0,(G.one?G.n:G.n>>1)-1))}else h.s=0,N.one||(h.dir*=-1),h.h=null}let f=h.l,u=h.dir>0?h.s:f.len-h.s,d=1;for(;d<f.m-1&&f.S[d]<u;)d++;let p=Math.min(1,Math.max(0,(u-f.S[d-1])/(f.S[d]-f.S[d-1]||1))),x=f.p,g=d*3-3,m=d*3,_=(x[m]-x[g])*h.dir,M=(x[m+2]-x[g+2])*h.dir,b=x[g]+(x[m]-x[g])*p,T=x[g+2]+(x[m+2]-x[g+2])*p;if(Math.hypot(b-e.x,T-e.z)>n){h.h=null;continue}let S=this.LW[f.k],v=f.one?f.n:Math.max(1,f.n>>1),y=f.one?(h.lane-(v-1)/2)*S:f.n<2?0:(h.lane+.5)*S+.15,R=Math.atan2(-M,_),A=Math.hypot(_,M)||1;h.h==null&&(h.h=R,h.off=y);let L=R-h.h;L=Math.atan2(Math.sin(L),Math.cos(L)),h.h+=L*Math.min(1,t*4),h.off+=(y-h.off)*Math.min(1,t*1.5);let P=x[g+1]+(x[m+1]-x[g+1])*p,C=f.bridge?P:this.ground?this.ground(b,T):P;l.set(b-M/A*h.off,C+.01,T+_/A*h.off),o.set(0,h.h,Math.atan2((x[m+1]-x[g+1])*h.dir,A));let D=this.mesh[h.t];s[h.t]<D.instanceMatrix.count&&(D.setMatrixAt(s[h.t],r.compose(l,a.setFromEuler(o),c)),D.setColorAt(s[h.t]++,h.c))}this.mesh.forEach((h,f)=>{h.count=s[f],h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0)})}};function xp(i,t){let e=new ce;e.setAttribute("position",new ee(i,3));let n=new Ye({transparent:!0,depthWrite:!1,blending:ba,uniforms:{...he,uS:{value:t},uH:{value:900}},vertexShader:"uniform float uS,uH; varying float vA; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); float s=uS*uH/-p.z; gl_PointSize=clamp(s,2.4,90.); vA=min(1.,pow(s/2.4,1.2))*exp(p.z/5200.); gl_Position=projectionMatrix*p; }",fragmentShader:"varying float vA; uniform float uNight; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*7.)*.8+exp(-d*d*60.)*1.6; gl_FragColor=vec4(vec3(1.,.72,.42)*a*vA*uNight*step(d,1.)*.9,1.); }"}),s=new sa(e,n);return s.frustumCulled=!1,s.visible=!1,s}var $i={I:["#c0392b","#d35400","#1f2a30","#8a1f1a","#0f5c3f"],G:["#1f5fa8","#1f2a30","#0a7d78","#7a2f6b"],P:["#1c7c4a","#24509c","#e0a100","#4a3a8c"],Q:["#0b7a6f","#1463a5","#2f8f4e"],S:["#24303a","#7b4a2a","#9b2f5a"],L:["#14477d","#b5311f","#24303a"],M:["#24303a","#14477d"],R:["#c2410c","#1f2a30","#1d6fb8"]},pu=i=>{let t=2166136261;for(let e of i)t=Math.imul(t^e.charCodeAt(0),16777619);return((t^t>>>15)>>>0)/4294967296},As=44,dc=2048,pc=class{constructor(t,e){this.group=new be,this.tiles=new Map,this.shops=t,this.C=e,this.by=new Map,this.in=new Map;for(let n=0;n<e.B.length;n+=5)this.by.set(e.B[n],n);this.flat=this.mat(null);for(let n of Object.keys(t)){let s=this.by.get(+n);if(s==null)continue;let r=Math.floor(e.B[s+1]/512)+","+Math.floor(e.B[s+2]/512);(this.in.get(r)||this.in.set(r,[]).get(r)).push(n)}}drop(t){for(let[e,n]of this.tiles)n.q===t&&(n.m&&(n.m.removeFromParent(),n.m.geometry.dispose()),n.mt&&(n.mt.dispose(),n.tex.dispose()),this.tiles.delete(e))}add(t){let e=170.66666666666666,n=this.C,s=new Map;for(let r of this.in.get(t)||[]){let a=this.shops[r],o=this.by.get(+r),l=n.B[o+1],c=n.B[o+2],h=n.B[o+3],f=n.B[o+4],u=+r*16,d=Math.round(n.P[u+3]),p=n.P[u+9];if(d===0||d===3&&a.length<4)continue;let x=[];for(let v=n.ringAt[r];v<n.ringAt[+r+1];v+=2)x.push([n.ring[v],n.ring[v+1]]);let g=0;for(let v=0,y=x.length-1;v<x.length;y=v++)g+=x[y][0]*x[v][1]-x[v][0]*x[y][1];let m=x.map((v,y)=>{let R=x[(y+1)%x.length],A=Math.hypot(R[0]-v[0],R[1]-v[1]),L=[(R[1]-v[1])/A,-(R[0]-v[0])/A];return g<0&&(L=[-L[0],-L[1]]),{a:v,q:R,l:A,n:L}}).filter(v=>v.l>5).sort((v,y)=>y.l-v.l);if(!m.length)continue;let _=d===1?5:p>2?4.6:f/p,M=(f-_)/Math.max(p-1,1),b=new Map;for(let v of a){let y=v[0];y<0||(y||(y=1+Math.floor(pu(v[1])*Math.min(p,4))),y=Math.min(y,p),(b.get(y)||b.set(y,[]).get(y)).push(v))}let T=Math.floor(l/e)+","+Math.floor(c/e),S=s.get(T);S||s.set(T,S={q:t,c:[(Math.floor(l/e)+.5)*e,h,(Math.floor(c/e)+.5)*e],s:[]});for(let[v,y]of b){let R=v===1?h+Math.min(3.74,_*.78):h+_+(v-2)*M+.07,A=v===1?Math.min(.9,_*.2):Math.min(.7,M*.2),L=[];for(let C of m){let D=v===1?4.2:5.2,N=Math.floor(C.l/D);for(let B=0;B<N;B++)L.push([C,(B+.5)/N,C.l/N])}let P=Math.max(1,L.length/y.length*.62);y.slice(0,L.length).forEach((C,D)=>{let N=L[Math.min(L.length-1,Math.floor(D*P))];if(N.used)return;N.used=1;let[B,O,V]=N,G=Math.min(V-.3,Math.max(1.9,C[1].length*A*.88+.7)),Z=B.a[0]+(B.q[0]-B.a[0])*O,W=B.a[1]+(B.q[1]-B.a[1])*O;S.s.push([Z+B.n[0]*.16,R,W+B.n[1]*.16,B.n[0],B.n[1],G,A,C[1],C[2]])})}}for(let[r,a]of s){if(!a.s.length)continue;this.tiles.set(r,a);let o=[],l=[],c=[],h=[],f=new Bt,u=0,d=0;a.cells=[];for(let x of a.s){let[g,m,_,M,b,T,S,v,y]=x,R=pu(v),A=R<.42,L=A?"#f4f4f0":($i[y]||$i.S)[(R*97|0)%($i[y]||$i.S).length],P=A?($i[y]||$i.S)[(R*53|0)%($i[y]||$i.S).length]:R>.92?"#ffe08a":"#ffffff",C=Math.min(dc,Math.round(As*T/S));u+C>dc&&(u=0,d+=As),a.cells.push([u,d,C,L,P,v]),x.uv=[u,d,C],f.set(L);let D=-b,N=M,B=(H,ct)=>[g+D*H*T/2,m+(ct*.5+.5)*S,_+N*H*T/2],O=.15,V=(H,ct,wt,zt,$,nt)=>{for(let[Nt,Pt]of[[H,0],[ct,1],[wt,2],[H,0],[wt,2],[zt,3]])o.push(...Nt),l.push(...$),c.push(f.r,f.g,f.b),h.push(...nt?nt[Pt]:[-1,-1])},G=B(1,-1),Z=B(-1,-1),W=B(-1,1),it=B(1,1),St=H=>[H[0]-M*O,H[1],H[2]-b*O];V(G,Z,W,it,[M,0,b],[[u,d+As],[u+C,d+As],[u+C,d],[u,d]]),V(it,W,St(W),St(it),[0,1,0]),V(St(G),St(Z),Z,G,[0,-1,0]),V(St(G),G,it,St(it),[D,0,N]),V(Z,St(Z),St(W),W,[-D,0,-N]),u+=C}a.h=d+As;for(let x=0;x<h.length;x+=2)h[x]>=0&&(h[x]/=dc,h[x+1]=1-h[x+1]/a.h);let p=new ce;p.setAttribute("position",new Wt(o,3)),p.setAttribute("normal",new Wt(l,3)),p.setAttribute("color",new Wt(c,3)),p.setAttribute("uv",new Wt(h,2)),p.computeBoundingSphere();for(let x of Object.values(p.attributes))ze(x);a.s=null,a.m=new $t(p,this.flat),a.m.matrixAutoUpdate=!1,a.m.receiveShadow=!0,this.group.add(a.m)}}mat(t){let e=new Re({vertexColors:!0,roughness:.42,side:xe});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,he,{uT:{value:t}}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vU=uv;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vU; uniform sampler2D uT; uniform float uNight;`).replace("#include <color_fragment>",t?"diffuseColor.rgb=vU.x>=0.?texture2D(uT,vU).rgb:vColor.rgb*.55;":"diffuseColor.rgb*=vColor.rgb;").replace("#include <emissivemap_fragment>","if(vU.x>=0.) totalEmissiveRadiance+=diffuseColor.rgb*uNight*1.9;")},e.customProgramCacheKey=()=>"sign"+!!t,e}letters(t){let e=document.createElement("canvas");e.width=dc,e.height=t.h;let n=e.getContext("2d");n.textAlign="center",n.textBaseline="middle";for(let[r,a,o,l,c,h]of t.cells){n.fillStyle=l,n.fillRect(r,a,o,As),n.fillStyle=c;let f=pu(h+"f")<.7?'800 29px Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif':'700 28px "Malgun Gothic","Apple SD Gothic Neo",sans-serif';n.font=f,n.fillText(h,r+o/2,a+As/2+1,o-16)}let s=new Je(e);s.colorSpace=Ne,s.anisotropy=8,s.generateMipmaps=!0,s.minFilter=En,t.tex=s,t.m.material=t.mt=this.mat(s)}update(t,e=330){let n=0;for(let s of this.tiles.values()){if(!s.m)continue;let r=Math.hypot(t.x-s.c[0],t.y-s.c[1],t.z-s.c[2]);r<e&&!s.mt&&!n?(this.letters(s),n=1):r>e*2&&s.mt&&(s.m.material=this.flat,s.mt.dispose(),s.tex.dispose(),s.mt=s.tex=null)}}};var Ba=F,mc=new URL("d/5ebb05a438/",document.baseURI).href,Ci=512,Uy=()=>new Promise(i=>setTimeout(i,16)),za=async i=>JSON.parse(await new Response((await fetch(mc+i)).body.pipeThrough(new DecompressionStream("gzip"))).text()),gc=class{constructor(t,{mobile:e=!1,win:n=0,season:s="summer"}={}){this.mobile=e,this.win=n,this.tiles=new Map;let r=this.r=new sc({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});this.maxPR=Math.min(devicePixelRatio,2),this.pr=this.maxPR,r.toneMapping=wa,r.toneMappingExposure=1.12,r.shadowMap.enabled=!0,r.shadowMap.type=Ms,r.shadowMap.autoUpdate=!1,r.info.autoReset=!1;let a=this.scene=new bn;this.cam=new pn(42,1,1,26e3),this.sky=$d(),a.add(this.sky),this.env=Zd(r),this.sun=new Ma("#ffeed6",4.6),this.hemi=new ya("#eaf0f6","#b0a58c",1.5),a.add(this.sun,this.sun.target,this.hemi),this.sun.castShadow=!0;let o=e?2048:4096;this.sun.shadow.mapSize.set(o,o),this.sun.shadow.bias=-5e-4,this.sun.shadow.radius=2,this.shadowAt=null,a.fog=new ea("#b9cfe2",1600,15e3),this.grd=new cc(r,e?1024:2048),this.after=new be,this.before=new be,this.before.visible=!1,this.scene.add(this.after,this.before),this.focus=new Ba,this.reach=1e3,this.made=[],this.off={x:0,y:0},this.t=0,this.resize(),this.night(!1),this.season(s)}hire(t){let e=new Worker(new URL("worker.js",document.baseURI),{type:"module"}),n=new Map,s=0;return e.onmessage=({data:{id:r,o:a,err:o}})=>{let l=n.get(r);n.delete(r),o?l[1](new Error(o)):l[0](a)},e.onerror=r=>{for(let a of n.values())a[1](new Error(r.message||"worker"));n.clear()},e.postMessage({base:mc,sun:oc,keys:t}),{job:(r,a)=>new Promise((o,l)=>{n.set(++s,[o,l]),e.postMessage({id:s,job:r,arg:a})}),end:()=>e.terminate()}}span(t,e){let n=this.win,s=this.L,r=(l,c,h)=>s?Math.min(Math.max(l,Math.ceil(c/Ci-.5)),Math.floor(h/Ci+.5)-n):l,a=r(Math.round(t/Ci)-n/2,s?.x0,s?.x0+(s?.nx-1)*s?.st),o=r(Math.round(e/Ci)-n/2,s?.z0,s?.z0+(s?.nz-1)*s?.st);return[a,o,a+n,o+n]}keys([t,e,n,s]){let r=[];for(let a=t;a<n;a++)for(let o=e;o<s;o++)r.push(a+","+o);return r}has(t,e){return!this.win||this.tiles.has(Math.floor(t/Ci)+","+Math.floor(e/Ci))}tile(t){let e=this.tiles.get(t);return e||this.tiles.set(t,e={mesh:[],paint:[]}),e}put(t,e){let n=e.k.join(),s=this.tile(n);if(t==="city"){let r=ap(e,this.bmat||this.fm);this.split&&(r.castShadow=!1),this.bld.add(r),s.mesh.push(r),e.sp&&s.paint.push(...this.grd.shades(e))}else t==="marks"?s.paint.push(this.grd.paint(e)):t==="trees"?(this.flora.add([e]),s.paint.push(this.grd.dots(new qn(e.f,4),e.f.length/4,"a",3.1,[oc[0]*4.4,oc[1]*4.4],"smoothstep(0.,.55,d)",e.k))):(e.i.length||e.ci.length)&&(e.i.length&&s.mesh.push(this.walkMesh(e.p,null,e.i,this.wm)),e.ci.length&&s.mesh.push(this.walkMesh(e.cp,e.cn,e.ci,this.cm)))}drop(t){let e=this.tiles.get(t);if(e){this.tiles.delete(t);for(let n of e.mesh)n.removeFromParent(),n.geometry.dispose();this.grd.drop(e.paint),this.flora.drop(t),this.signs.drop(t)}}walkMesh(t,e,n,s){let r=new ce;if(r.setAttribute("position",new ee(t,3)),!e){e=new Float32Array(t.length);for(let o=1;o<e.length;o+=3)e[o]=1}r.setAttribute("normal",ze(new ee(e,3))),r.setIndex(ze(new ee(n,1))),r.computeBoundingSphere(),ze(r.attributes.position);let a=new $t(r,s);return a.receiveShadow=!0,a.matrixAutoUpdate=!1,this.walk.add(a),a}async follow(){if(!this.win||!this.full||this.loading)return;let t=this.aim||this.focus,e=this.rect,n=(u,d,p)=>Math.abs(u-(d+p)/2*Ci)>700;if(!n(t.x,e[0],e[2])&&!n(t.z,e[1],e[3]))return;let s=this.span(t.x,t.z);if(s.join()===e.join())return;this.loading=!0;let r=this.keys(s),a=r.filter(u=>!this.tiles.has(u)),o=new Set(r),l=this.focus.clone(),c=()=>[...this.tiles.keys()].filter(u=>!o.has(u)),h=u=>{let[d,p]=u.split(",").map(Number);return Math.hypot((d+.5)*Ci-l.x,(p+.5)*Ci-l.z)};if(a.length>r.length/2)for(let u of c())h(u)>1100&&this.drop(u);let f=this.hire(a);try{let u=await f.job("tiles",this.sow);f.end();let d=new Map(a.map(m=>[m,[]]));for(let m of["city","marks","walk","trees"])for(let _ of u[m])d.get(_.k.join())?.push([m,_]);let p=[(s[0]+s[2])/2,(s[1]+s[3])/2],x=m=>{let[_,M]=m.split(",").map(Number);return Math.hypot(_+.5-p[0],M+.5-p[1])},g=0;for(let m of a.sort((_,M)=>x(_)-x(M))){this.tile(m);for(let[_,M]of d.get(m))this.put(_,M);this.signs.add(m),++g%6===0&&await Uy()}for(let m of c())this.drop(m);this.rect=s,this.mass.userData.u.uWin.value.set(...s),this.np=null,this.moved=!0,this.onwindow?.(s)}catch(u){f.end(),console.error(u)}this.loading=!1}resize(){let t=this.r.domElement,e=t.clientWidth||innerWidth,n=t.clientHeight||innerHeight;this.r.setPixelRatio(this.pr),this.r.setSize(e,n,!1),this.cam.aspect=e/n,this.cam.fov=e<n?55:42,this.cam.updateProjectionMatrix()}season(t){t!==this.sea&&(this.sea=t,this.S=Qd(t),this.grd.season(t),this.flora&&(this.flora.season(t),this.np=null),this.moved=!0)}night(t){this.isNight=t,this.scene.environment=this.env[t?1:0]}light(){let t=this.isNight?1:0,e=he.uNight.value+=(t-he.uNight.value)*(this.instant?1:.07),n=(r,a)=>r+(a-r)*e;Math.abs(t-e)<.002&&(he.uNight.value=t);let s=this.S;this.sun.intensity=n(s.sun[1],.2),this.sun.color.set(s.sun[0]).lerp(new Bt("#a9b6e6"),e),this.hemi.intensity=n(1.3,.95),this.hemi.color.set(s.sky[0]).lerp(new Bt("#566aa0"),e),this.hemi.groundColor.set(s.sky[1]).lerp(new Bt("#4a3c33"),e),this.scene.environmentIntensity=n(.62,.7),this.scene.fog.color.set(s.sky[2]).lerp(new Bt("#141829"),e),this.r.toneMappingExposure=n(s.ex,this.sea==="winter"?1.05:1.15),this.glow&&(this.glow.visible=e>.02)}gy(t,e){let{x0:n,z0:s,st:r,nx:a,nz:o,h:l}=this.L,c=Math.min(Math.max((t-n)/r,0),a-1.001),h=Math.min(Math.max((e-s)/r,0),o-1.001),f=c|0,u=h|0,d=c-f,p=h-u,x=u*a+f;return d+p<=1?l[x]+(l[x+1]-l[x])*d+(l[x+a]-l[x])*p:l[x+a+1]+(l[x+a]-l[x+a+1])*(1-d)+(l[x+1]-l[x+a+1])*(1-p)}async load(t=()=>{},e={x:0,z:0}){let n=this.scene,s=this.win?this.keys(this.rect=this.span(e.x,e.z)):null,r=this.w=this.hire(s),a=r.job("land"),o=r.job("city"),l=r.job("ground"),c=r.job("marks");this.L=await a;{let{x0:f,z0:u,st:d,nx:p,nz:x}=this.L;this.grd.wide=[f+(p-1)*d/2,u+(x-1)*d/2,Math.max(p,x)*d*2.01]}this.gm=this.grd.material(),this.terr=ip(this.L,this.gm),n.add(this.terr),t(.25);for(let f of s||[])this.tile(f);this.C=await o,this.fm=fu(null,!0),rp(this.C,this.fm),this.bld=new be,n.add(this.bld);for(let f of this.C.tiles)this.put("city",f);this.C.tiles=null,this.win&&(this.mass=op(this.C.far),this.mass.userData.u.uWin.value.set(...this.rect),n.add(this.mass)),this.C.far=null,t(.55),this.grd.faces(await l),t(.8);let h=await c;this.Z=h.Z;for(let f of h.tiles)this.put("marks",f);t(1),this.ready=!0}async detail(t=()=>{}){let e=this.w,n={add:(...y)=>{for(let R of y){if(R.isMesh&&!R.isInstancedMesh){R.geometry.computeBoundingSphere();for(let A of[R.geometry.index,...Object.values(R.geometry.attributes)])A&&ze(A)}this.made.push(this.r.compileAsync(R,this.cam,this.scene).then(()=>{this.scene.add(R),this.moved=!0}))}}};{let y=fu(null,!1,this.fm.userData.u),R=new $t(this.bld.children[0].geometry,y);R.receiveShadow=!0,this.made.push(this.r.compileAsync(R,this.cam,this.scene).then(()=>{this.bmat=y;for(let A of this.bld.children)A.material=y;t("\uC678\uBCBD")}))}this.made.push(sp(mc+"far.bin").then(y=>n.add(y))),this.sow={step:this.mobile?5:4,wood:this.mobile?10:8};let s=e.job("walk"),r=e.job("props"),a=e.job("lanes"),o=fetch(mc+"bridges.json").then(y=>y.json()),l=za("places.bin"),c=za("shops.bin"),h=(y,R)=>this.gy(y,R),f=y=>(y.onBeforeCompile=R=>{Object.assign(R.uniforms,he),R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")},y.customProgramCacheKey=()=>"straight",y),u=pp(await o,h);this.deck=u.deck,n.add(u.mesh);let d=await r;this.flora=new hc(this.r,this.mobile?128:256,this.sea),n.add(this.flora.group);for(let y of await e.job("scatter",this.sow))this.put("trees",y);t("\uB098\uBB34");let p=await s;this.walk=new be,this.wm=this.grd.material({side:xe},"w"),this.cm=f(new Re({color:"#b9b7b0",roughness:.8,side:xe}));for(let y of p.blocks)this.put("walk",y);this.walkMesh(p.rp,null,p.ri,this.wm),n.add(this.walk),this.ramps=p.ramps,this.grd.paint({p:p.pad,c:new Uint8Array(p.pad.length/2).fill(5)},4);{let y=[],R=[];for(let[A,L,P,C]of p.ramps){let D=Math.cos(P),N=Math.sin(P),B=(O,V)=>[A+D*O-N*V,L+N*O+D*V];for(let[O,V,G,Z]of[[.3,.9,-C+.15,C-.15],[.9,3.6,-.3,.3]]){let W=[B(O,G),B(V,G),B(V,Z),B(O,Z)];y.push(...W[0],...W[1],...W[2],...W[0],...W[2],...W[3]),R.push(4,4,4,4,4,4)}}this.grd.paint({p:new Float32Array(y),c:new Uint8Array(R)})}n.add(mp(p.ramps,h));let x=Ts({roughness:.5,metalness:.25}),g=this.near={};g.lamp=new Un(Yi.lamp(),x,700,420),g.post=new Un(Yi.post(),x,500,220),g.signal=new Un(Yi.signal(),x,90,420),g.fence=new Un(Yi.fence(),x,120,170),g.bollard=new Un(Yi.bollard(),x,420,170),g.shade=new Un(Yi.shade(),x,60,320),g.stop=new Un(Yi.stop(),x,40,380);let m=d.lamps.length/3,_=this.places=await l,M=_.brt||[],b=m+M.length*4,T=new Float32Array(m*3),S=new Float32Array(b*4);M.forEach(([y,R,A,L],P)=>{for(let C=0;C<4;C++){let D=(C-1.5)*L/4,N=y+Math.cos(A)*D-Math.sin(A)*1.6,B=R+Math.sin(A)*D+Math.cos(A)*1.6;S.set([N,h(N,B),B,.42],(m+P*4+C)*4)}});for(let y=0;y<m;y++){let[R,A,L]=d.lamps.subarray(y*3,y*3+3),P=(d.dir[y]&127)/127*Math.PI*2,C=d.dir[y]>127,D=this.deck(R,L);D!=null&&(A=D),g[C?"lamp":"post"].add(R,A+.1,L,-P);let N=C?2.2:0;T.set([R+Math.cos(P)*N,A+(C?8.9:3.9),L+Math.sin(P)*N],y*3),S.set([R+Math.cos(P)*N*1.5,A,L+Math.sin(P)*N*1.5,C?.5:.28],y*4)}let v=new Float32Array(T.length+u.lights.length);v.set(T),v.set(u.lights,T.length),this.glow=xp(v,3.3),n.add(this.glow),this.grd.dots(new qn(S,4),b,"b",17,[0,0],"d*d*.95");for(let[y,R,A]of _.shade)g.shade.add(y,h(y,R)+.12,R,y,A/4.8);this.station(_.brt||[],g,x);for(let[y,R]of _.stop){let A=this.roadYaw(y,R,d);for(let L of p.ramps){let P=y-L[0],C=R-L[1],D=Math.cos(A),N=-Math.sin(A),B=P*D+C*N,O=L[3]+5.5;if(Math.hypot(P,C)<O+1){let V=(B<0?-1:1)*O-B;y+=D*V,R+=N*V}}g.stop.add(y,h(y,R)+.12,R,A)}for(let[y,R,A,L,P,C]of p.ramps){let D=this.Z[P],N=Math.cos(A),B=Math.sin(A),O=(V,G)=>h(V,G)+.03;for(let V=-L+.45;V<=L-.4;V+=1.45)g.bollard.add(y+N*.16-B*V,O(y,R),R+B*.16+N*V);D[3]>12&&g.signal.add(y+N*.9-B*(L+.7),h(y,R)+.12,R+B*.9+N*(L+.7),-A+Math.PI)}for(let y of Object.values(g))n.add(y.m);this.traffic=new fc(await a,this.deck,this.mobile?500:1300),this.traffic.ground=h,n.add(...this.traffic.mesh),t("\uAC70\uB9AC"),this.signs=new pc(await c,this.C);for(let y of this.win?this.tiles.keys():this.signs.in.keys())this.signs.add(y);n.add(this.signs.group),e.end(),this.w=null,this.full=!0,this.moved=!0,t("\uAC04\uD310")}station(t,e,n){if(!t.length)return;let[s,r]=gp(),a=new Re({color:"#9fbcc5",transparent:!0,opacity:.2,roughness:.06,metalness:.3,side:xe,depthWrite:!1});e.brt=new Un(s,n,12,620),e.brtg=new Un(r,a,12,420),e.brtg.m.castShadow=!1;let o=84,l=document.createElement("canvas");l.width=1024,l.height=o*Math.ceil(t.length/2);let c=l.getContext("2d"),h=[],f=[],u=[];c.fillStyle="#07080a",c.fillRect(0,0,l.width,l.height),c.fillStyle="#ffc247",c.textAlign="center",c.textBaseline="middle",c.font='800 52px Pretendard,"Malgun Gothic",sans-serif',t.forEach(([g,m,_,M,b,T],S)=>{let v=Math.cos(_),y=Math.sin(_),R=this.gy(g-v*M/2,m-y*M/2),A=this.gy(g+v*M/2,m+y*M/2),L=new de().compose(new Ba(g,(R+A)/2+.15,m),new De().setFromEuler(new Mn(0,-_,Math.atan2(A-R,M),"YZX")),new Ba(M/42,1,b/4.2));e.brt.add(g,(R+A)/2,m,0,1,null,L),e.brtg.add(g,(R+A)/2,m,0,1,null,L);let P=S%2/2,C=1-(S>>1)*o/l.height,D=o/l.height;c.fillText(T.replace(/\./g,"\xB7").replace(/,/g,"\xB7"),256+512*(S%2),(S>>1)*o+o/2+2,480);for(let N of[1,-1]){let B=h.length/3;for(let[O,V]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let G=new Ba(N*(21.69-V*.024),3.783+V*.25,-N*O*1.6).applyMatrix4(L);h.push(G.x,G.y,G.z),f.push(P+(O+1)/4,C-(V>0?0:D))}u.push(B,B+2,B+1,B+1,B+2,B+3)}});let d=new ce,p=new Je(l);p.colorSpace=Ne,p.anisotropy=4,d.setAttribute("position",new Wt(h,3)),d.setAttribute("uv",new Wt(f,2)),d.setIndex(u);let x=new $t(d,new bi({map:p,side:xe}));x.matrixAutoUpdate=!1,e.brtSign={m:x,update(){}}}roadYaw(t,e,n){let s=1e9,r=0,a=n.lamps;for(let o=0;o<a.length;o+=3){let l=Math.abs(a[o]-t)+Math.abs(a[o+2]-e);l<s&&(s=l,r=(n.dir[o/3]&127)/127*Math.PI*2)}return-r+Math.PI/2*1}shadow(){let t=Math.min(1500,Math.max(55,this.reach*.85)),e=this.focus,n=this.shadowAt;if(n&&n.distanceTo(e)<n.r*.22&&Math.abs(Math.log2(t/n.r))<.35&&!this.moved)return;this.moved=!1,this.shadowAt=e.clone(),this.shadowAt.r=t;let s=this.sun;s.target.position.copy(e),s.position.copy(e).addScaledVector(Nn,1800);let r=s.shadow.camera;r.left=r.bottom=-t,r.right=r.top=t,r.near=300,r.far=3600,r.updateProjectionMatrix(),s.updateMatrixWorld(),s.target.updateMatrixWorld(),s.shadow.normalBias=Math.min(1.2,t/s.shadow.mapSize.x*3.2),this.r.shadowMap.needsUpdate=!0}sync(t){let e=this.cam,n=this.focus,s=Math.hypot(e.position.x-n.x,e.position.z-n.z),r=s?Math.min(.4,this.reach*.42/s):0,a=this.grd.update(n.x+(e.position.x-n.x)*r,n.z+(e.position.z-n.z)*r,this.reach,t);if(this.terr.userData.lod(e),!this.full)return a;this.walk.visible=this.reach<1600;let o=e.position;if(this.flora.update(e,this.mobile?38:this.reach>700?0:75,this.mobile?1.8:1)&&(this.moved||=this.reach<300),!this.np||this.np.distanceTo(o)>6||t){(this.np||=new Ba).copy(o);for(let l of Object.values(this.near))l.update(o);this.signs.update(o,this.mobile?200:330)}return a}frame(t){this.follow();{let e=this.focus,n=this.grd.u.uSite.value,s=3600;n.z=0;for(let r of this.sites||[])if(r.pv&&r.R){let a=(r.q[0]-e.x)**2+(r.q[1]-e.z)**2;a<s&&(s=a,n.set(r.at[0],r.at[1],r.pv))}}this.t+=t,he.uTime.value=this.t,this.light(),this.grd.u.uNear.value.w=(this.reach<300?.45:1)*this.S.shade;{let e=this.split?1:0;if(this.grd.u.uNear.value.z=e,!!this.sn!=!!e){this.sn=e;for(let n of this.bld.children)n.castShadow=!e;this.moved=!0}}if(this.full&&t&&this.traffic.update(t,this.cam.position,Math.min(2600,700+this.reach)),this.traffic)for(let e of this.traffic.mesh)e.visible=!this.split;this.sync(),this.shadow(),this.glow&&(this.glow.material.uniforms.uH.value=this.r.domElement.height/(2*Math.tan(this.cam.fov*Math.PI/360)));{let e=this.cam.aspect<1?55:42,n=this.cam.aspect<1?66:56,s=_r.smoothstep(this.reach,5,24);this.cam.fov=this.walking?n:n+(e-n)*s}{let e=this.r.domElement,n=e.clientWidth||innerWidth,s=e.clientHeight||innerHeight,r=this.off;Math.abs(r.x)+Math.abs(r.y)>.5?this.cam.setViewOffset(n,s,r.x,r.y,n,s):this.cam.view&&this.cam.clearViewOffset()}this.cam.near=Math.max(.12,Math.min(8,this.reach*.01)),this.cam.updateProjectionMatrix(),this.draw()}draw(){let t=this.r,e=this.split&&{x:this.split.x,clay:this.split.clay&&!this.isNight};if(t.info.reset(),!e){t.render(this.scene,this.cam);return}let n=t.domElement.clientWidth||innerWidth,s=t.domElement.clientHeight||innerHeight,r=Math.round(n*e.x);t.setScissorTest(!0);for(let a of[0,1]){if(a?r>=n:r<=0)continue;t.setScissor(a?r:0,0,a?n-r:r,s),he.uClay.value=a||!e.clay?0:1;let o=this.scene.fog,l=o.color.getHex(),c=this.flora?.group,h=this.scene.environmentIntensity,f=this.hemi.intensity;!a&&e.clay&&(o.color.set("#dfe2e4"),this.scene.environmentIntensity*=.75,this.hemi.intensity*=.85),this.after.visible=!!a,this.before.visible=!a,t.render(this.scene,this.cam),o.color.setHex(l),this.scene.environmentIntensity=h,this.hemi.intensity=f}he.uClay.value=0,this.after.visible=!0,this.before.visible=!1,t.setScissorTest(!1)}};var mu=F,Rs=_r.clamp,Fy=i=>i<.5?4*i**3:1-(-2*i+2)**3/2,xc=class{constructor(t,e){this.c=t,this.el=e,this.t=new mu,this.d=2e3,this.yaw=.9,this.pitch=.5,this.vel={x:0,z:0,yaw:0,pitch:0,zoom:0},this.walk=null,this.keys=new Set,this.P=new Map,this.onclick=()=>{},this.onmove=()=>{},this.stick={x:0,y:0};let n=(r,a,o)=>e.addEventListener(r,a,o);e.style.touchAction="none",n("pointerdown",r=>{e.setPointerCapture(r.pointerId),this.P.set(r.pointerId,{x:r.clientX,y:r.clientY,b:r.button,x0:r.clientX,y0:r.clientY,t:performance.now()}),this.stop(),this.g=null}),n("pointermove",r=>{let a=this.P.get(r.pointerId);if(!a){this.onmove(r,!1);return}let o=r.clientX-a.x,l=r.clientY-a.y;if(this.grab){this.onmove(r,!0),a.x=r.clientX,a.y=r.clientY;return}this.P.size===1&&(this.walk?(this.yaw-=o*.0042,this.pitch=Rs(this.pitch+l*.0036,-1.1,1.1)):a.b===2||a.b===1||r.shiftKey||r.ctrlKey?this.turn(o,l):this.pan(a.x,a.y,r.clientX,r.clientY)),a.x=r.clientX,a.y=r.clientY,this.P.size===2&&this.pinch()});let s=r=>{let a=this.P.get(r.pointerId);if(a){if(this.P.delete(r.pointerId),this.g=null,this.grab){this.grab=!1,this.onrelease?.(r);return}r.type==="pointerup"&&Math.hypot(r.clientX-a.x0,r.clientY-a.y0)<6&&performance.now()-a.t<450&&a.b===0&&this.onclick(r)}};n("pointerup",s),n("pointercancel",s),n("contextmenu",r=>r.preventDefault()),n("wheel",r=>{if(this.hold||(r.preventDefault(),this.stop(!0),this.walk))return;let a=Math.exp(Rs(r.deltaY,-160,160)*.0016);this.zoomAt(r.clientX,r.clientY,a)},{passive:!1}),addEventListener("keydown",r=>{r.target.closest?.("input,textarea")||(this.keys.add(r.code),/Arrow|Space/.test(r.code)&&r.preventDefault())}),addEventListener("keyup",r=>this.keys.delete(r.code)),addEventListener("blur",()=>this.keys.clear())}stop(t){if(this.fly&&!this.fly.hold&&(this.fly=null),!t)for(let e in this.vel)this.vel[e]=0}ray(t,e){let n=this.el.getBoundingClientRect();return new mu((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2,.5).unproject(this.c.cam).sub(this.c.cam.position).normalize()}hit(t,e){let n=this.c.cam.position,s=this.ray(t,e),r=0,a=new mu;if(s.y>-.002)return null;for(let o=0;o<90;o++){a.copy(n).addScaledVector(s,r);let l=a.y-this.c.gy(a.x,a.z);if(l<.05)break;if(r+=Math.max(.05,l*.7/Math.max(.12,-s.y)*.6),r>24e3)return null}return a}pan(t,e,n,s){let r=this.c.cam.position,a=this.t.y,o=this.ray(t,e),l=this.ray(n,s);if(o.y>-.03||l.y>-.03){let g=this.d*.0014;this.move(-(n-t)*g,-(s-e)*g);return}let c=(a-r.y)/o.y,h=(a-r.y)/l.y,f=o.x*c-l.x*h,u=o.z*c-l.z*h,d=this.d*.25,p=Math.hypot(f,u),x=p>d?d/p:1;this.t.x+=f*x,this.t.z+=u*x,this.vel.x=f*x,this.vel.z=u*x}move(t,e){let n=Math.sin(this.yaw),s=Math.cos(this.yaw);this.t.x+=s*t+n*e,this.t.z+=-n*t+s*e}turn(t,e){this.yaw-=t*.005,this.pitch=Rs(this.pitch+e*.004,.03,1.52),this.vel.yaw=-t*.005}zoomAt(t,e,n){let s=Rs(this.d*n,6,11e3),r=s/this.d;if(r<1){let a=this.hit(t,e);a&&this.t.lerp(a,(1-r)*.85)}this.d=s,s<60&&r<1&&(this.pitch+=(.28-this.pitch)*.02)}pinch(){let[t,e]=[...this.P.values()],n=Math.hypot(t.x-e.x,t.y-e.y),s=Math.atan2(e.y-t.y,e.x-t.x),r=(t.x+e.x)/2,a=(t.y+e.y)/2;if(this.g){this.zoomAt(r,a,this.g.d/n);let o=s-this.g.an;o=Math.atan2(Math.sin(o),Math.cos(o)),this.yaw+=o;let l=a-this.g.my,c=r-this.g.mx;Math.abs(l)>Math.abs(n-this.g.d)*.5&&(this.pitch=Rs(this.pitch+l*.005,.03,1.52)),this.move(-c*this.d*.001,0)}this.g={d:n,an:s,mx:r,my:a}}view(){return{x:this.t.x,z:this.t.z,d:this.d,yaw:this.yaw,pitch:this.pitch,h:this.h||0}}set(t){this.t.set(t.x,0,t.z),this.h=t.h||0,this.d=t.d,this.yaw=t.yaw,this.pitch=t.pitch}go(t,e=2.2,n){this.walk&&this.leave();let s=this.view();t={...s,h:0,...t};let r=t.yaw-s.yaw;r=Math.atan2(Math.sin(r),Math.cos(r)),t.yaw=s.yaw+r;let a=Math.hypot(t.x-s.x,t.z-s.z),o=Math.max(s.d,t.d,a*.75);return this.fly={a:s,v:t,t:0,sec:e*(a>1500?1.35:1),up:o>Math.max(s.d,t.d)*1.05?o:0,then:n},new Promise(l=>this.fly.done=l)}enter(t,e,n=this.yaw){this.walk={x:t,z:e,y:this.c.gy(t,e)+1.62,v:0},this.yaw=n,this.pitch=.02,this.fly=null}leave(){let t=this.walk;t&&(this.walk=null,this.t.set(t.x,0,t.z),this.d=60,this.pitch=.35,this.h=0,this.onleave?.())}free(t,e){let n=this.c.C,s=this.grid||=(()=>{let r=new Map;for(let a=0;a<n.ringAt.length-1;a++){let o=n.ringAt[a],l=n.ringAt[a+1];if(l-o<6)continue;let c=1e9,h=-1e9,f=1e9,u=-1e9;for(let d=o;d<l;d+=2)c=Math.min(c,n.ring[d]),h=Math.max(h,n.ring[d]),f=Math.min(f,n.ring[d+1]),u=Math.max(u,n.ring[d+1]);for(let d=Math.floor(c/64);d<=Math.floor(h/64);d++)for(let p=Math.floor(f/64);p<=Math.floor(u/64);p++){let x=d+","+p;(r.get(x)||r.set(x,[]).get(x)).push(a)}}return r})();for(let r of s.get(Math.floor(t/64)+","+Math.floor(e/64))||[])if(Math.round(n.P[r*16+3])!==9&&this.inside(r,t,e))return!1;return!0}inside(t,e,n){let s=this.c.C,r=s.ring,a=s.ringAt[t],o=s.ringAt[t+1],l=!1;for(let c=a,h=o-2;c<o;h=c,c+=2){let f=r[c],u=r[c+1],d=r[h],p=r[h+1];u>n!=p>n&&e<(d-f)*(n-u)/(p-u)+f&&(l=!l)}return l}solid(t){let e=this.at(t.x,t.z),n=e<0?null:this.yh(e);return!!n&&t.y<n[0]+n[1]+1.6}at(t,e){for(let n of(this.free(t,e),this.grid.get(Math.floor(t/64)+","+Math.floor(e/64))||[]))if(this.inside(n,t,e))return n;return-1}pick(t,e){let n=this.c.cam.position,s=this.ray(t,e),r=this.hit(t,e),a=r?n.distanceTo(r):9e3,o=this.c.C,l=-1,c=a,h=null;this.free(0,0);let f=24,u=new Set;for(let d=0;d<Math.min(a,9e3)+f;d+=f){let p=n.x+s.x*d,x=n.z+s.z*d;for(let g of this.grid.get(Math.floor(p/64)+","+Math.floor(x/64))||[]){if(u.has(g))continue;u.add(g);let m=o.ringAt[g],_=o.ringAt[g+1],M=this.yh(g);if(!M||!this.c.has(M[2],M[3]))continue;let[b,T]=M;for(let S=m,v=_-2;S<_;v=S,S+=2){let y=o.ring[v],R=o.ring[v+1],A=o.ring[S],L=o.ring[S+1],P=A-y,C=L-R,D=s.x*C-s.z*P;if(Math.abs(D)<1e-9)continue;let N=((y-n.x)*C-(R-n.z)*P)/D,B=((y-n.x)*s.z-(R-n.z)*s.x)/D;if(N<.5||N>c||B<0||B>1)continue;let O=n.y+s.y*N;if(O>b-2&&O<b+T+1){c=N,l=g;let V=Math.hypot(P,C);h=[C/V,-P/V],h[0]*s.x+h[1]*s.z>0&&(h=[-h[0],-h[1]])}}if(s.y<0){let S=(b+T-n.y)/s.y;S>.5&&S<c&&this.inside(g,n.x+s.x*S,n.z+s.z*S)&&(c=S,l=g,h=null)}}if(l>=0&&c<d-90)break}return{i:l,p:n.clone().addScaledVector(s,c),ground:l<0,n:h}}yh(t){return this.bi||=(()=>{let e=new Map,n=this.c.C.B;for(let s=0;s<n.length;s+=5)e.set(n[s],[n[s+3],n[s+4],n[s+1],n[s+2]]);return e})(),this.bi.get(t)}update(t){let e=this.c,n=e.cam,s=this.keys,r=this.fly;if(r){r.t+=t/r.sec;let u=Fy(Math.min(1,r.t)),d=(m,_)=>m+(_-m)*u,p=r.a,x=r.v;this.t.x=d(p.x,x.x),this.t.z=d(p.z,x.z),this.yaw=d(p.yaw,x.yaw),this.pitch=d(p.pitch,x.pitch),this.h=d(p.h,x.h);let g=Math.exp(d(Math.log(p.d),Math.log(x.d)));r.up&&(g+=(r.up-g)*Math.sin(Math.PI*u)**2*.75),this.d=g,r.t>=1&&(this.fly=null,r.then?.(),r.done?.())}if(e.walking=!!this.walk,this.walk){let u=this.walk,d=s.has("ShiftLeft")?9:3.4,p=(s.has("KeyW")||s.has("ArrowUp")?1:0)-(s.has("KeyS")||s.has("ArrowDown")?1:0)-this.stick.y,x=(s.has("KeyD")?1:0)-(s.has("KeyA")?1:0)+this.stick.x;(s.has("ArrowLeft")||s.has("KeyQ"))&&(this.yaw+=t*1.5),(s.has("ArrowRight")||s.has("KeyE"))&&(this.yaw-=t*1.5);let g=Math.sin(this.yaw),m=Math.cos(this.yaw),_=Math.hypot(p,x);u.v+=((_>.05?1:0)-u.v)*Math.min(1,t*9);let M=(-g*p+m*x)/(_||1),b=(-m*p-g*x)/(_||1);if(_>.05&&(u.dx=M,u.dz=b),u.to){let C=u.to.x-u.x,D=u.to.z-u.z,N=Math.hypot(C,D);N<.4||_>.05?u.to=null:(u.dx=C/N,u.dz=D/N,u.v=Math.min(1,u.v+t*6))}let T=(u.to?Math.max(d,5):d)*u.v*t,S=u.x+(u.dx||0)*T,v=u.z+(u.dz||0)*T,y=.45,R=(C,D)=>this.free(C+Math.sign(u.dx||0)*y,D+Math.sign(u.dz||0)*y);R(S,v)?(u.x=S,u.z=v):R(S,u.z)?u.x=S:R(u.x,v)?u.z=v:u.to=null;let A=e.deck?.(u.x,u.z),L=e.gy(u.x,u.z)+.12,P=(A!=null&&Math.abs(A+1.62-u.y)<4?A:L)+1.62;u.y+=(P-u.y)*Math.min(1,t*10),u.ph=(u.ph||0)+T*2.1,n.position.set(u.x,u.y+Math.sin(u.ph*2)*.018*u.v,u.z),n.rotation.set(-this.pitch,this.yaw,0,"YXZ"),e.focus.set(u.x-g*22,e.gy(u.x,u.z),u.z-m*22),e.reach=70,n.updateMatrixWorld();return}let a=this.d*t*.9,o=(s.has("KeyD")||s.has("ArrowRight")?1:0)-(s.has("KeyA")||s.has("ArrowLeft")?1:0),l=(s.has("KeyW")||s.has("ArrowUp")?1:0)-(s.has("KeyS")||s.has("ArrowDown")?1:0);if((o||l)&&this.move(o*a,-l*a),s.has("KeyQ")&&(this.yaw-=t),s.has("KeyE")&&(this.yaw+=t),!this.P.size){let u=this.vel,d=Math.exp(-t*5);this.t.x+=u.x*t*50,this.t.z+=u.z*t*50,this.yaw+=u.yaw*t*50;for(let p in u)u[p]=Math.abs(u[p])<1e-4?0:u[p]*d}if(e.L){let{x0:u,z0:d,st:p,nx:x,nz:g}=e.L;this.t.x=Rs(this.t.x,u+400,u+(x-1)*p-400),this.t.z=Rs(this.t.z,d+400,d+(g-1)*p-400)}e.aim=r?.v,this.t.y+=(e.gy(this.t.x,this.t.z)+(this.h||0)-this.t.y)*(r||this.snap?1:Math.min(1,t*12)),this.snap=!1;let c=Math.cos(this.pitch),h=Math.sin(this.pitch);if(n.position.set(this.t.x+Math.sin(this.yaw)*c*this.d,this.t.y+h*this.d,this.t.z+Math.cos(this.yaw)*c*this.d),e.C&&this.solid(n.position)){let u=n.position.clone(),d=u.clone(),p=Math.max(.8,this.d*.012)/this.d;for(let x=1-p;x>.05;x-=p)if(!this.solid(d.lerpVectors(this.t,u,x))){n.position.lerpVectors(this.t,u,Math.max(.05,x-1/this.d));break}}let f=e.gy(n.position.x,n.position.z)+1.2;n.position.y<f&&(n.position.y=f),n.lookAt(this.t),n.updateMatrixWorld(),e.focus.copy(this.t),e.reach=this.d}};var Oy=new va,By=i=>new URL("t/"+i,document.baseURI).href,gu=i=>{let t=Oy.load(By(i));return t.colorSpace=Ne,t.anisotropy=8,t},vp="#ffdc00",ka=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Je(n);return s.colorSpace=Ne,s.anisotropy=8,s},Fn=(i,t=800)=>`${t} ${i}px Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif`,_p=i=>(i.onBeforeCompile=t=>{Object.assign(t.uniforms,he),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance=diffuseColor.rgb*mix(vec3(.21),vec3(1.,.80,.54)*.42,uNight);")},i.customProgramCacheKey=()=>"lit",i),Tr=(i,t={})=>_p(new Re({map:i,roughness:.78,transparent:!0,alphaTest:.02,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,depthWrite:!1,...t})),xu={foot:"\uB178\uB780\uBC1C\uC790\uAD6D",bollard:"\uB178\uB780\uBCFC\uB77C\uB4DC",floor:"\uBC14\uB2E5\uADF8\uB798\uD53D",banner:"\uBC30\uB108",wall:"\uBCBD\uBA74 \uADF8\uB798\uD53D"},vc=class{constructor(t){this.c=t,this.foot=Tr(gu("foot.webp")),this.band=Tr(gu("band.webp")),this.shoe=Tr(gu("shoe.webp")),this.lr=Tr(ka(1024,256,(e,n,s)=>{e.fillStyle=vp,e.fillRect(0,0,n,s),e.strokeStyle=e.fillStyle="#1b1a14",e.lineCap=e.lineJoin="round",e.lineWidth=8;let r=(a,o,l)=>{e.save(),e.translate(a,128),e.rotate(o),e.beginPath(),e.roundRect(-72,-72,144,144,14),e.stroke(),e.lineWidth=6;for(let c of[-1,1])e.beginPath(),e.arc(c*24,-18,10,0,7),e.stroke(),e.beginPath(),e.moveTo(c*38,10),e.lineTo(c*54,10),e.stroke();e.beginPath(),l(),e.restore()};r(118,-.14,()=>{e.arc(0,8,24,.35,2.8),e.stroke()}),r(906,0,()=>{e.ellipse(0,32,11,17,0,0,7),e.fill()}),e.textAlign="center",e.textBaseline="middle",e.font=Fn(122,800),e.fillText("\uC67C\uCABD! \uC624\uB978\uCABD!",512,134,590)})),this.plain=Tr(null,{color:vp,transparent:!1,alphaTest:0})}sheet(t,e,n,s,r,a,o=.008,l){let c=Math.max(1,Math.ceil((n-e)/.3)),h=Math.max(1,Math.ceil((r-s)/.8)),f=[],u=[],d=[],p=[];for(let m=0;m<=c;m++)for(let _=0;_<=h;_++){let M=e+(n-e)*m/c,b=s+(r-s)*_/h,T=t(M,b);f.push(T[0],T[1]+o,T[2]),d.push(0,1,0),u.push(1-_/h,1-m/c)}for(let m=0;m<c;m++)for(let _=0;_<h;_++){let M=m*(h+1)+_,b=M+1,T=M+h+1,S=T+1;p.push(M,T,b,b,T,S,M,b,T,b,S,T)}let x=new ce;x.setAttribute("position",new Wt(f,3)),x.setAttribute("normal",new Wt(d,3)),x.setAttribute("uv",new Wt(u,2)),x.setIndex(p);let g=new $t(x,a);return g.receiveShadow=!0,g.renderOrder=3,g}kit([t,e,n,s]){let r=new be,a=Math.cos(n),o=Math.sin(n),l=(_,M)=>{let b=t+a*_-o*M,T=e+o*_+a*M;return[b,this.c.gy(b,T)+(_<0?.02:_<1.2?.02+.11*_/1.2:.13),T]},c=Math.min(2.4,s-.36),h=Math.min(1.2,c),f=.94,u=1.24,d=-.34-c/2,p=(c-h)/2;r.add(this.sheet(l,f,u,.34,.34+c,this.plain)),p>.05&&(r.add(this.sheet(l,f,u,d-c/2,d-h/2,this.plain)),r.add(this.sheet(l,f,u,d+h/2,d+c/2,this.plain))),r.add(this.sheet(l,f,u,d-h/2,d+h/2,this.lr,.009));let x=c>1.7?4:3,g=c/x,m=.165;for(let[_,M]of[[0,x],[1,x-1]])for(let b=0;b<M;b++){let T=d+(b-(M-1)/2)*g,S=1.46+_*.5;r.add(this.sheet(l,S,S+m*2,T-m,T+m,this.shoe,.01))}return r}sleeveTex(t){return(this.sl||={})[t]||=ka(512,1024,(e,n,s)=>{e.fillStyle="#ffe01f",e.fillRect(0,0,n,s);let r=128;e.textAlign="center",e.textBaseline="middle",e.fillStyle="#14181a",e.fillStyle="#fff",e.beginPath(),e.arc(r,112,46,0,7),e.fill(),e.fillStyle="#14181a",t?(e.fillRect(r-30,112,44,11),e.fillRect(r+18,112,8,11),e.lineWidth=5,e.strokeStyle="#14181a",e.beginPath(),e.moveTo(r+22,104),e.quadraticCurveTo(r+24,94,r+10,93),e.quadraticCurveTo(r+2,90,r+6,82),e.stroke()):(e.font=Fn(66,900),e.fillText("P",r,115)),e.lineWidth=11,e.strokeStyle="#d3221c",e.beginPath(),e.arc(r,112,46,0,7),e.stroke(),e.beginPath(),e.moveTo(r-32,80),e.lineTo(r+32,144),e.stroke(),e.font=Fn(80,900),[..."\uC5B4\uB9B0\uC774\uBCF4\uD638\uAD6C\uC5ED"].forEach((a,o)=>e.fillText(a,r,214+o*76)),e.fillText("\uB0B4",r,766),e.fillStyle="#d3221c",t?["\uAE08","\uC5F0"].forEach((a,o)=>e.fillText(a,r,862+o*76)):(e.font=Fn(52,900),e.fillText("\uC8FC\xB7\uC815\uCC28",r,856),e.fillText("\uAE08\uC9C0",r,914))})}bollard(t,e,n,s,r=""){let a=new be;this.bg||=new Ve(.064,.066,.74,24,1,!0);let o=(this.bm||={})[r]||=_p(new Re({map:this.sleeveTex(r),roughness:.5,side:xe}));this.cg||=cn([Ee(new Ve(.051,.058,.05,24).translate(0,.875,0),"#22282b"),Ee(new ri(.052,20,8,0,6.3,0,1.57).scale(1,.6,1).translate(0,.945,0),"#22282b"),Ee(new Ve(.068,.088,.1,24).translate(0,.06,0),"#22282b")]),this.cm||=Ts({roughness:.6});let l=new $t(this.bg,o),c=new $t(this.cg,this.cm);return l.position.y=.48,l.castShadow=c.castShadow=!0,a.add(l,c),a.position.set(t,e,n),a.rotation.y=s,a}art(t,e){return this["a"+t]&&!e?this["a"+t]:e||(this["a"+t]={floor:()=>ka(1024,1024,n=>{n.translate(512,512),n.fillStyle="#ffffff",n.beginPath(),n.arc(0,0,505,0,7),n.fill(),n.fillStyle="#0b6c7d",n.beginPath(),n.arc(0,0,478,0,7),n.fill(),n.fillStyle="#ffd200",n.beginPath(),n.arc(0,0,360,0,7),n.fill(),n.fillStyle="#16303d",n.textAlign="center",n.textBaseline="middle",n.font=Fn(150,900),n.fillText("\uC5B4\uB9B0\uC774",0,-95),n.fillText("\uBCF4\uD638\uAD6C\uC5ED",0,70),n.font=Fn(64,800),n.fillText("\uCC9C\uCC9C\uD788 \uC0B4\uD3B4\uC694",0,205),n.fillStyle="#fff",n.font=Fn(58,800);let s="\uD568\uAED8 \uC9C0\uD0A4\uB294 \uC548\uC804\uD55C \uAE38 \xB7 \uD568\uAED8 \uC9C0\uD0A4\uB294 \uC548\uC804\uD55C \uAE38 \xB7 ";for(let r=0;r<s.length;r++)n.save(),n.rotate(r/s.length*6.2832),n.fillText(s[r],0,-420),n.restore()}),banner:()=>ka(600,1800,(n,s,r)=>{let a=n.createLinearGradient(0,0,s,r);a.addColorStop(0,"#0b6c7d"),a.addColorStop(1,"#069cbb"),n.fillStyle=a,n.fillRect(0,0,s,r),n.fillStyle="#cada1f",n.fillRect(0,r-330,s,330),n.fillStyle="#fff",n.font=Fn(118,900),["\uC548\uC804\uD55C","\uC6B0\uB9AC \uB3D9\uB124","\uD568\uAED8","\uB9CC\uB4E4\uC5B4\uC694"].forEach((o,l)=>n.fillText(o,56,250+l*150)),n.font=Fn(44,600),n.fillText("\uC5B4\uB9B0\uC774\uBCF4\uD638\uAD6C\uC5ED \uC2DC\uC18D 30km",60,1e3),n.fillText("\uD6A1\uB2E8\uBCF4\uB3C4 \uC55E \uC77C\uB2E8 \uBA48\uCDA4",60,1066),n.fillStyle="#16303d",n.font=Fn(54,800),n.fillText("\uD37C\uBE14\uB9AD\uC544\uC774\uB514",56,r-150)}),wall:()=>ka(2048,1024,(n,s,r)=>{let a=n.createLinearGradient(0,0,s,r*.6);a.addColorStop(0,"#cada1f"),a.addColorStop(.42,"#7cc63f"),a.addColorStop(1,"#069cbb"),n.fillStyle=a,n.fillRect(0,0,s,r),n.fillStyle="#ffffff",n.font=Fn(210,900),n.fillText("\uAC77\uACE0 \uC2F6\uC740 \uAE38",130,470),n.font=Fn(92,700),n.fillText("\uC6B0\uB9AC \uB3D9\uB124 \uC548\uC2EC \uC0B0\uCC45\uB85C",138,640)})}[t]())}make(t){let e=new be,n=Math.cos(t.yaw),s=Math.sin(t.yaw),r=(c,h)=>this.c.gy(c,h)+.13,a=(c,h)=>{let f=t.x+n*h-s*c,u=t.z-s*h-n*c;return[f,r(f,u),u]},o=c=>{let h=null,f=c;for(let u of this.c.ramps||[]){let d=Math.hypot(u[0]-t.x,u[1]-t.z);u[6]&&d<f&&(f=d,h=u)}return h},l=t.k==="foot"?o(2.6):t.k==="bollard"?o(3.2):null;if(l&&t.k==="foot")e.add(this.kit(l));else if(l){let[c,h,f,u]=l,d=Math.cos(f),p=Math.sin(f);for(let x=-u+.45;x<=u-.4;x+=1.45)e.add(this.bollard(c+d*.16-p*x,this.c.gy(c,h)+.025,h+p*.16+d*x,Math.PI-f))}else if(t.k==="foot"){let c=this.kit2(a);e.add(...c)}else if(t.k==="bollard")for(let h=0;h<3;h++){let f=a(0,(h-1)*1.5);e.add(this.bollard(f[0],f[1],f[2],t.yaw-Math.PI/2))}else if(t.k==="floor"){let c=1.5*t.s,h=t.ar||1;e.add(this.sheet((f,u)=>a(-f,-u),-c,c,-c*h,c*h,Tr(this.art("floor",t.img)),.012))}else if(t.k==="banner"){let c=1.8*t.s,h=c/3*(t.img?(t.ar||.33)*3:1),f=a(0,0),u=new $t(new an(h,c),new Re({map:this.art("banner",t.img),side:xe,roughness:.7}));u.position.set(0,c/2+.12,0),u.rotation.x=-.06;let d=new $t(cn([Ee(new Pn(h*1.02,.05,.3).translate(0,.03,0),"#9aa0a2"),Ee(new Ve(.014,.014,c,8).translate(0,c/2+.05,-.1),"#9aa0a2")]),Ts({metalness:.5,roughness:.4})),p=new be;p.add(u,d),p.position.set(...f),p.rotation.y=t.yaw,p.traverse(x=>{x.castShadow=!0}),e.add(p)}else if(t.k==="wall"){let c=3*t.s,h=c*(t.ar||2),f=new $t(new an(h,c),new Re({map:this.art("wall",t.img),roughness:.7,side:xe,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));f.position.set(t.x+Math.sin(t.yaw)*.22,t.y,t.z+Math.cos(t.yaw)*.22),f.rotation.y=t.yaw,f.receiveShadow=!0,e.add(f)}return e.userData.o=t,e}kit2(t){let e=[],n=(s,r)=>t(-s,-r);e.push(this.sheet(n,0,.3,-1.2,-.6,this.plain),this.sheet(n,0,.3,.6,1.2,this.plain),this.sheet(n,0,.3,-.6,.6,this.band,.009));for(let[s,r]of[[0,4],[1,3]])for(let a=0;a<r;a++){let o=(a-(r-1)/2)*.6,l=.49+s*.52;e.push(this.sheet(n,l,l+.34,o-.17,o+.17,this.shoe,.01))}return e}};var vu="https://www.public-id.co.kr",_u=location.pathname.startsWith("/safety-map-3d/");async function yu(i){let t=await fetch((_u?"":vu)+"/api/facilities?view=3d"+(i?"&token="+encodeURIComponent(i):""));if(!t.ok)throw new Error("\uC2DC\uC124\uB300\uC7A5 "+t.status);return t.json()}var _c=i=>String(i||"").replace(/세종특별자치시|세종시|\s/g,""),zy=/^(근방)?횡단보도$/;function yp(i,t){let e=new Map,n=new Set,s=[r=>[r.type,r.name,r.address].map(_c).join("|"),r=>[r.type,r.address].map(_c).join("|"),r=>zy.test(_c(r.name))?null:[r.type,r.name].map(_c).join("|")];for(let r of s)for(let a of i){if(e.has(a))continue;let o=r(a),l=o&&t.find(c=>!n.has(c)&&r(c)===o);l&&(e.set(a,l),n.add(l))}return e}var Mp=.003352810681182319,ke=Mp*(2-Mp),Cs=ke/(1-ke),yc=.9996,bp=38*Math.PI/180,Sp=127.5*Math.PI/180,[wp,Ep]=Ze,Mu=i=>6378137*((1-ke/4-3*ke**2/64-5*ke**3/256)*i-(3*ke/8+3*ke**2/32+45*ke**3/1024)*Math.sin(2*i)+(15*ke**2/256+45*ke**3/1024)*Math.sin(4*i)-35*ke**3/3072*Math.sin(6*i));function bu(i,t){let e=i*Math.PI/180,n=Math.sin(e),s=Math.cos(e),r=Math.tan(e)**2,a=6378137/Math.sqrt(1-ke*n*n),o=Cs*s*s,l=(t*Math.PI/180-Sp)*s;return[1e6+yc*a*(l+(1-r+o)*l**3/6+(5-18*r+r*r+72*o-58*Cs)*l**5/120)-wp,-(2e6+yc*(Mu(e)-Mu(bp)+a*Math.tan(e)*(l*l/2+(5-r+9*o+4*o*o)*l**4/24+(61-58*r+r*r+600*o-330*Cs)*l**6/720))-Ep)]}function Mc(i,t){let e=Mu(bp)+(Ep-t-2e6)/yc,n=e/(6378137*(1-ke/4-3*ke**2/64-5*ke**3/256)),s=(1-Math.sqrt(1-ke))/(1+Math.sqrt(1-ke)),r=n+(1.5*s-27*s**3/32)*Math.sin(2*n)+(21*s*s/16-55*s**4/32)*Math.sin(4*n)+151*s**3/96*Math.sin(6*n)+1097*s**4/512*Math.sin(8*n),a=Math.sin(r),o=Math.cos(r),l=Cs*o*o,c=Math.tan(r)**2,h=6378137/Math.sqrt(1-ke*a*a),f=6378137*(1-ke)/(1-ke*a*a)**1.5,u=(i+wp-1e6)/(h*yc),d=r-h*Math.tan(r)/f*(u*u/2-(5+3*c+10*l-4*l*l-9*Cs)*u**4/24+(61+90*c+298*l+45*c*c-252*Cs-3*l*l)*u**6/720),p=Sp+(u-(1+2*c+l)*u**3/6+(5-2*l+28*c-3*l*l+8*Cs+24*c*c)*u**5/120)/o;return[d*180/Math.PI,p*180/Math.PI]}var _t=i=>document.querySelector(i),Jn=i=>{let t=document.createElement("div");return t.innerHTML=i.trim(),t.firstElementChild},Qe=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Xa=F,Cc=new URLSearchParams(location.search),Va=Cc.has("test"),An=matchMedia("(max-width:820px)").matches,Lr=matchMedia("(prefers-reduced-motion:reduce)").matches,Ii=_t("#c"),Is=new URLSearchParams(location.hash.slice(1)),Ip=Kd[Is.get("se")]?Is.get("se"):"summer",es=Cc.has("embed")&&parent!==window,Ec=Cc.get("token")||"",ky=es||Cc.get("w")==="4"?8:0,Qi=i=>{es&&parent.postMessage({map3d:1,...i},location.origin)};es&&document.body.classList.add("embed");var ht=window.C=new gc(Ii,{mobile:An,win:ky,season:Ip}),dt=window.K=new xc(ht,Ii),Ls=An?{x:-40,z:-60,d:800,yaw:-2.5,pitch:.33}:{x:-30,z:-130,d:840,yaw:-2.5,pitch:.3},Pp={...Ls,d:Ls.d*1.12,yaw:Ls.yaw-.07},Hy=_t("#load i"),Gy=performance.now(),bc=i=>{Va&&console.log(i,Math.round(performance.now()-Gy))},Nr=[],Lp=[],Eu={},un=[],di=[],Ji={},Su=null,Zi="",Tc=0,On=-1,Ki,xn=null,pi=null,Ue=null,Us=[],Ic=!1;function Np(){let i=dt.view(),t=new URLSearchParams,e=dt.walk;t.set("v",[e?e.x:i.x,e?e.z:i.z,i.d,i.yaw,i.pitch].map(s=>+s.toFixed(2)).join(",")),e&&t.set("walk",1),ht.sea!=="summer"&&t.set("se",ht.sea),ht.isNight&&t.set("n",1),xn?.site&&t.set("s",xn.site.id);let n=Us.filter(s=>!s.o.img).map(({o:s})=>[s.k,s.x,s.z,s.yaw,s.s,s.y??""].map(r=>typeof r=="number"?+r.toFixed(2):r).join(","));return n.length&&t.set("o",n.join("|")),location.origin+(es?parent.location.pathname:location.pathname)+"#"+t.toString().replaceAll("%2C",",").replaceAll("%7C","|")}var Tp,ts=(i,t=2600)=>{let e=_t("#say");e.hidden=!0,e.offsetWidth,e.textContent=i,e.hidden=!1,clearTimeout(Tp),Tp=setTimeout(()=>e.hidden=!0,t)};async function Dp(){let i=Np();history.replaceState(null,"",i);try{await navigator.clipboard.writeText(i),ts(Us.some(t=>t.o.img)?"\uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694. \uC9C1\uC811 \uB123\uC740 \uADF8\uB9BC\uC740 \uBE60\uC9D1\uB2C8\uB2E4":"\uC774 \uC790\uB9AC \uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD588\uC5B4\uC694")}catch{ts("\uC8FC\uC18C\uCC3D\uC758 \uC8FC\uC18C\uB97C \uBCF5\uC0AC\uD574 \uC8FC\uC138\uC694")}}var Ns=i=>i.st==="demolished",Ds=i=>i.st==="planned",Vy=i=>(!Su||i.row&&Su.has(i.row.id))&&(!Zi||(i.st||"case")===Zi),Pc=i=>Ji[i.st]?.label||"\uC2DC\uACF5 \uC0AC\uB840",Ap=i=>{let t=i.row;return t?Ns(i)?t.demolishedDate&&t.demolishedDate+" \uCCA0\uAC70":Ds(i)?t.plannedDate&&t.plannedDate+" \uC124\uCE58 \uC608\uC815":t.endDate?t.endDate+"\uAE4C\uC9C0 \uAD00\uB9AC":t.installDate&&t.installDate+" \uC124\uCE58":""},Wy=i=>{let t=Ji[i.st];return`<em class="pill" style="${t?`background:${t.bg};color:${t.text}`:""}">${Qe(Pc(i))}</em>`};function Xy(i){let t=Bn(i.address),e=t?Nr.findIndex(s=>s&&(s.jibun&&Bn(s.jibun)===t||s.road&&Bn(s.road)===t)):-1,n=e>=0&&dt.yh(e);return n?[n[2],n[3]]:null}function Ac(i,t={}){let e=un;if(i){Ji=i.meta;let n=yp(i.facilities,di),s=[];Tc=0;for(let r of i.facilities){let a=n.get(r);if(!a){let o=t[r.address],l=o?bu(o.lat,o.lng):Xy(r);if(!l||!Tu(...l)){Tc++;continue}a=e.find(c=>!c.z&&c.key===r.type+r.address+r.name)||{id:"n"+i.facilities.indexOf(r),key:r.type+r.address+r.name,type:r.type,name:r.name,address:r.address},a.q=[l[0],l[1]]}Object.assign(a,{row:r,st:r.status,quantity:parseInt(r.quantity)||a.quantity}),s.push(a)}Ec||s.push(...di.filter(r=>r.id[0]==="b")),un=s}else!Ec&&!un.length&&(un=[...di]);for(let n of e)un.includes(n)||(n.pin?.remove(),n.pin=null,xn?.site===n&&Rn());for(let n of un){if(!n.pin){let[s,r]=n.q;n.v=new Xa(s,ht.gy(s,r)+3.2,r),n.pin=Jn(`<button class="pin ${n.type==="\uB178\uB780\uBCFC\uB77C\uB4DC"?"b":""}"><i></i><span>${Qe(ji(n))}</span></button>`),n.pin.onclick=()=>Or(n),_t("#pins").append(n.pin)}n.pin.style.setProperty("--c",Ji[n.st]?.pin||"#fff"),n.pin.setAttribute("aria-label",`${ji(n)} ${n.type} ${Pc(n)}`)}ui=null,Lc(xn?.site),xn?.site&&!_t("#card").hidden?Dr(kp(xn.site)):_t("#b-list").getAttribute("aria-pressed")==="true"&&Dr(Ru())}var Tu=(i,t)=>{let{x0:e,z0:n,st:s,nx:r,nz:a}=ht.L;return i>e+250&&t>n+250&&i<e+(r-1)*s-250&&t<n+(a-1)*s-250},Au=0,Rc={};async function Up(){Au=Date.now();let i=await yu(Ec).catch(t=>(console.warn(String(t)),null));Ac(i,Rc)}document.addEventListener("visibilitychange",()=>{Ic&&!document.hidden&&Date.now()-Au>6e4&&Up()});var Fp=i=>`<div class="offer"><b>${i}</b><p>\uC81C\uC791\xB7\uC124\uCE58\xB7\uC2DC\uACF5\uC744 \uB9E1\uAE30\uC2DC\uBA74 \uADF8 \uC790\uB9AC\uB97C \uC774\uB7F0 \uC9C0\uB3C4\uC5D0 \uB2F4\uC544 \uB4DC\uB9BD\uB2C8\uB2E4. \uC548\uC804\uC2DC\uC124\uAD00\uB9AC \uAD6C\uB3C5\uC740 \uB2F4\uB2F9 \uAD6C\uC5ED\uC744, \uC2DC\uACF5\uB9CC \uB9E1\uAE30\uC2DC\uBA74 \uC2DC\uACF5\uD55C \uAC74\uBB3C \uB458\uB808\uB97C \uB2F4\uC2B5\uB2C8\uB2E4.</p><p>\uC548\uC804\uC2DC\uC124\uAD00\uB9AC \uAD6C\uB3C5 <strong>\uC5F0 4,000,000\uC6D0\uBD80\uD130</strong> <small>\uBD80\uAC00\uC138 \uD3EC\uD568 \xB7 \uAD6C\uC5ED \uADDC\uBAA8\uC5D0 \uB530\uB77C \uC0B0\uCD9C \xB7 \uC124\uCE58\uBE44 \uBCC4\uB3C4</small></p><a href="${vu}/subscribe#safety" target="${es?"_top":"_blank"}" rel="noopener">\uAD6C\uB3C5 \uC548\uB0B4 \uBCF4\uAE30</a></div>`,ji=i=>{let t=i.address.replace("\uC138\uC885\uD2B9\uBCC4\uC790\uCE58\uC2DC ","");return i.name.replace(/\s*근방 횡단보도$/,"").replace(/^근방/,t.split(" ")[0]).trim()||t},qy=i=>ht.ramps?.filter(t=>i.z.includes(t[4]))||[];function Yy(i){let t=i.vp||i.p,e=t?[...i.R].sort((p,x)=>Math.hypot(p[0]-t[0],p[1]-t[1])-Math.hypot(x[0]-t[0],x[1]-t[1]))[0]:i.R[0],[n,s,r,a]=e,o=Math.cos(r),l=Math.sin(r),c=i.q[3],h=[],f=[];i.at=[n,s];let u=(p,x)=>[n+o*p-l*x,s+l*p+o*x],d=(p,x,g,m,_)=>{h.push(...x,...g,...m,...x,...m,..._),f.push(p,p,p,p,p,p)};for(let p of["L","R"]){let x=p==="L"?1:-1,g=a+.3,m=_=>(g+_)*x;if(i.bk?.includes(p)){d(3,u(-.15,m(0)),u(-c,m(0)),u(-c,m(1.9)),u(-.15,m(1.9)));for(let _=.3;_<c-.5;_+=1.3)for(let M of[0,1.8])d(1,u(-_,m(M)),u(-_-.65,m(M)),u(-_-.65,m(M+.1)),u(-_,m(M+.1)));g+=2.1}if(i.ht?.includes(p))for(let _=.2;_<c-1.6;_+=1.05)d(0,u(-_,m(0)),u(-_-.5,m(0)),u(-_-1.5,m(1.7)),u(-_-1,m(1.7)));if(i.fc?.includes(p))for(let _=0;_<3;_++){let[M,b]=u(.3,(a+2+_*2)*x);ht.near.fence.add(M,ht.gy(M,b)+.14,b,Math.atan2(-o,-l))}}h.length&&ht.grd.paint({p:new Float32Array(h),c:new Uint8Array(f)},6)}function Op(i){if(i.g||!ht.ramps||!i.z)return;i.g=new be;let t=qy(i);if(t.some(e=>e[6])&&(t=t.filter(e=>e[6]||i.vp&&Math.hypot(e[0]-i.vp[0],e[1]-i.vp[1])<7&&!t.some(n=>n!==e&&n[6]&&Math.hypot(n[0]-i.vp[0],n[1]-i.vp[1])<Math.hypot(e[0]-i.vp[0],e[1]-i.vp[1])))),!t.length){let[e,n,s,r]=i.q,a=[-Math.sin(s),Math.cos(s)];for(let o of[1,-1])t.push([e+a[0]*o*r/2,n+a[1]*o*r/2,Math.atan2(a[1]*o,a[0]*o),i.q[4]/2,i.z,o])}i.R=t,Yy(i);for(let e of t)if(i.type==="\uB178\uB780\uBCFC\uB77C\uB4DC"){let[n,s,r,a]=e,o=Math.cos(r),l=Math.sin(r);for(let c=-a+.45;c<=a-.4;c+=1.45){let h=n+o*.16-l*c,f=s+l*.16+o*c;i.g.add(Ki.bollard(h,ht.gy(n,s)+.025,f,Math.PI-r,i.id==="b6"?"no":""))}}else i.g.add(Ki.kit(e));ht.after.add(i.g)}function $y(i){if(Op(i),i.type==="\uB178\uB780\uBCFC\uB77C\uB4DC"&&!i.vi){let[s,r,a]=i.R.find(c=>c[0]===i.at[0])||i.R[0],o=Math.cos(a),l=Math.sin(a);return{x:s+o*.2,z:r+l*.2,d:An?6.4:3.9,yaw:Math.atan2(-o,-l)+(An?.1:.22),pitch:.13,h:.62}}let t=null,e=An?4.6:3.5,n=An?.3:.24;for(let s of i.vp?i.R.filter(r=>r[0]===i.at[0]):i.R){let[r,a,o]=s,l=Math.cos(o),c=Math.sin(o);for(let h of[0,.16,-.16,.32,-.32]){let f=Math.atan2(l,c)+(i.vo||0)+h,u=r+l*.95,d=a+c*.95,p=u+Math.sin(f)*Math.cos(n)*e,x=d+Math.cos(f)*Math.cos(n)*e,g=-Math.abs(h)*2.2-(i.p?Math.min(40,Math.hypot(r+l*3-i.p[0],a+c*3-i.p[1]))*.5:0);for(let m of[.5,1,1.25])dt.free(u+(p-u)*m,d+(x-d)*m)||(g-=9);for(let m of ht.treesNear?.(p,x,9)||[]){let _=((m[0]-p)*(r-p)+(m[1]-x)*(a-x))/(e*e);if(_>-.4&&_<1.3){let M=Math.hypot(p+(r-p)*_-m[0],x+(a-x)*_-m[1]);M<1.5&&(g-=(1.5-M)*2)}}(!t||g>t.sc)&&(t={sc:g,v:{x:u,z:d,d:e,yaw:f,pitch:n,h:.62}})}}return t.v}async function Or(i,t=!0){if(Rn(),xn={site:i},i.pin?.classList.add("sel"),Dr(kp(i)),Qi({t:"select",id:i.row?.id??null}),await ht.ready2,!i.z){i.pin?.classList.remove("sel");let n={x:i.q[0],z:i.q[1],d:130,pitch:.55};t?dt.go(n,Lr?.01:2.4):(dt.set({...dt.view(),...n}),dt.snap=!0);return}let e=$y(i);Lc(i),t?await dt.go(e,Lr?.01:2.6):(dt.set(e),dt.snap=!0),xn?.site===i&&(Bp(i),qa(!0,An?.5:.42),(Ns(i)||Ds(i))&&(ht.split.clay=!1))}function Bp(i,t){let[e,n]=Ns(i)?t?["\uC124\uCE58 \uC804","\uC124\uCE58\uD588\uC744 \uB54C"]:["\uC9C0\uAE08 (\uCCA0\uAC70 \uB4A4)","\uC124\uCE58\uD588\uC744 \uB54C"]:Ds(i)?["\uC9C0\uAE08","\uC124\uCE58\uD558\uBA74"]:["\uC804","\uD6C4"];_t(".tag.before").textContent=e,_t(".tag.after").textContent=n}var Lc=i=>{for(let t of di)t.g&&(t.g.visible=t===i||un.includes(t)&&!Ns(t)&&!Ds(t)&&(!i?.R||t.type===i.type||!t.R.some(e=>i.R.some(n=>Math.hypot(n[0]-e[0],n[1]-e[1])<1))));ht.moved=!0},Sc=!0;function qa(i,t=.4){ht.split=i?{x:t,clay:Sc}:null,_t("#split").hidden=!i,document.documentElement.style.setProperty("--x",t*100+"%"),document.body.classList.toggle("cmp",i),i||zp(null)}function zp(i){let t=_t("#shots");t.hidden=!i,document.body.classList.toggle("solo",!!i&&!i.before),i&&An&&(t.style.bottom=Math.max(0,_t("#card").offsetHeight-20)+"px"),i&&t.querySelectorAll("img").forEach((e,n)=>{let s="p/"+(n||!i.before?i.after[0]:i.before);e.src.endsWith(s)||(e.src=s)})}{let i=_t(".knob"),t=!1,e=n=>{if(!t)return;let s=Math.min(.97,Math.max(.03,n.clientX/innerWidth));ht.split.x=s,document.documentElement.style.setProperty("--x",s*100+"%")};i.onpointerdown=n=>{t=!0,i.setPointerCapture(n.pointerId)},i.onpointermove=e,i.onpointerup=i.onpointercancel=()=>t=!1,i.onkeydown=n=>{let s={ArrowLeft:-.03,ArrowRight:.03}[n.key];s&&ht.split&&(t=!0,e({clientX:(ht.split.x+s)*innerWidth}),t=!1,n.preventDefault())}}function kp(i){let t=Jn(`<div><button class="x" aria-label="\uB2EB\uAE30"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><h2>${Qe(ji(i))}</h2><p class="at">${Qe(i.address.replace("\uC138\uC885\uD2B9\uBCC4\uC790\uCE58\uC2DC","\uC138\uC885\uC2DC"))}${/\d/.test(i.address)?" \uC55E":""} \uD6A1\uB2E8\uBCF4\uB3C4</p><p class="stt">${Wy(i)}${Ap(i)?`<span class="when">${Qe(Ap(i))}</span>`:""}</p>
  ${i.photo?'<div class="seg" role="group" aria-label="\uBCF4\uB294 \uBC29\uBC95"><button data-m="3d" aria-pressed="true">3D\uB85C \uBCF4\uAE30</button><button data-m="ph" aria-pressed="false">\uC2E4\uC81C \uC0AC\uC9C4\uC73C\uB85C \uBCF4\uAE30</button></div>':""}
  <dl><dt>\uC81C\uD488</dt><dd>${Qe(i.type)}${i.quantity>1?` ${i.quantity}${i.type==="\uB178\uB780\uBCFC\uB77C\uB4DC"?"\uAC1C":"\uACF3"}`:""}</dd><dt>\uD558\uB294 \uC77C</dt><dd>${i.type==="\uB178\uB780\uBCFC\uB77C\uB4DC"?"\uC11C \uC788\uB358 \uBCFC\uB77C\uB4DC\uC5D0 \uB178\uB780 \uC637\uC744 \uC785\uD600 \uBA40\uB9AC\uC11C\uB3C4 \uB208\uC5D0 \uB744\uAC8C \uD569\uB2C8\uB2E4":"\uC544\uC774\uAC00 \uCC28\uB3C4\uC5D0\uC11C \uD55C \uAC78\uC74C \uBB3C\uB7EC\uB098 \uAE30\uB2E4\uB9B4 \uC790\uB9AC\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4"}</dd></dl>
  ${i.z?Ns(i)?'<p class="note">\uCCA0\uAC70\uB97C \uB9C8\uCE5C \uC790\uB9AC\uC785\uB2C8\uB2E4. \uB9C9\uB300 \uC67C\uCABD\uC774 \uC9C0\uAE08, \uC624\uB978\uCABD\uC774 \uC124\uCE58\uD588\uC744 \uB54C\uC785\uB2C8\uB2E4.</p>':Ds(i)?'<p class="note">\uC544\uC9C1 \uC124\uCE58 \uC804\uC785\uB2C8\uB2E4. \uB9C9\uB300 \uC624\uB978\uCABD\uC740 \uC124\uCE58\uD558\uBA74 \uBCF4\uC77C \uBAA8\uC2B5\uC785\uB2C8\uB2E4.</p>':"":'<p class="note">\uC0C8\uB85C \uB4F1\uB85D\uB41C \uC790\uB9AC\uC785\uB2C8\uB2E4. 3D \uBC30\uCE58\uB294 \uC544\uC9C1 \uB9DE\uCD94\uC9C0 \uC54A\uC544 \uC704\uCE58\uB9CC \uBCF4\uC5EC \uB4DC\uB9BD\uB2C8\uB2E4.</p>'}<label class="ck" ${!i.z||Ns(i)||Ds(i)?"hidden":""}><input type="checkbox" ${Sc?"checked":""}>\uC804 \uBAA8\uC2B5\uC744 \uC810\uD1A0 \uBAA8\uD615\uC73C\uB85C</label>
  <div class="acts">${i.z?'<button class="btn main" data-a="walk">\uAC78\uC5B4\uC11C \uBCF4\uAE30</button>':""}<button class="btn" data-a="copy">\uC8FC\uC18C \uBCF5\uC0AC</button></div></div>`);t.querySelector(".x").onclick=()=>Rn();let e=t.querySelector(".ck");if(e.firstChild.onchange=n=>{Sc=n.target.checked,ht.split&&(ht.split.clay=Sc)},i.photo)for(let n of["before","after"])i.photo[n]&&(new Image().src="p/"+[i.photo[n]].flat()[0]);return t.querySelectorAll(".seg button").forEach(n=>n.onclick=()=>{if(!ht.split)return;let s=n.dataset.m==="ph";zp(s?i.photo:null),Bp(i,s),e.style.visibility=s?"hidden":"",t.querySelectorAll(".seg button").forEach(r=>r.setAttribute("aria-pressed",r===n))}),i.z&&(t.querySelector("[data-a=walk]").onclick=()=>{let n=i.R?.[0];n&&(qa(!1),Nc(n[0]+Math.cos(n[2])*3.6,n[1]+Math.sin(n[2])*3.6,Math.atan2(Math.cos(n[2]),Math.sin(n[2]))),Ns(i)?ts("\uC124\uCE58\uD588\uC744 \uB54C\uC758 \uBAA8\uC2B5\uC785\uB2C8\uB2E4. \uC9C0\uAE08\uC740 \uCCA0\uAC70\uD55C \uC790\uB9AC\uC608\uC694",4600):Ds(i)&&ts("\uC124\uCE58\uD558\uBA74 \uBCF4\uC77C \uBAA8\uC2B5\uC785\uB2C8\uB2E4. \uC544\uC9C1 \uC124\uCE58 \uC804\uC774\uC5D0\uC694",4600))}),t.querySelector("[data-a=copy]").onclick=Dp,t}function Dr(i){let t=_t("#card");t.replaceChildren(i),t.scrollTop=0,t.hidden=!1,document.body.classList.add("open")}function Rn(){qa(!1),Lc(),xn?.site?.pin?.classList.remove("sel"),xn=null,_t("#card").hidden=!0,document.body.classList.remove("open"),Hp(-1),_t("#b-list").setAttribute("aria-pressed",!1)}var Hp=i=>{ht.fm&&(ht.fm.userData.u.uPick.value=i)};function Ru(){let i={};for(let r of un){let a=r.st||"case";i[a]=(i[a]||0)+1}let t=[...Object.keys(Ji),"case"].filter(r=>i[r]),e=un.filter(r=>!Zi||(r.st||"case")===Zi),n=Jn(`<div><button class="x" aria-label="\uB2EB\uAE30"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><h2>\uC138\uC885 \uC548\uC804\uC2DC\uC124 \uC790\uB9AC ${un.length}\uACF3</h2><p class="at">\uB204\uB974\uBA74 \uADF8 \uC790\uB9AC\uB85C \uB0A0\uC544\uAC00 \uC804\uACFC \uD6C4\uB97C \uBCF4\uC5EC \uB4DC\uB824\uC694.</p>${t.length>1?`<div class="chips" role="group" aria-label="\uC0C1\uD0DC\uB85C \uAC70\uB974\uAE30"><button data-k="" aria-pressed="${!Zi}">\uC804\uCCB4</button>${t.map(r=>`<button data-k="${r}" aria-pressed="${Zi===r}"><i style="background:${Ji[r]?.pin||"#fff"}"></i>${Ji[r]?.label||"\uC2DC\uACF5 \uC0AC\uB840"} ${i[r]}</button>`).join("")}</div>`:""}<ul class="list"></ul>${Tc?`<p class="at">\uC774 \uC9C0\uB3C4 \uBC16\uC5D0 \uC788\uB294 ${Tc}\uACF3\uC740 \uBE60\uC838 \uC788\uC5B4\uC694.</p>`:""}${Fp("\uC6B0\uB9AC \uB3D9\uB124\uB3C4 \uC774 \uC9C0\uB3C4\uB85C")}</div>`),s=n.querySelector("ul");n.querySelector(".x").onclick=Rn,n.querySelectorAll(".chips button").forEach(r=>r.onclick=()=>{Zi=r.dataset.k,Dr(Ru())});for(let r of e.sort((a,o)=>(o.photo?1:0)-(a.photo?1:0)||ji(a).localeCompare(ji(o),"ko"))){let a=Jn(`<li><button><i class="${r.type==="\uB178\uB780\uBCFC\uB77C\uB4DC"?"b":""}" style="background-color:${Ji[r.st]?.pin||"#fff"}"></i><span><b>${Qe(ji(r))}</b><small>${Qe(r.type)} \xB7 ${Qe(Pc(r))}${r.photo?" \xB7 \uC2E4\uC81C \uC0AC\uC9C4 \uC788\uC74C":""}</small></span></button></li>`);a.firstChild.onclick=()=>Or(r),s.append(a)}return n}var Gp=i=>i<0?"\uC9C0\uD558":i?i+"\uCE35":"\uCE35 \uBAA8\uB984";function Ur(i,t,e,n){let s=Nr[i]||{},[r,a,o,l]=dt.yh(i),c=i===On,h=ht.C.P,f=h[i*16+9],u=c?"\uC2A4\uD0C0\uD790\uD0C0\uC6CC 1":s.name?s.ctx&&!s.name.includes(s.ctx)?s.ctx+" "+s.name:s.name:s.ctx||e||"\uC774\uB984 \uC5C6\uB294 \uAC74\uBB3C";Rn(),xn={b:i},Hp(i);let d=Eu[i]||[],p=new Map;for(let _ of d)(p.get(_[0])||p.set(_[0],[]).get(_[0])).push(_[1]);let x=[...p].sort((_,M)=>(_[0]||99)-(M[0]||99)),g=Jn(`<div><button class="x" aria-label="\uB2EB\uAE30"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button><h2>${Qe(u)}</h2><p class="at">${Qe([s.road,s.jibun].filter(Boolean).join(" \xB7 ")||n||"\uC8FC\uC18C\uB97C \uC544\uC9C1 \uBABB \uCC3E\uC558\uC5B4\uC694")}</p>${e&&!Bn(u).includes(Bn(e))?`<p class="note">\uCC3E\uC73C\uC2E0 \uACF3 <b>${Qe(e)}</b></p>`:""}${c?'<p style="margin:12px 0 0">\uD37C\uBE14\uB9AD\uC544\uC774\uB514 \uC0AC\uBB34\uC2E4\uC774 4\uCE35 401\uD638\uC5D0 \uC788\uC5B4\uC694.</p>':""}<div class="acts">${c?'<button class="btn main" data-a="in">401\uD638 \uC548\uC73C\uB85C</button>':""}<button class="btn" data-a="near">\uAC00\uAE4C\uC774 \uBCF4\uAE30</button><button class="btn" data-a="copy">\uC8FC\uC18C \uBCF5\uC0AC</button></div>${x.length?`<div class="floors">${x.map(([_,M])=>`<div><b>${Gp(_)}</b><span>${M.map(Qe).join(", ")}</span></div>`).join("")}</div>`:`<dl><dt>\uCE35\uC218</dt><dd>${f}\uCE35</dd></dl>`}</div>`);g.querySelector(".x").onclick=Rn,g.querySelector("[data-a=copy]").onclick=Dp;let m=()=>{let _=c?Math.PI+.42:dt.yaw;return{x:o,z:l,d:Math.max(38,a*2.3),yaw:_,pitch:.22,h:a*.42}};g.querySelector("[data-a=near]").onclick=()=>dt.go(m(),1.8),c&&(g.querySelector("[data-a=in]").onclick=Vp),Dr(g),t&&dt.go({...m(),d:Math.max(70,a*3.2),pitch:.42},2.4)}function Vp(){let[,,i,t]=dt.yh(On),e=_t("#inside iframe");e.src||(e.src=_u?"/office/index.html":"office/index.html"),dt.go({x:i-6,z:t-12,d:16,yaw:Math.PI+.42,pitch:.02,h:15},Lr?.01:1.9).then(()=>{_t("#inside").hidden=!1,Ya=!0})}var Ya=!1;_t("#out").onclick=()=>{_t("#inside").hidden=!0,Ya=!1;let[,i,t,e]=dt.yh(On);dt.go({x:t,z:e,d:92,yaw:Math.PI+.42,pitch:.3,h:i*.4},1.6)};var Bn=i=>i.toLowerCase().replace(/세종특별자치시/g,"\uC138\uC885\uC2DC").replace(/세종시\s+|[\s\-.,()]/g,""),ui=null,Ir=-1;function Rp(){if(ui)return ui;ui=[];for(let i of un)ui.push([Bn(ji(i)+i.address),ji(i),i.type+" \xB7 "+Pc(i),()=>Or(i),2]);Nr.forEach((i,t)=>{if(!i||!dt.yh(t))return;let e=i.ctx&&i.name&&!i.name.includes(i.ctx)?i.ctx+" "+i.name:i.name||i.ctx||i.road;ui.push([Bn([e,i.road,i.jibun].join("")),t===On?"\uD37C\uBE14\uB9AD\uC544\uC774\uB514 (\uC2A4\uD0C0\uD790\uD0C0\uC6CC 1)":e,[i.road,i.jibun].filter(Boolean).join(" \xB7 "),()=>Ur(t,!0),1,t===On?Bn("\uD37C\uBE14\uB9AD\uC544\uC774\uB514401\uD638\uC2A4\uD0C0\uD790\uD0C0\uC6CC1\uD55C\uB204\uB9AC\uB300\uB85C2135\uC5D0\uC774\uB3D9401\uD638"):""])});for(let[i,t]of Object.entries(Eu))for(let e of t)ui.push([Bn(e[1]),e[1],[Nr[i]?.name,e[0]?Gp(e[0]):""].filter(Boolean).join(" "),()=>Ur(+i,!0),0]);for(let[i,t,e]of Lp)Tu(t,e)&&ui.push([Bn(i),i,"\uACF5\uC6D0\xB7\uBB3C\uAC00",()=>Jp(t,e,i,"\uACF5\uC6D0\xB7\uBB3C\uAC00"),1]);for(let i of ui)i[6]=Bn(i[1]);return ui}function Wp(){let i=Bn(_t("#q").value);/^세종시./.test(i)&&!Rp().some(n=>n[0].includes(i))&&(i=i.slice(3));let t=_t("#hits");if(Ir=-1,!i){t.hidden=!0;return}let e=[];for(let n of Rp()){let s=n[0].indexOf(i),r=n[5]?.includes(i);s<0&&!r||e.push([(r?-20:0)+(n[6]===i?-4:s===0||n[4]&&n[6].endsWith(i)?0:3)+Math.min(9,((n[6].includes(i)?n[6]:n[0]).length-i.length)/8)-n[4],n])}e.sort((n,s)=>n[0]-s[0]),t.replaceChildren(...e.length?e.slice(0,14).map(([,n])=>{let s=Jn(`<button type="button" role="option"><b>${Qe(n[1])}</b><small>${Qe(n[2])}</small></button>`);return s.onclick=()=>{t.hidden=!0,_t("#q").blur(),n[3]()},s}):[Jn(`<div><p>\uCC3E\uC740 \uACF3\uC774 \uC5C6\uC5B4\uC694. \uC9C0\uAE08\uC740 \uC138\uC885 \uD589\uC815\uC911\uC2EC\uBCF5\uD569\uB3C4\uC2DC\uB9CC \uB4E4\uC5B4 \uC788\uC2B5\uB2C8\uB2E4.</p>${Fp("\uC6B0\uB9AC \uB3D9\uB124\uB3C4 \uC774 \uC9C0\uB3C4\uB85C")}</div>`)]),t.hidden=!1}_t("#q").oninput=Wp;_t("#q").onfocus=Wp;_t("#q").onkeydown=i=>{let t=[..._t("#hits").querySelectorAll("button")];i.key==="Escape"&&(_t("#hits").hidden=!0,_t("#q").blur()),/Arrow(Up|Down)/.test(i.key)&&t.length&&(i.preventDefault(),Ir=(Ir+(i.key==="ArrowDown"?1:-1)+t.length)%t.length,t.forEach((e,n)=>e.classList.toggle("on",n===Ir)),t[Ir].scrollIntoView({block:"nearest"}))};_t("#find").onsubmit=i=>{i.preventDefault();let t=_t("#hits").querySelectorAll("button");(t[Ir]||t[0])?.click()};Ii.addEventListener("pointerdown",()=>_t("#hits").hidden=!0);var Pi=(i,t)=>i.setAttribute("aria-pressed",t);function Cu(i){ht.night(i),Pi(_t("#b-night"),i),_t("#b-night span").textContent=i?"\uB0AE":"\uBC24",document.body.classList.toggle("night",i)}_t("#b-night").onclick=()=>Cu(!ht.isNight);function Iu(i){ht.season(i),document.querySelectorAll("#sea button").forEach(t=>Pi(t,t.dataset.s===i))}document.querySelectorAll("#sea button").forEach(i=>i.onclick=()=>Iu(i.dataset.s));Iu(Ip);function Nc(i,t,e){if(dt.walk)return dt.leave();if(i==null){i=dt.t.x,t=dt.t.z;let n=0;for(;!dt.free(i,t)&&n++<60;)i=dt.t.x+Math.cos(n*2.4)*n*.9,t=dt.t.z+Math.sin(n*2.4)*n*.9}ns(),qa(!1),_t("#card").hidden=!0,document.body.classList.remove("open"),dt.enter(i,t,e),Pi(_t("#b-walk"),!0),_t("#b-walk span").textContent="\uC9C0\uB3C4\uB85C",_t("#stick").hidden=!An,ts(An?"\uC67C\uCABD \uB2E8\uCD94\uB85C \uAC77\uACE0, \uD654\uBA74\uC744 \uB04C\uC5B4 \uB458\uB7EC\uBCF4\uC138\uC694":"W A S D\uB85C \uAC77\uACE0, \uB04C\uC5B4\uC11C \uB458\uB7EC\uBCF4\uC138\uC694. \uBC14\uB2E5\uC744 \uB204\uB974\uBA74 \uADF8\uB9AC\uB85C \uAC78\uC5B4\uAC11\uB2C8\uB2E4",4200)}dt.onleave=()=>{Pi(_t("#b-walk"),!1),_t("#b-walk span").textContent="\uAC77\uAE30",_t("#stick").hidden=!0};_t("#b-walk").onclick=()=>Nc();{let i=_t("#stick"),t=i.firstElementChild,e=n=>{let s=i.getBoundingClientRect(),r=(n.clientX-s.left-s.width/2)/(s.width/2),a=(n.clientY-s.top-s.height/2)/(s.height/2),o=Math.hypot(r,a);o>1&&(r/=o,a/=o),dt.stick={x:r,y:a},t.style.transform=`translate(${r*34}px,${a*34}px)`};i.onpointerdown=n=>{i.setPointerCapture(n.pointerId),e(n)},i.onpointermove=n=>{i.hasPointerCapture(n.pointerId)&&e(n)},i.onpointerup=i.onpointercancel=()=>{dt.stick={x:0,y:0},t.style.transform=""}}_t("#b-list").onclick=()=>{let i=_t("#b-list").getAttribute("aria-pressed")==="true";Rn(),ns(),i||(Zi="",Dr(Ru()),Pi(_t("#b-list"),!0))};_t("#home").onclick=()=>{Rn(),ns(),dt.go(Ls,Lr?.01:2.4)};var fi=null;_t("#b-zone").onclick=async()=>{let i=_t("#b-zone"),t=i.getAttribute("aria-pressed")!=="true";if(Pi(i,t),await ht.ready2,!fi){fi=new be,fi.pins=[];let e=new ga(.965,1,96).rotateX(-Math.PI/2),n=new la(.965,96).rotateX(-Math.PI/2),s=new bi({color:"#e0342a",transparent:!0,opacity:.95,depthTest:!1,side:2}),r=new bi({color:"#e0342a",transparent:!0,opacity:.13,depthTest:!1,side:2});for(let[a,o,l,c]of ht.places.zone){let h=new be;h.add(new $t(e,s),new $t(n,r)),h.position.set(a,ht.gy(a,o)+1,o),h.scale.setScalar(150),h.renderOrder=6,fi.add(h);let f=Jn(`<div class="pin zone"><span>${Qe(l)}</span></div>`);f.hidden=!0,_t("#pins").append(f),fi.pins.push([f,new Xa(a,ht.gy(a,o)+8,o)])}ht.scene.add(fi)}fi.visible=t,t&&ts(`\uC5B4\uB9B0\uC774\uBCF4\uD638\uAD6C\uC5ED ${ht.places.zone.length}\uACF3. \uC6D0\uC740 \uC2DC\uC124\uC5D0\uC11C 150m \uAC70\uB9AC\uC785\uB2C8\uB2E4`,3600),t&&dt.d<400&&!dt.walk&&dt.go({d:1500,pitch:.7},1.6)};var Zy={foot:()=>"t/foot.webp",bollard:()=>"t/bollard-pin.webp",floor:()=>Ki.art("floor").image.toDataURL(),banner:()=>Ki.art("banner").image.toDataURL(),wall:()=>Ki.art("wall").image.toDataURL()},Jy={foot:"\uD6A1\uB2E8\uBCF4\uB3C4 \uC55E \uC778\uB3C4\uB97C \uB204\uB974\uC138\uC694. \uBC1C\uAC00\uB77D\uC774 \uCC28\uB3C4\uB97C \uBCF4\uAC8C \uB3CC\uB824 \uC8FC\uC138\uC694",bollard:"\uBCFC\uB77C\uB4DC\uAC00 \uC120 \uC790\uB9AC\uB97C \uB204\uB974\uC138\uC694",floor:"\uBC14\uB2E5\uC744 \uB204\uB974\uC138\uC694",banner:"\uC138\uC6B8 \uBC14\uB2E5\uC744 \uB204\uB974\uC138\uC694",wall:"\uAC74\uBB3C \uBCBD\uC744 \uB204\uB974\uC138\uC694"};function Xp(){Rn(),dt.walk&&dt.leave(),_t("#tray").hidden=!1,document.body.classList.add("put"),Pi(_t("#b-put"),!0);let i=_t(".kinds");if(!i.children.length)for(let[t,e]of Object.entries(xu)){let n=Jn(`<button data-k="${t}" aria-pressed="false"><img src="${Zy[t]()}" alt="">${e}</button>`);n.onclick=()=>Za(pi===t?null:t),i.append(n)}if($a("\uB193\uC744 \uAC83\uC744 \uACE0\uB974\uC138\uC694"),dt.d>120){let t=Ky();dt.go(t||{d:70,pitch:.6},1.6)}}function Ky(){let i=ht.focus,t=new Set(di.flatMap(s=>s.z)),e=null,n=9e5;for(let s of ht.ramps||[]){if(!s[6]||t.has(s[4])||s[3]<2)continue;let r=(s[0]-i.x)**2+(s[1]-i.z)**2;if(r>=n)continue;let a=Math.cos(s[2]),o=Math.sin(s[2]),l=Math.atan2(a,o)+.35,c=s[0]+a*1.2,h=s[1]+o*1.2,f=[c+Math.sin(l)*7,h+Math.cos(l)*7];!dt.free(...f)||(ht.treesNear?.(...f,3)||[]).length||(n=r,e={x:c,z:h,d:An?9:7.5,yaw:l,pitch:.36,h:.5})}return e}var $a=i=>_t(".hint").textContent=i;function Za(i){pi=i,Ii.classList.toggle("put",!!i),document.querySelectorAll(".kinds button").forEach(t=>Pi(t,t.dataset.k===i)),$a(i?Jy[i]:"\uB193\uC744 \uAC83\uC744 \uACE0\uB974\uC138\uC694")}_t("#tray .x").onclick=()=>ns();function ns(){_t("#tray").hidden=!0,document.body.classList.remove("put"),Pi(_t("#b-put"),!1),Za(null),Fr(null)}_t("#b-put").onclick=()=>_t("#tray").hidden?Xp():ns();function wu(i){let t=Ki.make(i),e={o:i,g:t};return ht.after.add(t),Us.push(e),ht.moved=!0,e}function Wa(i){ht.after.remove(i.g),i.g=Ki.make(i.o),ht.after.add(i.g),ht.moved=!0}function Fr(i){Ue=i,_t(".edit").hidden=!i,i&&(_t("#e-rot").value=(i.o.yaw*180/Math.PI%360+360)%360,_t("#e-size").value=i.o.s,_t("#e-size").disabled=/foot|bollard/.test(i.o.k),_t(".up").hidden=/foot|bollard/.test(i.o.k),$a("\uB04C\uBA74 \uC62E\uACA8\uC9D1\uB2C8\uB2E4. \uC544\uB798\uC5D0\uC11C \uB3CC\uB9AC\uACE0 \uD06C\uAE30\uB97C \uBC14\uAFD4 \uBCF4\uC138\uC694"))}_t("#e-rot").oninput=i=>{Ue&&Ue.o.k!=="wall"&&(Ue.o.yaw=i.target.value*Math.PI/180,Wa(Ue))};_t("#e-size").oninput=i=>{Ue&&(Ue.o.s=+i.target.value,Wa(Ue))};_t("#e-del").onclick=()=>{Ue&&(ht.after.remove(Ue.g),Us=Us.filter(i=>i!==Ue),Fr(null),$a("\uB193\uC744 \uAC83\uC744 \uACE0\uB974\uC138\uC694"))};_t("#e-img").onchange=async i=>{let t=i.target.files[0];if(!t||!Ue)return;let e=await createImageBitmap(t),n=Math.min(1,2048/Math.max(e.width,e.height)),s=document.createElement("canvas");s.width=e.width*n,s.height=e.height*n,s.getContext("2d").drawImage(e,0,0,s.width,s.height);let r=new Je(s);r.colorSpace=Ne,r.anisotropy=8,Ue.o.img=r,Ue.o.ar=s.width/s.height,Wa(Ue),i.target.value=""};function jy(i,t){let e=null,n=30;for(let s of ht.ramps||[]){let r=Math.hypot(s[0]-i,s[1]-t);r<n&&(n=r,e=s)}return e&&n<9?{yaw:Math.atan2(Math.cos(e[2]),Math.sin(e[2]))+Math.PI,r:e}:null}function qp(i){let t=dt.pick(i.clientX,i.clientY);if(pi==="wall"){if(!t.n)return ts("\uAC74\uBB3C \uBCBD\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694");Fr(wu({k:pi,x:t.p.x,z:t.p.z,y:t.p.y,yaw:Math.atan2(t.n[0],t.n[1]),s:1}))}else{if(!t.ground)return ts("\uBC14\uB2E5\uC744 \uB20C\uB7EC \uC8FC\uC138\uC694");let{x:e,z:n}=t.p,s=dt.yaw,r=pi==="foot"&&jy(e,n);if(r){let[a,o,l]=r.r,c=(e-a)*-Math.sin(l)+(n-o)*Math.cos(l);e=a+Math.cos(l)*.95-Math.sin(l)*c*.4,n=o+Math.sin(l)*.95+Math.cos(l)*c*.4,s=Math.atan2(Math.cos(l),Math.sin(l))}Fr(wu({k:pi,x:e,z:n,yaw:s,s:1}))}Za(null),$a("\uB04C\uBA74 \uC62E\uACA8\uC9D1\uB2C8\uB2E4. \uC544\uB798\uC5D0\uC11C \uB3CC\uB9AC\uACE0 \uD06C\uAE30\uB97C \uBC14\uAFD4 \uBCF4\uC138\uC694")}Ii.addEventListener("pointerdown",i=>{if(_t("#tray").hidden||pi||!Us.length)return;let t=dt.pick(i.clientX,i.clientY).p,e=null,n=1e9;for(let s of Us){let r=Math.hypot(s.o.x-t.x,s.o.z-t.z)+(s.o.k==="wall"?Math.abs(s.o.y-t.y):0);r<n&&(n=r,e=s)}e&&n<2.4*Math.max(1,e.o.s)&&(Fr(e),dt.grab=!0)});dt.onmove=(i,t)=>{if(!t||!Ue)return;let e=dt.pick(i.clientX,i.clientY);Ue.o.k==="wall"?e.n&&(Object.assign(Ue.o,{x:e.p.x,y:e.p.y,z:e.p.z,yaw:Math.atan2(e.n[0],e.n[1])}),Wa(Ue)):e.ground&&(Ue.o.x=e.p.x,Ue.o.z=e.p.z,Wa(Ue))};dt.onclick=i=>{if(!Ic)return;if(pi)return qp(i);if(!_t("#tray").hidden)return Fr(null);if(dt.walk){let e=dt.hit(i.clientX,i.clientY);e&&Math.hypot(e.x-dt.walk.x,e.z-dt.walk.z)<90&&(dt.walk.to=e);return}let t=dt.pick(i.clientX,i.clientY);t.i>=0?Ur(t.i):xn&&!xn.site&&Rn()};Ii.addEventListener("dblclick",i=>{if(dt.walk||pi)return;let t=dt.hit(i.clientX,i.clientY);t&&dt.go({x:t.x,z:t.z,d:Math.max(40,dt.d*.4)},.9)});addEventListener("keydown",i=>{i.key==="Escape"&&(Ya?_t("#out").click():pi?Za(null):_t("#tray").hidden?dt.walk?dt.leave():Rn():ns())});var Ar=new Xa;function Qy(){let i=innerWidth,t=innerHeight,e=ht.cam,n=e.position.y-ht.focus.y,s=!(ht.split||dt.walk||Ya||dt.fly?.v.d<20),r=(a,o,l)=>{Ar.copy(o).project(e);let c=s&&Ar.z<1&&(n>90||e.position.distanceToSquared(o)<8e5)&&Math.abs(Ar.x)<1.06&&Math.abs(Ar.y)<1.1;if(a.hidden===c&&(a.hidden=!c),c){a.style.transform=`translate(${((Ar.x+1)*i/2).toFixed(1)}px,${((1-Ar.y)*t/2).toFixed(1)}px)`;let h=e.position.distanceTo(o);a.classList.toggle("far",h>l),a.classList.toggle("near",h<420),a.style.zIndex=9999-Math.min(9990,h|0)}};for(let a of un)a.pin&&(Vy(a)?r(a.pin,a.v,2600):a.pin.hidden=!0);if(Ps&&r(Ps.p,Ps.v,1e9),Pr&&r(Pr.p,Pr.v,1e9),fi)for(let[a,o]of fi.pins){if(!fi.visible){a.hidden=!0;continue}r(a,o,1e9),e.position.distanceTo(o)>2600&&(a.hidden=!0)}}var Pr=null,Ps=null;addEventListener("resize",()=>ht.resize());var wc=0,Ha=0,Rr=0;function Yp(i){let t=_t("#card"),e=_t("#tray"),n=t.hidden?e.hidden?null:e:t,s={x:!An&&n===t&&!ht.split?-n.offsetWidth*.45:0,y:An&&n?n.offsetHeight/2:0},r=ht.off,a=i?1:.14;r.x+=(s.x-r.x)*a,r.y+=(s.y-r.y)*a}var $p=!1,Ga=null,Cp=0;function t1(i){let t=ht.aim||ht.focus,e=dt.walk?60:Math.min(2e3,Math.max(60,dt.d*Math.tan(ht.cam.fov*Math.PI/360)*Math.min(1,ht.cam.aspect)));if(i-Cp<250||Ga&&Math.hypot(Ga.x-t.x,Ga.z-t.z)<12&&Math.abs(e/Ga.k-1)<.06)return;Cp=i,Ga={x:t.x,z:t.z,k:e};let[n,s]=Mc(t.x,t.z);Qi({t:"moved",lat:n,lng:s,box:[Mc(t.x-e,t.z+e),Mc(t.x+e,t.z-e)]})}function Zp({lat:i,lng:t,label:e,sub:n}){let[s,r]=bu(i,t);if(!Tu(s,r))return Qi({t:"range",ok:!1});Qi({t:"range",ok:!0}),Jp(s,r,e,n)}function Jp(i,t,e,n){let s=dt.at(i,t),r=24;if(s<0)for(let o=0,l=ht.C.B;o<l.length;o+=5){let c=Math.hypot(l[o+1]-i,l[o+2]-t);c<r&&(r=c,s=l[o])}Ps?.p.remove(),Ps=null,dt.walk&&dt.leave(),ns();let a=s>=0&&dt.yh(s);if(Ps={v:new Xa(i,(a?a[0]+a[1]:ht.gy(i,t))+3,t),p:Jn(`<div class="pin here"><i></i><span>${Qe(e||"\uCC3E\uC740 \uC790\uB9AC")}</span></div>`)},_t("#pins").append(Ps.p),a){if(Ur(s,!0,e,n),Math.hypot(a[2]-i,a[3]-t)<30)return}else Rn();dt.go({x:i,z:t,d:a?190:220,pitch:.55,h:0},Lr?.01:2.4)}var Cr={show:i=>{Su=i.ids?new Set(i.ids):null},coords:i=>{Rc=i.at||{},Ic&&Up()},goto:Zp,full:i=>{document.body.classList.toggle("full",i.on),dt.hold=es&&!i.on,i.on||(_t("#hits").hidden=!0)},home:()=>_t("#home").click(),select:i=>{if(i.id==null)return Rn();let t=un.find(e=>e.row?.id===i.id);Qi({t:"range",ok:!!t}),t&&xn?.site!==t&&(dt.walk&&dt.leave(),ns(),Or(t))}};if(es){let i=[];Cr.flush=()=>{Cr.flush=null;for(let t of i)Cr[t.t]?.(t)},addEventListener("message",t=>{let e=t.data;t.origin!==location.origin||t.source!==parent||!e?.to3d||(Cr.flush&&e.t!=="flush"?i.push(e):e.t!=="flush"&&Cr[e.t]?.(e))}),new IntersectionObserver(([t])=>$p=!t.isIntersecting).observe(Ii),dt.hold=!0,Ii.addEventListener("pointerdown",()=>dt.hold=!1),document.documentElement.addEventListener("pointerleave",()=>dt.hold=!document.body.classList.contains("full"))}Ii.addEventListener("webglcontextlost",i=>{i.preventDefault();let t=+sessionStorage.lost||0;if(sessionStorage.lost=Date.now(),Date.now()-t<3e4)return Qi({t:"fail"});history.replaceState(null,"",location.pathname+location.search+"#"+Np().split("#")[1]),location.reload()});function Kp(i){if(requestAnimationFrame(Kp),Ya||$p||document.hidden||!_t("#shots").hidden){wc=i;return}let t=i-wc,e=Math.min(.05,t/1e3);wc=i,Yp(),dt.update(e),ht.frame(e),Qy(),es&&t1(i),!Va&&ht.full&&t<200&&(t>24?(Ha++,Rr=Math.max(0,Rr-2)):(Ha=Math.max(0,Ha-1),Rr++),Ha>24&&ht.pr>.7?(ht.pr=Math.max(.7,ht.pr*.82),Ha=0,Rr=0,ht.resize()):Rr>900&&ht.pr<ht.maxPR&&(ht.pr=Math.min(ht.maxPR,ht.pr*1.15),Rr=0,ht.resize()))}async function e1(){Is.get("n")==="1"&&(ht.instant=!0,Cu(!0));let t=Is.get("v")?.split(",").map(Number),e=t?.length===5&&t.every(Number.isFinite)?{x:t[0],z:t[1],d:t[2],yaw:t[3],pitch:t[4]}:null,n=fetch("d/5ebb05a438/sites.json").then(x=>x.json()),s=fetch("d/5ebb05a438/lands.json").then(x=>x.json()).catch(()=>[]),r=fetch("site-photos.json").then(x=>x.ok?x.json():{}).catch(()=>({})),a=za("names.bin"),o=za("shops.bin"),l=yu(Ec).catch(x=>(console.warn(String(x)),null));Au=Date.now(),await ht.load(x=>Hy.style.transform=`scaleX(${Math.max(.06,x)})`,e||Ls),bc("\uCCAB \uD654\uBA74 \uC900\uBE44");let c=document.documentElement.classList.contains("ps");for(dt.set(e||(Va&&!c?Ls:Pp)),dt.snap=!0,dt.update(0);ht.sync(!0););ht.frame(0),wc=performance.now(),requestAnimationFrame(Kp),bc("\uCCAB \uD654\uBA74");let h=!1,f=()=>{h||(h=!0,_t("#load").classList.add("off"),c&&!Va&&!Lr&&dt.go(Ls,3.2))};if(!c)f();else for(let x of["pointerdown","wheel","keydown"])addEventListener(x,f,{once:!0,capture:!0});ht.ready2=ht.detail(bc),ht.ready2.then(()=>Promise.race([Promise.all(ht.made),new Promise(x=>setTimeout(x,1500))])).then(f),Ki=new vc(ht);for(let[x,g,m,_,M]of await a)Nr[x]={name:g,ctx:m,road:_,jibun:M};Eu=await o,Lp=await s;let u=await r;di=await n,On=dt.at(0,0),On<0&&(On=Nr.findIndex(x=>x?.road==="\uD55C\uB204\uB9AC\uB300\uB85C 2135")),di.forEach(x=>x.photo=u[x.id]?.after?.length?u[x.id]:null);let d=await Promise.race([l,new Promise(x=>setTimeout(x,1800,"late"))]);if(d==="late"?l.then(x=>Ac(x,Rc)):Ac(d,Rc),On>=0){let[x,g,m,_]=dt.yh(On);Pr={v:new Xa(m,x+g+6,_),p:Jn('<button class="pin us" aria-label="\uD37C\uBE14\uB9AD\uC544\uC774\uB514"><i></i><span>\uD37C\uBE14\uB9AD\uC544\uC774\uB514</span></button>')},Pr.p.onclick=()=>Ur(On,!0),_t("#pins").append(Pr.p)}Ic=!0,document.body.classList.add("booted"),Qi({t:"ready"}),Cr.flush?.(),await ht.ready2,ht.treesNear=(x,g,m)=>{let _=[];for(let b of ht.flora.tiles){let[T,S]=b.userData.k;if(x<T*512-m||x>(T+1)*512+m||g<S*512-m||g>(S+1)*512+m)continue;let v=b.userData.f;for(let y=0;y<v.length;y+=4)Math.hypot(v[y]-x,v[y+2]-g)<m&&_.push([v[y],v[y+2]])}return _};for(let x of di)Op(x);Lc(xn?.site),ht.sites=di,ht.grd.keep(di.flatMap(x=>x.R||[]).map(x=>[x[0],x[1],x[3]+9]).slice(0,96)),ht.np=null;for(let x of(Is.get("o")||"").split("|").filter(Boolean)){let[g,m,_,M,b,T]=x.split(",");xu[g]&&wu({k:g,x:+m,z:+_,yaw:+M,s:Math.min(3,Math.max(.4,+b||1)),y:T===""?void 0:+T})}let p=un.find(x=>x.id===Is.get("s"));p?Or(p,!e):Is.get("walk")&&e&&Nc(e.x,e.z,e.yaw),ht.instant=!1,bc("\uBAA8\uB450 \uC900\uBE44"),Va&&await Promise.all(ht.made),window.ready=!0}window.T={START:Pp,openSite:i=>Or(un.find(t=>t.id===i),!1),openBuilding:Ur,listCard:()=>_t("#b-list").click(),walk:Nc,night:Cu,season:Iu,split:qa,sites:()=>un,sync:Ac,goto:Zp,city:ht,ctl:dt,go:i=>{dt.set({...dt.view(),h:0,...i}),dt.snap=!0},ours:()=>On,enterOffice:Vp,openPut:Xp,place:qp,choose:Za,settle:()=>{for(Yp(1),dt.update(0);ht.sync(!0););for(let i=0;i<4;i++)dt.update(.016),ht.sync(!0),ht.signs?.update(ht.cam.position);for(let i=0;i<30;i++)ht.frame(.016)}};e1().catch(i=>{console.error(i),Qi({t:"fail"}),_t("#load").innerHTML="<p>\uC9C0\uB3C4\uB97C \uC5EC\uB294 \uB370 \uC2E4\uD328\uD588\uC5B4\uC694. \uC0C8\uB85C \uACE0\uCE68\uD574 \uC8FC\uC138\uC694.</p>"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
