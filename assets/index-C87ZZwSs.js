(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wa="160",Ri={ROTATE:0,DOLLY:1,PAN:2},Ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dd=0,Tc=1,fd=2,Wu=1,pd=2,On=3,Bn=0,jt=1,Xt=2,Qn=0,mi=1,wc=2,Ac=3,Rc=4,md=5,di=100,gd=101,_d=102,Cc=103,Lc=104,xd=200,vd=201,yd=202,Md=203,da=204,fa=205,bd=206,Sd=207,Ed=208,Td=209,wd=210,Ad=211,Rd=212,Cd=213,Ld=214,Pd=0,Id=1,Nd=2,Gr=3,Dd=4,Ud=5,Od=6,Fd=7,Xu=0,kd=1,zd=2,ei=0,Bd=1,Hd=2,Gd=3,Vd=4,Wd=5,Xd=6,Pc="attached",qd="detached",qu=300,ts=301,ns=302,pa=303,ma=304,oo=306,is=1e3,cn=1001,Vr=1002,Lt=1003,ga=1004,zr=1005,Wt=1006,ju=1007,vi=1008,ti=1009,jd=1010,Yd=1011,Xa=1012,Yu=1013,$n=1014,Fn=1015,Gs=1016,Zu=1017,Ku=1018,gi=1020,Zd=1021,ln=1023,Kd=1024,$d=1025,_i=1026,ss=1027,Jd=1028,$u=1029,Qd=1030,Ju=1031,Qu=1033,yo=33776,Mo=33777,bo=33778,So=33779,Ic=35840,Nc=35841,Dc=35842,Uc=35843,eh=36196,Oc=37492,Fc=37496,kc=37808,zc=37809,Bc=37810,Hc=37811,Gc=37812,Vc=37813,Wc=37814,Xc=37815,qc=37816,jc=37817,Yc=37818,Zc=37819,Kc=37820,$c=37821,Eo=36492,Jc=36494,Qc=36495,ef=36283,el=36284,tl=36285,nl=36286,Vs=2300,rs=2301,To=2302,il=2400,sl=2401,rl=2402,tf=2500,nf=0,th=1,_a=2,nh=3e3,xi=3001,sf=3200,rf=3201,ih=0,of=1,un="",dt="srgb",Et="srgb-linear",qa="display-p3",ao="display-p3-linear",Wr="linear",ht="srgb",Xr="rec709",qr="p3",Li=7680,ol=519,af=512,cf=513,lf=514,sh=515,uf=516,hf=517,df=518,ff=519,xa=35044,al="300 es",va=1035,kn=2e3,jr=2001;class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cl=1234567;const Ps=Math.PI/180,os=180/Math.PI;function hn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[s&255]+Dt[s>>8&255]+Dt[s>>16&255]+Dt[s>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function St(s,e,t){return Math.max(e,Math.min(t,s))}function ja(s,e){return(s%e+e)%e}function pf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function mf(s,e,t){return s!==e?(t-s)/(e-s):0}function Is(s,e,t){return(1-t)*s+t*e}function gf(s,e,t,n){return Is(s,e,1-Math.exp(-t*n))}function _f(s,e=1){return e-Math.abs(ja(s,e*2)-e)}function xf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function vf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function yf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Mf(s,e){return s+Math.random()*(e-s)}function bf(s){return s*(.5-Math.random())}function Sf(s){s!==void 0&&(cl=s);let e=cl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ef(s){return s*Ps}function Tf(s){return s*os}function ya(s){return(s&s-1)===0&&s!==0}function wf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Af(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function at(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ya={DEG2RAD:Ps,RAD2DEG:os,generateUUID:hn,clamp:St,euclideanModulo:ja,mapLinear:pf,inverseLerp:mf,lerp:Is,damp:gf,pingpong:_f,smoothstep:xf,smootherstep:vf,randInt:yf,randFloat:Mf,randFloatSpread:bf,seededRandom:Sf,degToRad:Ef,radToDeg:Tf,isPowerOfTwo:ya,ceilPowerOfTwo:wf,floorPowerOfTwo:Yr,setQuaternionFromProperEuler:Af,normalize:at,denormalize:Sn};class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,t,n,i,r,o,a,c,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],v=i[1],x=i[4],y=i[7],E=i[2],b=i[5],T=i[8];return r[0]=o*_+a*v+c*E,r[3]=o*m+a*x+c*b,r[6]=o*p+a*y+c*T,r[1]=l*_+u*v+h*E,r[4]=l*m+u*x+h*b,r[7]=l*p+u*y+h*T,r[2]=d*_+f*v+g*E,r[5]=d*m+f*x+g*b,r[8]=d*p+f*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(wo.makeScale(e,t)),this}rotate(e){return this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wo=new je;function rh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ws(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rf(){const s=Ws("canvas");return s.style.display="block",s}const ll={};function Ns(s){s in ll||(ll[s]=!0,console.warn(s))}const ul=new je().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),hl=new je().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),sr={[Et]:{transfer:Wr,primaries:Xr,toReference:s=>s,fromReference:s=>s},[dt]:{transfer:ht,primaries:Xr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ao]:{transfer:Wr,primaries:qr,toReference:s=>s.applyMatrix3(hl),fromReference:s=>s.applyMatrix3(ul)},[qa]:{transfer:ht,primaries:qr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(hl),fromReference:s=>s.applyMatrix3(ul).convertLinearToSRGB()}},Cf=new Set([Et,ao]),rt={enabled:!0,_workingColorSpace:Et,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Cf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const n=sr[e].toReference,i=sr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return sr[s].primaries},getTransfer:function(s){return s===un?Wr:sr[s].transfer}};function Qi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ao(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Pi;class oh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=Ws("canvas")),Pi.width=e.width,Pi.height=e.height;const n=Pi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ws("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qi(t[n]/255)*255):t[n]=Qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Lf=0;class ah{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=hn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ro(i[o].image)):r.push(Ro(i[o]))}else r=Ro(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ro(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?oh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pf=0;class Pt extends wi{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=cn,i=cn,r=Wt,o=vi,a=ln,c=ti,l=Pt.DEFAULT_ANISOTROPY,u=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=hn(),this.name="",this.source=new ah(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Ns("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===xi?dt:un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ns("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dt?xi:nh}set encoding(e){Ns("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===xi?dt:un}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=qu;Pt.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,i=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,y=(f+1)/2,E=(p+1)/2,b=(u+d)/4,T=(h+_)/4,C=(g+m)/4;return x>y&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=b/n,r=T/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=C/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=T/r,i=C/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class If extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const i={width:e,height:t,depth:1};n.encoding!==void 0&&(Ns("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===xi?dt:un),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Pt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ah(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends If{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ch extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nf extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),b=Math.atan2(E,p*v);m=Math.sin(m*b)/E,a=Math.sin(a*b)/E}const y=a*v;if(c=c*m+d*y,l=l*m+f*y,u=u*m+g*y,h=h*m+_*y,m===1-a){const E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Co.copy(this).projectOnVector(e),this.sub(Co)}reflect(e){return this.sub(Co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Co=new L,dl=new Tn;class Vt{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rr.copy(n.boundingBox)),rr.applyMatrix4(e.matrixWorld),this.union(rr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),or.subVectors(this.max,ys),Ii.subVectors(e.a,ys),Ni.subVectors(e.b,ys),Di.subVectors(e.c,ys),Hn.subVectors(Ni,Ii),Gn.subVectors(Di,Ni),oi.subVectors(Ii,Di);let t=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-oi.z,oi.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,oi.z,0,-oi.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-oi.y,oi.x,0];return!Lo(t,Ii,Ni,Di,or)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,Ii,Ni,Di,or))?!1:(ar.crossVectors(Hn,Gn),t=[ar.x,ar.y,ar.z],Lo(t,Ii,Ni,Di,or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ln=[new L,new L,new L,new L,new L,new L,new L,new L],dn=new L,rr=new Vt,Ii=new L,Ni=new L,Di=new L,Hn=new L,Gn=new L,oi=new L,ys=new L,or=new L,ar=new L,ai=new L;function Lo(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ai.fromArray(s,r);const a=i.x*Math.abs(ai.x)+i.y*Math.abs(ai.y)+i.z*Math.abs(ai.z),c=e.dot(ai),l=t.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Df=new Vt,Ms=new L,Po=new L;class wn{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Df.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);const t=Ms.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ms,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Po)),this.expandByPoint(Ms.copy(e.center).sub(Po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pn=new L,Io=new L,cr=new L,Vn=new L,No=new L,lr=new L,Do=new L;class ps{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Io.copy(e).add(t).multiplyScalar(.5),cr.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(Io);const r=e.distanceTo(t)*.5,o=-this.direction.dot(cr),a=Vn.dot(this.direction),c=-Vn.dot(cr),l=Vn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Io).addScaledVector(cr,d),f}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);const n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,i,r){No.subVectors(t,e),lr.subVectors(n,e),Do.crossVectors(No,lr);let o=this.direction.dot(Do),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vn.subVectors(this.origin,e);const c=a*this.direction.dot(lr.crossVectors(Vn,lr));if(c<0)return null;const l=a*this.direction.dot(No.cross(Vn));if(l<0||c+l>o)return null;const u=-a*Vn.dot(Do);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,n,i,r,o,a,c,l,u,h,d,f,g,_,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,d,f,g,_,m)}set(e,t,n,i,r,o,a,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),o=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Of)}lookAt(e,t,n){const i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Wn.crossVectors(n,$t),Wn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Wn.crossVectors(n,$t)),Wn.normalize(),ur.crossVectors($t,Wn),i[0]=Wn.x,i[4]=ur.x,i[8]=$t.x,i[1]=Wn.y,i[5]=ur.y,i[9]=$t.y,i[2]=Wn.z,i[6]=ur.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],y=n[11],E=n[15],b=i[0],T=i[4],C=i[8],M=i[12],S=i[1],I=i[5],H=i[9],q=i[13],N=i[2],k=i[6],P=i[10],z=i[14],B=i[3],G=i[7],j=i[11],F=i[15];return r[0]=o*b+a*S+c*N+l*B,r[4]=o*T+a*I+c*k+l*G,r[8]=o*C+a*H+c*P+l*j,r[12]=o*M+a*q+c*z+l*F,r[1]=u*b+h*S+d*N+f*B,r[5]=u*T+h*I+d*k+f*G,r[9]=u*C+h*H+d*P+f*j,r[13]=u*M+h*q+d*z+f*F,r[2]=g*b+_*S+m*N+p*B,r[6]=g*T+_*I+m*k+p*G,r[10]=g*C+_*H+m*P+p*j,r[14]=g*M+_*q+m*z+p*F,r[3]=v*b+x*S+y*N+E*B,r[7]=v*T+x*I+y*k+E*G,r[11]=v*C+x*H+y*P+E*j,r[15]=v*M+x*q+y*z+E*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*a*d+n*l*d+i*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*d+i*o*h-n*o*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=h*m*l-_*d*l+_*c*f-a*m*f-h*c*p+a*d*p,x=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,y=u*_*l-g*h*l+g*a*f-o*_*f-u*a*p+o*h*p,E=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,b=t*v+n*x+i*y+r*E;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=v*T,e[1]=(_*d*r-h*m*r-_*i*f+n*m*f+h*i*p-n*d*p)*T,e[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*p+n*c*p)*T,e[3]=(h*c*r-a*d*r-h*i*l+n*d*l+a*i*f-n*c*f)*T,e[4]=x*T,e[5]=(u*m*r-g*d*r+g*i*f-t*m*f-u*i*p+t*d*p)*T,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*T,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*f+t*c*f)*T,e[8]=y*T,e[9]=(g*h*r-u*_*r-g*n*f+t*_*f+u*n*p-t*h*p)*T,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*T,e[12]=E*T,e[13]=(u*_*i-g*h*i+g*n*d-t*_*d-u*n*m+t*h*m)*T,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*m-t*a*m)*T,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,_=o*u,m=o*h,p=a*h,v=c*l,x=c*u,y=c*h,E=n.x,b=n.y,T=n.z;return i[0]=(1-(_+p))*E,i[1]=(f+y)*E,i[2]=(g-x)*E,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+p))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(g+x)*T,i[9]=(m-v)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ui.set(i[0],i[1],i[2]).length();const o=Ui.set(i[4],i[5],i[6]).length(),a=Ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],fn.copy(this);const l=1/r,u=1/o,h=1/a;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=u,fn.elements[5]*=u,fn.elements[6]*=u,fn.elements[8]*=h,fn.elements[9]*=h,fn.elements[10]*=h,t.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=kn){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===kn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===jr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=kn){const c=this.elements,l=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*l,f=(n+i)*u;let g,_;if(a===kn)g=(o+r)*h,_=-2*h;else if(a===jr)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ui=new L,fn=new He,Uf=new L(0,0,0),Of=new L(1,1,1),Wn=new L,ur=new L,$t=new L,fl=new He,pl=new Tn;class co{constructor(e=0,t=0,n=0,i=co.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pl.setFromEuler(this),this.setFromQuaternion(pl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}co.DEFAULT_ORDER="XYZ";class Za{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ff=0;const ml=new L,Oi=new Tn,In=new He,hr=new L,bs=new L,kf=new L,zf=new Tn,gl=new L(1,0,0),_l=new L(0,1,0),xl=new L(0,0,1),Bf={type:"added"},Hf={type:"removed"};class mt extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();const e=new L,t=new co,n=new Tn,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new je}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(gl,e)}rotateY(e){return this.rotateOnAxis(_l,e)}rotateZ(e){return this.rotateOnAxis(xl,e)}translateOnAxis(e,t){return ml.copy(e).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gl,e)}translateY(e){return this.translateOnAxis(_l,e)}translateZ(e){return this.translateOnAxis(xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(bs,hr,this.up):In.lookAt(hr,bs,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(In),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Bf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hf)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,kf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,zf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}mt.DEFAULT_UP=new L(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pn=new L,Nn=new L,Uo=new L,Dn=new L,Fi=new L,ki=new L,vl=new L,Oo=new L,Fo=new L,ko=new L;let dr=!1;class mn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),pn.subVectors(e,t),i.cross(pn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){pn.subVectors(i,t),Nn.subVectors(n,t),Uo.subVectors(e,t);const o=pn.dot(pn),a=pn.dot(Nn),c=pn.dot(Uo),l=Nn.dot(Nn),u=Nn.dot(Uo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getUV(e,t,n,i,r,o,a,c){return dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),dr=!0),this.getInterpolation(e,t,n,i,r,o,a,c)}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Dn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Dn.x),c.addScaledVector(o,Dn.y),c.addScaledVector(a,Dn.z),c)}static isFrontFacing(e,t,n,i){return pn.subVectors(n,t),Nn.subVectors(e,t),pn.cross(Nn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),pn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return dr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),dr=!0),mn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Fi.subVectors(i,n),ki.subVectors(r,n),Oo.subVectors(e,n);const c=Fi.dot(Oo),l=ki.dot(Oo);if(c<=0&&l<=0)return t.copy(n);Fo.subVectors(e,i);const u=Fi.dot(Fo),h=ki.dot(Fo);if(u>=0&&h<=u)return t.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Fi,o);ko.subVectors(e,r);const f=Fi.dot(ko),g=ki.dot(ko);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ki,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return vl.subVectors(r,i),a=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(vl,a);const p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Fi,o).addScaledVector(ki,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function zo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=ja(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zo(o,r,e+1/3),this.g=zo(o,r,e),this.b=zo(o,r,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){const n=lh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return rt.fromWorkingColorSpace(Ut.copy(this),e),Math.round(St(Ut.r*255,0,255))*65536+Math.round(St(Ut.g*255,0,255))*256+Math.round(St(Ut.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Ut.copy(this),t);const n=Ut.r,i=Ut.g,r=Ut.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=dt){rt.fromWorkingColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,i=Ut.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(fr);const n=Is(Xn.h,fr.h,t),i=Is(Xn.s,fr.s,t),r=Is(Xn.l,fr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Ie;Ie.NAMES=lh;let Gf=0;class En extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=mi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mi&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gt extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new L,pr=new ae;class ft{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXY(t,pr.x,pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xa&&(e.usage=this.usage),e}}class uh extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hh extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Vf=0;const on=new He,Bo=new mt,zi=new L,Jt=new Vt,Ss=new Vt,Ct=new L;class pt extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rh(e)?hh:uh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new st(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(Jt.min,Ss.min),Jt.expandByPoint(Ct),Ct.addVectors(Jt.max,Ss.max),Jt.expandByPoint(Ct)):(Jt.expandByPoint(Ss.min),Jt.expandByPoint(Ss.max))}Jt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ct.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(e,l),Ct.add(zi)),i=Math.max(i,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],u=[];for(let S=0;S<a;S++)l[S]=new L,u[S]=new L;const h=new L,d=new L,f=new L,g=new ae,_=new ae,m=new ae,p=new L,v=new L;function x(S,I,H){h.fromArray(i,S*3),d.fromArray(i,I*3),f.fromArray(i,H*3),g.fromArray(o,S*2),_.fromArray(o,I*2),m.fromArray(o,H*2),d.sub(h),f.sub(h),_.sub(g),m.sub(g);const q=1/(_.x*m.y-m.x*_.y);isFinite(q)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(q),v.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(q),l[S].add(p),l[I].add(p),l[H].add(p),u[S].add(v),u[I].add(v),u[H].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let S=0,I=y.length;S<I;++S){const H=y[S],q=H.start,N=H.count;for(let k=q,P=q+N;k<P;k+=3)x(n[k+0],n[k+1],n[k+2])}const E=new L,b=new L,T=new L,C=new L;function M(S){T.fromArray(r,S*3),C.copy(T);const I=l[S];E.copy(I),E.sub(T.multiplyScalar(T.dot(I))).normalize(),b.crossVectors(C,I);const q=b.dot(u[S])<0?-1:1;c[S*4]=E.x,c[S*4+1]=E.y,c[S*4+2]=E.z,c[S*4+3]=q}for(let S=0,I=y.length;S<I;++S){const H=y[S],q=H.start,N=H.count;for(let k=q,P=q+N;k<P;k+=3)M(n[k+0]),M(n[k+1]),M(n[k+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new ft(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yl=new He,ci=new ps,mr=new wn,Ml=new L,Bi=new L,Hi=new L,Gi=new L,Ho=new L,gr=new L,_r=new ae,xr=new ae,vr=new ae,bl=new L,Sl=new L,El=new L,yr=new L,Mr=new L;class Qe extends mt{constructor(e=new pt,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Ho.fromBufferAttribute(h,e),o?gr.addScaledVector(Ho,u):gr.addScaledVector(Ho.sub(t),u))}t.add(gr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),ci.copy(e.ray).recast(e.near),!(mr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(mr,Ml)===null||ci.origin.distanceToSquared(Ml)>(e.far-e.near)**2))&&(yl.copy(r).invert(),ci.copy(e.ray).applyMatrix4(yl),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=x;y<E;y+=3){const b=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);i=br(this,p,e,n,l,u,h,b,T,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=br(this,o,e,n,l,u,h,v,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=x;y<E;y+=3){const b=y,T=y+1,C=y+2;i=br(this,p,e,n,l,u,h,b,T,C),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,x=m+1,y=m+2;i=br(this,o,e,n,l,u,h,v,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Wf(s,e,t,n,i,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Bn,a),c===null)return null;Mr.copy(a),Mr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Mr);return l<t.near||l>t.far?null:{distance:l,point:Mr.clone(),object:s}}function br(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Bi),s.getVertexPosition(c,Hi),s.getVertexPosition(l,Gi);const u=Wf(s,e,t,n,Bi,Hi,Gi,yr);if(u){i&&(_r.fromBufferAttribute(i,a),xr.fromBufferAttribute(i,c),vr.fromBufferAttribute(i,l),u.uv=mn.getInterpolation(yr,Bi,Hi,Gi,_r,xr,vr,new ae)),r&&(_r.fromBufferAttribute(r,a),xr.fromBufferAttribute(r,c),vr.fromBufferAttribute(r,l),u.uv1=mn.getInterpolation(yr,Bi,Hi,Gi,_r,xr,vr,new ae),u.uv2=u.uv1),o&&(bl.fromBufferAttribute(o,a),Sl.fromBufferAttribute(o,c),El.fromBufferAttribute(o,l),u.normal=mn.getInterpolation(yr,Bi,Hi,Gi,bl,Sl,El,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new L,materialIndex:0};mn.getNormal(Bi,Hi,Gi,h.normal),u.face=h}return u}class gn extends pt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function g(_,m,p,v,x,y,E,b,T,C,M){const S=y/T,I=E/C,H=y/2,q=E/2,N=b/2,k=T+1,P=C+1;let z=0,B=0;const G=new L;for(let j=0;j<P;j++){const F=j*I-q;for(let J=0;J<k;J++){const V=J*S-H;G[_]=V*v,G[m]=F*x,G[p]=N,l.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[p]=b>0?1:-1,u.push(G.x,G.y,G.z),h.push(J/T),h.push(1-j/C),z+=1}}for(let j=0;j<C;j++)for(let F=0;F<T;F++){const J=d+F+k*j,V=d+F+k*(j+1),$=d+(F+1)+k*(j+1),le=d+(F+1)+k*j;c.push(J,V,le),c.push(V,$,le),B+=6}a.addGroup(f,B,M),f+=B,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function as(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Bt(s){const e={};for(let t=0;t<s.length;t++){const n=as(s[t]);for(const i in n)e[i]=n[i]}return e}function Xf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function dh(s){return s.getRenderTarget()===null?s.outputColorSpace:rt.workingColorSpace}const qf={clone:as,merge:Bt};var jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class fh extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Ht extends fh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vi=-90,Wi=1;class Zf extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ht(Vi,Wi,e,t);i.layers=this.layers,this.add(i);const r=new Ht(Vi,Wi,e,t);r.layers=this.layers,this.add(r);const o=new Ht(Vi,Wi,e,t);o.layers=this.layers,this.add(o);const a=new Ht(Vi,Wi,e,t);a.layers=this.layers,this.add(a);const c=new Ht(Vi,Wi,e,t);c.layers=this.layers,this.add(c);const l=new Ht(Vi,Wi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ph extends Pt{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ts,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Kf extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Ns("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===xi?dt:un),this.texture=new ph(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Wt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new gn(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Qn});r.uniforms.tEquirect.value=t;const o=new Qe(i,r),a=t.minFilter;return t.minFilter===vi&&(t.minFilter=Wt),new Zf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Go=new L,$f=new L,Jf=new je;class Zn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Go.subVectors(n,t).cross($f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Go),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Jf.getNormalMatrix(e),i=this.coplanarPoint(Go).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new wn,Sr=new L;class Ka{constructor(e=new Zn,t=new Zn,n=new Zn,i=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],v=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,m-f,y-p).normalize(),n[1].setComponents(c+r,d+l,m+f,y+p).normalize(),n[2].setComponents(c+o,d+u,m+g,y+v).normalize(),n[3].setComponents(c-o,d-u,m-g,y-v).normalize(),n[4].setComponents(c-a,d-h,m-_,y-x).normalize(),t===kn)n[5].setComponents(c+a,d+h,m+_,y+x).normalize();else if(t===jr)n[5].setComponents(a,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Sr.x=i.normal.x>0?e.max.x:e.min.x,Sr.y=i.normal.y>0?e.max.y:e.min.y,Sr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Qf(s,e){const t=e.isWebGL2,n=new WeakMap;function i(l,u){const h=l.array,d=l.usage,f=h.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=s.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=s.SHORT;else if(h instanceof Uint32Array)_=s.UNSIGNED_INT;else if(h instanceof Int32Array)_=s.INT;else if(h instanceof Int8Array)_=s.BYTE;else if(h instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,u,h){const d=u.array,f=u._updateRange,g=u.updateRanges;if(s.bindBuffer(h,l),f.count===-1&&g.length===0&&s.bufferSubData(h,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){const p=g[_];t?s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}f.count!==-1&&(t?s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=n.get(l);u&&(s.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);if(h===void 0)n.set(l,i(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,l,u),h.version=l.version}}return{get:o,remove:a,update:c}}class $s extends pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const v=p*d-o;for(let x=0;x<l;x++){const y=x*h-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const x=v+l*p,y=v+l*(p+1),E=v+1+l*(p+1),b=v+1+l*p;f.push(x,y,b),f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.width,e.height,e.widthSegments,e.heightSegments)}}var ep=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,rp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,op=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Sp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ep=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,jp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Qp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,em=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,mm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,km=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ym=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,eg=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,og=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,ag=`#define DISTANCE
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
}`,cg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_g=`#define MATCAP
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
}`,xg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,vg=`#define NORMAL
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
}`,yg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mg=`#define PHONG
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
}`,bg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Sg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Tg=`#define TOON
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
}`,wg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Lg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Ig=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Be={alphahash_fragment:ep,alphahash_pars_fragment:tp,alphamap_fragment:np,alphamap_pars_fragment:ip,alphatest_fragment:sp,alphatest_pars_fragment:rp,aomap_fragment:op,aomap_pars_fragment:ap,batching_pars_vertex:cp,batching_vertex:lp,begin_vertex:up,beginnormal_vertex:hp,bsdfs:dp,iridescence_fragment:fp,bumpmap_pars_fragment:pp,clipping_planes_fragment:mp,clipping_planes_pars_fragment:gp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:xp,color_fragment:vp,color_pars_fragment:yp,color_pars_vertex:Mp,color_vertex:bp,common:Sp,cube_uv_reflection_fragment:Ep,defaultnormal_vertex:Tp,displacementmap_pars_vertex:wp,displacementmap_vertex:Ap,emissivemap_fragment:Rp,emissivemap_pars_fragment:Cp,colorspace_fragment:Lp,colorspace_pars_fragment:Pp,envmap_fragment:Ip,envmap_common_pars_fragment:Np,envmap_pars_fragment:Dp,envmap_pars_vertex:Up,envmap_physical_pars_fragment:jp,envmap_vertex:Op,fog_vertex:Fp,fog_pars_vertex:kp,fog_fragment:zp,fog_pars_fragment:Bp,gradientmap_pars_fragment:Hp,lightmap_fragment:Gp,lightmap_pars_fragment:Vp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:qp,lights_toon_fragment:Yp,lights_toon_pars_fragment:Zp,lights_phong_fragment:Kp,lights_phong_pars_fragment:$p,lights_physical_fragment:Jp,lights_physical_pars_fragment:Qp,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:cm,map_particle_fragment:lm,map_particle_pars_fragment:um,metalnessmap_fragment:hm,metalnessmap_pars_fragment:dm,morphcolor_vertex:fm,morphnormal_vertex:pm,morphtarget_pars_vertex:mm,morphtarget_vertex:gm,normal_fragment_begin:_m,normal_fragment_maps:xm,normal_pars_fragment:vm,normal_pars_vertex:ym,normal_vertex:Mm,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:wm,opaque_fragment:Am,packing:Rm,premultiplied_alpha_fragment:Cm,project_vertex:Lm,dithering_fragment:Pm,dithering_pars_fragment:Im,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Um,shadowmap_pars_vertex:Om,shadowmap_vertex:Fm,shadowmask_pars_fragment:km,skinbase_vertex:zm,skinning_pars_vertex:Bm,skinning_vertex:Hm,skinnormal_vertex:Gm,specularmap_fragment:Vm,specularmap_pars_fragment:Wm,tonemapping_fragment:Xm,tonemapping_pars_fragment:qm,transmission_fragment:jm,transmission_pars_fragment:Ym,uv_pars_fragment:Zm,uv_pars_vertex:Km,uv_vertex:$m,worldpos_vertex:Jm,background_vert:Qm,background_frag:eg,backgroundCube_vert:tg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:og,distanceRGBA_vert:ag,distanceRGBA_frag:cg,equirect_vert:lg,equirect_frag:ug,linedashed_vert:hg,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:_g,meshmatcap_frag:xg,meshnormal_vert:vg,meshnormal_frag:yg,meshphong_vert:Mg,meshphong_frag:bg,meshphysical_vert:Sg,meshphysical_frag:Eg,meshtoon_vert:Tg,meshtoon_frag:wg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Lg,sprite_vert:Pg,sprite_frag:Ig},xe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Mn={basic:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Bt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Bt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Bt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Bt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Bt([xe.points,xe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Bt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Bt([xe.common,xe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Bt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Bt([xe.sprite,xe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Bt([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Bt([xe.lights,xe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Mn.physical={uniforms:Bt([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Er={r:0,b:0,g:0};function Ng(s,e,t,n,i,r,o){const a=new Ie(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(m,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?_(a,c):x&&x.isColor&&(_(x,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===oo)?(u===void 0&&(u=new Qe(new gn(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:as(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=rt.getTransfer(x.colorSpace)!==ht,(h!==x||d!==x.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qe(new $s(2,2),new Mi({name:"BackgroundMaterial",uniforms:as(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=rt.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,p){m.getRGB(Er,dh(s)),n.buffers.color.setClear(Er.r,Er.g,Er.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(a,c)},render:g}}function Dg(s,e,t,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null);let l=c,u=!1;function h(N,k,P,z,B){let G=!1;if(o){const j=_(z,P,k);l!==j&&(l=j,f(l.object)),G=p(N,z,P,B),G&&v(N,z,P,B)}else{const j=k.wireframe===!0;(l.geometry!==z.id||l.program!==P.id||l.wireframe!==j)&&(l.geometry=z.id,l.program=P.id,l.wireframe=j,G=!0)}B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(G||u)&&(u=!1,C(N,k,P,z),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(N){return n.isWebGL2?s.bindVertexArray(N):r.bindVertexArrayOES(N)}function g(N){return n.isWebGL2?s.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function _(N,k,P){const z=P.wireframe===!0;let B=a[N.id];B===void 0&&(B={},a[N.id]=B);let G=B[k.id];G===void 0&&(G={},B[k.id]=G);let j=G[z];return j===void 0&&(j=m(d()),G[z]=j),j}function m(N){const k=[],P=[],z=[];for(let B=0;B<i;B++)k[B]=0,P[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:P,attributeDivisors:z,object:N,attributes:{},index:null}}function p(N,k,P,z){const B=l.attributes,G=k.attributes;let j=0;const F=P.getAttributes();for(const J in F)if(F[J].location>=0){const $=B[J];let le=G[J];if(le===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(le=N.instanceColor)),$===void 0||$.attribute!==le||le&&$.data!==le.data)return!0;j++}return l.attributesNum!==j||l.index!==z}function v(N,k,P,z){const B={},G=k.attributes;let j=0;const F=P.getAttributes();for(const J in F)if(F[J].location>=0){let $=G[J];$===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&($=N.instanceColor));const le={};le.attribute=$,$&&$.data&&(le.data=$.data),B[J]=le,j++}l.attributes=B,l.attributesNum=j,l.index=z}function x(){const N=l.newAttributes;for(let k=0,P=N.length;k<P;k++)N[k]=0}function y(N){E(N,0)}function E(N,k){const P=l.newAttributes,z=l.enabledAttributes,B=l.attributeDivisors;P[N]=1,z[N]===0&&(s.enableVertexAttribArray(N),z[N]=1),B[N]!==k&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,k),B[N]=k)}function b(){const N=l.newAttributes,k=l.enabledAttributes;for(let P=0,z=k.length;P<z;P++)k[P]!==N[P]&&(s.disableVertexAttribArray(P),k[P]=0)}function T(N,k,P,z,B,G,j){j===!0?s.vertexAttribIPointer(N,k,P,B,G):s.vertexAttribPointer(N,k,P,z,B,G)}function C(N,k,P,z){if(n.isWebGL2===!1&&(N.isInstancedMesh||z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();const B=z.attributes,G=P.getAttributes(),j=k.defaultAttributeValues;for(const F in G){const J=G[F];if(J.location>=0){let V=B[F];if(V===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),V!==void 0){const $=V.normalized,le=V.itemSize,fe=t.get(V);if(fe===void 0)continue;const he=fe.buffer,we=fe.type,Ae=fe.bytesPerElement,Me=n.isWebGL2===!0&&(we===s.INT||we===s.UNSIGNED_INT||V.gpuType===Yu);if(V.isInterleavedBufferAttribute){const Ee=V.data,U=Ee.stride,de=V.offset;if(Ee.isInstancedInterleavedBuffer){for(let Q=0;Q<J.locationSize;Q++)E(J.location+Q,Ee.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Q=0;Q<J.locationSize;Q++)y(J.location+Q);s.bindBuffer(s.ARRAY_BUFFER,he);for(let Q=0;Q<J.locationSize;Q++)T(J.location+Q,le/J.locationSize,we,$,U*Ae,(de+le/J.locationSize*Q)*Ae,Me)}else{if(V.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)E(J.location+Ee,V.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ee=0;Ee<J.locationSize;Ee++)y(J.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,he);for(let Ee=0;Ee<J.locationSize;Ee++)T(J.location+Ee,le/J.locationSize,we,$,le*Ae,le/J.locationSize*Ee*Ae,Me)}}else if(j!==void 0){const $=j[F];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(J.location,$);break;case 3:s.vertexAttrib3fv(J.location,$);break;case 4:s.vertexAttrib4fv(J.location,$);break;default:s.vertexAttrib1fv(J.location,$)}}}}b()}function M(){H();for(const N in a){const k=a[N];for(const P in k){const z=k[P];for(const B in z)g(z[B].object),delete z[B];delete k[P]}delete a[N]}}function S(N){if(a[N.id]===void 0)return;const k=a[N.id];for(const P in k){const z=k[P];for(const B in z)g(z[B].object),delete z[B];delete k[P]}delete a[N.id]}function I(N){for(const k in a){const P=a[k];if(P[N.id]===void 0)continue;const z=P[N.id];for(const B in z)g(z[B].object),delete z[B];delete P[N.id]}}function H(){q(),u=!0,l!==c&&(l=c,f(l.object))}function q(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:H,resetDefaultState:q,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:y,disableUnusedAttributes:b}}function Ug(s,e,t,n){const i=n.isWebGL2;let r;function o(u){r=u}function a(u,h){s.drawArrays(r,u,h),t.update(h,r,1)}function c(u,h,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,u,h,d),t.update(h,r,d)}function l(u,h,d){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Og(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,y=o||e.has("OES_texture_float"),E=x&&y,b=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:E,maxSamples:b}}function Fg(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Zn,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{const v=r?0:n,x=v*4;let y=p.clippingState||null;c.value=y,y=u(g,d,x,f);for(let E=0;E!==x;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function kg(s){let e=new WeakMap;function t(o,a){return a===pa?o.mapping=ts:a===ma&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===pa||a===ma)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Kf(c.height/2);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class $a extends fh{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ji=4,Tl=[.125,.215,.35,.446,.526,.582],fi=20,Vo=new $a,wl=new Ie;let Wo=null,Xo=0,qo=0;const hi=(1+Math.sqrt(5))/2,Xi=1/hi,Al=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,hi,Xi),new L(0,hi,-Xi),new L(Xi,0,hi),new L(-Xi,0,hi),new L(hi,Xi,0),new L(-hi,Xi,0)];class Rl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wo,Xo,qo),e.scissorTest=!1,Tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wo=this._renderer.getRenderTarget(),Xo=this._renderer.getActiveCubeFace(),qo=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Gs,format:ln,colorSpace:Et,depthBuffer:!1},i=Cl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(r)),this._blurMaterial=Bg(r,e,t)}return i}_compileMaterial(e){const t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,Vo)}_sceneToCubeUV(e,t,n,i){const a=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(wl),u.toneMapping=ei,u.autoClear=!1;const f=new Gt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new Qe(new gn,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(wl),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;Tr(i,v*x,p>2?x:0,x,x),u.setRenderTarget(i),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ts||e.mapping===ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ll());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Tr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Vo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Al[(i-1)%Al.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Qe(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):fi;m>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);const p=[];let v=0;for(let T=0;T<fi;++T){const C=T/_,M=Math.exp(-C*C/2);p.push(M),T===0?v+=M:T<m&&(v+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const y=this._sizeLods[i],E=3*y*(i>x-ji?i-x+ji:0),b=4*(this._cubeSize-y);Tr(t,E,b,3*y,2*y),c.setRenderTarget(t),c.render(h,Vo)}}function zg(s){const e=[],t=[],n=[];let i=s;const r=s-ji+1+Tl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-ji?c=Tl[o-s+ji-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,C=b>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(M,_*g*b),x.set(d,m*g*b);const S=[b,b,b,b,b,b];y.set(S,p*g*b)}const E=new pt;E.setAttribute("position",new ft(v,_)),E.setAttribute("uv",new ft(x,m)),E.setAttribute("faceIndex",new ft(y,p)),e.push(E),i>ji&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cl(s,e,t){const n=new yi(s,e,t);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Bg(s,e,t){const n=new Float32Array(fi),i=new L(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ll(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Pl(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qn,depthTest:!1,depthWrite:!1})}function Ja(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Hg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===pa||c===ma,u=c===ts||c===ns;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new Rl(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(l&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new Rl(s));const d=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Gg(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vg(s,e,t,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const g in d)e.update(d[g],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){const E=v[x+0],b=v[x+1],T=v[x+2];d.push(E,b,b,T,T,E)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const E=x+0,b=x+1,T=x+2;d.push(E,b,b,T,T,E)}}else return;const m=new(rh(d)?hh:uh)(d,1);m.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Wg(s,e,t,n){const i=n.isWebGL2;let r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function u(f,g){s.drawElements(r,g,a,f*c),t.update(g,r,1)}function h(f,g,_){if(_===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*c,_),t.update(g,r,_)}function d(f,g,_){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let p=0;for(let v=0;v<_;v++)p+=g[v];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function Xg(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function qg(s,e){return s[0]-e[0]}function jg(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Yg(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new ct,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,h){const d=l.morphTargetInfluences;if(e.isWebGL2===!0){const f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0;let _=r.get(u);if(_===void 0||_.count!==g){let N=function(){H.dispose(),r.delete(u),u.removeEventListener("dispose",N)};_!==void 0&&_.texture.dispose();const v=u.morphAttributes.position!==void 0,x=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,E=u.morphAttributes.position||[],b=u.morphAttributes.normal||[],T=u.morphAttributes.color||[];let C=0;v===!0&&(C=1),x===!0&&(C=2),y===!0&&(C=3);let M=u.attributes.position.count*C,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const I=new Float32Array(M*S*4*g),H=new ch(I,M,S,g);H.type=Fn,H.needsUpdate=!0;const q=C*4;for(let k=0;k<g;k++){const P=E[k],z=b[k],B=T[k],G=M*S*4*k;for(let j=0;j<P.count;j++){const F=j*q;v===!0&&(o.fromBufferAttribute(P,j),I[G+F+0]=o.x,I[G+F+1]=o.y,I[G+F+2]=o.z,I[G+F+3]=0),x===!0&&(o.fromBufferAttribute(z,j),I[G+F+4]=o.x,I[G+F+5]=o.y,I[G+F+6]=o.z,I[G+F+7]=0),y===!0&&(o.fromBufferAttribute(B,j),I[G+F+8]=o.x,I[G+F+9]=o.y,I[G+F+10]=o.z,I[G+F+11]=B.itemSize===4?o.w:1)}}_={count:g,texture:H,size:new ae(M,S)},r.set(u,_),u.addEventListener("dispose",N)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];const p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",p),h.getUniforms().setValue(s,"morphTargetInfluences",d),h.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{const f=d===void 0?0:d.length;let g=n[u.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[u.id]=g}for(let x=0;x<f;x++){const y=g[x];y[0]=x,y[1]=d[x]}g.sort(jg);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(qg);const _=u.morphAttributes.position,m=u.morphAttributes.normal;let p=0;for(let x=0;x<8;x++){const y=a[x],E=y[0],b=y[1];E!==Number.MAX_SAFE_INTEGER&&b?(_&&u.getAttribute("morphTarget"+x)!==_[E]&&u.setAttribute("morphTarget"+x,_[E]),m&&u.getAttribute("morphNormal"+x)!==m[E]&&u.setAttribute("morphNormal"+x,m[E]),i[x]=b,p+=b):(_&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),m&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),i[x]=0)}const v=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(s,"morphTargetBaseInfluence",v),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function Zg(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class gh extends Pt{constructor(e,t,n,i,r,o,a,c,l,u){if(u=u!==void 0?u:_i,u!==_i&&u!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===_i&&(n=$n),n===void 0&&u===ss&&(n=gi),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Lt,this.minFilter=c!==void 0?c:Lt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const _h=new Pt,xh=new gh(1,1);xh.compareFunction=sh;const vh=new ch,yh=new Nf,Mh=new ph,Il=[],Nl=[],Dl=new Float32Array(16),Ul=new Float32Array(9),Ol=new Float32Array(4);function ms(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Il[i];if(r===void 0&&(r=new Float32Array(i),Il[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Tt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function lo(s,e){let t=Nl[e];t===void 0&&(t=new Int32Array(e),Nl[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Kg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $g(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2fv(this.addr,e),wt(t,e)}}function Jg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;s.uniform3fv(this.addr,e),wt(t,e)}}function Qg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4fv(this.addr,e),wt(t,e)}}function e0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Ol.set(n),s.uniformMatrix2fv(this.addr,!1,Ol),wt(t,n)}}function t0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Ul.set(n),s.uniformMatrix3fv(this.addr,!1,Ul),wt(t,n)}}function n0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Dl.set(n),s.uniformMatrix4fv(this.addr,!1,Dl),wt(t,n)}}function i0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function s0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2iv(this.addr,e),wt(t,e)}}function r0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;s.uniform3iv(this.addr,e),wt(t,e)}}function o0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4iv(this.addr,e),wt(t,e)}}function a0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function c0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2uiv(this.addr,e),wt(t,e)}}function l0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;s.uniform3uiv(this.addr,e),wt(t,e)}}function u0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4uiv(this.addr,e),wt(t,e)}}function h0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?xh:_h;t.setTexture2D(e||r,i)}function d0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||yh,i)}function f0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Mh,i)}function p0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||vh,i)}function m0(s){switch(s){case 5126:return Kg;case 35664:return $g;case 35665:return Jg;case 35666:return Qg;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return o0;case 5125:return a0;case 36294:return c0;case 36295:return l0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(s,e){s.uniform1fv(this.addr,e)}function _0(s,e){const t=ms(e,this.size,2);s.uniform2fv(this.addr,t)}function x0(s,e){const t=ms(e,this.size,3);s.uniform3fv(this.addr,t)}function v0(s,e){const t=ms(e,this.size,4);s.uniform4fv(this.addr,t)}function y0(s,e){const t=ms(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function M0(s,e){const t=ms(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function b0(s,e){const t=ms(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function S0(s,e){s.uniform1iv(this.addr,e)}function E0(s,e){s.uniform2iv(this.addr,e)}function T0(s,e){s.uniform3iv(this.addr,e)}function w0(s,e){s.uniform4iv(this.addr,e)}function A0(s,e){s.uniform1uiv(this.addr,e)}function R0(s,e){s.uniform2uiv(this.addr,e)}function C0(s,e){s.uniform3uiv(this.addr,e)}function L0(s,e){s.uniform4uiv(this.addr,e)}function P0(s,e,t){const n=this.cache,i=e.length,r=lo(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||_h,r[o])}function I0(s,e,t){const n=this.cache,i=e.length,r=lo(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||yh,r[o])}function N0(s,e,t){const n=this.cache,i=e.length,r=lo(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Mh,r[o])}function D0(s,e,t){const n=this.cache,i=e.length,r=lo(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||vh,r[o])}function U0(s){switch(s){case 5126:return g0;case 35664:return _0;case 35665:return x0;case 35666:return v0;case 35674:return y0;case 35675:return M0;case 35676:return b0;case 5124:case 35670:return S0;case 35667:case 35671:return E0;case 35668:case 35672:return T0;case 35669:case 35673:return w0;case 5125:return A0;case 36294:return R0;case 36295:return C0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return I0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return D0}}class O0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m0(t.type)}}class F0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U0(t.type)}}class k0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const jo=/(\w+)(\])?(\[|\.)?/g;function Fl(s,e){s.seq.push(e),s.map[e.id]=e}function z0(s,e,t){const n=s.name,i=n.length;for(jo.lastIndex=0;;){const r=jo.exec(n),o=jo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Fl(t,l===void 0?new O0(a,s,e):new F0(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new k0(a),Fl(t,h)),t=h}}}class Br{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);z0(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function kl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const B0=37297;let H0=0;function G0(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function V0(s){const e=rt.getPrimaries(rt.workingColorSpace),t=rt.getPrimaries(s);let n;switch(e===t?n="":e===qr&&t===Xr?n="LinearDisplayP3ToLinearSRGB":e===Xr&&t===qr&&(n="LinearSRGBToLinearDisplayP3"),s){case Et:case ao:return[n,"LinearTransferOETF"];case dt:case qa:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function zl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+G0(s.getShaderSource(e),o)}else return i}function W0(s,e){const t=V0(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function X0(s,e){let t;switch(e){case Bd:t="Linear";break;case Hd:t="Reinhard";break;case Gd:t="OptimizedCineon";break;case Vd:t="ACESFilmic";break;case Xd:t="AgX";break;case Wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function q0(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Yi).join(`
`)}function j0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Yi).join(`
`)}function Y0(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z0(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Yi(s){return s!==""}function Bl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const K0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ma(s){return s.replace(K0,J0)}const $0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function J0(s,e){let t=Be[e];if(t===void 0){const n=$0.get(e);if(n!==void 0)t=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ma(t)}const Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(s){return s.replace(Q0,e_)}function e_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Vl(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function t_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===pd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function n_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function i_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ns:e="ENVMAP_MODE_REFRACTION";break}return e}function s_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Xu:e="ENVMAP_BLENDING_MULTIPLY";break;case kd:e="ENVMAP_BLENDING_MIX";break;case zd:e="ENVMAP_BLENDING_ADD";break}return e}function r_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function o_(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=t_(t),l=n_(t),u=i_(t),h=s_(t),d=r_(t),f=t.isWebGL2?"":q0(t),g=j0(t),_=Y0(r),m=i.createProgram();let p,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Yi).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Yi).join(`
`),v.length>0&&(v+=`
`)):(p=[Vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),v=[f,Vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?Be.tonemapping_pars_fragment:"",t.toneMapping!==ei?X0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,W0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yi).join(`
`)),o=Ma(o),o=Bl(o,t),o=Hl(o,t),a=Ma(a),a=Bl(a,t),a=Hl(a,t),o=Gl(o),a=Gl(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const y=x+p+o,E=x+v+a,b=kl(i,i.VERTEX_SHADER,y),T=kl(i,i.FRAGMENT_SHADER,E);i.attachShader(m,b),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function C(H){if(s.debug.checkShaderErrors){const q=i.getProgramInfoLog(m).trim(),N=i.getShaderInfoLog(b).trim(),k=i.getShaderInfoLog(T).trim();let P=!0,z=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,b,T);else{const B=zl(i,b,"vertex"),G=zl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+q+`
`+B+`
`+G)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(N===""||k==="")&&(z=!1);z&&(H.diagnostics={runnable:P,programLog:q,vertexShader:{log:N,prefix:p},fragmentShader:{log:k,prefix:v}})}i.deleteShader(b),i.deleteShader(T),M=new Br(i,m),S=Z0(i,m)}let M;this.getUniforms=function(){return M===void 0&&C(this),M};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,B0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=T,this}let a_=0;class c_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new l_(e),t.set(e,n)),n}}class l_{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}}function u_(s,e,t,n,i,r,o){const a=new Za,c=new c_,l=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function m(M,S,I,H,q){const N=H.fog,k=q.geometry,P=M.isMeshStandardMaterial?H.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||P),B=z&&z.mapping===oo?z.image.height:null,G=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const j=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,F=j!==void 0?j.length:0;let J=0;k.morphAttributes.position!==void 0&&(J=1),k.morphAttributes.normal!==void 0&&(J=2),k.morphAttributes.color!==void 0&&(J=3);let V,$,le,fe;if(G){const Ot=Mn[G];V=Ot.vertexShader,$=Ot.fragmentShader}else V=M.vertexShader,$=M.fragmentShader,c.update(M),le=c.getVertexShaderID(M),fe=c.getFragmentShaderID(M);const he=s.getRenderTarget(),we=q.isInstancedMesh===!0,Ae=q.isBatchedMesh===!0,Me=!!M.map,Ee=!!M.matcap,U=!!z,de=!!M.aoMap,Q=!!M.lightMap,oe=!!M.bumpMap,ee=!!M.normalMap,Re=!!M.displacementMap,ye=!!M.emissiveMap,A=!!M.metalnessMap,w=!!M.roughnessMap,X=M.anisotropy>0,re=M.clearcoat>0,ne=M.iridescence>0,te=M.sheen>0,Te=M.transmission>0,ve=X&&!!M.anisotropyMap,be=re&&!!M.clearcoatMap,Ne=re&&!!M.clearcoatNormalMap,Fe=re&&!!M.clearcoatRoughnessMap,ie=ne&&!!M.iridescenceMap,We=ne&&!!M.iridescenceThicknessMap,D=te&&!!M.sheenColorMap,se=te&&!!M.sheenRoughnessMap,_e=!!M.specularMap,ue=!!M.specularColorMap,Ce=!!M.specularIntensityMap,Xe=Te&&!!M.transmissionMap,Je=Te&&!!M.thicknessMap,Ge=!!M.gradientMap,ge=!!M.alphaMap,O=M.alphaTest>0,pe=!!M.alphaHash,me=!!M.extensions,De=!!k.attributes.uv1,Le=!!k.attributes.uv2,nt=!!k.attributes.uv3;let it=ei;return M.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(it=s.toneMapping),{isWebGL2:u,shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:V,fragmentShader:$,defines:M.defines,customVertexShaderID:le,customFragmentShaderID:fe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ae,instancing:we,instancingColor:we&&q.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Et,map:Me,matcap:Ee,envMap:U,envMapMode:U&&z.mapping,envMapCubeUVHeight:B,aoMap:de,lightMap:Q,bumpMap:oe,normalMap:ee,displacementMap:d&&Re,emissiveMap:ye,normalMapObjectSpace:ee&&M.normalMapType===of,normalMapTangentSpace:ee&&M.normalMapType===ih,metalnessMap:A,roughnessMap:w,anisotropy:X,anisotropyMap:ve,clearcoat:re,clearcoatMap:be,clearcoatNormalMap:Ne,clearcoatRoughnessMap:Fe,iridescence:ne,iridescenceMap:ie,iridescenceThicknessMap:We,sheen:te,sheenColorMap:D,sheenRoughnessMap:se,specularMap:_e,specularColorMap:ue,specularIntensityMap:Ce,transmission:Te,transmissionMap:Xe,thicknessMap:Je,gradientMap:Ge,opaque:M.transparent===!1&&M.blending===mi,alphaMap:ge,alphaTest:O,alphaHash:pe,combine:M.combine,mapUv:Me&&_(M.map.channel),aoMapUv:de&&_(M.aoMap.channel),lightMapUv:Q&&_(M.lightMap.channel),bumpMapUv:oe&&_(M.bumpMap.channel),normalMapUv:ee&&_(M.normalMap.channel),displacementMapUv:Re&&_(M.displacementMap.channel),emissiveMapUv:ye&&_(M.emissiveMap.channel),metalnessMapUv:A&&_(M.metalnessMap.channel),roughnessMapUv:w&&_(M.roughnessMap.channel),anisotropyMapUv:ve&&_(M.anisotropyMap.channel),clearcoatMapUv:be&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:We&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:D&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:se&&_(M.sheenRoughnessMap.channel),specularMapUv:_e&&_(M.specularMap.channel),specularColorMapUv:ue&&_(M.specularColorMap.channel),specularIntensityMapUv:Ce&&_(M.specularIntensityMap.channel),transmissionMapUv:Xe&&_(M.transmissionMap.channel),thicknessMapUv:Je&&_(M.thicknessMap.channel),alphaMapUv:ge&&_(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ee||X),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,vertexUv1s:De,vertexUv2s:Le,vertexUv3s:nt,pointsUvs:q.isPoints===!0&&!!k.attributes.uv&&(Me||ge),fog:!!N,useFog:M.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:q.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===ht,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xt,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:me&&M.extensions.derivatives===!0,extensionFragDepth:me&&M.extensions.fragDepth===!0,extensionDrawBuffers:me&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const I in M.defines)S.push(I),S.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(v(S,M),x(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function v(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function y(M){const S=g[M.type];let I;if(S){const H=Mn[S];I=qf.clone(H.uniforms)}else I=M.uniforms;return I}function E(M,S){let I;for(let H=0,q=l.length;H<q;H++){const N=l[H];if(N.cacheKey===S){I=N,++I.usedTimes;break}}return I===void 0&&(I=new o_(s,S,M,r),l.push(I)),I}function b(M){if(--M.usedTimes===0){const S=l.indexOf(M);l[S]=l[l.length-1],l.pop(),M.destroy()}}function T(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:C}}function h_(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function d_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Wl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Xl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||d_),n.length>1&&n.sort(d||Wl),i.length>1&&i.sort(d||Wl)}function u(){for(let h=e,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function f_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Xl,s.set(n,[o])):i>=r.length?(o=new Xl,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function p_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function m_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let g_=0;function __(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function x_(s,e){const t=new p_,n=m_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new L);const r=new L,o=new He,a=new He;function c(u,h){let d=0,f=0,g=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let _=0,m=0,p=0,v=0,x=0,y=0,E=0,b=0,T=0,C=0,M=0;u.sort(__);const S=h===!0?Math.PI:1;for(let H=0,q=u.length;H<q;H++){const N=u[H],k=N.color,P=N.intensity,z=N.distance,B=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=k.r*P*S,f+=k.g*P*S,g+=k.b*P*S;else if(N.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(N.sh.coefficients[G],P);M++}else if(N.isDirectionalLight){const G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity*S),N.castShadow){const j=N.shadow,F=n.get(N);F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.directionalShadow[_]=F,i.directionalShadowMap[_]=B,i.directionalShadowMatrix[_]=N.shadow.matrix,y++}i.directional[_]=G,_++}else if(N.isSpotLight){const G=t.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(k).multiplyScalar(P*S),G.distance=z,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,i.spot[p]=G;const j=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,j.updateMatrices(N),N.castShadow&&C++),i.spotLightMatrix[p]=j.matrix,N.castShadow){const F=n.get(N);F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.spotShadow[p]=F,i.spotShadowMap[p]=B,b++}p++}else if(N.isRectAreaLight){const G=t.get(N);G.color.copy(k).multiplyScalar(P),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),i.rectArea[v]=G,v++}else if(N.isPointLight){const G=t.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity*S),G.distance=N.distance,G.decay=N.decay,N.castShadow){const j=N.shadow,F=n.get(N);F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,F.shadowCameraNear=j.camera.near,F.shadowCameraFar=j.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=N.shadow.matrix,E++}i.point[m]=G,m++}else if(N.isHemisphereLight){const G=t.get(N);G.skyColor.copy(N.color).multiplyScalar(P*S),G.groundColor.copy(N.groundColor).multiplyScalar(P*S),i.hemi[x]=G,x++}}v>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;const I=i.hash;(I.directionalLength!==_||I.pointLength!==m||I.spotLength!==p||I.rectAreaLength!==v||I.hemiLength!==x||I.numDirectionalShadows!==y||I.numPointShadows!==E||I.numSpotShadows!==b||I.numSpotMaps!==T||I.numLightProbes!==M)&&(i.directional.length=_,i.spot.length=p,i.rectArea.length=v,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=b+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=M,I.directionalLength=_,I.pointLength=m,I.spotLength=p,I.rectAreaLength=v,I.hemiLength=x,I.numDirectionalShadows=y,I.numPointShadows=E,I.numSpotShadows=b,I.numSpotMaps=T,I.numLightProbes=M,i.version=g_++)}function l(u,h){let d=0,f=0,g=0,_=0,m=0;const p=h.matrixWorldInverse;for(let v=0,x=u.length;v<x;v++){const y=u[v];if(y.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(y.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const E=i.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function ql(s,e){const t=new x_(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(h){n.push(h)}function a(h){i.push(h)}function c(h){t.setup(n,h)}function l(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function v_(s,e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let c;return a===void 0?(c=new ql(s,e),t.set(r,[c])):o>=a.length?(c=new ql(s,e),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}class y_ extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class M_ extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function E_(s,e,t){let n=new Ka;const i=new ae,r=new ae,o=new ct,a=new y_({depthPacking:rf}),c=new M_,l={},u=t.maxTextureSize,h={[Bn]:jt,[jt]:Bn,[Xt]:Xt},d=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:b_,fragmentShader:S_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new pt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Qe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wu;let p=this.type;this.render=function(b,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const M=s.getRenderTarget(),S=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Qn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const q=p!==On&&this.type===On,N=p===On&&this.type!==On;for(let k=0,P=b.length;k<P;k++){const z=b[k],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const G=B.getFrameExtents();if(i.multiply(G),r.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/G.x),i.x=r.x*G.x,B.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/G.y),i.y=r.y*G.y,B.mapSize.y=r.y)),B.map===null||q===!0||N===!0){const F=this.type!==On?{minFilter:Lt,magFilter:Lt}:{};B.map!==null&&B.map.dispose(),B.map=new yi(i.x,i.y,F),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const j=B.getViewportCount();for(let F=0;F<j;F++){const J=B.getViewport(F);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),H.viewport(o),B.updateMatrices(z,F),n=B.getFrustum(),y(T,C,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===On&&v(B,C),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,S,I)};function v(b,T){const C=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new yi(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,C,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,C,f,_,null)}function x(b,T,C,M){let S=null;const I=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)S=I;else if(S=C.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const H=S.uuid,q=T.uuid;let N=l[H];N===void 0&&(N={},l[H]=N);let k=N[q];k===void 0&&(k=S.clone(),N[q]=k,T.addEventListener("dispose",E)),S=k}if(S.visible=T.visible,S.wireframe=T.wireframe,M===On?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=s.properties.get(S);H.light=C}return S}function y(b,T,C,M,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===On)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const q=e.update(b),N=b.material;if(Array.isArray(N)){const k=q.groups;for(let P=0,z=k.length;P<z;P++){const B=k[P],G=N[B.materialIndex];if(G&&G.visible){const j=x(b,G,M,S);b.onBeforeShadow(s,b,T,C,q,j,B),s.renderBufferDirect(C,null,q,j,b,B),b.onAfterShadow(s,b,T,C,q,j,B)}}}else if(N.visible){const k=x(b,N,M,S);b.onBeforeShadow(s,b,T,C,q,k,null),s.renderBufferDirect(C,null,q,k,b,null),b.onAfterShadow(s,b,T,C,q,k,null)}}const H=b.children;for(let q=0,N=H.length;q<N;q++)y(H[q],T,C,M,S)}function E(b){b.target.removeEventListener("dispose",E);for(const C in l){const M=l[C],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function T_(s,e,t){const n=t.isWebGL2;function i(){let O=!1;const pe=new ct;let me=null;const De=new ct(0,0,0,0);return{setMask:function(Le){me!==Le&&!O&&(s.colorMask(Le,Le,Le,Le),me=Le)},setLocked:function(Le){O=Le},setClear:function(Le,nt,it,At,Ot){Ot===!0&&(Le*=At,nt*=At,it*=At),pe.set(Le,nt,it,At),De.equals(pe)===!1&&(s.clearColor(Le,nt,it,At),De.copy(pe))},reset:function(){O=!1,me=null,De.set(-1,0,0,0)}}}function r(){let O=!1,pe=null,me=null,De=null;return{setTest:function(Le){Le?Ae(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(Le){pe!==Le&&!O&&(s.depthMask(Le),pe=Le)},setFunc:function(Le){if(me!==Le){switch(Le){case Pd:s.depthFunc(s.NEVER);break;case Id:s.depthFunc(s.ALWAYS);break;case Nd:s.depthFunc(s.LESS);break;case Gr:s.depthFunc(s.LEQUAL);break;case Dd:s.depthFunc(s.EQUAL);break;case Ud:s.depthFunc(s.GEQUAL);break;case Od:s.depthFunc(s.GREATER);break;case Fd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=Le}},setLocked:function(Le){O=Le},setClear:function(Le){De!==Le&&(s.clearDepth(Le),De=Le)},reset:function(){O=!1,pe=null,me=null,De=null}}}function o(){let O=!1,pe=null,me=null,De=null,Le=null,nt=null,it=null,At=null,Ot=null;return{setTest:function(lt){O||(lt?Ae(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!O&&(s.stencilMask(lt),pe=lt)},setFunc:function(lt,Ft,xn){(me!==lt||De!==Ft||Le!==xn)&&(s.stencilFunc(lt,Ft,xn),me=lt,De=Ft,Le=xn)},setOp:function(lt,Ft,xn){(nt!==lt||it!==Ft||At!==xn)&&(s.stencilOp(lt,Ft,xn),nt=lt,it=Ft,At=xn)},setLocked:function(lt){O=lt},setClear:function(lt){Ot!==lt&&(s.clearStencil(lt),Ot=lt)},reset:function(){O=!1,pe=null,me=null,De=null,Le=null,nt=null,it=null,At=null,Ot=null}}}const a=new i,c=new r,l=new o,u=new WeakMap,h=new WeakMap;let d={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,y=null,E=null,b=null,T=null,C=null,M=new Ie(0,0,0),S=0,I=!1,H=null,q=null,N=null,k=null,P=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=G>=1):j.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=G>=2);let F=null,J={};const V=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),le=new ct().fromArray(V),fe=new ct().fromArray($);function he(O,pe,me,De){const Le=new Uint8Array(4),nt=s.createTexture();s.bindTexture(O,nt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<me;it++)n&&(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)?s.texImage3D(pe,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(pe+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return nt}const we={};we[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(we[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ae(s.DEPTH_TEST),c.setFunc(Gr),ye(!1),A(Tc),Ae(s.CULL_FACE),ee(Qn);function Ae(O){d[O]!==!0&&(s.enable(O),d[O]=!0)}function Me(O){d[O]!==!1&&(s.disable(O),d[O]=!1)}function Ee(O,pe){return f[O]!==pe?(s.bindFramebuffer(O,pe),f[O]=pe,n&&(O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=pe),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=pe)),!0):!1}function U(O,pe){let me=_,De=!1;if(O)if(me=g.get(pe),me===void 0&&(me=[],g.set(pe,me)),O.isWebGLMultipleRenderTargets){const Le=O.texture;if(me.length!==Le.length||me[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,it=Le.length;nt<it;nt++)me[nt]=s.COLOR_ATTACHMENT0+nt;me.length=Le.length,De=!0}}else me[0]!==s.COLOR_ATTACHMENT0&&(me[0]=s.COLOR_ATTACHMENT0,De=!0);else me[0]!==s.BACK&&(me[0]=s.BACK,De=!0);De&&(t.isWebGL2?s.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function de(O){return m!==O?(s.useProgram(O),m=O,!0):!1}const Q={[di]:s.FUNC_ADD,[gd]:s.FUNC_SUBTRACT,[_d]:s.FUNC_REVERSE_SUBTRACT};if(n)Q[Cc]=s.MIN,Q[Lc]=s.MAX;else{const O=e.get("EXT_blend_minmax");O!==null&&(Q[Cc]=O.MIN_EXT,Q[Lc]=O.MAX_EXT)}const oe={[xd]:s.ZERO,[vd]:s.ONE,[yd]:s.SRC_COLOR,[da]:s.SRC_ALPHA,[wd]:s.SRC_ALPHA_SATURATE,[Ed]:s.DST_COLOR,[bd]:s.DST_ALPHA,[Md]:s.ONE_MINUS_SRC_COLOR,[fa]:s.ONE_MINUS_SRC_ALPHA,[Td]:s.ONE_MINUS_DST_COLOR,[Sd]:s.ONE_MINUS_DST_ALPHA,[Ad]:s.CONSTANT_COLOR,[Rd]:s.ONE_MINUS_CONSTANT_COLOR,[Cd]:s.CONSTANT_ALPHA,[Ld]:s.ONE_MINUS_CONSTANT_ALPHA};function ee(O,pe,me,De,Le,nt,it,At,Ot,lt){if(O===Qn){p===!0&&(Me(s.BLEND),p=!1);return}if(p===!1&&(Ae(s.BLEND),p=!0),O!==md){if(O!==v||lt!==I){if((x!==di||b!==di)&&(s.blendEquation(s.FUNC_ADD),x=di,b=di),lt)switch(O){case mi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wc:s.blendFunc(s.ONE,s.ONE);break;case Ac:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ac:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,E=null,T=null,C=null,M.set(0,0,0),S=0,v=O,I=lt}return}Le=Le||pe,nt=nt||me,it=it||De,(pe!==x||Le!==b)&&(s.blendEquationSeparate(Q[pe],Q[Le]),x=pe,b=Le),(me!==y||De!==E||nt!==T||it!==C)&&(s.blendFuncSeparate(oe[me],oe[De],oe[nt],oe[it]),y=me,E=De,T=nt,C=it),(At.equals(M)===!1||Ot!==S)&&(s.blendColor(At.r,At.g,At.b,Ot),M.copy(At),S=Ot),v=O,I=!1}function Re(O,pe){O.side===Xt?Me(s.CULL_FACE):Ae(s.CULL_FACE);let me=O.side===jt;pe&&(me=!me),ye(me),O.blending===mi&&O.transparent===!1?ee(Qn):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);const De=O.stencilWrite;l.setTest(De),De&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),X(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ae(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(O){H!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),H=O)}function A(O){O!==dd?(Ae(s.CULL_FACE),O!==q&&(O===Tc?s.cullFace(s.BACK):O===fd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),q=O}function w(O){O!==N&&(B&&s.lineWidth(O),N=O)}function X(O,pe,me){O?(Ae(s.POLYGON_OFFSET_FILL),(k!==pe||P!==me)&&(s.polygonOffset(pe,me),k=pe,P=me)):Me(s.POLYGON_OFFSET_FILL)}function re(O){O?Ae(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function ne(O){O===void 0&&(O=s.TEXTURE0+z-1),F!==O&&(s.activeTexture(O),F=O)}function te(O,pe,me){me===void 0&&(F===null?me=s.TEXTURE0+z-1:me=F);let De=J[me];De===void 0&&(De={type:void 0,texture:void 0},J[me]=De),(De.type!==O||De.texture!==pe)&&(F!==me&&(s.activeTexture(me),F=me),s.bindTexture(O,pe||we[O]),De.type=O,De.texture=pe)}function Te(){const O=J[F];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ve(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(O){le.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),le.copy(O))}function Xe(O){fe.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),fe.copy(O))}function Je(O,pe){let me=h.get(pe);me===void 0&&(me=new WeakMap,h.set(pe,me));let De=me.get(O);De===void 0&&(De=s.getUniformBlockIndex(pe,O.name),me.set(O,De))}function Ge(O,pe){const De=h.get(pe).get(O);u.get(pe)!==De&&(s.uniformBlockBinding(pe,De,O.__bindingPointIndex),u.set(pe,De))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},F=null,J={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,y=null,E=null,b=null,T=null,C=null,M=new Ie(0,0,0),S=0,I=!1,H=null,q=null,N=null,k=null,P=null,le.set(0,0,s.canvas.width,s.canvas.height),fe.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ae,disable:Me,bindFramebuffer:Ee,drawBuffers:U,useProgram:de,setBlending:ee,setMaterial:Re,setFlipSided:ye,setCullFace:A,setLineWidth:w,setPolygonOffset:X,setScissorTest:re,activeTexture:ne,bindTexture:te,unbindTexture:Te,compressedTexImage2D:ve,compressedTexImage3D:be,texImage2D:_e,texImage3D:ue,updateUBOMapping:Je,uniformBlockBinding:Ge,texStorage2D:D,texStorage3D:se,texSubImage2D:Ne,texSubImage3D:Fe,compressedTexSubImage2D:ie,compressedTexSubImage3D:We,scissor:Ce,viewport:Xe,reset:ge}}function w_(s,e,t,n,i,r,o){const a=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return f?new OffscreenCanvas(A,w):Ws("canvas")}function _(A,w,X,re){let ne=1;if((A.width>re||A.height>re)&&(ne=re/Math.max(A.width,A.height)),ne<1||w===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const te=w?Yr:Math.floor,Te=te(ne*A.width),ve=te(ne*A.height);h===void 0&&(h=g(Te,ve));const be=X?g(Te,ve):h;return be.width=Te,be.height=ve,be.getContext("2d").drawImage(A,0,0,Te,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Te+"x"+ve+")."),be}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return ya(A.width)&&ya(A.height)}function p(A){return a?!1:A.wrapS!==cn||A.wrapT!==cn||A.minFilter!==Lt&&A.minFilter!==Wt}function v(A,w){return A.generateMipmaps&&w&&A.minFilter!==Lt&&A.minFilter!==Wt}function x(A){s.generateMipmap(A)}function y(A,w,X,re,ne=!1){if(a===!1)return w;if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let te=w;if(w===s.RED&&(X===s.FLOAT&&(te=s.R32F),X===s.HALF_FLOAT&&(te=s.R16F),X===s.UNSIGNED_BYTE&&(te=s.R8)),w===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(te=s.R8UI),X===s.UNSIGNED_SHORT&&(te=s.R16UI),X===s.UNSIGNED_INT&&(te=s.R32UI),X===s.BYTE&&(te=s.R8I),X===s.SHORT&&(te=s.R16I),X===s.INT&&(te=s.R32I)),w===s.RG&&(X===s.FLOAT&&(te=s.RG32F),X===s.HALF_FLOAT&&(te=s.RG16F),X===s.UNSIGNED_BYTE&&(te=s.RG8)),w===s.RGBA){const Te=ne?Wr:rt.getTransfer(re);X===s.FLOAT&&(te=s.RGBA32F),X===s.HALF_FLOAT&&(te=s.RGBA16F),X===s.UNSIGNED_BYTE&&(te=Te===ht?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function E(A,w,X){return v(A,X)===!0||A.isFramebufferTexture&&A.minFilter!==Lt&&A.minFilter!==Wt?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function b(A){return A===Lt||A===ga||A===zr?s.NEAREST:s.LINEAR}function T(A){const w=A.target;w.removeEventListener("dispose",T),M(w),w.isVideoTexture&&u.delete(w)}function C(A){const w=A.target;w.removeEventListener("dispose",C),I(w)}function M(A){const w=n.get(A);if(w.__webglInit===void 0)return;const X=A.source,re=d.get(X);if(re){const ne=re[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(A),Object.keys(re).length===0&&d.delete(X)}n.remove(A)}function S(A){const w=n.get(A);s.deleteTexture(w.__webglTexture);const X=A.source,re=d.get(X);delete re[w.__cacheKey],o.memory.textures--}function I(A){const w=A.texture,X=n.get(A),re=n.get(w);if(re.__webglTexture!==void 0&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(X.__webglFramebuffer[ne]))for(let te=0;te<X.__webglFramebuffer[ne].length;te++)s.deleteFramebuffer(X.__webglFramebuffer[ne][te]);else s.deleteFramebuffer(X.__webglFramebuffer[ne]);X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer[ne])}else{if(Array.isArray(X.__webglFramebuffer))for(let ne=0;ne<X.__webglFramebuffer.length;ne++)s.deleteFramebuffer(X.__webglFramebuffer[ne]);else s.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&s.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let ne=0;ne<X.__webglColorRenderbuffer.length;ne++)X.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(X.__webglColorRenderbuffer[ne]);X.__webglDepthRenderbuffer&&s.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ne=0,te=w.length;ne<te;ne++){const Te=n.get(w[ne]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(w[ne])}n.remove(w),n.remove(A)}let H=0;function q(){H=0}function N(){const A=H;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),H+=1,A}function k(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function P(A,w){const X=n.get(A);if(A.isVideoTexture&&Re(A),A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){const re=A.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(X,A,w);return}}t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+w)}function z(A,w){const X=n.get(A);if(A.version>0&&X.__version!==A.version){le(X,A,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+w)}function B(A,w){const X=n.get(A);if(A.version>0&&X.__version!==A.version){le(X,A,w);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+w)}function G(A,w){const X=n.get(A);if(A.version>0&&X.__version!==A.version){fe(X,A,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+w)}const j={[is]:s.REPEAT,[cn]:s.CLAMP_TO_EDGE,[Vr]:s.MIRRORED_REPEAT},F={[Lt]:s.NEAREST,[ga]:s.NEAREST_MIPMAP_NEAREST,[zr]:s.NEAREST_MIPMAP_LINEAR,[Wt]:s.LINEAR,[ju]:s.LINEAR_MIPMAP_NEAREST,[vi]:s.LINEAR_MIPMAP_LINEAR},J={[af]:s.NEVER,[ff]:s.ALWAYS,[cf]:s.LESS,[sh]:s.LEQUAL,[lf]:s.EQUAL,[df]:s.GEQUAL,[uf]:s.GREATER,[hf]:s.NOTEQUAL};function V(A,w,X){if(X?(s.texParameteri(A,s.TEXTURE_WRAP_S,j[w.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,j[w.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,j[w.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,F[w.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,F[w.minFilter])):(s.texParameteri(A,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(A,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(w.wrapS!==cn||w.wrapT!==cn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(A,s.TEXTURE_MAG_FILTER,b(w.magFilter)),s.texParameteri(A,s.TEXTURE_MIN_FILTER,b(w.minFilter)),w.minFilter!==Lt&&w.minFilter!==Wt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const re=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===Lt||w.minFilter!==zr&&w.minFilter!==vi||w.type===Fn&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===Gs&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(s.texParameterf(A,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function $(A,w){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",T));const re=w.source;let ne=d.get(re);ne===void 0&&(ne={},d.set(re,ne));const te=k(w);if(te!==A.__cacheKey){ne[te]===void 0&&(ne[te]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ne[te].usedTimes++;const Te=ne[A.__cacheKey];Te!==void 0&&(ne[A.__cacheKey].usedTimes--,Te.usedTimes===0&&S(w)),A.__cacheKey=te,A.__webglTexture=ne[te].texture}return X}function le(A,w,X){let re=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=s.TEXTURE_3D);const ne=$(A,w),te=w.source;t.bindTexture(re,A.__webglTexture,s.TEXTURE0+X);const Te=n.get(te);if(te.version!==Te.__version||ne===!0){t.activeTexture(s.TEXTURE0+X);const ve=rt.getPrimaries(rt.workingColorSpace),be=w.colorSpace===un?null:rt.getPrimaries(w.colorSpace),Ne=w.colorSpace===un||ve===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Fe=p(w)&&m(w.image)===!1;let ie=_(w.image,Fe,!1,i.maxTextureSize);ie=ye(w,ie);const We=m(ie)||a,D=r.convert(w.format,w.colorSpace);let se=r.convert(w.type),_e=y(w.internalFormat,D,se,w.colorSpace,w.isVideoTexture);V(re,w,We);let ue;const Ce=w.mipmaps,Xe=a&&w.isVideoTexture!==!0&&_e!==eh,Je=Te.__version===void 0||ne===!0,Ge=E(w,ie,We);if(w.isDepthTexture)_e=s.DEPTH_COMPONENT,a?w.type===Fn?_e=s.DEPTH_COMPONENT32F:w.type===$n?_e=s.DEPTH_COMPONENT24:w.type===gi?_e=s.DEPTH24_STENCIL8:_e=s.DEPTH_COMPONENT16:w.type===Fn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===_i&&_e===s.DEPTH_COMPONENT&&w.type!==Xa&&w.type!==$n&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=$n,se=r.convert(w.type)),w.format===ss&&_e===s.DEPTH_COMPONENT&&(_e=s.DEPTH_STENCIL,w.type!==gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=gi,se=r.convert(w.type))),Je&&(Xe?t.texStorage2D(s.TEXTURE_2D,1,_e,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,_e,ie.width,ie.height,0,D,se,null));else if(w.isDataTexture)if(Ce.length>0&&We){Xe&&Je&&t.texStorage2D(s.TEXTURE_2D,Ge,_e,Ce[0].width,Ce[0].height);for(let ge=0,O=Ce.length;ge<O;ge++)ue=Ce[ge],Xe?t.texSubImage2D(s.TEXTURE_2D,ge,0,0,ue.width,ue.height,D,se,ue.data):t.texImage2D(s.TEXTURE_2D,ge,_e,ue.width,ue.height,0,D,se,ue.data);w.generateMipmaps=!1}else Xe?(Je&&t.texStorage2D(s.TEXTURE_2D,Ge,_e,ie.width,ie.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,D,se,ie.data)):t.texImage2D(s.TEXTURE_2D,0,_e,ie.width,ie.height,0,D,se,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Xe&&Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,_e,Ce[0].width,Ce[0].height,ie.depth);for(let ge=0,O=Ce.length;ge<O;ge++)ue=Ce[ge],w.format!==ln?D!==null?Xe?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,ue.width,ue.height,ie.depth,D,ue.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,_e,ue.width,ue.height,ie.depth,0,ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,ue.width,ue.height,ie.depth,D,se,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,_e,ue.width,ue.height,ie.depth,0,D,se,ue.data)}else{Xe&&Je&&t.texStorage2D(s.TEXTURE_2D,Ge,_e,Ce[0].width,Ce[0].height);for(let ge=0,O=Ce.length;ge<O;ge++)ue=Ce[ge],w.format!==ln?D!==null?Xe?t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,ue.width,ue.height,D,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,_e,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?t.texSubImage2D(s.TEXTURE_2D,ge,0,0,ue.width,ue.height,D,se,ue.data):t.texImage2D(s.TEXTURE_2D,ge,_e,ue.width,ue.height,0,D,se,ue.data)}else if(w.isDataArrayTexture)Xe?(Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ge,_e,ie.width,ie.height,ie.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,D,se,ie.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,_e,ie.width,ie.height,ie.depth,0,D,se,ie.data);else if(w.isData3DTexture)Xe?(Je&&t.texStorage3D(s.TEXTURE_3D,Ge,_e,ie.width,ie.height,ie.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,D,se,ie.data)):t.texImage3D(s.TEXTURE_3D,0,_e,ie.width,ie.height,ie.depth,0,D,se,ie.data);else if(w.isFramebufferTexture){if(Je)if(Xe)t.texStorage2D(s.TEXTURE_2D,Ge,_e,ie.width,ie.height);else{let ge=ie.width,O=ie.height;for(let pe=0;pe<Ge;pe++)t.texImage2D(s.TEXTURE_2D,pe,_e,ge,O,0,D,se,null),ge>>=1,O>>=1}}else if(Ce.length>0&&We){Xe&&Je&&t.texStorage2D(s.TEXTURE_2D,Ge,_e,Ce[0].width,Ce[0].height);for(let ge=0,O=Ce.length;ge<O;ge++)ue=Ce[ge],Xe?t.texSubImage2D(s.TEXTURE_2D,ge,0,0,D,se,ue):t.texImage2D(s.TEXTURE_2D,ge,_e,D,se,ue);w.generateMipmaps=!1}else Xe?(Je&&t.texStorage2D(s.TEXTURE_2D,Ge,_e,ie.width,ie.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,D,se,ie)):t.texImage2D(s.TEXTURE_2D,0,_e,D,se,ie);v(w,We)&&x(re),Te.__version=te.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function fe(A,w,X){if(w.image.length!==6)return;const re=$(A,w),ne=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+X);const te=n.get(ne);if(ne.version!==te.__version||re===!0){t.activeTexture(s.TEXTURE0+X);const Te=rt.getPrimaries(rt.workingColorSpace),ve=w.colorSpace===un?null:rt.getPrimaries(w.colorSpace),be=w.colorSpace===un||Te===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,Fe=w.image[0]&&w.image[0].isDataTexture,ie=[];for(let ge=0;ge<6;ge++)!Ne&&!Fe?ie[ge]=_(w.image[ge],!1,!0,i.maxCubemapSize):ie[ge]=Fe?w.image[ge].image:w.image[ge],ie[ge]=ye(w,ie[ge]);const We=ie[0],D=m(We)||a,se=r.convert(w.format,w.colorSpace),_e=r.convert(w.type),ue=y(w.internalFormat,se,_e,w.colorSpace),Ce=a&&w.isVideoTexture!==!0,Xe=te.__version===void 0||re===!0;let Je=E(w,We,D);V(s.TEXTURE_CUBE_MAP,w,D);let Ge;if(Ne){Ce&&Xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,ue,We.width,We.height);for(let ge=0;ge<6;ge++){Ge=ie[ge].mipmaps;for(let O=0;O<Ge.length;O++){const pe=Ge[O];w.format!==ln?se!==null?Ce?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O,0,0,pe.width,pe.height,se,pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O,ue,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O,0,0,pe.width,pe.height,se,_e,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O,ue,pe.width,pe.height,0,se,_e,pe.data)}}}else{Ge=w.mipmaps,Ce&&Xe&&(Ge.length>0&&Je++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,ue,ie[0].width,ie[0].height));for(let ge=0;ge<6;ge++)if(Fe){Ce?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ie[ge].width,ie[ge].height,se,_e,ie[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,ie[ge].width,ie[ge].height,0,se,_e,ie[ge].data);for(let O=0;O<Ge.length;O++){const me=Ge[O].image[ge].image;Ce?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O+1,0,0,me.width,me.height,se,_e,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O+1,ue,me.width,me.height,0,se,_e,me.data)}}else{Ce?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,se,_e,ie[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ue,se,_e,ie[ge]);for(let O=0;O<Ge.length;O++){const pe=Ge[O];Ce?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O+1,0,0,se,_e,pe.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O+1,ue,se,_e,pe.image[ge])}}}v(w,D)&&x(s.TEXTURE_CUBE_MAP),te.__version=ne.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function he(A,w,X,re,ne,te){const Te=r.convert(X.format,X.colorSpace),ve=r.convert(X.type),be=y(X.internalFormat,Te,ve,X.colorSpace);if(!n.get(w).__hasExternalTextures){const Fe=Math.max(1,w.width>>te),ie=Math.max(1,w.height>>te);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,te,be,Fe,ie,w.depth,0,Te,ve,null):t.texImage2D(ne,te,be,Fe,ie,0,Te,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),ee(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,ne,n.get(X).__webglTexture,0,oe(w)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,ne,n.get(X).__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(A,w,X){if(s.bindRenderbuffer(s.RENDERBUFFER,A),w.depthBuffer&&!w.stencilBuffer){let re=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||ee(w)){const ne=w.depthTexture;ne&&ne.isDepthTexture&&(ne.type===Fn?re=s.DEPTH_COMPONENT32F:ne.type===$n&&(re=s.DEPTH_COMPONENT24));const te=oe(w);ee(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,re,w.width,w.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,te,re,w.width,w.height)}else s.renderbufferStorage(s.RENDERBUFFER,re,w.width,w.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,A)}else if(w.depthBuffer&&w.stencilBuffer){const re=oe(w);X&&ee(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,s.DEPTH24_STENCIL8,w.width,w.height):ee(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,s.DEPTH24_STENCIL8,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,A)}else{const re=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ne=0;ne<re.length;ne++){const te=re[ne],Te=r.convert(te.format,te.colorSpace),ve=r.convert(te.type),be=y(te.internalFormat,Te,ve,te.colorSpace),Ne=oe(w);X&&ee(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,be,w.width,w.height):ee(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,be,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,be,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),P(w.depthTexture,0);const re=n.get(w.depthTexture).__webglTexture,ne=oe(w);if(w.depthTexture.format===_i)ee(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(w.depthTexture.format===ss)ee(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Me(A){const w=n.get(A),X=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Ae(w.__webglFramebuffer,A)}else if(X){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]=s.createRenderbuffer(),we(w.__webglDepthbuffer[re],A,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=s.createRenderbuffer(),we(w.__webglDepthbuffer,A,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(A,w,X){const re=n.get(A);w!==void 0&&he(re.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Me(A)}function U(A){const w=A.texture,X=n.get(A),re=n.get(w);A.addEventListener("dispose",C),A.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=w.version,o.memory.textures++);const ne=A.isWebGLCubeRenderTarget===!0,te=A.isWebGLMultipleRenderTargets===!0,Te=m(A)||a;if(ne){X.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(a&&w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[ve]=[];for(let be=0;be<w.mipmaps.length;be++)X.__webglFramebuffer[ve][be]=s.createFramebuffer()}else X.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)X.__webglFramebuffer[ve]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(te)if(i.drawBuffers){const ve=A.texture;for(let be=0,Ne=ve.length;be<Ne;be++){const Fe=n.get(ve[be]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&ee(A)===!1){const ve=te?w:[w];X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let be=0;be<ve.length;be++){const Ne=ve[be];X.__webglColorRenderbuffer[be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[be]);const Fe=r.convert(Ne.format,Ne.colorSpace),ie=r.convert(Ne.type),We=y(Ne.internalFormat,Fe,ie,Ne.colorSpace,A.isXRRenderTarget===!0),D=oe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,D,We,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,X.__webglColorRenderbuffer[be])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),we(X.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),V(s.TEXTURE_CUBE_MAP,w,Te);for(let ve=0;ve<6;ve++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)he(X.__webglFramebuffer[ve][be],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,be);else he(X.__webglFramebuffer[ve],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);v(w,Te)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){const ve=A.texture;for(let be=0,Ne=ve.length;be<Ne;be++){const Fe=ve[be],ie=n.get(Fe);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),V(s.TEXTURE_2D,Fe,Te),he(X.__webglFramebuffer,A,Fe,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,0),v(Fe,Te)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?ve=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ve,re.__webglTexture),V(ve,w,Te),a&&w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)he(X.__webglFramebuffer[be],A,w,s.COLOR_ATTACHMENT0,ve,be);else he(X.__webglFramebuffer,A,w,s.COLOR_ATTACHMENT0,ve,0);v(w,Te)&&x(ve),t.unbindTexture()}A.depthBuffer&&Me(A)}function de(A){const w=m(A)||a,X=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let re=0,ne=X.length;re<ne;re++){const te=X[re];if(v(te,w)){const Te=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ve=n.get(te).__webglTexture;t.bindTexture(Te,ve),x(Te),t.unbindTexture()}}}function Q(A){if(a&&A.samples>0&&ee(A)===!1){const w=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],X=A.width,re=A.height;let ne=s.COLOR_BUFFER_BIT;const te=[],Te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(A),be=A.isWebGLMultipleRenderTargets===!0;if(be)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){te.push(s.COLOR_ATTACHMENT0+Ne),A.depthBuffer&&te.push(Te);const Fe=ve.__ignoreDepthValues!==void 0?ve.__ignoreDepthValues:!1;if(Fe===!1&&(A.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),be&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne]),Fe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Te]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Te])),be){const ie=n.get(w[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,X,re,0,0,X,re,ne,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),be)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne]);const Fe=n.get(w[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}}function oe(A){return Math.min(i.maxSamples,A.samples)}function ee(A){const w=n.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(A){const w=o.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function ye(A,w){const X=A.colorSpace,re=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===va||X!==Et&&X!==un&&(rt.getTransfer(X)===ht?a===!1?e.has("EXT_sRGB")===!0&&re===ln?(A.format=va,A.minFilter=Wt,A.generateMipmaps=!1):w=oh.sRGBToLinear(w):(re!==ln||ne!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}this.allocateTextureUnit=N,this.resetTextureUnits=q,this.setTexture2D=P,this.setTexture2DArray=z,this.setTexture3D=B,this.setTextureCube=G,this.rebindTextures=Ee,this.setupRenderTarget=U,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ee}function A_(s,e,t){const n=t.isWebGL2;function i(r,o=un){let a;const c=rt.getTransfer(o);if(r===ti)return s.UNSIGNED_BYTE;if(r===Zu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Ku)return s.UNSIGNED_SHORT_5_5_5_1;if(r===jd)return s.BYTE;if(r===Yd)return s.SHORT;if(r===Xa)return s.UNSIGNED_SHORT;if(r===Yu)return s.INT;if(r===$n)return s.UNSIGNED_INT;if(r===Fn)return s.FLOAT;if(r===Gs)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Zd)return s.ALPHA;if(r===ln)return s.RGBA;if(r===Kd)return s.LUMINANCE;if(r===$d)return s.LUMINANCE_ALPHA;if(r===_i)return s.DEPTH_COMPONENT;if(r===ss)return s.DEPTH_STENCIL;if(r===va)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Jd)return s.RED;if(r===$u)return s.RED_INTEGER;if(r===Qd)return s.RG;if(r===Ju)return s.RG_INTEGER;if(r===Qu)return s.RGBA_INTEGER;if(r===yo||r===Mo||r===bo||r===So)if(c===ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===yo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===So)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===yo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Mo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===So)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ic||r===Nc||r===Dc||r===Uc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Ic)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Dc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Uc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===eh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Oc||r===Fc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Oc)return c===ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Fc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===kc||r===zc||r===Bc||r===Hc||r===Gc||r===Vc||r===Wc||r===Xc||r===qc||r===jc||r===Yc||r===Zc||r===Kc||r===$c)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===kc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Bc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Hc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Gc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Wc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Xc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===jc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Kc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$c)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Eo||r===Jc||r===Qc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Eo)return c===ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Qc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ef||r===el||r===tl||r===nl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Eo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===el)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===tl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===gi?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class R_ extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class It extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const C_={type:"move"};class Yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class L_ extends wi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=t.getContextAttributes();let m=null,p=null;const v=[],x=[],y=new ae;let E=null;const b=new Ht;b.layers.enable(1),b.viewport=new ct;const T=new Ht;T.layers.enable(2),T.viewport=new ct;const C=[b,T],M=new R_;M.layers.enable(1),M.layers.enable(2);let S=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=v[V];return $===void 0&&($=new Yo,v[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=v[V];return $===void 0&&($=new Yo,v[V]=$),$.getGripSpace()},this.getHand=function(V){let $=v[V];return $===void 0&&($=new Yo,v[V]=$),$.getHandSpace()};function H(V){const $=x.indexOf(V.inputSource);if($===-1)return;const le=v[$];le!==void 0&&(le.update(V.inputSource,V.frame,l||o),le.dispatchEvent({type:V.type,data:V.inputSource}))}function q(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",N);for(let V=0;V<v.length;V++){const $=x[V];$!==null&&(x[V]=null,v[V].disconnect($))}S=null,I=null,e.setRenderTarget(m),f=null,d=null,h=null,i=null,p=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",q),i.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const $={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new yi(f.framebufferWidth,f.framebufferHeight,{format:ln,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let $=null,le=null,fe=null;_.depth&&(fe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?ss:_i,le=_.stencil?gi:$n);const he={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(he),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new yi(d.textureWidth,d.textureHeight,{format:ln,type:ti,depthTexture:new gh(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const we=e.properties.get(p);we.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function N(V){for(let $=0;$<V.removed.length;$++){const le=V.removed[$],fe=x.indexOf(le);fe>=0&&(x[fe]=null,v[fe].disconnect(le))}for(let $=0;$<V.added.length;$++){const le=V.added[$];let fe=x.indexOf(le);if(fe===-1){for(let we=0;we<v.length;we++)if(we>=x.length){x.push(le),fe=we;break}else if(x[we]===null){x[we]=le,fe=we;break}if(fe===-1)break}const he=v[fe];he&&he.connect(le)}}const k=new L,P=new L;function z(V,$,le){k.setFromMatrixPosition($.matrixWorld),P.setFromMatrixPosition(le.matrixWorld);const fe=k.distanceTo(P),he=$.projectionMatrix.elements,we=le.projectionMatrix.elements,Ae=he[14]/(he[10]-1),Me=he[14]/(he[10]+1),Ee=(he[9]+1)/he[5],U=(he[9]-1)/he[5],de=(he[8]-1)/he[0],Q=(we[8]+1)/we[0],oe=Ae*de,ee=Ae*Q,Re=fe/(-de+Q),ye=Re*-de;$.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(ye),V.translateZ(Re),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();const A=Ae+Re,w=Me+Re,X=oe-ye,re=ee+(fe-ye),ne=Ee*Me/w*A,te=U*Me/w*A;V.projectionMatrix.makePerspective(X,re,ne,te,A,w),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function B(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;M.near=T.near=b.near=V.near,M.far=T.far=b.far=V.far,(S!==M.near||I!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,I=M.far);const $=V.parent,le=M.cameras;B(M,$);for(let fe=0;fe<le.length;fe++)B(le[fe],$);le.length===2?z(M,b,T):M.projectionMatrix.copy(b.projectionMatrix),G(V,M,$)};function G(V,$,le){le===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(le.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=os*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let j=null;function F(V,$){if(u=$.getViewerPose(l||o),g=$,u!==null){const le=u.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let fe=!1;le.length!==M.cameras.length&&(M.cameras.length=0,fe=!0);for(let he=0;he<le.length;he++){const we=le[he];let Ae=null;if(f!==null)Ae=f.getViewport(we);else{const Ee=h.getViewSubImage(d,we);Ae=Ee.viewport,he===0&&(e.setRenderTargetTextures(p,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),e.setRenderTarget(p))}let Me=C[he];Me===void 0&&(Me=new Ht,Me.layers.enable(he),Me.viewport=new ct,C[he]=Me),Me.matrix.fromArray(we.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(we.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),he===0&&(M.matrix.copy(Me.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),fe===!0&&M.cameras.push(Me)}}for(let le=0;le<v.length;le++){const fe=x[le],he=v[le];fe!==null&&he!==void 0&&he.update(fe,$,l||o)}j&&j(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const J=new mh;J.setAnimationLoop(F),this.setAnimationLoop=function(V){j=V},this.dispose=function(){}}}function P_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function I_(s,e,t,n){let i={},r={},o=[];const a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function l(v,x){let y=i[v.id];y===void 0&&(g(v),y=u(v),i[v.id]=y,v.addEventListener("dispose",m));const E=x.program;n.updateUBOMapping(v,E);const b=e.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function u(v){const x=h();v.__bindingPointIndex=x;const y=s.createBuffer(),E=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const x=i[v.id],y=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let b=0,T=y.length;b<T;b++){const C=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,S=C.length;M<S;M++){const I=C[M];if(f(I,b,M,E)===!0){const H=I.__offset,q=Array.isArray(I.value)?I.value:[I.value];let N=0;for(let k=0;k<q.length;k++){const P=q[k],z=_(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,s.bufferSubData(s.UNIFORM_BUFFER,H+N,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,x,y,E){const b=v.value,T=x+"_"+y;if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:E[T]=b.clone(),!0;{const C=E[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return E[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(v){const x=v.uniforms;let y=0;const E=16;for(let T=0,C=x.length;T<C;T++){const M=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,I=M.length;S<I;S++){const H=M[S],q=Array.isArray(H.value)?H.value:[H.value];for(let N=0,k=q.length;N<k;N++){const P=q[N],z=_(P),B=y%E;B!==0&&E-B<z.boundary&&(y+=E-B),H.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=z.storage}}}const b=y%E;return b>0&&(y+=E-b),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class bh{constructor(e={}){const{canvas:t=Rf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this._useLegacyLights=!1,this.toneMapping=ei,this.toneMappingExposure=1;const x=this;let y=!1,E=0,b=0,T=null,C=-1,M=null;const S=new ct,I=new ct;let H=null;const q=new Ie(0);let N=0,k=t.width,P=t.height,z=1,B=null,G=null;const j=new ct(0,0,k,P),F=new ct(0,0,k,P);let J=!1;const V=new Ka;let $=!1,le=!1,fe=null;const he=new He,we=new ae,Ae=new L,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ee(){return T===null?z:1}let U=n;function de(R,W){for(let Z=0;Z<R.length;Z++){const K=R[Z],Y=t.getContext(K,W);if(Y!==null)return Y}return null}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wa}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){const W=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&W.shift(),U=de(W,R),U===null)throw de(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Q,oe,ee,Re,ye,A,w,X,re,ne,te,Te,ve,be,Ne,Fe,ie,We,D,se,_e,ue,Ce,Xe;function Je(){Q=new Gg(U),oe=new Og(U,Q,e),Q.init(oe),ue=new A_(U,Q,oe),ee=new T_(U,Q,oe),Re=new Xg(U),ye=new h_,A=new w_(U,Q,ee,ye,oe,ue,Re),w=new kg(x),X=new Hg(x),re=new Qf(U,oe),Ce=new Dg(U,Q,re,oe),ne=new Vg(U,re,Re,Ce),te=new Zg(U,ne,re,Re),D=new Yg(U,oe,A),Fe=new Fg(ye),Te=new u_(x,w,X,Q,oe,Ce,Fe),ve=new P_(x,ye),be=new f_,Ne=new v_(Q,oe),We=new Ng(x,w,X,ee,te,d,c),ie=new E_(x,te,oe),Xe=new I_(U,Re,oe,ee),se=new Ug(U,Q,Re,oe),_e=new Wg(U,Q,Re,oe),Re.programs=Te.programs,x.capabilities=oe,x.extensions=Q,x.properties=ye,x.renderLists=be,x.shadowMap=ie,x.state=ee,x.info=Re}Je();const Ge=new L_(x,U);this.xr=Ge,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=Q.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Q.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(k,P,!1))},this.getSize=function(R){return R.set(k,P)},this.setSize=function(R,W,Z=!0){if(Ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,P=W,t.width=Math.floor(R*z),t.height=Math.floor(W*z),Z===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(k*z,P*z).floor()},this.setDrawingBufferSize=function(R,W,Z){k=R,P=W,z=Z,t.width=Math.floor(R*Z),t.height=Math.floor(W*Z),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(S)},this.getViewport=function(R){return R.copy(j)},this.setViewport=function(R,W,Z,K){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,W,Z,K),ee.viewport(S.copy(j).multiplyScalar(z).floor())},this.getScissor=function(R){return R.copy(F)},this.setScissor=function(R,W,Z,K){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,W,Z,K),ee.scissor(I.copy(F).multiplyScalar(z).floor())},this.getScissorTest=function(){return J},this.setScissorTest=function(R){ee.setScissorTest(J=R)},this.setOpaqueSort=function(R){B=R},this.setTransparentSort=function(R){G=R},this.getClearColor=function(R){return R.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor.apply(We,arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha.apply(We,arguments)},this.clear=function(R=!0,W=!0,Z=!0){let K=0;if(R){let Y=!1;if(T!==null){const Se=T.texture.format;Y=Se===Qu||Se===Ju||Se===$u}if(Y){const Se=T.texture.type,Pe=Se===ti||Se===$n||Se===Xa||Se===gi||Se===Zu||Se===Ku,Ue=We.getClearColor(),Oe=We.getClearAlpha(),Ve=Ue.r,ke=Ue.g,ze=Ue.b;Pe?(f[0]=Ve,f[1]=ke,f[2]=ze,f[3]=Oe,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=Ve,g[1]=ke,g[2]=ze,g[3]=Oe,U.clearBufferiv(U.COLOR,0,g))}else K|=U.COLOR_BUFFER_BIT}W&&(K|=U.DEPTH_BUFFER_BIT),Z&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),be.dispose(),Ne.dispose(),ye.dispose(),w.dispose(),X.dispose(),te.dispose(),Ce.dispose(),Xe.dispose(),Te.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",Ot),Ge.removeEventListener("sessionend",lt),fe&&(fe.dispose(),fe=null),Ft.stop()};function ge(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const R=Re.autoReset,W=ie.enabled,Z=ie.autoUpdate,K=ie.needsUpdate,Y=ie.type;Je(),Re.autoReset=R,ie.enabled=W,ie.autoUpdate=Z,ie.needsUpdate=K,ie.type=Y}function pe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function me(R){const W=R.target;W.removeEventListener("dispose",me),De(W)}function De(R){Le(R),ye.remove(R)}function Le(R){const W=ye.get(R).programs;W!==void 0&&(W.forEach(function(Z){Te.releaseProgram(Z)}),R.isShaderMaterial&&Te.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,Z,K,Y,Se){W===null&&(W=Me);const Pe=Y.isMesh&&Y.matrixWorld.determinant()<0,Ue=cd(R,W,Z,K,Y);ee.setMaterial(K,Pe);let Oe=Z.index,Ve=1;if(K.wireframe===!0){if(Oe=ne.getWireframeAttribute(Z),Oe===void 0)return;Ve=2}const ke=Z.drawRange,ze=Z.attributes.position;let yt=ke.start*Ve,Kt=(ke.start+ke.count)*Ve;Se!==null&&(yt=Math.max(yt,Se.start*Ve),Kt=Math.min(Kt,(Se.start+Se.count)*Ve)),Oe!==null?(yt=Math.max(yt,0),Kt=Math.min(Kt,Oe.count)):ze!=null&&(yt=Math.max(yt,0),Kt=Math.min(Kt,ze.count));const Rt=Kt-yt;if(Rt<0||Rt===1/0)return;Ce.setup(Y,K,Ue,Z,Oe);let Cn,gt=se;if(Oe!==null&&(Cn=re.get(Oe),gt=_e,gt.setIndex(Cn)),Y.isMesh)K.wireframe===!0?(ee.setLineWidth(K.wireframeLinewidth*Ee()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(Y.isLine){let qe=K.linewidth;qe===void 0&&(qe=1),ee.setLineWidth(qe*Ee()),Y.isLineSegments?gt.setMode(U.LINES):Y.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else Y.isPoints?gt.setMode(U.POINTS):Y.isSprite&&gt.setMode(U.TRIANGLES);if(Y.isBatchedMesh)gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)gt.renderInstances(yt,Rt,Y.count);else if(Z.isInstancedBufferGeometry){const qe=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,go=Math.min(Z.instanceCount,qe);gt.renderInstances(yt,Rt,go)}else gt.render(yt,Rt)};function nt(R,W,Z){R.transparent===!0&&R.side===Xt&&R.forceSinglePass===!1?(R.side=jt,R.needsUpdate=!0,ir(R,W,Z),R.side=Bn,R.needsUpdate=!0,ir(R,W,Z),R.side=Xt):ir(R,W,Z)}this.compile=function(R,W,Z=null){Z===null&&(Z=R),m=Ne.get(Z),m.init(),v.push(m),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),R!==Z&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(x._useLegacyLights);const K=new Set;return R.traverse(function(Y){const Se=Y.material;if(Se)if(Array.isArray(Se))for(let Pe=0;Pe<Se.length;Pe++){const Ue=Se[Pe];nt(Ue,Z,Y),K.add(Ue)}else nt(Se,Z,Y),K.add(Se)}),v.pop(),m=null,K},this.compileAsync=function(R,W,Z=null){const K=this.compile(R,W,Z);return new Promise(Y=>{function Se(){if(K.forEach(function(Pe){ye.get(Pe).currentProgram.isReady()&&K.delete(Pe)}),K.size===0){Y(R);return}setTimeout(Se,10)}Q.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let it=null;function At(R){it&&it(R)}function Ot(){Ft.stop()}function lt(){Ft.start()}const Ft=new mh;Ft.setAnimationLoop(At),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(R){it=R,Ge.setAnimationLoop(R),R===null?Ft.stop():Ft.start()},Ge.addEventListener("sessionstart",Ot),Ge.addEventListener("sessionend",lt),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(W),W=Ge.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,W,T),m=Ne.get(R,v.length),m.init(),v.push(m),he.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V.setFromProjectionMatrix(he),le=this.localClippingEnabled,$=Fe.init(this.clippingPlanes,le),_=be.get(R,p.length),_.init(),p.push(_),xn(R,W,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(B,G),this.info.render.frame++,$===!0&&Fe.beginShadows();const Z=m.state.shadowsArray;if(ie.render(Z,R,W),$===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),We.render(_,R),m.setupLights(x._useLegacyLights),W.isArrayCamera){const K=W.cameras;for(let Y=0,Se=K.length;Y<Se;Y++){const Pe=K[Y];vc(_,R,Pe,Pe.viewport)}}else vc(_,R,W);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(x,R,W),Ce.resetDefaultState(),C=-1,M=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function xn(R,W,Z,K){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){K&&Ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(he);const Pe=te.update(R),Ue=R.material;Ue.visible&&_.push(R,Pe,Ue,Z,Ae.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){const Pe=te.update(R),Ue=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ae.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ae.copy(Pe.boundingSphere.center)),Ae.applyMatrix4(R.matrixWorld).applyMatrix4(he)),Array.isArray(Ue)){const Oe=Pe.groups;for(let Ve=0,ke=Oe.length;Ve<ke;Ve++){const ze=Oe[Ve],yt=Ue[ze.materialIndex];yt&&yt.visible&&_.push(R,Pe,yt,Z,Ae.z,ze)}}else Ue.visible&&_.push(R,Pe,Ue,Z,Ae.z,null)}}const Se=R.children;for(let Pe=0,Ue=Se.length;Pe<Ue;Pe++)xn(Se[Pe],W,Z,K)}function vc(R,W,Z,K){const Y=R.opaque,Se=R.transmissive,Pe=R.transparent;m.setupLightsView(Z),$===!0&&Fe.setGlobalState(x.clippingPlanes,Z),Se.length>0&&ad(Y,Se,W,Z),K&&ee.viewport(S.copy(K)),Y.length>0&&nr(Y,W,Z),Se.length>0&&nr(Se,W,Z),Pe.length>0&&nr(Pe,W,Z),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function ad(R,W,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;const Se=oe.isWebGL2;fe===null&&(fe=new yi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Gs:ti,minFilter:vi,samples:Se?4:0})),x.getDrawingBufferSize(we),Se?fe.setSize(we.x,we.y):fe.setSize(Yr(we.x),Yr(we.y));const Pe=x.getRenderTarget();x.setRenderTarget(fe),x.getClearColor(q),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear();const Ue=x.toneMapping;x.toneMapping=ei,nr(R,Z,K),A.updateMultisampleRenderTarget(fe),A.updateRenderTargetMipmap(fe);let Oe=!1;for(let Ve=0,ke=W.length;Ve<ke;Ve++){const ze=W[Ve],yt=ze.object,Kt=ze.geometry,Rt=ze.material,Cn=ze.group;if(Rt.side===Xt&&yt.layers.test(K.layers)){const gt=Rt.side;Rt.side=jt,Rt.needsUpdate=!0,yc(yt,Z,K,Kt,Rt,Cn),Rt.side=gt,Rt.needsUpdate=!0,Oe=!0}}Oe===!0&&(A.updateMultisampleRenderTarget(fe),A.updateRenderTargetMipmap(fe)),x.setRenderTarget(Pe),x.setClearColor(q,N),x.toneMapping=Ue}function nr(R,W,Z){const K=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,Se=R.length;Y<Se;Y++){const Pe=R[Y],Ue=Pe.object,Oe=Pe.geometry,Ve=K===null?Pe.material:K,ke=Pe.group;Ue.layers.test(Z.layers)&&yc(Ue,W,Z,Oe,Ve,ke)}}function yc(R,W,Z,K,Y,Se){R.onBeforeRender(x,W,Z,K,Y,Se),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(x,W,Z,K,R,Se),Y.transparent===!0&&Y.side===Xt&&Y.forceSinglePass===!1?(Y.side=jt,Y.needsUpdate=!0,x.renderBufferDirect(Z,W,K,Y,R,Se),Y.side=Bn,Y.needsUpdate=!0,x.renderBufferDirect(Z,W,K,Y,R,Se),Y.side=Xt):x.renderBufferDirect(Z,W,K,Y,R,Se),R.onAfterRender(x,W,Z,K,Y,Se)}function ir(R,W,Z){W.isScene!==!0&&(W=Me);const K=ye.get(R),Y=m.state.lights,Se=m.state.shadowsArray,Pe=Y.state.version,Ue=Te.getParameters(R,Y.state,Se,W,Z),Oe=Te.getProgramCacheKey(Ue);let Ve=K.programs;K.environment=R.isMeshStandardMaterial?W.environment:null,K.fog=W.fog,K.envMap=(R.isMeshStandardMaterial?X:w).get(R.envMap||K.environment),Ve===void 0&&(R.addEventListener("dispose",me),Ve=new Map,K.programs=Ve);let ke=Ve.get(Oe);if(ke!==void 0){if(K.currentProgram===ke&&K.lightsStateVersion===Pe)return bc(R,Ue),ke}else Ue.uniforms=Te.getUniforms(R),R.onBuild(Z,Ue,x),R.onBeforeCompile(Ue,x),ke=Te.acquireProgram(Ue,Oe),Ve.set(Oe,ke),K.uniforms=Ue.uniforms;const ze=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=Fe.uniform),bc(R,Ue),K.needsLights=ud(R),K.lightsStateVersion=Pe,K.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.directionalShadowMap.value=Y.state.directionalShadowMap,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotShadowMap.value=Y.state.spotShadowMap,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMap.value=Y.state.pointShadowMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=ke,K.uniformsList=null,ke}function Mc(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=Br.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function bc(R,W){const Z=ye.get(R);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function cd(R,W,Z,K,Y){W.isScene!==!0&&(W=Me),A.resetTextureUnits();const Se=W.fog,Pe=K.isMeshStandardMaterial?W.environment:null,Ue=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Et,Oe=(K.isMeshStandardMaterial?X:w).get(K.envMap||Pe),Ve=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ke=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!Z.morphAttributes.position,yt=!!Z.morphAttributes.normal,Kt=!!Z.morphAttributes.color;let Rt=ei;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Rt=x.toneMapping);const Cn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gt=Cn!==void 0?Cn.length:0,qe=ye.get(K),go=m.state.lights;if($===!0&&(le===!0||R!==M)){const rn=R===M&&K.id===C;Fe.setState(K,R,rn)}let vt=!1;K.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==go.state.version||qe.outputColorSpace!==Ue||Y.isBatchedMesh&&qe.batching===!1||!Y.isBatchedMesh&&qe.batching===!0||Y.isInstancedMesh&&qe.instancing===!1||!Y.isInstancedMesh&&qe.instancing===!0||Y.isSkinnedMesh&&qe.skinning===!1||!Y.isSkinnedMesh&&qe.skinning===!0||Y.isInstancedMesh&&qe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&qe.instancingColor===!1&&Y.instanceColor!==null||qe.envMap!==Oe||K.fog===!0&&qe.fog!==Se||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Fe.numPlanes||qe.numIntersection!==Fe.numIntersection)||qe.vertexAlphas!==Ve||qe.vertexTangents!==ke||qe.morphTargets!==ze||qe.morphNormals!==yt||qe.morphColors!==Kt||qe.toneMapping!==Rt||oe.isWebGL2===!0&&qe.morphTargetsCount!==gt)&&(vt=!0):(vt=!0,qe.__version=K.version);let si=qe.currentProgram;vt===!0&&(si=ir(K,W,Y));let Sc=!1,vs=!1,_o=!1;const Nt=si.getUniforms(),ri=qe.uniforms;if(ee.useProgram(si.program)&&(Sc=!0,vs=!0,_o=!0),K.id!==C&&(C=K.id,vs=!0),Sc||M!==R){Nt.setValue(U,"projectionMatrix",R.projectionMatrix),Nt.setValue(U,"viewMatrix",R.matrixWorldInverse);const rn=Nt.map.cameraPosition;rn!==void 0&&rn.setValue(U,Ae.setFromMatrixPosition(R.matrixWorld)),oe.logarithmicDepthBuffer&&Nt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Nt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,vs=!0,_o=!0)}if(Y.isSkinnedMesh){Nt.setOptional(U,Y,"bindMatrix"),Nt.setOptional(U,Y,"bindMatrixInverse");const rn=Y.skeleton;rn&&(oe.floatVertexTextures?(rn.boneTexture===null&&rn.computeBoneTexture(),Nt.setValue(U,"boneTexture",rn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Nt.setOptional(U,Y,"batchingTexture"),Nt.setValue(U,"batchingTexture",Y._matricesTexture,A));const xo=Z.morphAttributes;if((xo.position!==void 0||xo.normal!==void 0||xo.color!==void 0&&oe.isWebGL2===!0)&&D.update(Y,Z,si),(vs||qe.receiveShadow!==Y.receiveShadow)&&(qe.receiveShadow=Y.receiveShadow,Nt.setValue(U,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ri.envMap.value=Oe,ri.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),vs&&(Nt.setValue(U,"toneMappingExposure",x.toneMappingExposure),qe.needsLights&&ld(ri,_o),Se&&K.fog===!0&&ve.refreshFogUniforms(ri,Se),ve.refreshMaterialUniforms(ri,K,z,P,fe),Br.upload(U,Mc(qe),ri,A)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Br.upload(U,Mc(qe),ri,A),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Nt.setValue(U,"center",Y.center),Nt.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Nt.setValue(U,"normalMatrix",Y.normalMatrix),Nt.setValue(U,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const rn=K.uniformsGroups;for(let vo=0,hd=rn.length;vo<hd;vo++)if(oe.isWebGL2){const Ec=rn[vo];Xe.update(Ec,si),Xe.bind(Ec,si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return si}function ld(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function ud(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,W,Z){ye.get(R.texture).__webglTexture=W,ye.get(R.depthTexture).__webglTexture=Z;const K=ye.get(R);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,W){const Z=ye.get(R);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,Z=0){T=R,E=W,b=Z;let K=!0,Y=null,Se=!1,Pe=!1;if(R){const Oe=ye.get(R);Oe.__useDefaultFramebuffer!==void 0?(ee.bindFramebuffer(U.FRAMEBUFFER,null),K=!1):Oe.__webglFramebuffer===void 0?A.setupRenderTarget(R):Oe.__hasExternalTextures&&A.rebindTextures(R,ye.get(R.texture).__webglTexture,ye.get(R.depthTexture).__webglTexture);const Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Pe=!0);const ke=ye.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ke[W])?Y=ke[W][Z]:Y=ke[W],Se=!0):oe.isWebGL2&&R.samples>0&&A.useMultisampledRTT(R)===!1?Y=ye.get(R).__webglMultisampledFramebuffer:Array.isArray(ke)?Y=ke[Z]:Y=ke,S.copy(R.viewport),I.copy(R.scissor),H=R.scissorTest}else S.copy(j).multiplyScalar(z).floor(),I.copy(F).multiplyScalar(z).floor(),H=J;if(ee.bindFramebuffer(U.FRAMEBUFFER,Y)&&oe.drawBuffers&&K&&ee.drawBuffers(R,Y),ee.viewport(S),ee.scissor(I),ee.setScissorTest(H),Se){const Oe=ye.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Oe.__webglTexture,Z)}else if(Pe){const Oe=ye.get(R.texture),Ve=W||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.__webglTexture,Z||0,Ve)}C=-1},this.readRenderTargetPixels=function(R,W,Z,K,Y,Se,Pe){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ye.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ue=Ue[Pe]),Ue){ee.bindFramebuffer(U.FRAMEBUFFER,Ue);try{const Oe=R.texture,Ve=Oe.format,ke=Oe.type;if(Ve!==ln&&ue.convert(Ve)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ze=ke===Gs&&(Q.has("EXT_color_buffer_half_float")||oe.isWebGL2&&Q.has("EXT_color_buffer_float"));if(ke!==ti&&ue.convert(ke)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke===Fn&&(oe.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-K&&Z>=0&&Z<=R.height-Y&&U.readPixels(W,Z,K,Y,ue.convert(Ve),ue.convert(ke),Se)}finally{const Oe=T!==null?ye.get(T).__webglFramebuffer:null;ee.bindFramebuffer(U.FRAMEBUFFER,Oe)}}},this.copyFramebufferToTexture=function(R,W,Z=0){const K=Math.pow(2,-Z),Y=Math.floor(W.image.width*K),Se=Math.floor(W.image.height*K);A.setTexture2D(W,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,R.x,R.y,Y,Se),ee.unbindTexture()},this.copyTextureToTexture=function(R,W,Z,K=0){const Y=W.image.width,Se=W.image.height,Pe=ue.convert(Z.format),Ue=ue.convert(Z.type);A.setTexture2D(Z,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment),W.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,K,R.x,R.y,Y,Se,Pe,Ue,W.image.data):W.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,K,R.x,R.y,W.mipmaps[0].width,W.mipmaps[0].height,Pe,W.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,K,R.x,R.y,Pe,Ue,W.image),K===0&&Z.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(R,W,Z,K,Y=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Se=R.max.x-R.min.x+1,Pe=R.max.y-R.min.y+1,Ue=R.max.z-R.min.z+1,Oe=ue.convert(K.format),Ve=ue.convert(K.type);let ke;if(K.isData3DTexture)A.setTexture3D(K,0),ke=U.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)A.setTexture2DArray(K,0),ke=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);const ze=U.getParameter(U.UNPACK_ROW_LENGTH),yt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Kt=U.getParameter(U.UNPACK_SKIP_PIXELS),Rt=U.getParameter(U.UNPACK_SKIP_ROWS),Cn=U.getParameter(U.UNPACK_SKIP_IMAGES),gt=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,R.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,R.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,R.min.z),Z.isDataTexture||Z.isData3DTexture?U.texSubImage3D(ke,Y,W.x,W.y,W.z,Se,Pe,Ue,Oe,Ve,gt.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(ke,Y,W.x,W.y,W.z,Se,Pe,Ue,Oe,gt.data)):U.texSubImage3D(ke,Y,W.x,W.y,W.z,Se,Pe,Ue,Oe,Ve,gt),U.pixelStorei(U.UNPACK_ROW_LENGTH,ze),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Kt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Rt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Cn),Y===0&&K.generateMipmaps&&U.generateMipmap(ke),ee.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?A.setTextureCube(R,0):R.isData3DTexture?A.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?A.setTexture2DArray(R,0):A.setTexture2D(R,0),ee.unbindTexture()},this.resetState=function(){E=0,b=0,T=null,ee.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===qa?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===ao?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dt?xi:nh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===xi?dt:Et}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class N_ extends bh{}N_.prototype.isWebGL1Renderer=!0;class Qa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new Qa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class D_ extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class U_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kt=new L;class ec{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ec(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const jl=new L,Yl=new ct,Zl=new ct,O_=new L,Kl=new He,wr=new L,Zo=new wn,$l=new He,Ko=new ps;class F_ extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pc,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wr),this.boundingBox.expandByPoint(wr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wr),this.boundingSphere.expandByPoint(wr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),e.ray.intersectsSphere(Zo)!==!1&&($l.copy(i).invert(),Ko.copy(e.ray).applyMatrix4($l),!(this.boundingBox!==null&&Ko.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ko)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Pc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Yl.fromBufferAttribute(i.attributes.skinIndex,e),Zl.fromBufferAttribute(i.attributes.skinWeight,e),jl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Zl.getComponent(r);if(o!==0){const a=Yl.getComponent(r);Kl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(O_.copy(jl).applyMatrix4(Kl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class Sh extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class k_ extends Pt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Lt,u=Lt,h,d){super(null,o,a,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jl=new He,z_=new He;class tc{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:z_;Jl.multiplyMatrices(a,t[r]),Jl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new tc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new k_(t,e,e,ln,Fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Sh),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ba extends ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qi=new He,Ql=new He,Ar=[],eu=new Vt,B_=new He,Es=new Qe,Ts=new wn;class Eh extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ba(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,B_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),eu.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(eu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qi),Ts.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ts.copy(this.boundingSphere),Ts.applyMatrix4(n),e.ray.intersectsSphere(Ts)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qi),Ql.multiplyMatrices(n,qi),Es.matrixWorld=Ql,Es.raycast(e,Ar);for(let o=0,a=Ar.length;o<a;o++){const c=Ar[o];c.instanceId=r,c.object=this,t.push(c)}Ar.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ba(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Xs extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const tu=new L,nu=new L,iu=new He,$o=new ps,Rr=new wn;class nc extends mt{constructor(e=new pt,t=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)tu.fromBufferAttribute(t,i-1),nu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=tu.distanceTo(nu);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(i),Rr.radius+=r,e.ray.intersectsSphere(Rr)===!1)return;iu.copy(i).invert(),$o.copy(e.ray).applyMatrix4(iu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new L,u=new L,h=new L,d=new L,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let x=p,y=v-1;x<y;x+=f){const E=g.getX(x),b=g.getX(x+1);if(l.fromBufferAttribute(m,E),u.fromBufferAttribute(m,b),$o.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);const C=e.ray.origin.distanceTo(d);C<e.near||C>e.far||t.push({distance:C,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let x=p,y=v-1;x<y;x+=f){if(l.fromBufferAttribute(m,x),u.fromBufferAttribute(m,x+1),$o.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);const b=e.ray.origin.distanceTo(d);b<e.near||b>e.far||t.push({distance:b,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const su=new L,ru=new L;class Zr extends nc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)su.fromBufferAttribute(t,i),ru.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+su.distanceTo(ru);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class H_ extends nc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class qs extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ou=new He,Sa=new ps,Cr=new wn,Lr=new L;class Kr extends mt{constructor(e=new pt,t=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=r,e.ray.intersectsSphere(Cr)===!1)return;ou.copy(i).invert(),Sa.copy(e.ray).applyMatrix4(ou);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Lr.fromBufferAttribute(h,m),au(Lr,m,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Lr.fromBufferAttribute(h,g),au(Lr,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function au(s,e,t,n,i,r,o){const a=Sa.distanceSqToPoint(s);if(a<t){const c=new L;Sa.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}class Th extends Pt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ae:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new L,i=[],r=[],o=[],a=new L,c=new He;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(St(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(St(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ic extends An{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){const n=t||new ae,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class G_ extends ic{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sc(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Pr=new L,Jo=new sc,Qo=new sc,ea=new sc;class rc extends An{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Pr.subVectors(i[0],i[1]).add(i[0]),l=Pr);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Pr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Pr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Jo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,m),Qo.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,m),ea.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(Jo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Qo.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),ea.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Jo.calc(c),Qo.calc(c),ea.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cu(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function V_(s,e){const t=1-s;return t*t*e}function W_(s,e){return 2*(1-s)*s*e}function X_(s,e){return s*s*e}function Ds(s,e,t,n){return V_(s,e)+W_(s,t)+X_(s,n)}function q_(s,e){const t=1-s;return t*t*t*e}function j_(s,e){const t=1-s;return 3*t*t*s*e}function Y_(s,e){return 3*(1-s)*s*s*e}function Z_(s,e){return s*s*s*e}function Us(s,e,t,n,i){return q_(s,e)+j_(s,t)+Y_(s,n)+Z_(s,i)}class wh extends An{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,i.x,r.x,o.x,a.x),Us(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class K_ extends An{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Us(e,i.x,r.x,o.x,a.x),Us(e,i.y,r.y,o.y,a.y),Us(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ah extends An{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $_ extends An{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rh extends An{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ds(e,i.x,r.x,o.x),Ds(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ch extends An{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Ds(e,i.x,r.x,o.x),Ds(e,i.y,r.y,o.y),Ds(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lh extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(cu(a,c.x,l.x,u.x,h.x),cu(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var $r=Object.freeze({__proto__:null,ArcCurve:G_,CatmullRomCurve3:rc,CubicBezierCurve:wh,CubicBezierCurve3:K_,EllipseCurve:ic,LineCurve:Ah,LineCurve3:$_,QuadraticBezierCurve:Rh,QuadraticBezierCurve3:Ch,SplineCurve:Lh});class J_ extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $r[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new $r[i.type]().fromJSON(i))}return this}}class lu extends J_{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ah(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Rh(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new wh(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Lh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new ic(e,t,n,i,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Jr extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new L,u=new ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bi extends pt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function v(){const y=new L,E=new L;let b=0;const T=(t-e)/n;for(let C=0;C<=r;C++){const M=[],S=C/r,I=S*(t-e)+e;for(let H=0;H<=i;H++){const q=H/i,N=q*c+a,k=Math.sin(N),P=Math.cos(N);E.x=I*k,E.y=-S*n+m,E.z=I*P,h.push(E.x,E.y,E.z),y.set(k,T,P).normalize(),d.push(y.x,y.y,y.z),f.push(q,1-S),M.push(g++)}_.push(M)}for(let C=0;C<i;C++)for(let M=0;M<r;M++){const S=_[M][C],I=_[M+1][C],H=_[M+1][C+1],q=_[M][C+1];u.push(S,I,q),u.push(I,H,q),b+=6}l.addGroup(p,b,0),p+=b}function x(y){const E=g,b=new ae,T=new L;let C=0;const M=y===!0?e:t,S=y===!0?1:-1;for(let H=1;H<=i;H++)h.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const I=g;for(let H=0;H<=i;H++){const N=H/i*c+a,k=Math.cos(N),P=Math.sin(N);T.x=M*P,T.y=m*S,T.z=M*k,h.push(T.x,T.y,T.z),d.push(0,S,0),b.x=k*.5+.5,b.y=P*.5*S+.5,f.push(b.x,b.y),g++}for(let H=0;H<i;H++){const q=E+H,N=I+H;y===!0?u.push(N,N+1,q):u.push(N+1,N,q),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oc extends bi{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new oc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ph extends lu{constructor(e){super(e),this.uuid=hn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new lu().fromJSON(i))}return this}}const Q_={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Ih(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,d,f;if(n&&(r=sx(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let g=t;g<i;g+=t)h=s[g],d=s[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return js(r,o,t,a,c,f,0),o}};function Ih(s,e,t,n,i){let r,o;if(i===mx(s,e,t,n)>0)for(r=e;r<t;r+=n)o=uu(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=uu(r,s[r],s[r+1],o);return o&&uo(o,o.next)&&(Zs(o),o=o.next),o}function Si(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(uo(t,t.next)||xt(t.prev,t,t.next)===0)){if(Zs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(s,e,t,n,i,r,o){if(!s)return;!o&&r&&lx(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?tx(s,n,i,r):ex(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Zs(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=nx(Si(s),e,t),js(s,e,t,n,i,r,2)):o===2&&ix(s,e,t,n,i,r):js(Si(s),e,t,n,i,r,1);break}}}function ex(s){const e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Zi(i,a,r,c,o,l,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tx(s,e,t,n){const i=s.prev,r=s,o=s.next;if(xt(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,_=a>c?a>l?a:l:c>l?c:l,m=u>h?u>d?u:d:h>d?h:d,p=Ea(f,g,e,t,n),v=Ea(_,m,e,t,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=p&&y&&y.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Zi(a,u,c,h,l,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Zi(a,u,c,h,l,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Zi(a,u,c,h,l,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Zi(a,u,c,h,l,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nx(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!uo(i,r)&&Nh(i,n,n.next,r)&&Ys(i,r)&&Ys(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Zs(n),Zs(n.next),n=s=r),n=n.next}while(n!==s);return Si(n)}function ix(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dx(o,a)){let c=Dh(o,a);o=Si(o,o.next),c=Si(c,c.next),js(o,e,t,n,i,r,0),js(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function sx(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Ih(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(hx(l));for(i.sort(rx),r=0;r<i.length;r++)t=ox(i[r],t);return t}function rx(s,e){return s.x-e.x}function ox(s,e){const t=ax(s,e);if(!t)return e;const n=Dh(t,s);return Si(n,n.next),Si(t,t.next)}function ax(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,h;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&Zi(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Ys(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&cx(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function cx(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function lx(s,e,t,n){let i=s;do i.z===0&&(i.z=Ea(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,ux(i)}function ux(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Ea(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function hx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Zi(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function dx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!fx(s,e)&&(Ys(s,e)&&Ys(e,s)&&px(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||uo(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function uo(s,e){return s.x===e.x&&s.y===e.y}function Nh(s,e,t,n){const i=Nr(xt(s,e,t)),r=Nr(xt(s,e,n)),o=Nr(xt(t,n,s)),a=Nr(xt(t,n,e));return!!(i!==r&&o!==a||i===0&&Ir(s,t,e)||r===0&&Ir(s,n,e)||o===0&&Ir(t,s,n)||a===0&&Ir(t,e,n))}function Ir(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Nr(s){return s>0?1:s<0?-1:0}function fx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Nh(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ys(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function px(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Dh(s,e){const t=new Ta(s.i,s.x,s.y),n=new Ta(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function uu(s,e,t,n){const i=new Ta(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Zs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ta(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Os{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Os.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];hu(e),du(n,e);let o=e.length;t.forEach(hu);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,du(n,t[c]);const a=Q_.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function hu(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function du(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class ac extends pt{constructor(e=new Ph([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:gx;let x,y=!1,E,b,T,C;p&&(x=p.getSpacedPoints(u),y=!0,d=!1,E=p.computeFrenetFrames(u,!1),b=new L,T=new L,C=new L),d||(m=0,f=0,g=0,_=0);const M=a.extractPoints(l);let S=M.shape;const I=M.holes;if(!Os.isClockWise(S)){S=S.reverse();for(let U=0,de=I.length;U<de;U++){const Q=I[U];Os.isClockWise(Q)&&(I[U]=Q.reverse())}}const q=Os.triangulateShape(S,I),N=S;for(let U=0,de=I.length;U<de;U++){const Q=I[U];S=S.concat(Q)}function k(U,de,Q){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(de,Q)}const P=S.length,z=q.length;function B(U,de,Q){let oe,ee,Re;const ye=U.x-de.x,A=U.y-de.y,w=Q.x-U.x,X=Q.y-U.y,re=ye*ye+A*A,ne=ye*X-A*w;if(Math.abs(ne)>Number.EPSILON){const te=Math.sqrt(re),Te=Math.sqrt(w*w+X*X),ve=de.x-A/te,be=de.y+ye/te,Ne=Q.x-X/Te,Fe=Q.y+w/Te,ie=((Ne-ve)*X-(Fe-be)*w)/(ye*X-A*w);oe=ve+ye*ie-U.x,ee=be+A*ie-U.y;const We=oe*oe+ee*ee;if(We<=2)return new ae(oe,ee);Re=Math.sqrt(We/2)}else{let te=!1;ye>Number.EPSILON?w>Number.EPSILON&&(te=!0):ye<-Number.EPSILON?w<-Number.EPSILON&&(te=!0):Math.sign(A)===Math.sign(X)&&(te=!0),te?(oe=-A,ee=ye,Re=Math.sqrt(re)):(oe=ye,ee=A,Re=Math.sqrt(re/2))}return new ae(oe/Re,ee/Re)}const G=[];for(let U=0,de=N.length,Q=de-1,oe=U+1;U<de;U++,Q++,oe++)Q===de&&(Q=0),oe===de&&(oe=0),G[U]=B(N[U],N[Q],N[oe]);const j=[];let F,J=G.concat();for(let U=0,de=I.length;U<de;U++){const Q=I[U];F=[];for(let oe=0,ee=Q.length,Re=ee-1,ye=oe+1;oe<ee;oe++,Re++,ye++)Re===ee&&(Re=0),ye===ee&&(ye=0),F[oe]=B(Q[oe],Q[Re],Q[ye]);j.push(F),J=J.concat(F)}for(let U=0;U<m;U++){const de=U/m,Q=f*Math.cos(de*Math.PI/2),oe=g*Math.sin(de*Math.PI/2)+_;for(let ee=0,Re=N.length;ee<Re;ee++){const ye=k(N[ee],G[ee],oe);he(ye.x,ye.y,-Q)}for(let ee=0,Re=I.length;ee<Re;ee++){const ye=I[ee];F=j[ee];for(let A=0,w=ye.length;A<w;A++){const X=k(ye[A],F[A],oe);he(X.x,X.y,-Q)}}}const V=g+_;for(let U=0;U<P;U++){const de=d?k(S[U],J[U],V):S[U];y?(T.copy(E.normals[0]).multiplyScalar(de.x),b.copy(E.binormals[0]).multiplyScalar(de.y),C.copy(x[0]).add(T).add(b),he(C.x,C.y,C.z)):he(de.x,de.y,0)}for(let U=1;U<=u;U++)for(let de=0;de<P;de++){const Q=d?k(S[de],J[de],V):S[de];y?(T.copy(E.normals[U]).multiplyScalar(Q.x),b.copy(E.binormals[U]).multiplyScalar(Q.y),C.copy(x[U]).add(T).add(b),he(C.x,C.y,C.z)):he(Q.x,Q.y,h/u*U)}for(let U=m-1;U>=0;U--){const de=U/m,Q=f*Math.cos(de*Math.PI/2),oe=g*Math.sin(de*Math.PI/2)+_;for(let ee=0,Re=N.length;ee<Re;ee++){const ye=k(N[ee],G[ee],oe);he(ye.x,ye.y,h+Q)}for(let ee=0,Re=I.length;ee<Re;ee++){const ye=I[ee];F=j[ee];for(let A=0,w=ye.length;A<w;A++){const X=k(ye[A],F[A],oe);y?he(X.x,X.y+x[u-1].y,x[u-1].x+Q):he(X.x,X.y,h+Q)}}}$(),le();function $(){const U=i.length/3;if(d){let de=0,Q=P*de;for(let oe=0;oe<z;oe++){const ee=q[oe];we(ee[2]+Q,ee[1]+Q,ee[0]+Q)}de=u+m*2,Q=P*de;for(let oe=0;oe<z;oe++){const ee=q[oe];we(ee[0]+Q,ee[1]+Q,ee[2]+Q)}}else{for(let de=0;de<z;de++){const Q=q[de];we(Q[2],Q[1],Q[0])}for(let de=0;de<z;de++){const Q=q[de];we(Q[0]+P*u,Q[1]+P*u,Q[2]+P*u)}}n.addGroup(U,i.length/3-U,0)}function le(){const U=i.length/3;let de=0;fe(N,de),de+=N.length;for(let Q=0,oe=I.length;Q<oe;Q++){const ee=I[Q];fe(ee,de),de+=ee.length}n.addGroup(U,i.length/3-U,1)}function fe(U,de){let Q=U.length;for(;--Q>=0;){const oe=Q;let ee=Q-1;ee<0&&(ee=U.length-1);for(let Re=0,ye=u+m*2;Re<ye;Re++){const A=P*Re,w=P*(Re+1),X=de+oe+A,re=de+ee+A,ne=de+ee+w,te=de+oe+w;Ae(X,re,ne,te)}}}function he(U,de,Q){c.push(U),c.push(de),c.push(Q)}function we(U,de,Q){Me(U),Me(de),Me(Q);const oe=i.length/3,ee=v.generateTopUV(n,i,oe-3,oe-2,oe-1);Ee(ee[0]),Ee(ee[1]),Ee(ee[2])}function Ae(U,de,Q,oe){Me(U),Me(de),Me(oe),Me(de),Me(Q),Me(oe);const ee=i.length/3,Re=v.generateSideWallUV(n,i,ee-6,ee-3,ee-2,ee-1);Ee(Re[0]),Ee(Re[1]),Ee(Re[3]),Ee(Re[1]),Ee(Re[2]),Ee(Re[3])}function Me(U){i.push(c[U*3+0]),i.push(c[U*3+1]),i.push(c[U*3+2])}function Ee(U){r.push(U.x),r.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _x(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new $r[i.type]().fromJSON(i)),new ac(n,e.options)}}const gx={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new ae(r,o),new ae(a,c),new ae(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ae(o,1-c),new ae(l,1-h),new ae(d,1-g),new ae(_,1-p)]:[new ae(a,1-c),new ae(u,1-h),new ae(f,1-g),new ae(m,1-p)]}};function _x(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class cc extends pt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let h=e;const d=(t-e)/i,f=new L,g=new ae;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const v=p+m,x=v,y=v+n+1,E=v+n+2,b=v+1;a.push(x,y,b),a.push(y,E,b)}}this.setIndex(a),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class lc extends pt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new L,d=new L,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const b=E/t;h.x=-e*Math.cos(i+b*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(i+b*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(b+y,1-x),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const x=u[p][v+1],y=u[p][v],E=u[p+1][v],b=u[p+1][v+1];(p!==0||o>0)&&f.push(x,y,b),(p!==n-1||c<Math.PI)&&f.push(y,E,b)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fs extends pt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,v=(i+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ho extends pt{constructor(e=new Ch(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new ae;let u=new L;const h=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),v(),p()}function m(x){u=e.getPointAt(x/t,u);const y=o.normals[x],E=o.binormals[x];for(let b=0;b<=i;b++){const T=b/i*Math.PI*2,C=Math.sin(T),M=-Math.cos(T);c.x=M*y.x+C*E.x,c.y=M*y.y+C*E.y,c.z=M*y.z+C*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=i;y++){const E=(i+1)*(x-1)+(y-1),b=(i+1)*x+(y-1),T=(i+1)*x+y,C=(i+1)*(x-1)+y;g.push(E,b,C),g.push(b,T,C)}}function v(){for(let x=0;x<=t;x++)for(let y=0;y<=i;y++)l.x=x/t,l.y=y/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ho(new $r[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class _t extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _n extends _t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Dr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function xx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function vx(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function fu(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Uh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Js{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class yx extends Js{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:il,endingEnd:il}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case sl:r=e,a=2*t-n;break;case rl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sl:o=e,c=2*n-t;break;case rl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+v*o[l+E]+x*o[c+E]+y*o[h+E];return r}}class Mx extends Js{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}}class bx extends Js{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Rn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case rs:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return rs;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&xx(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===To,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=rs;class gs extends Rn{}gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Vs;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Oh extends Rn{}Oh.prototype.ValueTypeName="color";class cs extends Rn{}cs.prototype.ValueTypeName="number";class Sx extends Js{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Tn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Ei extends Rn{InterpolantFactoryMethodLinear(e){return new Sx(this.times,this.values,this.getValueSize(),e)}}Ei.prototype.ValueTypeName="quaternion";Ei.prototype.DefaultInterpolation=rs;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;class _s extends Rn{}_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Vs;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;class ls extends Rn{}ls.prototype.ValueTypeName="vector";class Ex{constructor(e,t=-1,n,i=tf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(wx(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Rn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=vx(c);c=fu(c,1,u),l=fu(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new cs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,_){if(f.length!==0){const m=[],p=[];Uh(f,m,p,g),m.length!==0&&_.push(new h(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){const x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new cs(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{const f=".bones["+t[h].name+"]";n(ls,f+".position",d,"pos",i),n(Ei,f+".quaternion",d,"rot",i),n(ls,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Tx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cs;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return Oh;case"quaternion":return Ei;case"bool":case"boolean":return gs;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Tx(s.type);if(s.times===void 0){const t=[],n=[];Uh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Jn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ax{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const Rx=new Ax;class Ai{constructor(e){this.manager=e!==void 0?e:Rx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";const Un={};class Cx extends Error{constructor(e,t){super(e),this.response=t}}class Qr extends Ai{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Jn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Un[e]!==void 0){Un[e].push({onLoad:t,onProgress:n,onError:i});return}Un[e]=[],Un[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Un[e],h=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){v();function v(){h.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let b=0,T=u.length;b<T;b++){const C=u[b];C.onProgress&&C.onProgress(E)}p.enqueue(y),v()}})}}});return new Response(m)}else throw new Cx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Jn.add(e,l);const u=Un[e];delete Un[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=Un[e];if(u===void 0)throw this.manager.itemError(e),l;delete Un[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Lx extends Ai{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Jn.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Ws("img");function c(){u(),Jn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Px extends Ai{constructor(e){super(e)}load(e,t,n,i){const r=new Pt,o=new Lx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Qs extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class Ix extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ta=new He,pu=new L,mu=new L;class uc{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ka,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(pu),mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mu),t.updateMatrixWorld(),ta.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ta)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Nx extends uc{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=os*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Dx extends Qs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const gu=new He,ws=new L,na=new L;class Ux extends uc{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(ws),na.copy(n.position),na.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(na),n.updateMatrixWorld(),i.makeTranslation(-ws.x,-ws.y,-ws.z),gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu)}}class Fh extends Qs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ux}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ox extends uc{constructor(){super(new $a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hc extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Ox}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Fx extends Qs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class ks{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class kx extends Ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Jn.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Jn.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Jn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Jn.add(e,c),r.manager.itemStart(e)}}class zx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_u(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=_u();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function _u(){return(typeof performance>"u"?Date:performance).now()}const dc="\\[\\]\\.:\\/",Bx=new RegExp("["+dc+"]","g"),fc="[^"+dc+"]",Hx="[^"+dc.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",fc),Vx=/(WCOD+)?/.source.replace("WCOD",Hx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),qx=new RegExp("^"+Gx+Vx+Wx+Xx+"$"),jx=["material","materials","bones","map"];class Yx{constructor(e,t,n){const i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bx,"")}static parseTrackName(e){const t=qx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);jx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=Yx;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Zx{constructor(e,t,n=0,i=1/0){this.ray=new ps(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return wa(e,this,n,t),n.sort(xu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)wa(e[i],this,n,t);return n.sort(xu),n}}function xu(s,e){return s.distance-e.distance}function wa(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)wa(i[r],e,t,!0)}}class vu{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(St(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Kx extends Zr{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ie(n),i=new Ie(i);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,f=0,g=-a;d<=t;d++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const _=d===r?n:i;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}const u=new pt;u.setAttribute("position",new st(c,3)),u.setAttribute("color",new st(l,3));const h=new Xs({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);function Aa(s,e){return s?e==="rear"?s.rear:e==="bottom"?s.base:s.niche&&e==="top"?s.top:s.niche&&(e==="left"||e==="side")?s.side:1/0:1/0}function kh(s,e){return 1/(1+(Aa(s,e)/(e==="bottom"?1.5:7))**2)}function $x(s,e){const t=s.room;if(!t||s.sealed)return;let n=0,i=0;for(const a of s.ports){const c=a.sign*s.velocity[a.a][a.face]*a.area;c>0&&(n+=s.heat[a.id]*c*(.04+.74*a.block+(t.niche?.18:0)),i+=c)}const r=t.niche?.2+(t.top+t.side*2)/30:2,o=i+r;s.returnHeat+=(n/o-s.returnHeat)*-Math.expm1(-e*o/3);for(const a of s.ports)s.heat[a.id+a.sign*s.stride[a.a]]=s.returnHeat}function fo(s){var t;const e=(t=s.vent)==null?void 0:t.loop;return s.cooler.kind!=="aio"||!e?null:{...e,gpu:!!(s.gpu.fans&&e.gpu)}}function Jx(s,e,t,n,i,r,o){const a=s.gpu?e.gpu:0,c=e.cpu+a,l=s.flow*4180/3600,u=.045*(360/n)*(28/i)**.4*(1+o/150)/Math.sqrt(.25+r),h=t+c*u,d=h+(s.first==="gpu"?a/l:0),f=h+(s.first==="cpu"?e.cpu/l:0);return{water:h,returnWater:h+c/l,cpu:d+e.cpu*(.104+.5/l),gpu:f+a*(.067+.5/l)}}const ia=(s,e,t,n,i,r)=>({name:"Noctua "+e+" PWM",max:t,cfm:n,pressure:i,db:r,url:"https://www.noctua.at/en/products/"+s+"-pwm/specifications"}),yu=(s,e,t,n,i)=>({name:"Lian Li SL-INF "+s+" Reverse Blade",max:e,cfm:t,pressure:n,db:i,reverseBlade:!0,url:"https://lian-li.com/product/uni-fan-sl-infinity-reverse-blade/"}),Ra={120:{real:ia("nf-a12x25","NF-A12x25",2e3,60.09,2.34,22.6),slim:ia("nf-a12x15","NF-A12x15",1850,55.44,1.53,23.9),reverse:yu(120,2100,63.6,2.02,32)},140:{real:ia("nf-a14","NF-A14",1500,82.52,2.08,24.6),reverse:yu(140,1600,71.6,2.95,28.6)}};function Ti(s,e){var t;return Number.isFinite(s==null?void 0:s.slimFrom)&&e>=s.slimFrom?Ra[120].slim:(t=Ra[s==null?void 0:s.size])==null?void 0:t[(s==null?void 0:s.model)===!0?"real":s==null?void 0:s.model]}function Qx(s){const e=s.panels.front==="glass",t=/HYTE.*Y(?:60|70)/i.test(s.name),n=/Meshify 2(?! Compact| Mini| Lite| XL)/i.test(s.name),i=t?["bottom","side","top"]:n?["front","top","bottom"]:e?["bottom","side"]:["front"];return{caseId:s.id,known:t||n,filters:Object.fromEntries(i.map(r=>[r,!0])),dust:{cpu:0,gpu:0},days:0,rate:0,pushPull:!1}}function zh(s,e){var n,i;if((n=s==null?void 0:s.open)!=null&&n[e]||!((i=s==null?void 0:s.filters)!=null&&i[e]))return 0;const t=(s.dust[e]||0)/100;return .26+.9*t+5*t*t}function Bh(s,e){const t=s.radiator?s.frontRad?"front":"top":s.zone,n=zh(e,t)+kh(e==null?void 0:e.room,t)*1.5+(s.radiator?1.4+5*((e==null?void 0:e.dust.cpu)||0)/100:0),i=1/Math.sqrt(1+n/s.pressure);return{...s,freeCfm:s.cfm,cfm:s.cfm*i,jetRatio:s.jetRatio*i}}function ev(s,e,t){const n=e==null?void 0:e[s.sensor];if(!Number.isFinite(n))return t;if(s.zero&&n<s.low)return 0;const i=Math.min(1,Math.max(0,(n-s.low)/(s.high-s.low))),r=Math.min(s.max,Math.max(s.min,s.mid??(s.min+s.max)/2)),o=i<.5?s.min+(r-s.min)*i*2:r+(s.max-r)*(i-.5)*2;return Math.round(t*o/100/10)*10}function Mu(s,e){var n,i,r,o,a,c,l;let t=!1;for(const u of[...Object.values(s.fanZones),...Object.values(s.internalFans)]){u.command??(u.command=[]);for(let h=0;h<u.count;h++){const f=((o=(r=(n=s.vent)==null?void 0:n.hubs)==null?void 0:r[(i=u.links)==null?void 0:i[h]])==null?void 0:o.group)||(((a=u.curves)==null?void 0:a[h])===!1?null:((c=u.curves)==null?void 0:c[h])||u.group),g=f?ev(f,e,((l=Ti(u,h))==null?void 0:l.max)||2500):null;(u.command[h]??null)!==g&&(t=!0),u.command[h]=g}}return t}function tv(s,e,t){var a;if(!(t>0)||(s.days=Math.round((s.days+t)*1e9)/1e9,e.sealed))return!1;const n={};for(const c of e.ports)n[c.zone]=(n[c.zone]||0)+c.weight;let i=0,r=!1;function o(c,l){const u=s.dust[c]||0;s.dust[c]=Math.min(100,u+l),s.dust[c]!==u&&(r=!0)}for(const[c,l]of Object.entries(n))s.filters[c]&&!((a=s.open)!=null&&a[c])?(o(c,t*.42*l),i+=l*.22):i+=l;for(const c of["cpu","gpu"]){const l=e.fins.filter(([,h])=>(h.component||"cpu")===c);if(!l.length)continue;const u=l.reduce((h,[d])=>h+Math.hypot(...e.u.map(f=>f[d])),0)/l.length;o(c,t*.14*i*Math.min(2,u+.15))}return r}const eo="mesh",pc={120:1.2,140:1.4},Ca={120:62,140:85},us={mesh:{id:"mesh",name:"AeroMesh 500",desc:"Mid-Tower, сетчатая передняя панель. Классика продувания.",price:6490,size:{w:2.2,h:4.8,d:4.2},panels:{front:"mesh",left:"glass"},shroud:"normal",maxMB:3.05,maxGPULen:2.4,maxRadLen:2,frontMountZ:1.91,rearMountZ:-1.91,fanZones:{front:{normal:[0,0,-1],role:"intake",max:3,sizes:[120,140],x:0,yRange:[-1.4,1.4],z:1.91},top:{normal:[0,1,0],role:"exhaust",max:3,sizes:[120,140],x:.3,y:2.2,zRange:[-1,1]},rear:{normal:[0,0,-1],role:"exhaust",max:1,sizes:[120,140],x:0,yRange:[.4,1.2],z:-1.91}},flow:{dir:[0,.15,-1],resistance:.9}},compact:{id:"compact",name:"Compact 300",desc:"Mini-ITX, компактный. Ограниченное место для кулеров и GPU.",price:4990,size:{w:1.8,h:3.6,d:3.4},panels:{front:"mesh",left:"glass"},shroud:"compact",maxMB:1.7,maxGPULen:1.8,maxRadLen:1.2,frontMountZ:1.5,rearMountZ:-1.5,fanZones:{front:{normal:[0,0,-1],role:"intake",max:2,sizes:[120],x:0,yRange:[-1,1],z:1.5},top:{normal:[0,1,0],role:"exhaust",max:2,sizes:[120,140],x:.2,y:1.6,zRange:[-.8,.8]},rear:{normal:[0,0,-1],role:"exhaust",max:1,sizes:[120],x:0,yRange:[.2,.8],z:-1.5}},flow:{dir:[0,.1,-1],resistance:1.1}},aquarium:{id:"aquarium",name:"Panoramic 700",desc:"Dual-chamber, панорамное стекло. Отдельная камера для БП и проводов.",price:12990,size:{w:2.6,h:5.2,d:4.6},panels:{front:"glass",left:"glass"},shroud:"normal",maxMB:3.05,maxGPULen:3,maxRadLen:2.4,frontMountZ:2.1,rearMountZ:-2.1,fanZones:{front:{normal:[0,0,-1],role:"intake",max:3,sizes:[120,140],x:0,yRange:[-1.6,1.6],z:2.1},top:{normal:[0,1,0],role:"exhaust",max:3,sizes:[120,140],x:.4,y:2.4,zRange:[-1.2,1.2]},rear:{normal:[0,0,-1],role:"exhaust",max:1,sizes:[120,140],x:0,yRange:[.5,1.4],z:-2.1},bottom:{normal:[0,-1,0],role:"intake",max:3,sizes:[120,140],x:0,y:-2.3,zRange:[-1.2,1.2]},side:{normal:[1,0,0],role:"intake",max:2,sizes:[120],x:-1.1,yRange:[-1.2,1.2],zRange:[-1,1]}},flow:{dir:[0,.2,-1],resistance:.8}},titan:{id:"titan",name:"Titan 900",desc:"Full-Tower, максимальное пространство. Под E-ATX, 2×360 радиаторы, XL GPU.",price:18990,size:{w:2.8,h:6,d:5.2},panels:{front:"mesh",left:"glass"},shroud:"normal",maxMB:3.3,maxGPULen:3.3,maxRadLen:2.8,frontMountZ:2.4,rearMountZ:-2.4,fanZones:{front:{normal:[0,0,-1],role:"intake",max:4,sizes:[140],x:0,yRange:[-2,2],z:2.4},top:{normal:[0,1,0],role:"exhaust",max:4,sizes:[140],x:.5,y:2.8,zRange:[-1.4,1.4]},rear:{normal:[0,0,-1],role:"exhaust",max:1,sizes:[140],x:0,yRange:[.6,1.6],z:-2.4},bottom:{normal:[0,-1,0],role:"intake",max:3,sizes:[140],x:0,y:-2.8,zRange:[-1.4,1.4]}},flow:{dir:[0,.2,-1],resistance:.7}}},nv={mb:[{id:"mb-itx",name:"Мат. плата Mini-ITX",size:1.7,slots:2,price:12990,socket:"AM5",ram_type:"DDR5"},{id:"mb-matx",name:"Мат. плата Micro-ATX",size:2.44,slots:4,price:10990,socket:"LGA1700",ram_type:"DDR4"},{id:"mb-atx",name:"Мат. плата ATX",size:3.05,slots:4,price:14990,socket:"AM5",ram_type:"DDR5"}],cpu:[{id:"r5-5600",name:"AMD Ryzen 5 5600 (65 Вт)",tdp:65,price:11990,socket:"AM4"},{id:"r5-7600",name:"AMD Ryzen 5 7600 (65 Вт)",tdp:65,price:21990,socket:"AM5"},{id:"i5-12400f",name:"Intel Core i5-12400F (65 Вт)",tdp:65,price:13990,socket:"LGA1700"},{id:"i5-13600k",name:"Intel Core i5-13600K (125 Вт)",tdp:125,price:28990,socket:"LGA1700"},{id:"r7-7800x3d",name:"AMD Ryzen 7 7800X3D (120 Вт)",tdp:120,price:38990,socket:"AM5"},{id:"i7-14700k",name:"Intel Core i7-14700K (125 Вт)",tdp:125,price:44990,socket:"LGA1700"},{id:"r9-7950x",name:"AMD Ryzen 9 7950X (170 Вт)",tdp:170,price:52990,socket:"AM5"},{id:"i9-14900k",name:"Intel Core i9-14900K (253 Вт)",tdp:253,price:58990,socket:"LGA1700"}],cooler:[{id:"box",name:"Боксовый кулер",capacity:95,price:0,kind:"box"},{id:"tower4",name:"Башенный 4 трубки, 120 мм",capacity:150,price:3490,kind:"tower"},{id:"tower6",name:"Башенный 6 трубок, две секции",capacity:235,price:5490,kind:"dualtower"},{id:"aio120",name:"СЖО 120 мм (сзади/сверху)",capacity:180,price:4990,kind:"aio",radLen:.72},{id:"aio240",name:"СЖО 240 мм (сверху)",capacity:265,price:8990,kind:"aio",radLen:1.32},{id:"aio360",name:"СЖО 360 мм (сверху)",capacity:350,price:12990,kind:"aio",radLen:1.92}],gpu:[{id:"none",name:"Нет (встроенная графика)",tdp:0,price:0,fans:0,len:0,slots:0},{id:"gtx1650",name:"GTX 1650 (75 Вт, 1 вент.)",tdp:75,price:16990,fans:1,len:1.1,slots:2},{id:"rtx4060",name:"RTX 4060 (115 Вт, 2 вент.)",tdp:115,price:34990,fans:2,len:1.5,slots:2},{id:"rx7600",name:"RX 7600 (165 Вт, 2 вент.)",tdp:165,price:31990,fans:2,len:1.6,slots:2},{id:"rtx4070",name:"RTX 4070 (200 Вт, 2 вент.)",tdp:200,price:59990,fans:2,len:1.9,slots:2.5},{id:"rtx4080",name:"RTX 4080 (320 Вт, 3 вент.)",tdp:320,price:119990,fans:3,len:2.4,slots:3},{id:"rx7900xtx",name:"RX 7900 XTX (355 Вт, 3 вент.)",tdp:355,price:94990,fans:3,len:2.5,slots:3},{id:"rtx4090",name:"RTX 4090 (450 Вт, 3 вент., 3.5 слота)",tdp:450,price:179990,fans:3,len:2.6,slots:3.5}],ram:[{id:"ram-2x8",name:"16 ГБ (2×8) DDR4",sticks:2,heat:6,rgb:!1,price:3290},{id:"ram-2x16",name:"32 ГБ (2×16) DDR5",sticks:2,heat:10,rgb:!1,price:8990},{id:"ram-2x32",name:"64 ГБ (2×32) DDR5",sticks:2,heat:14,rgb:!1,price:18990},{id:"ram-4x16",name:"64 ГБ (4×16) DDR5 RGB",sticks:4,heat:16,rgb:!0,price:21990}],storage:[{id:"st-none",name:"Без накопителей",heat:0,price:0,nvme:!1,ssd:0,hdd:0},{id:"st-nvme1",name:"NVMe 1 ТБ",heat:8,price:4990,nvme:!0,ssd:0,hdd:0},{id:"st-mix",name:'NVMe 2 ТБ + 2.5" SSD 1 ТБ',heat:12,price:11990,nvme:!0,ssd:1,hdd:0},{id:"st-full",name:"NVMe 2 ТБ + HDD 4 ТБ",heat:16,price:14500,nvme:!0,ssd:0,hdd:1}],psu:[{id:"psu-550",name:"БП 550 Вт 80+ Bronze",watts:550,price:3990,size:.8},{id:"psu-750",name:"БП 750 Вт 80+ Gold",watts:750,price:6490,size:.9},{id:"psu-1000",name:"БП 1000 Вт 80+ Gold",watts:1e3,price:9990,size:1},{id:"psu-1200",name:"БП 1200 Вт 80+ Platinum",watts:1200,price:14990,size:1.1}],fansExtra:[{id:"fans-stock",name:"Только штатные вентиляторы",mult:1,price:0},{id:"fans-plus",name:"Вентиляторы на все посадки",mult:1.25,price:4500},{id:"fans-pro",name:"Тихие premium-вентиляторы",mult:1.35,price:9e3}]},er=24;function hs(s){return Math.ceil((s.cpu.tdp+s.gpu.tdp+120)*1.25/50)*50}function Hh(s,e){var o,a,c,l;if(!s.socket||!e.socket)return{ok:!0,note:"Нет данных о сокете"};if(s.socket!==e.socket)return{ok:!1,note:"Сокеты не совпадают · "+s.socket+" / "+e.socket};const t=((o=e.specs)==null?void 0:o.chipset)||"",n=(c=(a=s.name)==null?void 0:a.match(/Core i[3579][ -]([6789])\d{3}/i))==null?void 0:c[1],i=(l=t.match(/(?:Z|H|B|Q)([123])\d{2}/i))==null?void 0:l[1];return/1151/.test(s.socket)&&n&&i&&Number(n)>=8!=(i==="3")?{ok:!1,note:t+" несовместим с поколением процессора, несмотря на одинаковый сокет."}:{ok:!0,note:(e.id==="xy81tonxw"&&/Ryzen (?:[3579] )?[789]\d{3}/i.test(s.name)?"Серия CPU поддерживается платой. ":"Сокет "+s.socket+" совпадает. ")+"Уточните модель CPU и версию BIOS по списку производителя."}}function zs(s,e,t,n=us){var r,o,a,c,l;const i=n[t.caseId||eo];if(!i)return!0;switch(s){case"mb":{const u=(r=i.specs)==null?void 0:r.supported_motherboard_form_factors;if(u!=null&&u.length&&((o=e.specs)!=null&&o.form_factor)){const h=d=>d.toLowerCase().replace(/[- ]/g,"").replace("extendedatx","eatx");return u.some(d=>h(d)===h(e.form))}return e.size<=i.maxMB+1e-6}case"cpu":return Hh(e,t.mb).ok;case"gpu":return e.len<=i.maxGPULen+1e-6;case"cooler":{const u=e.kind!=="aio"||((a=Yt(i,e))==null?void 0:a.fits)===!0||((c=Yt(i,e,!1,!0))==null?void 0:c.fits)===!0,h=!((l=e.sockets)!=null&&l.length)||!t.cpu.socket||e.sockets.includes(t.cpu.socket);return u&&h}case"ram":{const u=!e.ddr||!t.mb.ram_type||e.ddr===t.mb.ram_type;return e.sticks<=t.mb.slots&&u}case"psu":return e.watts>=hs({...t,gpu:t.gpu,cpu:t.cpu});default:return!0}}function Yt(s,e,t=!1,n=!1,i={}){var M,S,I,H;if((e==null?void 0:e.kind)!=="aio")return null;const{w:r,h:o,d:a}=s.size,c=Number((M=e.specs)==null?void 0:M.radiator_size),l=[120,140,240,280,360,420],u=Number((I=(S=e.name)==null?void 0:S.match(/\b(120|140|240|280|360|420)\s*(?:mm|мм)\b/i))==null?void 0:I[1]),h=l.includes(c)?c:u||(c===394?360:0)||((H=e.specs)!=null&&H.fan_quantity&&[120,140].includes(e.specs.fan_size)?e.specs.fan_quantity*e.specs.fan_size:Math.max(1,Math.round(((e.radLen||1.32)-.12)/.6))*120),d=h%140===0?1.4:1.2,f=Math.round(h/(100*d)),g=Math.max(h/100+.24,c===394?3.94:0),_=((i==null?void 0:i.radMM)||28)/100,m=i!=null&&i.slim?.15:.25,p=r/2-(s.panels.front==="glass"?.78:.2),v=Math.max(-r/2+d/2+.12,Math.min(-.06,p-.42-d/2)),x=d===1.2?.15:.25,y=t&&o>=3.65&&(!/HYTE.*Y70/i.test(s.name)||_+m+x<=.68001)&&!/HYTE.*Y60/i.test(s.name),E=_+m+(y?x:0);if(n){const q=a/2-.07-_/2-(y?x:0),N=s.panels.front!=="glass"&&l.includes(h)&&r>=d+.39&&o>=g+.16&&a>E+1;return{mm:h,pitch:d,count:f,length:g,thickness:_,x:v,y:0,z:q,dual:y,second:x,fits:N,front:!0,depth:E,fans:Array.from({length:f*(y?2:1)},(k,P)=>[v,(P%f-(f-1)/2)*d,P<f?q-_/2-m/2-.015:q+_/2+x/2])}}const b=o/2-.07-_/2-(y?x:0),T=b-_/2-m/2-.015,C=l.includes(h)&&a>=g+.16-1e-6&&r>=d+.39-1e-6;return{mm:h,pitch:d,count:f,length:g,thickness:_,x:v,y:b,depth:E,fanY:T,dual:y,second:x,fits:C,fans:Array.from({length:f*(y?2:1)},(q,N)=>[v,N<f?T:b+_/2+x/2,(N%f-(f-1)/2)*d])}}function tr(s,e,t){const n=Yt(s,e,t==null?void 0:t.pushPull,t==null?void 0:t.frontRad,t);if(!n)return s.fanMounts||Hr(s.size,s.panels.front==="glass");if(n.front){const r=Hr(s.size,!1);if(delete r.front,r.top){const o=s.size.d-.76-n.depth;r.top.center[2]-=n.depth/2;for(const a of r.top.sizes){const c=Math.floor((o+1e-4)/pc[a]);c<1?delete r.top.capacity[a]:r.top.capacity[a]=Math.min(c,r.top.capacity[a])}r.top.sizes=Object.keys(r.top.capacity).map(Number),r.top.max=Math.max(...Object.values(r.top.capacity)),r.top.sizes.length||delete r.top}return r}const i=Hr(s.size,s.panels.front==="glass",!0,Math.max(0,n.depth-.53));return delete i.top,i}function po(s,e,t=1){var o,a,c;const n=Yt(s,e.cooler,(o=e.vent)==null?void 0:o.pushPull,(a=e.vent)==null?void 0:a.frontRad,e.vent);if(!(n!=null&&n.fits))return[];const i=(c=e.internalFans)==null?void 0:c.cpu,r=n.fans.map((l,u)=>{var h;return mo({zone:"cpu",pos:l,normal:n.front?[0,0,-1]:[0,1,0],frontRad:!!n.front,frame:u>=n.count?n.second:(h=e.vent)!=null&&h.slim?.15:.25,size:n.pitch,radiator:!0,role:n.front?"intake":"exhaust",cfm:Ca[Math.round(n.pitch*100)]},(i==null?void 0:i.id)===e.cooler.id?i:null,u,t)}).map(l=>Bh(l,e.vent));if(n.dual)for(let l=0;l<n.count;l++){const u=r[l],h=r[l+n.count];if(!(!u.enabled||!h.enabled))if(u.role===h.role){const d=Math.max(u.cfm,h.cfm)+.2*Math.min(u.cfm,h.cfm);u.cfm=h.cfm=d/2,u.jetRatio=h.jetRatio=d/Ca[Math.round(n.pitch*100)]}else{const d=u.cfm-h.cfm;u.cfm=Math.max(0,d),h.cfm=Math.max(0,-d)}}return r}function Hr({w:s,h:e,d:t},n,i=!1,r=0){const o=i?.31+r:0,a={};function c(l,u,h,d,f,g,_,m=4){const p={};for(const x of[120,140]){const y=pc[x];_>=y&&g>=y&&(p[x]=Math.min(m,Math.floor((g+1e-4)/y)))}const v=Object.keys(p).map(Number);v.length&&(a[l]={normal:u,role:h,center:d,axis:f,capacity:p,sizes:v,max:p[v[0]]})}return n?(c("side",[-1,0,0],"intake",[s/2-.23,-o/2,t/2-.82],1,e-.76-o,1.4,3),c("bottom",[0,1,0],"intake",[-.16,-e/2+.2,0],2,t-.24,s-.56)):c("front",[0,0,-1],"intake",[-.06,-.13-o/2,t/2-.2],1,e-.38-o,s-.32),c("top",[0,1,0],"exhaust",[-.06,e/2-.2,n?.13:0],2,t-(n?.5:.76),s-.32),c("rear",[0,0,-1],"exhaust",[-.06,e/2-1.1-o,-t/2+.2],1,1.4,s-.32,1),a}const ni=1500;function mc(s,e,t){var r,o,a,c,l;const n=((r=s==null?void 0:s.command)==null?void 0:r[e])??((o=s==null?void 0:s.rpm)==null?void 0:o[e])??ni,i=Ti(s,e);return((a=s==null?void 0:s.enabled)==null?void 0:a[e])===!1||(c=s==null?void 0:s.failed)!=null&&c[e]?0:Math.min(Number.isFinite((l=s==null?void 0:s.command)==null?void 0:l[e])?n:n*t,(i==null?void 0:i.max)??1/0)}function mo(s,e,t,n=1){var u,h,d;const i=Ti(e,t),r=mc(e,t,n)/n,o=((u=e==null?void 0:e.enabled)==null?void 0:u[t])!==!1&&r>0,a=((h=e==null?void 0:e.reverse)==null?void 0:h[t])===!0,c=a&&s.role!=="cpu"?s.role==="intake"?"exhaust":"intake":s.role,l=o?r/ni:0;return{...s,index:t,enabled:o,role:c,ratio:l,rpm:r,reversed:a,failed:!!((d=e==null?void 0:e.failed)!=null&&d[t]),reverseBlade:!!(i!=null&&i.reverseBlade),pressure:(i==null?void 0:i.pressure)??1.7,normal:a?s.normal.map(f=>-f):s.normal,cfm:i?i.cfm*r/i.max:s.cfm*l,jetRatio:i?i.cfm*r/i.max/s.cfm:l,noisePower:o?10**(((i==null?void 0:i.db)??26)/10)*(r*n/((i==null?void 0:i.max)??ni))**5:0}}function xs(s,e=us[eo],t=1,n=null,i=null){const r=tr(e,n,i),o=[];for(const[a,c]of Object.entries(s||{})){const l=r[a];if(!l)continue;const u=l.capacity[c.size]?c.size:l.sizes[0],h=Math.min(c.count,l.capacity[u]),d=pc[u];for(let f=0;f<h;f++){const g=[...l.center],_=c.slots,m=(_==null?void 0:_.length)===h&&new Set(_).size===h&&_.every(p=>Number.isInteger(p)&&p>=0&&p<l.capacity[u]);g[l.axis]+=(m?_[f]-(l.capacity[u]-1)/2:f-(h-1)/2)*d,o.push(mo({zone:a,pos:g,normal:l.normal,role:l.role,size:d,cfm:Ca[u]},c,f,t))}}return o.map(a=>Bh(a,i))}function to(s,e){var c,l,u;const t=(c=s.mb.specs)==null?void 0:c.fan_headers,n=new Set,i=xs(s.fanZones,e,s.rpm,s.cooler,s.vent),r=s.internalFans.cpu;for(let h=0;h<((r==null?void 0:r.count)||0);h++)i.push({zone:"cpu",index:h});for(const h of i){const f=(l=(h.zone==="cpu"?r:s.fanZones[h.zone]).links)==null?void 0:l[h.index];n.add(f&&((u=s.vent.hubs)!=null&&u[f])?"hub-"+f:h.zone+"-"+h.index)}const o=t&&["case_fan","cpu_fan","cpu_opt"].some(h=>Number.isFinite(t[h]))?(t.case_fan||0)+(t.cpu_fan||0)+(t.cpu_opt||0):null,a=s.cooler.kind==="aio"&&!((t==null?void 0:t.pump)>0)?1:0;return{needed:n.size+a,count:o,pump:a}}function iv(s,e){var d,f,g;const t=[],n=(_,m=!1)=>t.push({text:_,bad:m}),i=Hh(s.cpu,s.mb);n(i.note,!i.ok);const{needed:r,count:o,pump:a}=to(s,e);n("Разъёмы вентиляторов · нужно "+r+(o===null?" · число на плате неизвестно":" из "+o)+(a?" (с помпой)":""),o!==null&&r>o);const c=hs(s);if(n("БП · "+s.psu.watts+" Вт, рекомендуется от "+c+" Вт",s.psu.watts<c),s.vent.vertical){const _=(d=e.specs)==null?void 0:d.riser_expansion_slots;n("Вертикальная GPU · "+(Number.isFinite(_)?_+" слотов, нужно "+s.gpu.slots:"проверьте наличие райзера и крепления"),Number.isFinite(_)&&_<s.gpu.slots)}const l=Yt(e,s.cooler,s.vent.pushPull,s.vent.frontRad,s.vent);l&&n("СЖО "+l.mm+" мм · "+(l.front?"спереди":"сверху")+" · пакет ≈ "+Math.round(l.depth*100)+" мм");const u=(f=s.cooler.specs)==null?void 0:f.height,h=(g=e.specs)==null?void 0:g.max_cpu_cooler_height;return!l&&u&&h&&n("Высота кулера · "+u+" из "+h+" мм",u>h),t}function Gh(s,e,t){const n=tr(e,s.cooler,s.vent),i=[],r=Math.round(t.size*100);for(const[o,a]of Object.entries(n)){const c=s.fanZones[o],l=a.capacity[r];if(!l||!c||c.count&&c.size!==r||c.count&&c.model!==s.fanZones[t.zone].model)continue;const u=La(c,l);for(let h=0;h<l;h++){if(u.includes(h)&&!(o===t.zone&&h===u[t.index]))continue;const d=[...a.center];d[a.axis]+=(h-(l-1)/2)*t.size,i.push({zone:o,slot:h,pos:d,cap:l})}}return i}function La(s,e){var t;return((t=s.slots)==null?void 0:t.length)===s.count&&s.slots.every(n=>n<e)?[...s.slots]:Array.from({length:s.count},(n,i)=>i+Math.floor((e-s.count)/2))}function sv(s,e,t,n){const i=tr(e,s.cooler,s.vent);if(!Gh(s,e,t).some(a=>a.zone===n.zone&&a.slot===n.slot))return!1;const r=s.fanZones[t.zone],o=s.fanZones[n.zone];if(r.slots=La(r,i[t.zone].capacity[r.size]),r===o)return r.slots[t.index]=n.slot,!0;o.count||(o.size=r.size,o.model=r.model),o.slots=La(o,i[n.zone].capacity[r.size]);for(const a of["enabled","failed","rpm","reverse","links","curves","command"]){r[a]??(r[a]=[]),o[a]??(o[a]=[]);const c=r[a][t.index];r[a].splice(t.index,1),o[a][o.count]=a==="reverse"?t.role!==i[n.zone].role:c}return r.slots.splice(t.index,1),r.count--,o.slots.push(n.slot),o.count++,!0}const tn=s=>document.getElementById(s),rv={case:"Каркас",fans:"Вентиляторы",mb:"Плата",cpu:"CPU",cooler:"Кулер / СЖО",ram:"Память",gpu:"Видеокарта",storage:"Диски",psu:"Блок питания"},ov=["x","y","z"];function Ki(s){const e=s.normal.map(t=>t?s.zone==="gpu"?.12:s.frame??.25:s.size);return new Vt().setFromCenterAndSize(new L(...s.pos),new L(...e))}function no(s,e){return Math.max(...ov.map(t=>Math.max(e.min[t]-s.max[t],s.min[t]-e.max[t])))}function av(s){const e=[...s.surfaces.filter(t=>["cpu","gpu","ram"].includes(t.key)).map(t=>t.box),...s.fanGroups.filter(t=>["cpu","gpu"].includes(t.zone)).map(Ki)];return t=>{const n=t.map(Ki);return n.every((i,r)=>!e.some(o=>no(i,o)<-.001)&&!n.slice(0,r).some(o=>no(i,o)<-.001))}}function cv(s,e){var p;const t=s.state,n=e.caseDef,i=iv(t,n),r=(p=e.surfaces.find(v=>v.key==="gpu"))==null?void 0:p.box,o=e.surfaces.filter(v=>v.key==="ram").map(v=>v.box),a=e.surfaces.filter(v=>v.key==="cpu").map(v=>v.box),c=e.fanGroups.filter(v=>v.zone==="cpu").map(Ki),l=[];function u(v,x,y){let E=1/0,b;for(const C of x)for(const M of y){const S=no(C,M);S<E&&(E=S,b=[C,M])}if(!b)return;const T=E<-.001;i.push({text:v+" · "+(T?"пересечение ":"зазор ")+Math.round(Math.abs(E)*100)+" мм",bad:T}),T&&l.push(...b)}const h=[...a,...c];if(u(t.cooler.kind==="aio"?"СЖО / RAM":"Кулер / RAM",h,o),r){const v=[r,...e.fanGroups.filter(y=>y.zone==="gpu").map(Ki)];u(t.vent.frontRad?"GPU / передняя СЖО":"GPU / кулер",v,h),u("GPU / корпусные вентиляторы",v,e.fanGroups.filter(y=>!["gpu","cpu"].includes(y.zone)).map(Ki));const x=Math.round((t.gpu.len-n.maxGPULen)*100);x>0&&(l.push(r),i.push({bad:!0,text:"GPU превышает лимит на "+x+" мм"}))}const d=e.fanGroups.filter(v=>!["gpu","cpu"].includes(v.zone)).map(Ki);d.some(v=>h.some(x=>no(x,v)<-.001))&&u("Кулер / корпусные вентиляторы",h,d);const f=n.size.w/2-.03;h.some(v=>v.min.x<-f)&&(l.push(...h),i.push({text:"Кулер выходит за боковую стенку",bad:!0})),e.alerts||(e.alerts=new It,e.root.add(e.alerts));const g=e.alerts;if(!g.children.length)for(const v of new Set(l)){const x=new Qe(new gn(...v.getSize(new L).addScalar(.02).toArray()),new Gt({color:16717118,transparent:!0,opacity:.38,depthWrite:!1,depthTest:!1}));v.getCenter(x.position),x.renderOrder=23,g.add(x)}const _=tn("fit-results");_.replaceChildren();for(const v of i){const x=document.createElement("li");x.textContent=v.text,x.className=v.bad?"issue":"",_.append(x)}const m=i.filter(v=>v.bad).length;tn("fit-count").textContent=m?"Замечаний · "+m:"Явных конфликтов нет",tn("fit-count").classList.toggle("issue",!!m)}function bu(s,e){const t=s.layers||{};e.root.traverse(n=>{var o;const i=n.userData.layer;if(!i)return;const r=t[i]||"show";n.visible=r!=="hide"&&!((o=s.state.vent.open)!=null&&o[n.userData.panel]),n.traverse(a=>{if(!(!a.material||a.material.visible===!1)){if(!a.original){if(r!=="xray")return;a.original=a.material;const c=l=>{const u=l.clone();return u.transparent=!0,u.opacity=Math.min(l.opacity,.16),u.depthWrite=!1,u};a.faded=Array.isArray(a.material)?a.material.map(c):c(a.material)}a.material=r==="xray"?a.faded:a.original}})})}function Vh(s,e){var u,h;const t=s.state,n=e.caseDef,i=t.vent,r=tn("gpu-vertical");r.disabled=!t.gpu.fans,r.checked=!!i.vertical,r.onchange=()=>{i.vertical=r.checked,s.onChange("fanZones")};const o=tn("rad-front"),a=tn("rad-mm");a.disabled=t.cooler.kind!=="aio",a.value=i.radMM||28,a.onchange=()=>{i.radMM=Math.round(Math.max(15,Math.min(65,a.valueAsNumber||28))),s.buildFanControls(),s.onChange("fanZones")};const c=(u=Yt(n,t.cooler))==null?void 0:u.fits;o.disabled=!((h=Yt(n,t.cooler,!1,!0,i))!=null&&h.fits)||!c,o.checked=!!i.frontRad,o.onchange=()=>{i.frontRad=o.checked,s.buildFanControls(),s.onChange("fanZones")},tn("rad-note").textContent=i.frontRad&&!c?"По габаритам доступен только передний монтаж.":o.disabled?"Для передней СЖО нужен корпус с передней решёткой и подходящей высотой.":"Передняя СЖО занимает крепления передних вентиляторов.";for(const d of document.querySelectorAll("[data-cover]")){const f=d.dataset.cover;d.checked=!!i.open[f],d.onchange=()=>{i.open[f]=d.checked,t.sealed=!1,tn("sealed").checked=!1,s.buildFanControls(),s.onChange("fanZones")}}s.layers??(s.layers={});const l=tn("layer-switches");l.replaceChildren();for(const[d,f]of Object.entries(rv)){const g=document.createElement("label"),_=document.createElement("select");_.dataset.layer=d;for(const[m,p]of[["show","Видно"],["xray","X-Ray"],["hide","Скрыть"]])_.add(new Option(p,m));_.value=s.layers[d]||"show",_.onchange=()=>{s.layers[d]=_.value,bu(s,e)},g.append(f,_),l.append(g)}tn("layers-reset").onclick=()=>{s.layers={},Vh(s,e)},bu(s,e),s.validateFit=()=>cv(s,e),s.validateFit()}function lv(s,e,t,n,i,r){const o=tn("drop-targets");let a;const c=()=>{e.enabled=!0,a=null,o.replaceChildren()};s.addEventListener("pointerdown",l=>{if(l.button!==0||a||!tn("move-fans").checked)return;const u=r(l);if(!u||["cpu","gpu"].includes(u.zone))return;const h=i();e.autoRotate&&tn("btn-rotate").click(),e.enabled=!1,s.setPointerCapture(l.pointerId),a={f:u,b:h,x:l.clientX,y:l.clientY,id:l.pointerId};const d=s.getBoundingClientRect();a.spots=Gh(n.state,h.caseDef,u).map(f=>{const g=new L(...f.pos).project(t),_=d.left+(1+g.x)*d.width/2,m=d.top+(1-g.y)*d.height/2,p=document.createElement("span");return p.dataset.zone=f.zone,p.dataset.slot=f.slot,p.style.left=_+"px",p.style.top=m+"px",p.textContent="+",o.append(p),{...f,x:_,y:m,el:p}}),l.stopImmediatePropagation()},!0),s.addEventListener("pointermove",l=>{var h;if(!a||a.id!==l.pointerId)return;let u=48;a.target=null;for(const d of a.spots){d.el.classList.remove("near");const f=Math.hypot(l.clientX-d.x,l.clientY-d.y);f<u&&(u=f,a.target=d)}(h=a.target)==null||h.el.classList.add("near"),l.stopImmediatePropagation()},!0),s.addEventListener("pointerup",l=>{if(!a||a.id!==l.pointerId)return;const{target:u,b:h,f:d,x:f,y:g}=a;c(),u&&h===i()&&Math.hypot(f-l.clientX,g-l.clientY)>5&&sv(n.state,h.caseDef,d,u)&&(n.buildFanControls(),n.onChange("fanZones")),l.stopImmediatePropagation()},!0),s.addEventListener("lostpointercapture",()=>{a&&c()}),s.addEventListener("pointercancel",c)}function Pa(s){const e=new Uint8Array(s);if(e[0]===255&&e[1]===254)return new TextDecoder("utf-16le").decode(e);if(e[0]===254&&e[1]===255)return new TextDecoder("utf-16be").decode(e);try{return new TextDecoder("utf-8",{fatal:!0}).decode(e)}catch{return new TextDecoder("windows-1251").decode(e)}}function Su(s,e){if(!s.includes('"'))return s.split(e);const t=[];let n="",i=!1;for(let r=0;r<s.length;r++){const o=s[r];o==='"'?i&&s[r+1]==='"'?(n+=o,r++):i=!i:o===e&&!i?(t.push(n),n=""):n+=o}if(i)throw Error("Незакрытые кавычки в журнале.");return t.push(n),t}function uv(s){const e={cpu:[],gpu:[]};s.forEach((n,i)=>{const r=n.trim().toLowerCase().replace(/\s+/g," ");if(/\[(?![°º]?[cfсф]\])|power|hot.?spot|junction|memory|distance|памят|горяч|лимит|мощност|usage|загрузка|%/.test(r))return;const o=r.replace(/\s*(?:\[[^\]]+\]|[°º][cfсф])$/,"").trim(),a={index:i,name:n.trim(),fahrenheit:/[°º\[]f\]?$/i.test(r)};/^(?:cpu package|cpu \(tctl\/tdie\)|cpu \(tdie\)|пакет цп|цп \(tctl\/tdie\)|температура пакета цп)$/.test(o)?e.cpu.push({...a,rank:0}):/^(?:cpu(?: die \(average\)| temperature| temp)?|температура (?:цп|процессора|cpu)|цп|цп \(общая\))$/.test(o)?e.cpu.push({...a,rank:1}):/^(?:gpu\s*\d*[ -](?:temperature|temperatur|temp)|температура (?:гп|gpu|графического процессора|видеокарты)\s*\d*|гп\s*\d*)$/.test(o)&&e.gpu.push({...a,rank:0})});const t={};for(const n of["cpu","gpu"]){const i=e[n].sort((r,o)=>r.rank-o.rank);if(i.length){if(i.length>1&&i[0].rank===i[1].rank)throw Error("Несколько датчиков "+n.toUpperCase()+". Оставьте в журнале один основной датчик этого типа.");t[n]=i[0]}}if(!t.cpu&&!t.gpu)throw Error("Нет датчиков температуры CPU или GPU. Проверьте столбцы журнала.");return t}function Wh(s,e,t=!0){if(!Number.isFinite(e)||e<-10||e>55)throw Error("Перед загрузкой журнала укажите температуру комнаты в °C.");const n=s.trim().split(/\r?\n/),i=/^\s*"?(?:00|01|02)"?\s*[,;\t]/.test(n[0])&&n.find(f=>/^\s*"?02"?\s*[,;\t]/.test(f))||n[0],r=/^\s*"?02"?\s*[,;\t]/.test(i),o=[";","	",","].find(f=>Su(i,f).length>1);if(!o)throw Error("Не удалось определить разделитель журнала.");let a,c;const l={cpu:[],gpu:[]};let u=0;for(const f of n){if(!f.trim()||r&&!/^\s*"?(?:02|80)"?\s*[,;\t]/.test(f))continue;const g=Su(f,o);if(r?g[0].trim()==="02":!c){c=g,a=uv(c),t||delete a.gpu;continue}if(!(!c||g.length!==c.length)){for(const[_,m]of Object.entries(a)){const p=g[m.index].trim().replace(",",".");if(!/^-?\d+(?:\.\d+)?$/.test(p))continue;const v=m.fahrenheit?(Number(p)-32)*5/9:Number(p);v>=e&&v<=130&&v!==0&&l[_].push(v)}u++}}const h={ambient:e},d=[];for(const[f,g]of Object.entries(l))g.length&&(g.sort((_,m)=>_-m),h[f]=+((g[Math.floor(g.length/2)]+g[Math.floor((g.length-1)/2)])/2).toFixed(2),d.push(f.toUpperCase()+" "+h[f]+" °C ("+g.length+"/"+u+")"));if(!d.length)throw Error("Нет допустимых показаний. Проверьте датчики, температуру комнаты и формат строк.");return{values:h,summary:(r?"MSI Afterburner":"CSV датчиков")+" · "+d.join(" · ")}}function Eu(s,e="cpu"){return!s||s<=0?0:s*(e==="cpu"?1.45:e==="gpu"?1.2:1)}const ds={idle:{name:"Простой",cpu:.09,gpu:.05,ram:.35,storage:.15},game:{name:"Игра",cpu:.48,gpu:.88},render:{name:"Рендер CPU",cpu:.95,gpu:.16},cpu:{name:"Стресс CPU",cpu:1,gpu:.05},gpu:{name:"Стресс GPU",cpu:.09,gpu:1},stress:{name:"Стресс-тест",cpu:1,gpu:1}};function Xh(s,e){let t=.4,n=1.5;for(let i=0;i<9;i++){const r=(t+n)/2,o=io(s,e,r);.4+(Math.max(o.cpu,o.gpu??0)-35)*1.1/55>r?t=r:n=r}return Math.round((t+n)*10)/20}function gc(s){var t,n;const e=ds[s.load]||ds.stress;return{cpu:((t=s.testWatts)==null?void 0:t.cpu)??Eu(s.cpu.tdp)*e.cpu,gpu:s.gpu.tdp?((n=s.testWatts)==null?void 0:n.gpu)??Eu(s.gpu.tdp,"gpu")*e.gpu:0,ram:(s.ram.heat||0)*(e.ram??1),storage:(s.storage.heat||0)*(e.storage??1),board:30}}function qh(s,e,t=er){var g;const{cells:n,heat:i,positions:[r,o,a],velocity:c,stride:l,dx:u,u:h}=s,d=_=>t+42*_,f={case:d(n.reduce((_,m)=>_+i[m],0)/n.length)};for(const _ of["cpu","gpu","ram","storage"]){const m=new Set(s.fins.filter(([,T])=>(T.component||"cpu")===_).map(([T])=>T));let p=0,v=0,x=0;for(const T of m)for(let C=0;C<3;C++)for(const M of[-1,1]){const S=T+M*l[C];if(m.has(S))continue;const I=u[(C+1)%3]*u[(C+2)%3],H=Math.max(0,-M*c[C][M>0?T:S])*I;p+=H,v+=H*i[S],x+=I}if(p>1e-6){f[_]={air:d(v/p),speed:p*2/x};continue}if(m.size){let T=0;for(const C of m)T+=i[C];f[_]={air:d(T/m.size),speed:0};continue}const y=(g=e.find(T=>T.component===_))==null?void 0:g.pos;if(!y)continue;let E=0,b=0;for(const T of n){const C=Math.exp(-((r[T]-y.x)**2+(o[T]-y.y)**2+(a[T]-y.z)**2)/.15);E+=C,v+=C*i[T],b+=C*Math.hypot(h[0][T],h[1][T],h[2][T])}E&&(f[_]={air:d(v/E),speed:b/E})}return f}function io(s,e,t,n=null){var I,H,q,N,k;const i=[...xs(e.fanZones,s,t,e.cooler,e.vent),...po(s,e,t)],r=e.sealed?0:i.filter(P=>P.role==="intake"&&P.enabled!==!1).reduce((P,z)=>P+z.cfm,0)*t,o=e.sealed?0:i.filter(P=>P.role==="exhaust").reduce((P,z)=>P+z.cfm,0)*t,a=.6*Math.max(r,o)+.4*Math.min(r,o);function c(P){var G;const z=(G=e.internalFans)==null?void 0:G[P];if(!(z!=null&&z.count))return 1;let B=0;for(let j=0;j<z.count;j++)z.enabled[j]!==!1&&(B+=mc(z,j,t)/t/ni);return .3+.7*Math.sqrt(B*t/z.count)}const{cpu:l,gpu:u,ram:h,storage:d,board:f}=gc(e),g=l+u+h+d+f,_=1.35/s.flow.resistance,m=g/(Math.max(a,e.sealed?6:12)*_),p=e.ambient??er,v=(n==null?void 0:n.case)??p+m;function x(P,z,B){var F,J;const G=n==null?void 0:n[P],j=G?.45+.55*Math.sqrt(.65/(.12+G.speed)):1/c(P);return((G==null?void 0:G.air)??v)+z*B*j*(1+.55*(((J=(F=e.vent)==null?void 0:F.dust)==null?void 0:J[P])||0)/100)}let y=x("cpu",l,.12+36/e.cooler.capacity),E=e.gpu.tdp>0?x("gpu",u,.07+.16/Math.max(1,e.gpu.fans)):null;const b=fo(e);let T;if(b){const P=((I=n==null?void 0:n.cpu)==null?void 0:I.speed)??.65*c("cpu")**2;T=Jx(b,{cpu:l,gpu:u},((H=n==null?void 0:n.cpu)==null?void 0:H.air)??v,Yt(s,e.cooler,e.vent.pushPull,e.vent.frontRad,e.vent).mm,e.vent.radMM||28,P,((q=e.vent.dust)==null?void 0:q.cpu)||0),T.volume=b.volume,T.shared=b.gpu,y=T.cpu,b.gpu&&(E=T.gpu)}const C=i.reduce((P,z)=>P+z.noisePower,0),M=Math.round(r-o),S=!r&&!o?e.sealed?"Замкнутый объём":"Пассивный обмен":Math.abs(M)<.1*Math.max(r,o)?"Баланс":M>0?"Преобладает вдув":"Преобладает выдув";return{noise:C?Math.max(0,Math.round(10*Math.log10(C))):null,balance:S,delta:M,ambient:p,case:v,liquid:T,cpu:y,ram:h?x("ram",h,2/Math.max(1,e.ram.sticks)):null,storage:d?x("storage",d,2.4):null,cpuAir:((N=n==null?void 0:n.cpu)==null?void 0:N.air)??null,gpuAir:((k=n==null?void 0:n.gpu)==null?void 0:k.air)??null,gpu:E,exhaustCfm:Math.round(o),intakeCfm:Math.round(r),totalHeat:Math.round(g),coolerWeak:l>e.cooler.capacity}}function hv(s,e,t){return s>=t?"crit":s>=e?"warn":"ok"}class dv{constructor(e){this.current={cpu:e,gpu:e,ram:e,storage:e}}advance(e,t,n,i){var o;const r={cpu:n==="aio"?12:7,gpu:10,ram:25,storage:32};e.liquid&&(r.cpu=8+e.liquid.volume/25,e.liquid.shared&&(r.gpu=r.cpu));for(const a of Object.keys(r)){if(!Number.isFinite(e[a]))continue;const c=((o=t==null?void 0:t[a])==null?void 0:o.speed)??0,l=r[a]/Math.sqrt(.7+Math.min(3,c));this.current[a]+=(e[a]-this.current[a])*-Math.expm1(-i/l)}}snapshot(e){const t={...e};for(const n of Object.keys(this.current))Number.isFinite(e[n])&&(t[n]=this.current[n]);return t}}const $i=["cpu","gpu"],jh="ambient;cpu;gpu",Qt=s=>document.getElementById(s);function fv(s,e){var t,n,i,r,o,a,c,l,u;return"airflow.cal.v1."+JSON.stringify([s.caseId,...["mb","cpu","gpu","cooler","ram","storage","psu"].map(h=>s[h].id),s.load,!!s.sealed,s.rpm,(t=s.vent)==null?void 0:t.filters,(n=s.vent)==null?void 0:n.pushPull,(i=s.vent)==null?void 0:i.open,(r=s.vent)==null?void 0:r.vertical,(o=s.vent)==null?void 0:o.frontRad,(a=s.vent)==null?void 0:a.radMM,(c=s.vent)==null?void 0:c.hubs,...(l=s.vent)!=null&&l.room||(u=s.vent)!=null&&u.loop?[s.vent.room,s.vent.loop]:[],e.map(h=>{var g,_,m,p;const d=s.fanZones[h.zone]||s.internalFans[h.zone],f=h.index;return[h.zone,h.pos,h.normal,h.size,((g=d==null?void 0:d.enabled)==null?void 0:g[f])!==!1,!!h.failed,(d==null?void 0:d.model)||null,((_=d==null?void 0:d.rpm)==null?void 0:_[f])??1500,((m=d==null?void 0:d.curves)==null?void 0:m[f])??(d==null?void 0:d.group),(p=d==null?void 0:d.links)==null?void 0:p[f]]})])}function Tu(s){const e=String(s??"").trim().replace(",",".");if(!e)return null;if(!/^-?\d+(?:\.\d+)?$/.test(e))throw Error("Введите температуры числами в °C.");return Number(e)}function Ia(s,e){const t=Tu(s.ambient);if(t===null||t<-10||t>55)throw Error("Укажите температуру комнаты от −10 до 55 °C.");const n={ambient:t,time:Date.now(),base:{ambient:e.ambient}};for(const i of $i)if(n[i]=Tu(s[i]),n[i]!==null){if(!Number.isFinite(e[i]))throw Error("Для этого чипа нет расчёта.");if(n[i]<t||n[i]>130)throw Error("Температура чипа должна быть от комнатной до 130 °C.");n.base[i]=e[i]}if(n.cpu===null&&n.gpu===null)throw Error("Введите температуру CPU или GPU.");return n}function pv(s,e){const t=s.trim().split(/\r?\n/),n=t.shift().trim().toLowerCase(),i=n.includes(";")?";":",";if(n.split(i).map(r=>r.trim()).join(";")!==jh||!t.length)throw Error("Проверьте заголовок и строки по шаблону CSV.");return t.map((r,o)=>{const a=r.split(i);try{if(a.length!==3)throw Error("Нужно три столбца.");const[c,l,u]=a;return Ia({ambient:c,cpu:l,gpu:u},e)}catch(c){throw Error("Строка "+(o+2)+". "+c.message)}})}function mv(s){const e={};for(const t of $i){const n=s.filter(i=>Number.isFinite(i[t])).map(i=>i[t]-i.ambient-(i.base[t]-i.base.ambient)).sort((i,r)=>i-r);n.length&&(e[t]=(n[Math.floor(n.length/2)]+n[Math.floor((n.length-1)/2)])/2)}return e}function gv(s){const e=Qt("cal-form"),t=Qt("cal-file"),n=Qt("cal-enabled"),i=Qt("cal-message");let r,o,a,c=[],l={},u=!1,h=0,d=!0;function f(){l=mv(c);const p=Qt("cal-history");p.replaceChildren(),c.forEach((v,x)=>{const y=document.createElement("div"),E=document.createElement("button");y.textContent="Комната "+v.ambient+"°"+$i.filter(b=>v[b]!==null).map(b=>" · "+b.toUpperCase()+" "+v[b]+"°").join(""),y.title=new Date(v.time).toLocaleString(),E.textContent="Удалить",E.onclick=()=>g(c.filter((b,T)=>T!==x)),y.append(E),p.prepend(y)}),Qt("cal-export").textContent=c.length?"Скачать CSV":"Шаблон CSV"}function g(p){if(!(!o||!d)){if(p.length>500)throw Error("Максимум 500 замеров на один профиль.");try{p.length?localStorage.setItem(r,JSON.stringify(p)):localStorage.removeItem(r)}catch{i.textContent="Не удалось записать замеры. Проверьте свободное место и доступ к хранилищу.";return}return c=p,f(),i.textContent="",e.reset(),s.refreshTemps(),!0}}function _(){if(!u)throw Error("Дождитесь прогрева модели при запущенном потоке.")}e.onsubmit=p=>{p.preventDefault();try{_(),g([...c,Ia(Object.fromEntries(new FormData(e)),a)])}catch(v){i.textContent=v.message}},n.onchange=()=>s.refreshTemps();let m;Qt("cal-import").onclick=()=>{m=h,t.click()},t.onchange=async()=>{const p=t.files[0],v=m;if(t.value="",!!p)try{if(p.size>25*1024*1024)throw Error("Максимальный размер файла — 25 МБ.");const x=Pa(await p.arrayBuffer());if(v!==h)throw Error("Конфигурация изменилась. Выберите файл заново.");if(_(),/^ambient\s*[,;]/i.test(x.trim()))g([...c,...pv(x,a)]);else{const{values:y,summary:E}=Wh(x,e.elements.ambient.valueAsNumber,a.gpu!==null),b=Ia(y,a);g([...c,b])&&(e.elements.ambient.value=y.ambient,i.textContent=E+" · принято показаний из строк журнала")}}catch(x){i.textContent=x.message}},Qt("cal-export").onclick=()=>{const p=document.createElement("a");p.href=URL.createObjectURL(new Blob([[jh,...c.map(v=>[v.ambient,v.cpu,v.gpu].join(";"))].join(`\r
`)+`\r
`],{type:"text/csv"})),p.download="airflow-temperatures.csv",p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e3)},s.calibration={suspend(){h++,o=null,u=!1,e.querySelector("button").disabled=Qt("cal-import").disabled=!0},select(p,v){h++,o=v,u=!1;const x=s.state,y=fv(x,p);if(r!==y){r=y,e.reset(),i.textContent="",d=!0;try{if(c=JSON.parse(localStorage.getItem(r)||"[]"),!Array.isArray(c)||c.some(E=>!(E!=null&&E.base)||!Number.isFinite(E.base.ambient)||$i.some(b=>E[b]!==null&&(!Number.isFinite(E[b])||!Number.isFinite(E.base[b])))))throw Error()}catch{c=[],d=!1,i.textContent="База замеров недоступна."}f()}Qt("cal-context").textContent=ds[x.load].name+" · "+Math.round(x.rpm*100)+"% · "+s.CASES[x.caseId].name},apply(p,v=!0){if(!o)return;const x={...p};if(n.checked)for(const b of $i)Number.isFinite(p[b])&&Number.isFinite(l[b])&&(p[b]=Math.max(p.ambient,p[b]+l[b]));if(!v)return;a=x;const y=Math.max(0,Math.ceil(6-o.runSeconds-1e-6));u=d&&!y,e.querySelector("button").disabled=Qt("cal-import").disabled=!u,e.elements.gpu.disabled=p.gpu===null;const E=n.checked&&c.length>0;Qt("cal-state").textContent=y?"Прогрев модели · ещё "+y+" с потока":c.length?(E?"По замерам":"Без поправок")+" · "+c.length:"Без замеров",Qt("cal-model").textContent=$i.filter(b=>Number.isFinite(a[b])).map(b=>{const T=a[b],C=l[b];let M=b.toUpperCase()+" · "+T.toFixed(1)+" °C";return E&&Number.isFinite(C)&&(M+=" "+(C>=0?"+":"−")+" "+Math.abs(C).toFixed(1)+" → "+p[b].toFixed(1)+" °C"),M}).join(`
`)}}}const wu={type:"change"},sa={type:"start"},Au={type:"end"},Ur=new ps,Ru=new Zn,_v=Math.cos(70*Ya.DEG2RAD);class xv extends wi{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ri.ROTATE,MIDDLE:Ri.DOLLY,RIGHT:Ri.PAN},this.touches={ONE:Ci.ROTATE,TWO:Ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(D){D.addEventListener("keydown",te),this._domElementKeyEvents=D},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",te),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(wu),n.update(),r=i.NONE},this.update=function(){const D=new L,se=new Tn().setFromUnitVectors(e.up,new L(0,1,0)),_e=se.clone().invert(),ue=new L,Ce=new Tn,Xe=new L,Je=2*Math.PI;return function(ge=null){const O=n.object.position;D.copy(O).sub(n.target),D.applyQuaternion(se),a.setFromVector3(D),n.autoRotate&&r===i.NONE&&I(M(ge)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let pe=n.minAzimuthAngle,me=n.maxAzimuthAngle;isFinite(pe)&&isFinite(me)&&(pe<-Math.PI?pe+=Je:pe>Math.PI&&(pe-=Je),me<-Math.PI?me+=Je:me>Math.PI&&(me-=Je),pe<=me?a.theta=Math.max(pe,Math.min(me,a.theta)):a.theta=a.theta>(pe+me)/2?Math.max(pe,a.theta):Math.min(me,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&b||n.object.isOrthographicCamera?a.radius=G(a.radius):a.radius=G(a.radius*l),D.setFromSpherical(a),D.applyQuaternion(_e),O.copy(n.target).add(D),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0));let De=!1;if(n.zoomToCursor&&b){let Le=null;if(n.object.isPerspectiveCamera){const nt=D.length();Le=G(nt*l);const it=nt-Le;n.object.position.addScaledVector(y,it),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){const nt=new L(E.x,E.y,0);nt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),De=!0;const it=new L(E.x,E.y,0);it.unproject(n.object),n.object.position.sub(it).add(nt),n.object.updateMatrixWorld(),Le=D.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Le!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Le).add(n.object.position):(Ur.origin.copy(n.object.position),Ur.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Ur.direction))<_v?e.lookAt(n.target):(Ru.setFromNormalAndCoplanarPoint(n.object.up,n.target),Ur.intersectPlane(Ru,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),De=!0);return l=1,b=!1,De||ue.distanceToSquared(n.object.position)>o||8*(1-Ce.dot(n.object.quaternion))>o||Xe.distanceToSquared(n.target)>0?(n.dispatchEvent(wu),ue.copy(n.object.position),Ce.copy(n.object.quaternion),Xe.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",be),n.domElement.removeEventListener("pointerdown",ye),n.domElement.removeEventListener("pointercancel",w),n.domElement.removeEventListener("wheel",ne),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",w),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",te),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const o=1e-6,a=new vu,c=new vu;let l=1;const u=new L,h=new ae,d=new ae,f=new ae,g=new ae,_=new ae,m=new ae,p=new ae,v=new ae,x=new ae,y=new L,E=new ae;let b=!1;const T=[],C={};function M(D){return D!==null?2*Math.PI/60*n.autoRotateSpeed*D:2*Math.PI/60/60*n.autoRotateSpeed}function S(D){const se=Math.abs(D)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*se)}function I(D){c.theta-=D}function H(D){c.phi-=D}const q=function(){const D=new L;return function(_e,ue){D.setFromMatrixColumn(ue,0),D.multiplyScalar(-_e),u.add(D)}}(),N=function(){const D=new L;return function(_e,ue){n.screenSpacePanning===!0?D.setFromMatrixColumn(ue,1):(D.setFromMatrixColumn(ue,0),D.crossVectors(n.object.up,D)),D.multiplyScalar(_e),u.add(D)}}(),k=function(){const D=new L;return function(_e,ue){const Ce=n.domElement;if(n.object.isPerspectiveCamera){const Xe=n.object.position;D.copy(Xe).sub(n.target);let Je=D.length();Je*=Math.tan(n.object.fov/2*Math.PI/180),q(2*_e*Je/Ce.clientHeight,n.object.matrix),N(2*ue*Je/Ce.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(q(_e*(n.object.right-n.object.left)/n.object.zoom/Ce.clientWidth,n.object.matrix),N(ue*(n.object.top-n.object.bottom)/n.object.zoom/Ce.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function P(D){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function z(D){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function B(D,se){if(!n.zoomToCursor)return;b=!0;const _e=n.domElement.getBoundingClientRect(),ue=D-_e.left,Ce=se-_e.top,Xe=_e.width,Je=_e.height;E.x=ue/Xe*2-1,E.y=-(Ce/Je)*2+1,y.set(E.x,E.y,1).unproject(n.object).sub(n.object.position).normalize()}function G(D){return Math.max(n.minDistance,Math.min(n.maxDistance,D))}function j(D){h.set(D.clientX,D.clientY)}function F(D){B(D.clientX,D.clientX),p.set(D.clientX,D.clientY)}function J(D){g.set(D.clientX,D.clientY)}function V(D){d.set(D.clientX,D.clientY),f.subVectors(d,h).multiplyScalar(n.rotateSpeed);const se=n.domElement;I(2*Math.PI*f.x/se.clientHeight),H(2*Math.PI*f.y/se.clientHeight),h.copy(d),n.update()}function $(D){v.set(D.clientX,D.clientY),x.subVectors(v,p),x.y>0?P(S(x.y)):x.y<0&&z(S(x.y)),p.copy(v),n.update()}function le(D){_.set(D.clientX,D.clientY),m.subVectors(_,g).multiplyScalar(n.panSpeed),k(m.x,m.y),g.copy(_),n.update()}function fe(D){B(D.clientX,D.clientY),D.deltaY<0?z(S(D.deltaY)):D.deltaY>0&&P(S(D.deltaY)),n.update()}function he(D){let se=!1;switch(D.code){case n.keys.UP:D.ctrlKey||D.metaKey||D.shiftKey?H(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,n.keyPanSpeed),se=!0;break;case n.keys.BOTTOM:D.ctrlKey||D.metaKey||D.shiftKey?H(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,-n.keyPanSpeed),se=!0;break;case n.keys.LEFT:D.ctrlKey||D.metaKey||D.shiftKey?I(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(n.keyPanSpeed,0),se=!0;break;case n.keys.RIGHT:D.ctrlKey||D.metaKey||D.shiftKey?I(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(-n.keyPanSpeed,0),se=!0;break}se&&(D.preventDefault(),n.update())}function we(D){if(T.length===1)h.set(D.pageX,D.pageY);else{const se=We(D),_e=.5*(D.pageX+se.x),ue=.5*(D.pageY+se.y);h.set(_e,ue)}}function Ae(D){if(T.length===1)g.set(D.pageX,D.pageY);else{const se=We(D),_e=.5*(D.pageX+se.x),ue=.5*(D.pageY+se.y);g.set(_e,ue)}}function Me(D){const se=We(D),_e=D.pageX-se.x,ue=D.pageY-se.y,Ce=Math.sqrt(_e*_e+ue*ue);p.set(0,Ce)}function Ee(D){n.enableZoom&&Me(D),n.enablePan&&Ae(D)}function U(D){n.enableZoom&&Me(D),n.enableRotate&&we(D)}function de(D){if(T.length==1)d.set(D.pageX,D.pageY);else{const _e=We(D),ue=.5*(D.pageX+_e.x),Ce=.5*(D.pageY+_e.y);d.set(ue,Ce)}f.subVectors(d,h).multiplyScalar(n.rotateSpeed);const se=n.domElement;I(2*Math.PI*f.x/se.clientHeight),H(2*Math.PI*f.y/se.clientHeight),h.copy(d)}function Q(D){if(T.length===1)_.set(D.pageX,D.pageY);else{const se=We(D),_e=.5*(D.pageX+se.x),ue=.5*(D.pageY+se.y);_.set(_e,ue)}m.subVectors(_,g).multiplyScalar(n.panSpeed),k(m.x,m.y),g.copy(_)}function oe(D){const se=We(D),_e=D.pageX-se.x,ue=D.pageY-se.y,Ce=Math.sqrt(_e*_e+ue*ue);v.set(0,Ce),x.set(0,Math.pow(v.y/p.y,n.zoomSpeed)),P(x.y),p.copy(v);const Xe=(D.pageX+se.x)*.5,Je=(D.pageY+se.y)*.5;B(Xe,Je)}function ee(D){n.enableZoom&&oe(D),n.enablePan&&Q(D)}function Re(D){n.enableZoom&&oe(D),n.enableRotate&&de(D)}function ye(D){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(D.pointerId),n.domElement.addEventListener("pointermove",A),n.domElement.addEventListener("pointerup",w)),Ne(D),D.pointerType==="touch"?Te(D):X(D))}function A(D){n.enabled!==!1&&(D.pointerType==="touch"?ve(D):re(D))}function w(D){Fe(D),T.length===0&&(n.domElement.releasePointerCapture(D.pointerId),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",w)),n.dispatchEvent(Au),r=i.NONE}function X(D){let se;switch(D.button){case 0:se=n.mouseButtons.LEFT;break;case 1:se=n.mouseButtons.MIDDLE;break;case 2:se=n.mouseButtons.RIGHT;break;default:se=-1}switch(se){case Ri.DOLLY:if(n.enableZoom===!1)return;F(D),r=i.DOLLY;break;case Ri.ROTATE:if(D.ctrlKey||D.metaKey||D.shiftKey){if(n.enablePan===!1)return;J(D),r=i.PAN}else{if(n.enableRotate===!1)return;j(D),r=i.ROTATE}break;case Ri.PAN:if(D.ctrlKey||D.metaKey||D.shiftKey){if(n.enableRotate===!1)return;j(D),r=i.ROTATE}else{if(n.enablePan===!1)return;J(D),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(sa)}function re(D){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;V(D);break;case i.DOLLY:if(n.enableZoom===!1)return;$(D);break;case i.PAN:if(n.enablePan===!1)return;le(D);break}}function ne(D){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(D.preventDefault(),n.dispatchEvent(sa),fe(D),n.dispatchEvent(Au))}function te(D){n.enabled===!1||n.enablePan===!1||he(D)}function Te(D){switch(ie(D),T.length){case 1:switch(n.touches.ONE){case Ci.ROTATE:if(n.enableRotate===!1)return;we(D),r=i.TOUCH_ROTATE;break;case Ci.PAN:if(n.enablePan===!1)return;Ae(D),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case Ci.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ee(D),r=i.TOUCH_DOLLY_PAN;break;case Ci.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;U(D),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(sa)}function ve(D){switch(ie(D),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;de(D),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Q(D),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ee(D),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Re(D),n.update();break;default:r=i.NONE}}function be(D){n.enabled!==!1&&D.preventDefault()}function Ne(D){T.push(D.pointerId)}function Fe(D){delete C[D.pointerId];for(let se=0;se<T.length;se++)if(T[se]==D.pointerId){T.splice(se,1);return}}function ie(D){let se=C[D.pointerId];se===void 0&&(se=new ae,C[D.pointerId]=se),se.set(D.pageX,D.pageY)}function We(D){const se=D.pointerId===T[0]?T[1]:T[0];return C[se]}n.domElement.addEventListener("contextmenu",be),n.domElement.addEventListener("pointerdown",ye),n.domElement.addEventListener("pointercancel",w),n.domElement.addEventListener("wheel",ne,{passive:!1}),this.update()}}async function vv(s,e=Date.now()){if(e-s.lastModified>15e3)throw Error("Нет свежих данных более 15 с. Проверьте запись журнала.");if(s.name.toLowerCase().endsWith(".json")){if(s.size>4096)throw Error("Выберите live.json из AirFlow Lab.");const c=JSON.parse(await s.text());if(!Number.isFinite(c.time)||Math.abs(e-c.time)>15e3)throw Error("Данные устарели.");const l={};for(const u of["cpu","gpu","load"]){const h=c[u];Number.isFinite(h)&&h>=0&&h<=(u==="load"?100:130)&&(l[u]=h)}if(!Object.keys(l).length)throw Error("Нет доступных показаний.");return l}const t=Pa(await s.slice(0,131072).arrayBuffer()).split(/\r?\n/),n=s.name.toLowerCase().endsWith(".hml"),i=n?t.find(c=>/^\s*"?02"?[,;\t]/.test(c)):t[0],r=Pa(await s.slice(Math.max(0,s.size-131072)).arrayBuffer()).split(/\r?\n/),o=n&&r.findLast(c=>/^\s*"?02"?[,;\t]/.test(c))||i,a=r.reverse().find(c=>n?/^\s*"?80"?[,;\t]/.test(c):c.trim()&&c!==o);if(!o||!a)throw Error("Ожидание первой строки журнала.");return Wh(o+`
`+a,0).values}const yv=`# AirFlow Lab - local Windows sensors. Stop with Ctrl+C.
$dir=Join-Path $env:LOCALAPPDATA 'AirFlowLab'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$file=Join-Path $dir 'live.json'
Write-Host "Select this file in AirFlow Lab: $file"
while ($true) {
 $data=@{}
 $cpu=Get-CimInstance Win32_Processor -ErrorAction SilentlyContinue | Select-Object -First 1
 if($null -ne $cpu.LoadPercentage){$data.load=[int]$cpu.LoadPercentage}
 $sensors=Get-CimInstance -Namespace root/LibreHardwareMonitor -ClassName Sensor -ErrorAction SilentlyContinue
 foreach($s in $sensors){
   if($s.SensorType -ne 'Temperature' -or $null -eq $s.Value){continue}
   if($s.Name -match '^CPU (Package|Core \\(Tctl/Tdie\\)|Tctl/Tdie)$'){$data.cpu=$s.Value}
   if($s.Name -eq 'GPU Core'){$data.gpu=$s.Value}
 }
 if(Get-Command nvidia-smi.exe -ErrorAction SilentlyContinue){
   $n=(& nvidia-smi.exe --query-gpu=temperature.gpu --format=csv,noheader,nounits | Select-Object -First 1)
   if($n -match '^[0-9.]+$'){$data.gpu=[double]::Parse($n,[cultureinfo]::InvariantCulture)}
 }
 $data.time=[DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
 [IO.File]::WriteAllText($file,($data|ConvertTo-Json -Compress))
 Start-Sleep -Seconds 2
}`;function Mv(){const s=a=>document.getElementById(a),e=s("sync-start"),t=s("sync-stop"),n=s("sync-readout"),i=s("sync-status");let r=0,o;s("sync-download").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([yv],{type:"text/plain"})),a.download="AirFlow-Sensors.ps1",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3)},t.onclick=()=>{r++,clearTimeout(o),e.disabled=!1,t.disabled=!0,n.textContent="",i.textContent="Отключено"},e.onclick=async()=>{if(!window.showOpenFilePicker){i.textContent="Откройте сайт в Chrome или Edge на компьютере.";return}const a=++r;try{const[c]=await window.showOpenFilePicker({multiple:!1});if(a!==r)return;e.disabled=!0,t.disabled=!1;async function l(){if(a===r){try{const u=await c.getFile(),h=await vv(u);if(a!==r)return;n.textContent=[["cpu","CPU"],["gpu","GPU"],["load","Загрузка CPU"]].filter(([d])=>Number.isFinite(h[d])).map(([d,f])=>f+" "+h[d].toFixed(1)+(d==="load"?" %":" °C")).join(" · "),i.textContent="ПК · "+new Date(u.lastModified).toLocaleTimeString()}catch(u){if(a!==r)return;n.textContent="",i.textContent=u.message}o=setTimeout(l,2e3)}}await l()}catch(c){c.name!=="AbortError"&&(i.textContent=c.message)}}}const en=s=>document.getElementById(s),Yh=new WeakMap,bv={rear:12,base:2,side:5,top:8,niche:!1},Sv={gpu:!1,first:"cpu",flow:120,volume:250,color:"#36dfed"};function Ev(s){Mv();const e=s.state,t={room:bv,loop:Sv};s.refreshAdvanced=()=>{var n,i;for(const[r,o]of Object.entries(t)){const a=e.vent[r];en(r+"-enabled").checked=!!a,en(r+"-inputs").hidden=!a;for(const[c,l]of Object.entries(o)){const u=en(r+"-"+c);u[typeof l=="boolean"?"checked":"value"]=(a==null?void 0:a[c])??l}}en("room-niche-gaps").hidden=!((n=e.vent.room)!=null&&n.niche),en("loop-enabled").disabled=e.cooler.kind!=="aio",en("loop-gpu").disabled=!e.gpu.fans,en("loop-first").disabled=!((i=e.vent.loop)!=null&&i.gpu),en("loop-tip").textContent=e.cooler.kind==="aio"?"Используется радиатор выбранной СЖО. Его положение и толщину можно менять в настройках сборки.":"Выберите СЖО в «Сборке ПК», чтобы использовать её радиатор как основу контура.",en("loop-route").textContent=e.vent.loop?"Помпа → "+(e.vent.loop.gpu?e.vent.loop.first==="cpu"?"CPU → GPU":"GPU → CPU":"CPU")+" → радиатор → резервуар":""};for(const[n,i]of Object.entries(t)){const r=()=>{s.refreshAdvanced(),s.onChange("fanZones")};en(n+"-enabled").onchange=o=>{o.target.checked?e.vent[n]={...i}:delete e.vent[n],r()};for(const[o,a]of Object.entries(i))en(n+"-"+o).onchange=c=>{const l=c.target;if(e.vent[n]){if(!l.checkValidity()||l.value===""){s.refreshAdvanced();return}e.vent[n][o]=typeof a=="boolean"?l.checked:typeof a=="number"?+l.value:l.value,r()}}}s.refreshAdvanced()}function Tv(s,e,t,n,i){const r=e.vent.room,o=fo(e);if(!r&&!o)return;const a={room:r,loop:o,phase:[]};Yh.set(s,a);const{w:c,h:l,d:u}=t.size,h=(...y)=>new L(...y);if(r){const y=(I,H)=>{const q=new Qe(new gn(...I),new _t({color:7374762,transparent:!0,opacity:.21,depthWrite:!1}));q.position.set(...H),q.name="room-wall",s.add(q)},E=-l/2-r.base/10,b=-u/2-r.rear/10,T=l/2+r.top/10,C=r.niche?c+r.side/5:c+3,M=u/2+.6-b;if(y([C,.08,M],[0,E-.04,b+M/2]),y([C,T-E,.08],[0,(T+E)/2,b-.04]),r.niche){y([C,.08,M],[0,T+.04,b+M/2]);for(const I of[-1,1])y([.06,T-E,M],[I*(C/2+.03),(T+E)/2,b+M/2])}const S=new pt;for(const I of["position","color"])S.setAttribute(I,new ft(new Float32Array(1500),3));a.points=new Kr(S,new qs({vertexColors:!0,size:.037,transparent:!0,opacity:.88,depthWrite:!1})),a.points.name="outside-air",a.points.frustumCulled=!1,s.add(a.points)}if(!o)return;const d=n.find(y=>y.radiator);if(!d)return;const f=new It;f.name="custom-loop",f.userData.layer="cooler",s.add(f);const g=new _t({color:o.color,emissive:o.color,emissiveIntensity:.28}),_=h(-c/2+.27,-.16,u/2-(e.vent.frontRad?1.32:.73)),m=.46+o.volume/650;for(const y of[-1,0,1]){const E=new Qe(new bi(.17,.17,y?.12:m,24),y?new _t({color:3557474}):g);E.position.copy(_),E.position.y+=y*m/2,f.add(E)}const p=[h(...i)];if(o.gpu){const y=n.find(T=>T.component==="gpu"),E=y.getCenter(h());E.x=y.min.x-.035;const b=new Qe(new gn(.08,.19,Math.min(1,y.max.z-y.min.z)),g);b.position.copy(E),f.add(b),p.push(E),o.first==="gpu"&&p.reverse()}const v=d.getCenter(h());v.z=d.max.z-.12,v.y=d.max.y-.13;const x=[_.clone().add(h(0,-m/2,0)),...p,v,_.clone().add(h(0,m/2,0))];a.paths=[];for(let y=1;y<x.length;y++){const E=x[y-1],b=x[y],T=-c/2+.12+.06*y,C=new rc([E,h(T,E.y,E.z),h(T,b.y,b.z),b]),M=new Qe(new ho(C,48,.04,10,!1),g),S=new Qe(new lc(.055,10,8),new Gt({color:16777215}));f.add(M,S),a.paths.push({curve:C,dot:S})}}function wv(s,e,t){const n=Yh.get(s);if(!n)return;const i=e.field;if(n.points){const{geometry:r}=n.points,{position:o,color:a}=r.attributes,c=e.time-(n.time??e.time);n.time=e.time;let l=0;n.points.visible=e.points.visible;for(let u=0;u<i.ports.length;u+=Math.max(1,Math.ceil(i.ports.length/500))){const h=i.ports[u],d=h.sign*i.velocity[h.a][h.face];if(Math.abs(d)<.012)continue;const f=Math.min(1.6,Aa(n.room,h.zone)/10),g=((n.phase[u]??u*.618%1)+c*Math.sign(d)*Math.min(1.8,Math.abs(d)/f)+1)%1;n.phase[u]=g;const _=i.positions.map(m=>m[h.id]);_[h.a]=h.sign*(i.span[h.a]/2+.05+f*g),h.a!==1&&(_[1]+=Math.min(.25,Aa(n.room,"top")/12)*g*g*(d>0?1:0)),o.setXYZ(l,..._),d>0?a.setXYZ(l,1,.45,.18):a.setXYZ(l,.15,.8,1),l++}r.setDrawRange(0,l),o.needsUpdate=a.needsUpdate=!0}for(const{curve:r,dot:o}of n.paths||[])r.getPoint(e.time*n.loop.flow/240%1,o.position);if(t.refreshAdvanced&&n.last!==t.stats){n.last=t.stats,n.room&&(en("room-data").textContent=t.state.sealed?"Герметичный корпус · нет обмена":"Воздух на входе "+(t.state.ambient+42*i.returnHeat).toFixed(1)+" °C · синий вдув, оранжевый выдув");const r=t.stats.liquid;r&&(en("loop-data").textContent="Прогноз жидкости · подача "+r.water.toFixed(1)+" °C · возврат "+r.returnWater.toFixed(1)+" °C")}}function Av(s,e,{psuPos:t,dual:n,ramHeight:i,mbX:r,mbY:o,mbZ:a,mbSize:c,mbWidth:l,cpuY:u,sticks:h,firstSlotZ:d,slotPitch:f,obstacles:g,w:_}){var N,k;const m=new It;m.name="hardware",s.add(m);const p=1515825,v=8754344,x=13951471,y=4778751,E=15438673,b=P=>{var z;return String((z=P.specs)==null?void 0:z.color).includes("WHITE")?x:3753561};let T="mb";const C={};function M(P,z,B,G,j,F,J="#182535"){const V=document.createElement("canvas");V.width=512,V.height=96;const $=V.getContext("2d");$.fillStyle=J,$.fillRect(0,0,512,96),$.font="bold 56px Arial",$.textAlign="center",$.textBaseline="middle",$.fillStyle="#edfbff",$.fillText(P,256,50,490);const le=new Th(V);le.colorSpace=dt;const fe=new Qe(new $s(j,F),new Gt({map:le}));fe.position.set(z,B,G),fe.rotation.y=-Math.PI/2,fe.userData.layer=T,fe.userData.badge=!0,fe.userData.layer=T,m.add(fe)}function S(P,z,B,G,j,F,J){(C[T]??(C[T]=[])).push({color:P,x:z,y:B,z:G,a:j,b:F,c:J})}function I(P,z,B,G,j,F){const J=new Qe(new bi(j,j,F,40),new _t({color:P,roughness:.36,metalness:.25}));J.position.set(z,B,G),J.rotation.z=Math.PI/2,J.userData.layer=T,m.add(J)}const H=o+c/2;if(S(p,r-.055,o,a,.04,c,l),S(v,r-.11,u,a,.08,.51,.51),T="cpu",S(x,r-.16,u,a,.04,.39,.39),e.cpu.id==="7xjqsomhr"){S(3435872,r-.135,u,a,.013,.43,.43);for(const P of[-1,1])for(const z of[-1,1])S(E,r-.185,u+P*.166,a+z*.165,.014,.038,.038);M("RYZEN 7 9800X3D",r-.183,u,a,.36,.076,"#536272")}T="mb";const q=a-l/2+.22;S(b(e.mb),r-.21,u,q,.31,.98,.39);for(let P=0;P<14;P++)S(v,r-.38,u-.39+P*.06,q,.04,.026,.32),S(b(e.mb),r-.19,H-.14,q+.26+P*.055,.22,.21,.036);for(let P=0;P<8;P++)S(p,r-.13,u-.33+P*.09,a-.39,.12,.075,.09),I(v,r-.15,u-.33+P*.09,a-.51,.034,.15);for(let P=0;P<Math.floor(c-1);P++){const z=o-c/2+.24+P*.3;S(v,r-.12,z,a-.22,.1,.085,1.02),S(p,r-.174,z,a-.22,.016,.034,.94)}if(e.mb.id==="xy81tonxw"){for(let P=0;P<3;P++){const z=o-c/2+.38+P*.32;S(x,r-.172,z,a+.19,.087,.232,1.15);for(const B of[-.49,.49])I(v,r-.224,z,a+.19+B,.024,.022)}M("ROG STRIX B850-A",r-.23,o-c/2+.38,a+.19,.83,.15,"#566778");for(let P=0;P<12;P++)S(p,r-.2,H-.5-P*.036,a+l/2-.095,.16,.022,.09)}if(T="psu",e.psu.id==="bm3uemsq0"){const[P,z,B]=t,G=n?.86:1.5;S(p,P,z,B,G,n?1.5:.86,1.6),M("NZXT   C850",P-G/2-.01,z,B,1.05,.23);for(let j=0;j<6;j++)for(let F=0;F<2;F++)S(v,P-G*.38+j*G*.15,z-.14+F*.28,B+.81,G*.115,.15,.035)}T="ram";for(let P=0;P<h;P++){const z=d+P*f;if(e.ram.id==="3z798wdqg")for(const B of[-1,1])for(let G=0;G<6;G++)S(v,r-.1-G*.048,H-.75+B*(.39+G*.022),z,.024,.2,.076);S(b(e.ram),r-.05-i/2,H-.75,z,i-.04,1.3,.07),S(e.ram.rgb?y:x,r-.04-i,H-.75,z,.04,1.23,.074);for(const B of[-.57,.57])S(p,r-.05-i,H-.75+B,z,.06,.045,.08)}if(T="storage",e.storage.nvme){e.storage.id==="0bkvs17po"&&M("990 EVO   2 TB",r-.245,u-.55,a-.25,.57,.125),S(p,r-.15,u-.55,a-.25,.12,.22,.81);for(let P=0;P<5;P++)S(v,r-.22,u-.63+P*.04,a-.25,.04,.02,.72);I(x,r-.23,u-.55,a+.12,.028,.03)}for(const P of g.filter(z=>z.fins)){const z=P.getSize(new L),B=P.getCenter(new L),G=P.min.x;if(T=P.component==="gpu"?"gpu":"cooler",P.component==="gpu"&&P.fins==="x"){const j=z.z;S(p,B.x,P.min.y-.04,B.z,z.x+.1,.08,j),S(v,B.x,B.y,P.min.z-.035,z.x+.12,z.y+.08,.06);for(let F=0;F<8;F++)S(p,(B.x+r)/2,P.min.y-.052,P.min.z+.35+F*.055,r-B.x,.026,.046);S(b(e.gpu),P.max.x+.015,B.y,B.z,.03,z.y,j);for(const F of[-1,1])S(v,G-.025,B.y+F*(z.y/2-.03),B.z,.06,.065,j),S(p,G-.025,B.y,B.z+F*(j/2-.03),.06,z.y,.06);for(let F=0;F<j-.04;F+=.045)S(v,B.x,P.max.y+.012,P.min.z+F+.02,z.x,.022,.015);e.gpu.id==="kfuly7jyu"&&M("WINDFORCE MAX",G-.072,P.max.y-.048,B.z,.72,.08)}else if(P.component==="gpu"){const j=b(e.gpu);S(j,B.x,P.max.y+.012,B.z,z.x,.024,z.z),S(p,G-.02,B.y,B.z,.045,z.y,z.z);for(let F=0;F<z.z-.05;F+=.045)S(v,G-.05,B.y,P.min.z+.03+F,.055,z.y*.74,.015);for(const F of[-1,1])S(j,G-.056,B.y+F*z.y*.44,B.z,.09,.055,z.z);if(S(j,G-.085,B.y,B.z,.035,z.y*.85,z.z*.48),S(y,G-.107,B.y,B.z,.012,.025,z.z*.35),e.gpu.id==="kfuly7jyu"){M("GEFORCE RTX",G-.128,B.y,B.z,.83,.15);for(let F=0;F<4;F++)S(v,B.x-.38+F*.24,B.y,P.min.z-.02,.15,.07,.045);for(let F=0;F<8;F++)S(p,G+.14,P.max.y+.05,B.z+.05*F,.13,.06,.035)}for(let F=0;F<9;F++)S(p,B.x,P.max.y+.028,P.max.z-.08-F*.06,z.x*.74,.01,.034)}else if(P.radiator){if(e.cooler.id==="pz46peaw6"){S(x,r-.41,u,a,.53,.62,.7),S(p,r-.683,u,a,.03,.565,.64),M("PANORAMA SE",r-.706,u,a,.58,.13);for(let j=0;j<9;j++)S(y,r-.704,u-.17,a-.22+j*.054,.014,.025+.04*Math.sin(j*.7)**2,.03)}else I(p,r-.45,u,a,.26,.35),I(y,r-.633,u,a,.235,.025),I(p,r-.65,u,a,.2,.022);if((N=e.vent)!=null&&N.loop)continue;for(const j of[-1,1]){const F=P.max.z-.09,J=Math.max(-_/2+.1,G-.12),V=new rc([new L(r-.48,u+j*.085,a+.19),new L(r-.76,u+j*.085,a+.52),new L(J,u+.19+j*.1,F-.4),new L(J,P.fins==="z"?P.max.y-.38:B.y-.32,F+j*.065),new L(G,P.fins==="z"?P.max.y-.11+j*.055:B.y,P.fins==="z"?B.z:F+j*.065)]);m.add(new Qe(new ho(V,48,.048,12,!1),new _t({color:2569026,roughness:.6})))}}else if(P.fins==="z"){for(let j=0;j<25;j++)S(v,G-.01,P.min.y+.025+j*.048,B.z,.045,.018,z.z);for(let j=0;j<4;j++)for(const F of[-1,1])I(E,G-.045,B.y+F*.39,B.z-.24+j*.16,.044,.08)}}for(const P of m.children)(k=P.userData).layer??(k.layer="cooler");for(const[P,z]of Object.entries(C)){const B=new Eh(new gn,new _t({metalness:.24,roughness:.48}),z.length);z.forEach(({color:G,x:j,y:F,z:J,a:V,b:$,c:le},fe)=>{B.setMatrixAt(fe,new He().makeScale(V,$,le).setPosition(j,F,J)),B.setColorAt(fe,new Ie(G))}),B.userData.layer=P,m.add(B)}}function Cu(s,e){if(e===nf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===_a||e===th){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===_a)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Rv extends Ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Nv(t)}),this.register(function(t){return new Gv(t)}),this.register(function(t){return new Vv(t)}),this.register(function(t){return new Wv(t)}),this.register(function(t){return new Uv(t)}),this.register(function(t){return new Ov(t)}),this.register(function(t){return new Fv(t)}),this.register(function(t){return new kv(t)}),this.register(function(t){return new Iv(t)}),this.register(function(t){return new zv(t)}),this.register(function(t){return new Dv(t)}),this.register(function(t){return new Hv(t)}),this.register(function(t){return new Bv(t)}),this.register(function(t){return new Lv(t)}),this.register(function(t){return new Xv(t)}),this.register(function(t){return new qv(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ks.extractUrlBase(e);o=ks.resolveURL(l,this.path)}else o=ks.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Qr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Zh){try{o[$e.KHR_BINARY_GLTF]=new jv(e)}catch(h){i&&i(h);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new oy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case $e.KHR_MATERIALS_UNLIT:o[h]=new Pv;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[h]=new Yv(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[h]=new Zv;break;case $e.KHR_MESH_QUANTIZATION:o[h]=new Kv;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Cv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Lv{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Ie(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Et);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new hc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fh(u),l.distance=h;break;case"spot":l=new Dx(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Kn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Pv{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(e,t,n){const i=[];e.color=new Ie(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Et),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(i)}}class Iv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Nv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}}class Dv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Uv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Et)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Ov{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Fv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],Et),Promise.all(r)}}class kv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class zv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],Et),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dt)),Promise.all(r)}}class Bv{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Hv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:_n}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Gv{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Vv{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Wv{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Xv{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class qv{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==an.TRIANGLES&&l.mode!==an.TRIANGLE_STRIP&&l.mode!==an.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const g of h){const _=new He,m=new L,p=new Tn,v=new L(1,1,1),x=new Eh(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,_.compose(m,p,v));for(const y in c)if(y==="_COLOR_0"){const E=c[y];x.instanceColor=new ba(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);mt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Zh="glTF",As=12,Lu={JSON:1313821514,BIN:5130562};class jv{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,As),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Zh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-As,r=new DataView(e,As);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Lu.JSON){const l=new Uint8Array(e,As+o,a);this.content=n.decode(l)}else if(c===Lu.BIN){const l=As+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Yv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=Na[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Na[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],f=es[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}h(f)},a,l,Et,d)})})}}class Zv{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Kv{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class Kh extends Js{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,v=1-m,x=p-d+h;for(let y=0;y!==a;y++){const E=o[_+y+a],b=o[_+y+c]*u,T=o[g+y+a],C=o[g+y]*u;r[y]=v*E+x*b+m*T+p*C}return r}}const $v=new Tn;class Jv extends Kh{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return $v.fromArray(r).normalize().toArray(r),r}}const an={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pu={9728:Lt,9729:Wt,9984:ga,9985:ju,9986:zr,9987:vi},Iu={33071:cn,33648:Vr,10497:is},ra={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Na={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Qv={CUBICSPLINE:void 0,LINEAR:rs,STEP:Vs},oa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ey(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new _t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),s.DefaultMaterial}function ui(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Kn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ty(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function ny(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function iy(s){let e;const t=s.extensions&&s.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+aa(t.attributes):e=s.indices+":"+aa(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+aa(s.targets[n]);return e}function aa(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Da(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const ry=new He;class oy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Cv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new Px(this.options.manager):this.textureLoader=new kx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ui(r,a,i),Kn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(ks.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ra[i.type],a=es[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ft(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=ra[i.type],l=es[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==h){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=t.cache.get(v);x||(_=new l(a,p*f,i.count*f/u),x=new U_(_,f/u),t.cache.add(v,x)),m=new ec(x,c,d%f/u,g)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),m=new ft(_,c,g);if(i.sparse!==void 0){const p=ra.SCALAR,v=es[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new v(o[1],x,i.sparse.count*p),b=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new ft(m.array.slice(),m.itemSize,m.normalized));for(let T=0,C=E.length;T<C;T++){const M=E[T];if(m.setX(M,b[T*c]),c>=2&&m.setY(M,b[T*c+1]),c>=3&&m.setZ(M,b[T*c+2]),c>=4&&m.setW(M,b[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Pu[d.magFilter]||Wt,u.minFilter=Pu[d.minFilter]||vi,u.wrapS=Iu[d.wrapS]||is,u.wrapT=Iu[d.wrapT]||is,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const m=new Pt(_);m.needsUpdate=!0,d(m)}),t.load(ks.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),h.userData.mimeType=o.mimeType||sy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new qs,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Xs,En.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return _t}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){const h=i[$e.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Et),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,dt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Xt);const u=r.alphaMode||oa.OPAQUE;if(u===oa.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===oa.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Gt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Gt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Gt){const h=r.emissiveFactor;a.emissive=new Ie().setRGB(h[0],h[1],h[2],Et)}return r.emissiveTexture!==void 0&&o!==Gt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Kn(h,r),t.associations.set(h,{materials:e}),r.extensions&&ui(i,h,r),h})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Nu(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=iy(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Nu(new pt,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?ey(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const _=u[f],m=o[f];let p;const v=l[f];if(m.mode===an.TRIANGLES||m.mode===an.TRIANGLE_STRIP||m.mode===an.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new F_(_,v):new Qe(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===an.TRIANGLE_STRIP?p.geometry=Cu(p.geometry,th):m.mode===an.TRIANGLE_FAN&&(p.geometry=Cu(p.geometry,_a));else if(m.mode===an.LINES)p=new Zr(_,v);else if(m.mode===an.LINE_STRIP)p=new nc(_,v);else if(m.mode===an.LINE_LOOP)p=new H_(_,v);else if(m.mode===an.POINTS)p=new Kr(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&ny(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Kn(p,r),m.extensions&&ui(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ui(i,h[0],r),h[0];const d=new It;r.extensions&&ui(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ht(Ya.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new $a(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const d=new He;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new tc(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let v=0,x=d.length;v<x;v++){const y=d[v],E=f[v],b=g[v],T=_[v],C=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const M=n._createAnimationTracks(y,E,b,T,C);if(M)for(let S=0;S<M.length;S++)p.push(M[S])}return new Ex(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ry)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Sh:l.length>1?u=new It:l.length===1?u=l[0]:u=new mt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Kn(u,r),r.extensions&&ui(n,u,r),r.matrix!==void 0){const h=new He;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new It;n.name&&(r.name=i.createUniqueName(n.name)),Kn(r,n),n.extensions&&ui(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof En||d instanceof Pt)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];qn[r.path]===qn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(qn[r.path]){case qn.weights:l=cs;break;case qn.rotation:l=Ei;break;case qn.position:case qn.scale:l=ls;break;default:switch(n.itemSize){case 1:l=cs;break;case 2:case 3:default:l=ls;break}break}const u=i.interpolation!==void 0?Qv[i.interpolation]:rs,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+qn[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Da(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ei?Jv:Kh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ay(s,e,t){const n=e.attributes,i=new Vt;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){const u=Da(es[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new L,c=new L;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=Da(es[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new wn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Nu(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Na[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return rt.workingColorSpace!==Et&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Kn(s,e),ay(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ty(s,e.targets,t):s})}const ca=new WeakMap;class cy extends Ai{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){const r=new Qr(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,dt).catch(n)}decodeDracoFile(e,t,n,i,r=Et,o=()=>{}){const a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){const n=JSON.stringify(t);if(ca.has(e)){const c=ca.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(c=>(i=c,new Promise((l,u)=>{i._callbacks[r]={resolve:l,reject:u},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),ca.set(e,{key:n,promise:a}),a}_createGeometry(e){const t=new pt;e.index&&t.setIndex(new ft(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const i=e.attributes[n],r=i.name,o=i.array,a=i.itemSize,c=new ft(o,a);r==="color"&&(this._assignVertexColorSpace(c,i.vertexColorSpace),c.normalized=!(o instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==dt)return;const n=new Ie;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i).convertSRGBToLinear(),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new Qr(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const i=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const r=ly.toString(),o=["/* draco decoder */",i,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){const o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function ly(){let s,e;onmessage=function(o){const a=o.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(u){s.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(s)});break;case"decode":const c=a.buffer,l=a.taskConfig;e.then(u=>{const h=u.draco,d=new h.Decoder;try{const f=t(h,d,new Int8Array(c),l),g=f.attributes.map(_=>_.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{h.destroy(d)}});break}};function t(o,a,c,l){const u=l.attributeIDs,h=l.attributeTypes;let d,f;const g=a.GetEncodedGeometryType(c);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(c,c.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const _={index:null,attributes:[]};for(const m in u){const p=self[h[m]];let v,x;if(l.useUniqueIDs)x=u[m],v=a.GetAttributeByUniqueId(d,x);else{if(x=a.GetAttributeId(d,o[u[m]]),x===-1)continue;v=a.GetAttribute(d,x)}const y=i(o,a,d,m,p,v);m==="color"&&(y.vertexColorSpace=l.vertexColorSpace),_.attributes.push(y)}return g===o.TRIANGULAR_MESH&&(_.index=n(o,a,d)),o.destroy(d),_}function n(o,a,c){const u=c.num_faces()*3,h=u*4,d=o._malloc(h);a.GetTrianglesUInt32Array(c,h,d);const f=new Uint32Array(o.HEAPF32.buffer,d,u).slice();return o._free(d),{array:f,itemSize:1}}function i(o,a,c,l,u,h){const d=h.num_components(),g=c.num_points()*d,_=g*u.BYTES_PER_ELEMENT,m=r(o,u),p=o._malloc(_);a.GetAttributeDataArrayForAllPoints(c,h,m,_,p);const v=new u(o.HEAPF32.buffer,p,g).slice();return o._free(p),{name:l,array:v,itemSize:d}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}const uy={mb:"./vendor/ghost-parts/atx_ghost_mobo.glb",psu:"./vendor/ghost-parts/atx_ghost_psu.glb",ram:"./vendor/ghost-parts/ghost_ddr5.glb",cpuBlock:"./vendor/ghost-parts/ghost_cpu_block.glb"},la=new Map,$h=new Rv,Jh=new cy;Jh.setDecoderPath(new URL("./vendor/",document.baseURI).href);$h.setDRACOLoader(Jh);function hy(s){if(la.has(s))return la.get(s);const e=new Promise((t,n)=>{$h.load(s,i=>t(i.scene),void 0,i=>n(i))});return la.set(s,e),e}async function dy(s){const e=uy[s];return e?(await hy(e)).clone():null}const tt={steel:new _t({color:4737877,metalness:.15,roughness:.6}),whiteTrim:new _t({color:3553605,metalness:.2,roughness:.5}),darkSteel:new _t({color:5857646,metalness:.35,roughness:.55}),glass:new _n({color:15398139,metalness:0,roughness:.05,transparent:!0,opacity:.1,side:Xt,depthWrite:!1}),meshPanel:new _t({color:6777208,metalness:.25,roughness:.6,transparent:!0,opacity:.28}),pcb:new _t({color:2830907,metalness:.2,roughness:.8}),gpuBody:new _t({color:2764342,metalness:.6,roughness:.4}),accent:new _t({color:14024825,metalness:.3,roughness:.3,emissive:14024825,emissiveIntensity:.35}),rgbGlow:new _t({color:13921279,metalness:.2,roughness:.3,emissive:13921279,emissiveIntensity:.8}),fanHub:new _t({color:2764600,metalness:.2,roughness:.6}),ghost:new _n({color:9740986,metalness:.05,roughness:.3,transparent:!0,opacity:.23,side:Xt,depthWrite:!1}),heatsink:new _t({color:9279139,metalness:.55,roughness:.45}),copper:new _t({color:12088115,metalness:.8,roughness:.35}),ramStick:new _t({color:1919546,metalness:.3,roughness:.6}),drive2:new _t({color:4082526,metalness:.5,roughness:.5})};function ut(s,e,t,n,i=0,r=0,o=0){const a=new Qe(new gn(s,e,t),n);return a.position.set(i,r,o),a}function fy(s){return s.traverse(e=>{e.isMesh&&(e.material=tt.ghost)}),s}async function Rs(s){try{const e=await dy(s);return e?fy(e):null}catch(e){return console.warn("ghost load failed:",s,e),null}}function Cs(s,e,t,n,i,r){Array.isArray(e)?s.scale.set(e[0],e[1],e[2]):s.scale.setScalar(e),r&&s.rotation.set(r[0],r[1],r[2]),s.updateMatrixWorld(!0);const o=new Vt().setFromObject(s),a=o.getCenter(new L);return s.position.add(new L(t-a.x,n-a.y,i-a.z)),o.getSize(new L)}function jn(s){return s.updateMatrixWorld(!0),new Vt().setFromObject(s)}function py(s,e,t){return s==="tower"||s==="dualtower"?e-.55-t/2-.02:s==="box"?e-.45-t/2-.02:e-.275-t/2-.02}function Ls(s,e,t,n,i,r=!0,o="cpu"){const a=new It,c=new It,l=i==="intake"?2284543:i==="exhaust"?16746046:11967231,u=new Qe(new Fs(n*.47,n*.029,10,64),tt.darkSteel),h=new Qe(new Fs(n*.443,n*.009,8,64),new Gt({color:r?l:6448759})),d=new Ph;d.moveTo(.08,-.035),d.bezierCurveTo(.21,-.09,.35,-.065,.43,.045),d.quadraticCurveTo(.42,.13,.36,.185),d.quadraticCurveTo(.21,.04,.08,.035),d.closePath();const f=new ac(d,{depth:.012,bevelEnabled:!1});f.translate(0,0,-.006),f.rotateX(.42),f.scale(n,n,n);const g=new _t({color:7832727,metalness:.32,roughness:.45});for(let q=0;q<7;q++){const N=new Qe(f,g);N.rotation.z=q*Math.PI*2/7,c.add(N)}const _=new Qe(new bi(n*.115,n*.115,.14,32),tt.fanHub);_.rotation.x=Math.PI/2,c.add(_);const m=new It,p=new Gt({color:l,transparent:!0,opacity:.96,depthTest:!1,depthWrite:!1}),v=new Qe(new bi(.034,.034,.49,16),p),x=new Qe(new oc(.115,.26,24),p);v.rotation.x=x.rotation.x=Math.PI/2,v.position.z=.245,x.position.z=.62,v.renderOrder=x.renderOrder=20,m.add(v,x);const y=new It,E=new Qe(new cc(.13,.158,36),p),b=new Qe(new Jr(.05,24),p),T=new It;for(const q of[-1,1]){const N=new Qe(new $s(.2,.032),p);N.rotation.z=q*Math.PI/4,T.add(N)}p.side=Xt,y.add(E,b,T),y.position.z=.36,y.traverse(q=>{q.renderOrder=21}),m.add(y);const C=new L;function M(q){a.worldToLocal(C.copy(q.position)).normalize();const N=Math.hypot(C.x,C.y);y.visible=N<.31,b.visible=C.z>0,T.visible=!b.visible,v.visible=x.visible=!y.visible,m.rotation.z=Math.atan2(-C.x,C.y),x.scale.z=.06,v.scale.z=.08}m.scale.setScalar(i==="cpu"?.66:n),m.position.z=i==="intake"?-.29:i==="cpu"?-.24:-.12,m.visible=r;const S=new Qe(new Jr(n*.49,32),new Gt({side:Xt,visible:!1})),I=new Qe(new Fs(n*.53,.015,6,56),new Gt({color:16777215,transparent:!0,depthTest:!1}));I.renderOrder=19,I.visible=!1,a.add(u,h,c,m,S,I),a.position.set(...e),a.quaternion.setFromUnitVectors(new L(0,0,1),new L(...t).normalize()),a.userData.layer=i==="cpu"?o==="gpu"?"gpu":"cooler":"fans",s.group.add(a);function H(q){const N=q.role==="intake"?2284543:q.role==="exhaust"?16746046:11967231;c.scale.x=q.reverseBlade?-1:1,h.material.color.setHex(q.failed?16722254:q.enabled?N:6448759),p.color.setHex(N),m.position.z=q.role==="intake"?-.29:q.role==="cpu"?-.24:-.12,a.quaternion.setFromUnitVectors(new L(0,0,1),new L(...q.normal).normalize()),Object.assign(this,q)}s.fanGroups.push({blades:c,arrow:m,role:i,enabled:r,normal:t,pos:e,updateDirection:M,applyFan:H,target:S,highlight:I}),i==="cpu"&&s.cpuMounts.push({pos:e,normal:t,size:n,role:i,zone:o,cfm:0,enabled:r})}function yn(s){return s.updateWorldMatrix(!0,!0),new Vt().setFromObject(s)}function Or(s,e,t){return s.fins=e,s.tdp=t,s}async function my(s,e,t,n){var x;const{w:i,h:r,d:o}=s.size,a=new It,c=.06,l=[];a.add(ut(i,c,o,s.panels.front==="glass"?tt.meshPanel:tt.steel,0,-r/2,0)),a.add(ut(i,r,c,tt.meshPanel,0,0,-o/2)),s.panels.front==="glass"?(a.add(ut(c,r,o-1.6,tt.steel,i/2,0,-.8)),a.add(ut(c,r,1.6,tt.meshPanel,i/2,0,o/2-.8))):a.add(ut(c,r,o,tt.steel,i/2,0,0)),a.add(ut(i,r,c,s.panels.front==="glass"?tt.glass:tt.meshPanel,0,0,o/2)),a.add(ut(i,c,o,tt.meshPanel,0,r/2,0));const u=s.panels.left==="glass"?tt.glass:tt.steel;a.add(ut(c,r,o,u,-i/2,0,0));for(const[y,E]of["front","top","left"].entries()){const b=a.children[a.children.length-3+y];b.userData.panel=E,b.visible=!((x=n==null?void 0:n.open)!=null&&x[E])}for(const y of[-1,1])for(const E of[-1,1])a.add(ut(.1,r,.1,tt.steel,y*i/2,0,E*o/2));for(const y of[-1,1])for(const E of[-1,1])a.add(ut(.14,.22,.14,tt.darkSteel,y*(i/2-.15),-r/2-.1,E*(o/2-.15)));const h=s.shroud==="compact"?.7:.9,d=s.panels.front==="glass",f=ut(d?.4:i-2*c,h,o-.55,tt.whiteTrim,d?i/2-.26:0,-r/2+c+h/2,-.21);a.add(f),l.push(yn(f));const g=i/2-.35,_=ut(c,r-h,o-(d?1.62:2*c),tt.whiteTrim,i/2-.08,h/2,d?-.75:0);a.add(_),l.push(yn(_));for(const y of a.children)y.userData.layer="case";const m=[],p={group:a,fanGroups:m,cpuMounts:[]},v=xs(e||{},s,1,t,n);for(const y of v)Ls(p,y.pos,y.normal,y.size,y.role,y.enabled);return{group:a,fanGroups:m,cpuMounts:p.cpuMounts,obstacles:l,trayX:g,shroudTop:-r/2+c+h,interior:{w:i-2*c,h:r-2*c,d:o-2*c}}}async function gy(s,e,t){var k,P,z,B,G,j;const n=s.group,i=s.obstacles,{shroudTop:r}=s,{w:o,h:a,d:c}=e.size,l=[];let u=n.children.length;function h(F){for(const J of n.children.slice(u))J.userData.layer=F;u=n.children.length}const d=s.surfaces=[];function f(F,J,V,$,le,fe,he){d.push({key:F,box:new Vt().setFromCenterAndSize(new L(J,V,$),new L(le,fe,he))})}const g=.06,_=e.panels.front==="glass",m=_?[o/2-.53,-a/2+.88,-c/2+.86]:[o/2-.8,-a/2+g+.45,-c/2+.8],p=await Rs("psu");if(p){n.add(p);const F=jn(p).getSize(new L);Cs(p,1.5/Math.max(F.x,F.z),...m,_?[0,0,Math.PI/2]:null),i.push(jn(p))}else{const F=ut(1.5,.86,1.4,tt.darkSteel,...m);n.add(F),i.push(yn(F))}h("psu");const v=t.mb.size,x=v===3.05||v===2.44?2.44:1.7,y=r+.01+v/2,E=-.4,b=o/2-(_?.78:.2),T=await Rs("mb");if(T){n.add(T);const F=jn(T).getSize(new L);Cs(T,v/F.y,b,y,E),i.push(jn(T))}else{const F=ut(.04,v,x,tt.pcb,b,y,E);n.add(F),i.push(yn(F))}h("mb");const C=y+v*.18,M=E;t.cooler.kind!=="aio"&&l.push({component:"cpu",pos:new L(b-.35,C+.02,M),tdp:t.cpu.tdp});const S=Math.min(t.ram.sticks,t.mb.slots),I=Math.max(.2,Math.min(.9,(((k=t.ram.specs)==null?void 0:k.height)||44)/100)),H=M+.48,q=.12,N=await Rs("ram");for(let F=0;F<S;F++){const J=H+F*q;if(f("ram",b-.05-I/2,y+v/2-.75,J,I,1.3,.085),N){const V=N.clone();n.add(V);const $=jn(V).getSize(new L);Cs(V,1.3/$.y,b-.05-I/2,y+v/2-.75,J)}else n.add(ut(.3,1.3,.03,t.ram.rgb?tt.rgbGlow:tt.ramStick,b-.2,y+v/2-.75,J))}if(h("ram"),t.storage.nvme&&(f("storage",b-.15,C-.55,M-.25,.18,.23,.82),n.add(ut(.05,.22,.8,tt.drive2,b-.09,C-.55,M-.25))),t.storage.ssd>0&&(f("storage",b-.15,r+.06,-.9,.7,.1,1),n.add(ut(.7,.1,1,tt.drive2,b-.15,r+.06,-.9))),t.storage.hdd>0){const F=ut(1,1,1.5,tt.drive2,-.3,-a/2+g+.55,c/2-.8);n.add(F),i.push(yn(F)),d.push({key:"storage",box:yn(F)})}if(h("storage"),t.cooler.kind==="box"){const F=await Rs("cpuBlock");let J=!1;if(F){n.add(F);const V=jn(F).getSize(new L);Cs(F,.9/Math.max(V.x,V.y,V.z),b-.5,C+.02,M,[0,-Math.PI/2,0]),i.push(Or(jn(F),"x",t.cpu.tdp)),J=!0}if(!J){const V=ut(.5,.5,.5,tt.heatsink,b-.3,C+.02,M);n.add(V),i.push(Or(yn(V),"x",t.cpu.tdp))}Ls(s,[b-.86,C+.02,M],[1,0,0],.84,"cpu")}else if(t.cooler.kind==="tower"||t.cooler.kind==="dualtower"){const F=Math.max(1.05,Math.min(2,(((P=t.cooler.specs)==null?void 0:P.height)||162)/100)),J=1.2,V=.75,$=F-.4,le=t.cooler.kind==="dualtower"?2:1,fe=.35,he=le===2?[M-(V+fe)/2,M+(V+fe)/2]:[M];for(const Ae of he){const Me=ut($,J,V,tt.heatsink,b-.4-$/2,C+.05,Ae);n.add(Me),i.push(Or(yn(Me),"z",t.cpu.tdp))}const we=le===2?[M,he[1]+V/2+.14]:[M+V/2+.14];for(const Ae of we)Ls(s,[b-F+.6,C+.05,Ae],[0,0,-1],1.2,"cpu")}else{const F=await Rs("cpuBlock");if(F){n.add(F);const Ee=jn(F).getSize(new L);Cs(F,.55/Math.max(Ee.x,Ee.y,Ee.z),b-.35,C+.02,M,[0,-Math.PI/2,0])}else n.add(ut(.35,.35,.35,tt.accent,b-.25,C+.02,M));const J=Yt(e,t.cooler,(z=t.vent)==null?void 0:z.pushPull,(B=t.vent)==null?void 0:B.frontRad,t.vent);if(!J.fits)throw new Error("Радиатор не помещается под верхней панелью");const{x:V,y:$,length:le,thickness:fe,pitch:he,fans:we}=J,Ae=J.front?ut(he,le,fe,tt.heatsink,V,$,J.z):ut(he,fe,le,tt.heatsink,V,$,0);Ae.name="aio-radiator",n.add(Ae);const Me=Or(yn(Ae),J.front?"z":"y",t.cpu.tdp);Me.radiator=!0,i.push(Me);for(let Ee=0;Ee<Math.floor(le/.065);Ee++){const U=-le/2+.05+Ee*.065;n.add(J.front?ut(he-.06,.018,.015,tt.darkSteel,V,U,J.z-fe/2):ut(he-.06,.015,.018,tt.darkSteel,V,$-fe/2,U))}for(const Ee of we)Ls(s,Ee,J.front?[0,0,-1]:[0,1,0],he,"cpu")}if(h("cooler"),t.gpu.fans>0){const F=t.gpu.len,J=-c/2+.15+F/2,V=t.gpu.id==="kfuly7jyu",$=V?.3:Math.max(.16,.203*(t.gpu.slots||2)-.09),le=Math.max(r+$/2+.18,Math.min(py(t.cooler.kind,C,$),C-.7-$/2)),fe=V?1.16:Math.min(1.42,1.08+F*.085),he=(G=t.vent)==null?void 0:G.vertical,we=he?-o/2+.32+$/2:b-.05-fe/2,Ae=he?r+fe/2+.12:le,Me=ut(he?$:fe,he?fe:$,F,tt.gpuBody,we,Ae,J);n.add(Me);const Ee=yn(Me);Ee.fins=he?"x":"y",Ee.component="gpu",Ee.tdp=t.gpu.tdp,i.push(Ee);const U=(j=fo(t))!=null&&j.gpu?0:Math.max(1,Math.min(4,t.gpu.fans)),de=F*.93/Math.max(1,U),Q=Math.min(de*.96,fe*.88,1.05);for(let oe=0;oe<U;oe++)Ls(s,[he?Ee.min.x-.065:we,he?Ae:Ee.min.y-.065,J+(oe-(U-1)/2)*de],he?[1,0,0]:[0,1,0],Q,"cpu",!0,"gpu");l.push({component:"gpu",pos:new L(we,Ae,J),tdp:t.gpu.tdp})}h("gpu"),l.push({component:"ram",pos:new L(b-.25,y+v/2-.75,H+(S-1)*q/2)},{component:"storage",pos:t.storage.nvme?new L(b-.15,C-.55,M-.25):t.storage.hdd?new L(-.3,-a/2+g+1.1,c/2-.8):new L(b-.25,r+.15,-.9)},{component:"board",pos:new L(b-.18,C,M-.55)});for(const F of i.filter(J=>J.fins))d.push({key:F.component||"cpu",box:F});return Av(n,t,{psuPos:m,dual:_,ramHeight:I,mbX:b,mbY:y,mbZ:E,mbSize:v,mbWidth:x,cpuY:C,sticks:S,firstSlotZ:H,slotPitch:q,obstacles:i,w:o}),Tv(n,t,e,i,[b-.52,C,M]),l}function Du(s){s&&s.traverse(e=>{if(e.isInstancedMesh&&e.dispose(),e.geometry&&e.geometry.dispose(),e.faded){for(const t of[e.faded].flat())t.dispose();e.material=e.original}e.userData.badge&&e.material.map.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())})}class _y{constructor(e,t){this.traces=new Array(e),this.paths=[],this.fans=t.map(n=>{const i=n.normal.findIndex(r=>r!==0);return{axis:i,sign:n.normal[i],pos:n.pos,r2:(n.size*.49)**2}})}reset(e){this.traces[e]=null}sample(e,t,n,i,r,o,a,c,l){let u=this.traces[e];if(u&&l-u.start>12&&(this.reset(e),u=null),u&&l-u.last>=.075){u.points.push(t,n,i),u.last=l;const h=u.fan.pos;(t-h[0])**2+(n-h[1])**2+(i-h[2])**2>u.fan.r2*1.21&&(u.away=!0)}for(const h of this.fans){const{axis:d,sign:f,pos:g,r2:_}=h,m=d===0?r:d===1?o:a,p=d===0?t:d===1?n:i;if(!((m-g[d])*f>=0||(p-g[d])*f<0)&&!((t-g[0])**2+(n-g[1])**2+(i-g[2])**2>_)){(u==null?void 0:u.fan)===h&&u.away&&c*42>=2&&(u.points.push(t,n,i),this.paths.push({points:u.points,time:l}),this.paths.length>36&&this.paths.shift()),this.traces[e]={fan:h,start:l,last:l,points:[t,n,i],away:!1};return}}}recent(e){for(;this.paths.length&&e-this.paths[0].time>6;)this.paths.shift();return this.paths}}class Qh{constructor(e,t,n,i=!1,r={}){this.caseDef=e,this.sealed=i,this.thermalElapsed=0;const{w:o,h:a,d:c}=e.size;this.span=[o,a,c].map(y=>y-2*n),this.n=this.span.map(y=>Math.max(8,Math.min(24,Math.round(y/.255))));const[l,u,h]=this.n;this.dx=this.span.map((y,E)=>y/this.n[E]),this.origin=this.span.map(y=>-y/2);const d=l+2,f=(u+2)*d;this.stride=[1,d,f],this.length=(h+2)*f;const g=()=>new Float32Array(this.length),_=()=>[g(),g(),g()];this.velocity=_(),this.mask=_(),this.u=_(),this.heat=g(),this.stillTime=g(),this.ambient=24,this.change=[..._(),g()],this.drag=g(),this.source=g(),this.drive=_(),this.gain=_(),this.inverse=g(),this.pressure=g(),this.free=new Uint8Array(this.length),this.positions=_(),this.cells=[],this.ports=[],this.faces=[],this.fins=[];const m=e.panels.front==="glass",p=t.find(y=>y.radiator),v=(y,E,b,T)=>E>y.min.x&&E<y.max.x&&b>y.min.y&&b<y.max.y&&T>y.min.z&&T<y.max.z;for(let y=1;y<=h;y++)for(let E=1;E<=u;E++)for(let b=1;b<=l;b++){const T=b+E*d+y*f,C=[b,E,y].map((S,I)=>this.origin[I]+(S-.5)*this.dx[I]);if(t.some(S=>!S.fins&&v(S,...C)))continue;this.free[T]=1,this.cells.push(T);for(let S=0;S<3;S++)this.positions[S][T]=C[S];const M=b===1||b===l||E===1||E===u||y===1||y===h;this.drag[T]=M?1.05:.36;for(const S of t)S.fins&&["x","y","z"].every((I,H)=>C[H]>=S.min[I]-.025&&C[H]<=S.max[I]+.025)&&(this.drag[T]+=S.radiator?3.5:2.2,this.fins.push([T,S]))}const x=(y,E,b,T,C)=>i?!1:y===0&&E<0&&r.left||y===1&&E>0&&r.top||y===2&&E>0&&r.front?!0:y===0?m&&E===1&&C>c/2-1.6&&Math.abs(T)<a/2-.25:y===1?E===1&&(p==null?void 0:p.fins)==="y"?b>=p.min.x&&b<=p.max.x&&C>=p.min.z&&C<=p.max.z:(E===1||m)&&Math.abs(b+(E===1?.06:.16))<.82&&Math.abs(C)<c/2-.08:E===1?(p==null?void 0:p.fins)==="z"?b>=p.min.x&&b<=p.max.x&&T>=p.min.y&&T<=p.max.y:!m&&Math.abs(b)<.82:Math.abs(b)<.82&&T>a/2-2.25;for(const y of this.cells){const E=this.positions.map(b=>b[y]);for(let b=0;b<3;b++){const T=this.stride[b];for(const C of[-1,1]){const M=y+C*T,S=C>0?y:M,I=C*E[b]>this.span[b]/2-this.dx[b]*.75,H=I&&x(b,C,...E);if(!(!this.free[M]&&!H)&&!t.some(q=>{if(q.fins)return!1;const N=E[b]+C*this.dx[b]*(I?.5:1);return["x","y","z"].every((k,P)=>P===b?Math.min(E[b],N)<q.max[k]&&Math.max(E[b],N)>q.min[k]:E[P]>q.min[k]&&E[P]<q.max[k])})){if(this.mask[b][S]=1,this.inverse[y]+=1/this.dx[b]**2,H){const q=b===0?C<0?"left":"side":b===1?C===1?"top":"bottom":C===1?"front":"rear";this.ports.push({id:y,face:S,a:b,sign:C,zone:q,area:this.dx[(b+1)%3]*this.dx[(b+2)%3],weight:0})}(C>0||H)&&this.faces.push({a:b,face:S,left:S,right:S+T,open:H})}}}this.inverse[y]=this.inverse[y]?1/this.inverse[y]:0}this.cleanDrag=this.drag.slice(),this.cells=Int32Array.from(this.cells),this.exchange={incoming:0,outgoing:0}}configure(e,t,n,i,r=!1){var h;this.room=i==null?void 0:i.room,r||(this.returnHeat=0),this.drag.set(this.cleanDrag);for(const d of this.ports)d.block=kh(this.room,d.zone),this.drag[d.id]+=d.block*12,this.drag[d.id]+=zh(i,d.zone)*2.5;for(const[d,f]of this.fins)this.drag[d]+=9*(((h=i==null?void 0:i.dust)==null?void 0:h[f.component||"cpu"])||0)/100;r||(this.runSeconds=0,this.stillTime.fill(0)),this.source.fill(0);for(const d of[...this.drive,...this.gain])d.fill(0);const[o,a,c]=this.positions;for(const d of this.cells)for(const f of e){const g=o[d]-f.pos[0],_=a[d]-f.pos[1],m=c[d]-f.pos[2],p=f.normal,v=g*p[0]+_*p[1]+m*p[2],x=(g*g+_*_+m*m-v*v)/(f.size*.49)**2;if(x>=1||Math.abs(v)>.42)continue;const y=p[0]?0:p[1]?1:2,E=22*(1-x**2)*Math.exp(-18*v*v);this.gain[y][d]+=E,this.drive[y][d]+=E*p[y]*2.05*n*(f.jetRatio??f.ratio??1)}const l=this.dx.reduce((d,f)=>d*f,1),u={};for(const[,d]of this.fins){const f=d.component||"cpu";u[f]=(u[f]||0)+1}for(const[d,f]of this.fins)this.source[d]+=f.tdp/(350*l*u[f.component||"cpu"]);for(const d of t){if(u[d.component])continue;const f=Float64Array.from(this.cells,_=>Math.exp(-((o[_]-d.pos.x)**2+(a[_]-d.pos.y)**2+(c[_]-d.pos.z)**2)/.32)),g=f.reduce((_,m)=>_+m,0);g&&this.cells.forEach((_,m)=>{this.source[_]+=f[m]*d.tdp/(350*l*g)})}}project(){const[e,t,n]=this.velocity,[i,r,o]=this.mask,[,a,c]=this.stride,[l,u,h]=this.dx.map(p=>1/p),{cells:d,inverse:f,pressure:g}=this;for(const p of d){const v=g[p];e[p]-=v*l*i[p],e[p-1]+=v*l*i[p-1],t[p]-=v*u*r[p],t[p-a]+=v*u*r[p-a],n[p]-=v*h*o[p],n[p-c]+=v*h*o[p-c]}for(let p=0;p<22;p++)for(let v=0;v<d.length;v++){const x=d[v],E=1.65*((e[x]-e[x-1])*l+(t[x]-t[x-a])*u+(n[x]-n[x-c])*h)*f[x];g[x]+=E,e[x]-=E*l*i[x],e[x-1]+=E*l*i[x-1],t[x]-=E*u*r[x],t[x-a]+=E*u*r[x-a],n[x]-=E*h*o[x],n[x-c]+=E*h*o[x-c]}let _=0,m=0;for(const p of this.ports){const v=p.sign*this.velocity[p.a][p.face]*p.area;p.weight=Math.max(0,-v),_+=p.weight,m+=Math.max(0,v)}this.exchange={incoming:_,outgoing:m}}step(e){this.runSeconds+=e,$x(this,e);const{u:t,heat:n,change:i,velocity:r,dx:o,drive:a,gain:c,drag:l,source:u,stride:h}=this,d=[...t,n];for(const m of i)m.fill(0);for(const m of this.faces){const{a:p,face:v,left:x,right:y,open:E}=m,b=r[p][v],T=b>0?x:y,C=1/o[p],M=Math.sqrt((t[0][x]-t[0][y])**2+(t[1][x]-t[1][y])**2+(t[2][x]-t[2][y])**2),S=.006+Math.min(.025,.065*o[p]*M);for(let I=0;I<4;I++){const H=d[I],q=b*H[T],N=E?0:(H[y]-H[x])*C*(I===3?S:.009),k=e*C*(q-N);i[I][x]-=k,i[I][y]+=k}}let f=0;for(const m of this.cells){const p=.035+Math.max(0,l[m]-.36)*.012;n[m]=Math.max(0,Math.min(1,(n[m]+i[3][m]+e*u[m])/(1+e*(p+u[m])))),f+=n[m]}const g=this.sealed?f/this.cells.length:0,_=2.45*297.15/(273.15+this.ambient+42*g);for(const m of this.cells)for(let p=0;p<3;p++){const v=a[p][m]+(p===1?_*(n[m]-g):0),x=(t[p][m]+i[p][m]+e*v)/(1+e*(l[m]+c[p][m]));t[p][m]=Math.max(-3,Math.min(3,x))}for(const m of this.faces){const{a:p,face:v,left:x,right:y,open:E}=m;r[p][v]=(t[p][x]+t[p][y])*(E?.72/this.caseDef.flow.resistance:.5)}this.project();for(const m of this.cells){for(let v=0;v<3;v++)t[v][m]=(r[v][m]+r[v][m-h[v]])*.5;const p=t[0][m]**2+t[1][m]**2+t[2][m]**2<.045**2;this.stillTime[m]=p?this.stillTime[m]+e:0}this.onThermalStep&&(this.thermalElapsed+=e,this.thermalElapsed>=.25-1e-9&&(this.onThermalStep(this.thermalElapsed),this.thermalElapsed=0))}sample(e,t,n,i){const{origin:r,dx:o,stride:a,velocity:c}=this,l=(e-r[0])/o[0],u=(t-r[1])/o[1],h=(n-r[2])/o[2],d=Math.floor(l),f=Math.floor(u),g=Math.floor(h),_=d+1+(f+1)*a[1]+(g+1)*a[2],[m,p,v]=c;return i[0]=m[_-1]+(m[_]-m[_-1])*(l-d),i[1]=p[_-a[1]]+(p[_]-p[_-a[1]])*(u-f),i[2]=v[_-a[2]]+(v[_]-v[_-a[2]])*(h-g),i[3]=this.heat[_],_}}const xy=1600,vy=.09,yy=.85,Yn=.05,My=32736,by=16358400,Sy=14437452,vn=xy;class Ey{constructor(e){this.scene=e,this.positions=new Float32Array(vn*3),this.colors=new Float32Array(vn*3),this.velocities=new Float32Array(vn*3),this.heat=new Float32Array(vn),this.age=new Float32Array(vn);const t=new pt;t.setAttribute("position",new ft(this.positions,3)),t.setAttribute("color",new ft(this.colors,3));const n=document.createElement("canvas");n.width=n.height=32;const i=n.getContext("2d"),r=i.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,"#fff"),r.addColorStop(.38,"#ffffffcc"),r.addColorStop(1,"#ffffff00"),i.fillStyle=r,i.fillRect(0,0,32,32),this.tint=new Ie,this.ends=new Float32Array(vn*6),this.shades=new Float32Array(vn*6);const o=new pt;o.setAttribute("position",new ft(this.ends,3)),o.setAttribute("color",new ft(this.shades,3)),this.streaks=new Zr(o,new Xs({vertexColors:!0,transparent:!0,opacity:.38,depthWrite:!1})),this.streaks.frustumCulled=!1,e.add(this.streaks);const a=new qs({map:new Th(n),size:vy*.73,vertexColors:!0,transparent:!0,opacity:yy,depthWrite:!1,blending:mi});this.points=new Kr(t,a),this.points.frustumCulled=!1,e.add(this.points);const c=24**3;this.skins=new It;const l=new pt;l.setAttribute("position",new ft(new Float32Array(36*164*6),3)),l.setDrawRange(0,0),this.lines=new Zr(l,new Xs({color:16746813,transparent:!0,opacity:.94,depthWrite:!1,depthTest:!1})),this.lines.renderOrder=12,this.lines.frustumCulled=!1,e.add(this.lines,this.skins);const u=new pt;for(const h of["position","color"]){const d=h==="color"?4:3;u.setAttribute(h,new ft(new Float32Array(c*d),d))}this.heatMap=new Kr(u,new qs({map:a.map,vertexColors:!0,size:.43,transparent:!0,opacity:.37,depthWrite:!1,depthTest:!1})),this.heatMap.frustumCulled=!1,this.heatMap.visible=!1,this.heatMap.renderOrder=10,e.add(this.heatMap),this.rpmScale=1,this.running=!0,this.time=0,this.cold=new Ie(My),this.warm=new Ie(by),this.hot=new Ie(Sy)}configure(e,t,n,i,r=!0,o=!1,a,c=!1){this.caseDef=e,this.obstacles=t,this.heatSources=n,this.fanMounts=i.filter(g=>g.enabled!==!1),this.intakes=this.fanMounts.filter(g=>g.role==="intake"),this.exhausts=this.fanMounts.filter(g=>g.role==="exhaust");const{w:l,h:u,d:h}=e.size;this.bounds=new Vt(new L(-l/2+Yn,-u/2+Yn,-h/2+Yn),new L(l/2-Yn,u/2-Yn,h/2-Yn));const d=r?null:this.field;if((!d||d.sealed!==o)&&(this.field=new Qh(e,t,Yn,o,a==null?void 0:a.open),d&&(this.field.heat.set(d.heat),this.field.u.forEach((g,_)=>g.set(d.u[_]))),this.solids=t.filter(g=>!g.fins),this.sample=new Float64Array(4),this.elapsed=0,this.exits=0),(!c||this.returns.fans.length!==this.fanMounts.length)&&(this.returns=new _y(vn,this.fanMounts)),this.lastMap=-1,this.field.configure(this.fanMounts,n,this.rpmScale,a,c),!d){for(let g=0;g<vn;g++)this.spawn(g,!1);this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0,this.streaks.geometry.attributes.position.needsUpdate=!0}}spawn(e,t){this.returns.reset(e);const n=this.field;let i;if(t&&n.exchange.incoming>0){let a=Math.random()*n.exchange.incoming;i=n.ports.find(c=>(a-=c.weight)<0)}const r=this.positions,o=e*3;for(let a=0;a<12;a++){const c=(i==null?void 0:i.id)??n.cells[Math.floor(Math.random()*n.cells.length)];for(let l=0;l<3;l++){const u=a===11?0:(i==null?void 0:i.a)===l?.48*i.sign:(Math.random()-.5)*.94;r[o+l]=n.positions[l][c]+u*n.dx[l]}if(!this.solids.some(l=>r[o]>l.min.x&&r[o]<l.max.x&&r[o+1]>l.min.y&&r[o+1]<l.max.y&&r[o+2]>l.min.z&&r[o+2]<l.max.z))break}this.heat[e]=0,this.age[e]=0,this.cold.toArray(this.colors,o);for(let a=0;a<3;a++)this.velocities[o+a]=0,this.ends[o*2+a]=this.ends[o*2+a+3]=r[o+a]}update(e){if(!this.running||!this.caseDef)return;this.elapsed+=e;const t=1/40;for(;this.elapsed+1e-9>=t;)this.advance(t),this.elapsed-=t}advance(e){this.time+=e;const t=this.field;t.step(e);const{min:n,max:i}=this.bounds,r=this.sample;for(let o=0;o<vn;o++){const a=o*3,c=this.positions[a],l=this.positions[a+1],u=this.positions[a+2];t.sample(c,l,u,r);let h=r[0],d=r[1],f=r[2],g=c+h*e,_=l+d*e,m=u+f*e;for(const y of this.solids){const E=y.min,b=y.max;l>E.y&&l<b.y&&u>E.z&&u<b.z&&(c<=E.x&&g>E.x&&(g=E.x-1e-5,h=0),c>=b.x&&g<b.x&&(g=b.x+1e-5,h=0)),g>E.x&&g<b.x&&u>E.z&&u<b.z&&(l<=E.y&&_>E.y&&(_=E.y-1e-5,d=0),l>=b.y&&_<b.y&&(_=b.y+1e-5,d=0)),g>E.x&&g<b.x&&_>E.y&&_<b.y&&(u<=E.z&&m>E.z&&(m=E.z-1e-5,f=0),u>=b.z&&m<b.z&&(m=b.z+1e-5,f=0))}if((g<n.x||_<n.y||m<n.z||g>i.x||_>i.y||m>i.z)&&!t.sealed&&t.exchange.incoming>0){this.exits++,this.spawn(o,!0);continue}g=Math.max(n.x+1e-5,Math.min(i.x-1e-5,g)),_=Math.max(n.y+1e-5,Math.min(i.y-1e-5,_)),m=Math.max(n.z+1e-5,Math.min(i.z-1e-5,m)),g=Math.fround(g),_=Math.fround(_),m=Math.fround(m);for(const{min:y,max:E}of this.solids)if(g>y.x&&g<E.x&&_>y.y&&_<E.y&&m>y.z&&m<E.z){g=c,_=l,m=u,h=d=f=0;break}this.age[o]+=e;const p=this.heat[o]+(r[3]-this.heat[o])*(1-Math.exp(-e*9));this.heat[o]=p,this.returns.sample(o,g,_,m,c,l,u,p,this.time);const v=1-Math.exp(-e/.14);this.ends[a*2]=g,this.ends[a*2+1]=_,this.ends[a*2+2]=m,this.ends[a*2+3]+=(c-this.ends[a*2+3])*v,this.ends[a*2+4]+=(l-this.ends[a*2+4])*v,this.ends[a*2+5]+=(u-this.ends[a*2+5])*v,this.positions[a]=g,this.positions[a+1]=_,this.positions[a+2]=m,this.velocities[a]=h,this.velocities[a+1]=d,this.velocities[a+2]=f;const x=p<.5?this.tint.copy(this.cold).lerp(this.warm,p*2):this.tint.copy(this.warm).lerp(this.hot,(p-.5)*2);x.toArray(this.shades,a*2),x.toArray(this.shades,a*2+3),this.colors[a]=x.r,this.colors[a+1]=x.g,this.colors[a+2]=x.b}this.streaks.geometry.attributes.position.needsUpdate=!0,this.streaks.geometry.attributes.color.needsUpdate=!0,this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}setSurfaces(e){for(const t of this.skins.children)t.geometry.dispose(),t.material.dispose();this.skins.clear();for(const{key:t,box:n}of e){const i=n.getSize(new L).addScalar(.015),r=new Qe(new gn(...i.toArray()),new Gt({transparent:!0,opacity:.76,depthWrite:!1,depthTest:!1}));n.getCenter(r.position),r.userData.key=t,r.renderOrder=11,this.skins.add(r)}this.lastMap=-1}mapHeat(e){const t=this.heatMap.visible,n=document.getElementById("heat-mode").value;if(this.skins.visible=t&&n==="heat",this.lines.visible=t&&n==="flow",!t||!this.field){this.lastMap=-1;return}if(this.lastMode===n&&this.lastMap===this.time&&this.lastStats===e)return;this.lastMap=this.time,this.lastStats=e,this.lastMode=n;const i=this.heatMap.geometry,{position:r,color:o}=i.attributes,a=this.field,c=document.getElementById("heat-values"),l=document.getElementById("heat-info");let u=0;const{ambient:h}=e,d=(_,m)=>_.setHSL(.64*(1-Math.max(0,Math.min(1,(m-h)/42))),1,.54);let f=h;for(const _ of a.cells){const m=h+42*a.heat[_];if(f=Math.max(f,m),n==="flow"){if(a.stillTime[_]<2)continue;this.tint.setHex(12028671)}else d(this.tint,m);r.setXYZ(u,a.positions[0][_],a.positions[1][_],a.positions[2][_]);const p=n==="flow"?.82:Math.min(1,.12+a.heat[_]*3);o.setXYZW(u++,this.tint.r,this.tint.g,this.tint.b,p)}i.setDrawRange(0,u),r.needsUpdate=o.needsUpdate=!0;const g=document.getElementById("heat-scale");if(g.hidden=n!=="heat",n==="heat"){const _={cpu:"Кулер CPU",gpu:"Радиатор GPU",ram:"RAM",storage:"Диск"},m=new Map;for(const p of this.skins.children){const v=p.userData.key;if(p.visible=Number.isFinite(e[v]),!p.visible)continue;const x=e[v+"Air"]??e.case,y=x+(e[v]-x)*{cpu:.45,gpu:.6,ram:.9,storage:.8}[v];d(p.material.color,y),m.set(v,_[v]+" "+y.toFixed(1)+"°")}document.getElementById("heat-low").textContent=h+"°",document.getElementById("heat-high").textContent=h+42+"°+",c.textContent="Воздух · средняя "+e.case.toFixed(1)+" °C · пик "+f.toFixed(1)+" °C",l.textContent="Поверхности ≈ "+[...m.values()].join(" · ")}else{const _=this.returns.recent(this.time),m=this.lines.geometry.attributes.position;let p=0;for(const{points:v}of _)for(let x=3;x<v.length;x+=3)m.setXYZ(p++,v[x-3],v[x-2],v[x-1]),m.setXYZ(p++,v[x],v[x+1],v[x+2]);this.lines.geometry.setDrawRange(0,p),m.needsUpdate=!0,c.textContent=a.runSeconds<2?"Наблюдаем движение воздуха…":"Застой ≥ 2 с · "+(100*u/a.cells.length).toFixed(1)+"% объёма",l.textContent="Возвраты к тому же вентилятору за 6 с · "+(_.length===36?"36+":_.length)}}dispose(){this.setSurfaces([]),this.lines.geometry.dispose(),this.lines.material.dispose(),this.scene.remove(this.points,this.streaks,this.heatMap,this.lines,this.skins),this.heatMap.geometry.dispose(),this.heatMap.material.dispose(),this.streaks.geometry.dispose(),this.streaks.material.dispose(),this.points.material.map.dispose(),this.points.geometry.dispose(),this.points.material.dispose()}}const Fr="data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90">
     <rect width="120" height="90" fill="#1a1e27"/>
     <rect x="30" y="22" width="60" height="46" rx="5" fill="none" stroke="#3a4356" stroke-width="2"/>
     <circle cx="60" cy="45" r="12" fill="none" stroke="#3a4356" stroke-width="2"/>
     <path d="M60 33v24M48 45h24" stroke="#3a4356" stroke-width="2"/>
   </svg>`);function Ty(s){var t,n;const e={};for(const i of s){let r=i.template||"mesh";const o=(i.name+" "+i.form).toLowerCase();/dual[ -]?chamber|aquarium|panoramic|hyte y[467]|o11[ -]?dynamic|nzxt h[69] flow/.test(o)&&(r="aquarium");const a=us[r]||us.mesh,c=(t=i.specs)==null?void 0:t.dimensions_mm,[l,u,h]=String(((n=i.specs)==null?void 0:n.dimensions)||"").split(/\s*[x×]\s*/i).map(Number),d=((c==null?void 0:c.width)||u)/100,f=((c==null?void 0:c.height)||h)/100,g=((c==null?void 0:c.depth)||l)/100,_=d>=1.8&&d<=4.5&&f>=3.4&&f<=6.6&&g>=3.3&&g<=7,m=_?{w:d,h:f,d:g}:{...a.size},p=a.panels.front==="glass",v=Hr(m,p);e[i.id]={id:i.id,name:i.name,specs:i.specs,img:i.img,brand:i.brand,link:i.link,price:i.price,desc:`${i.form||r}${i.side?" · "+i.side:""}`+(i.maxGpuLen?` · карта до ${Math.round(i.maxGpuLen*100)} мм`:""),form:i.form,side:i.side,size:m,measured:_,panels:a.panels,shroud:r==="compact"?"compact":"normal",maxMB:a.maxMB,maxGPULen:i.maxGpuLen&&i.maxGpuLen>.6?Math.min(i.maxGpuLen,a.maxGPULen*1.6):a.maxGPULen,maxRadLen:a.maxRadLen,fanMounts:v,flow:a.flow}}return e}const wy={id:"gpu-none",name:"Нет (встроенная графика)",img:"",tdp:0,price:0,fans:0,len:0,slots:0},Ay={id:"st-none",name:"Без накопителей",img:"",heat:0,price:0,nvme:!1,ssd:0,hdd:0},Ry={id:"cooler-box",name:"Боксовый кулер (штатный)",img:"",kind:"box",capacity:95,price:0};async function Cy(){try{const s=new URL(""+new URL("parts-db-oKSqAun8.json",import.meta.url).href,import.meta.url),e=await(await fetch(s)).json(),t=e.catalog,n=Ty(t.PCCase||[]),i={mb:t.Motherboard||[],cpu:t.CPU||[],cooler:[Ry,...t.CPUCooler||[]],gpu:[wy,...t.GPU||[]],ram:t.RAM||[],storage:[Ay,...t.Storage||[]],psu:t.PSU||[],fansExtra:[{id:"fans-stock",name:"Только штатные вентиляторы",mult:1,price:0},{id:"fans-plus",name:"Вентиляторы на все посадки",mult:1.25,price:45},{id:"fans-pro",name:"Тихие premium-вентиляторы",mult:1.35,price:90}]};if(Object.keys(n).length||(n[eo]=us[eo]),!Object.keys(n).length||!i.cpu.length||!i.gpu.length)throw new Error("catalog empty");return{CASES:n,COMPONENTS:i,meta:e.meta,isCompatible:zs,requiredWatts:hs,legacy:!1}}catch{return{CASES:us,COMPONENTS:nv,meta:null,isCompatible:zs,requiredWatts:hs,legacy:!0}}}function Ly(s,e){const t=Object.values(s)[0],n=h=>(h.form||"").toLowerCase(),i=e.mb.find(h=>n(h).includes("atx")&&!n(h).includes("micro")&&!n(h).includes("mini"))||e.mb[0],r=e.cpu.find(h=>h.tdp&&h.tdp<=130&&(!h.socket||h.socket===i.socket))||e.cpu[0],o=e.cooler.find(h=>h.kind!=="box"&&h.kind!=="dualtower"&&h.capacity>=r.tdp*1.3&&(!h.sockets||!r.socket||h.sockets.includes(r.socket)))||e.cooler[0],a=e.gpu.find(h=>h.fans>=2&&h.tdp>=100&&h.tdp<=260)||e.gpu[0],c=e.ram.find(h=>h.sticks===2&&(!h.ddr||!i.ram_type||h.ddr===i.ram_type))||e.ram[0],l=e.storage.find(h=>h.nvme)||e.storage[0],u=e.psu.find(h=>h.watts>=hs({cpu:r,gpu:a}))||e.psu[e.psu.length-1];return{caseId:t.id,mb:i,cpu:r,cooler:o,gpu:a,ram:c,storage:l,psu:u,fansExtra:e.fansExtra[0],fanZones:{},rpm:1}}function Py(s){if(s.runSeconds<2-1e-6)return null;const e=new Uint8Array(s.length),t=[];let n=0;for(const i of s.cells)if(!(e[i]||s.stillTime[i]<1.99999))for(n++,e[i]=1,t.push(i);t.length;){const r=t.pop();for(const o of s.stride)for(const a of[r-o,r+o])!e[a]&&s.stillTime[a]>=1.99999&&(e[a]=1,t.push(a))}return n}function ed(s,e,t){var u,h;const n=Py(e);let i=0,r=0;for(const d of e.ports)r+=d.weight,(!((u=t.filters)!=null&&u[d.zone])||(h=t.open)!=null&&h[d.zone])&&(i+=d.weight);const o=r>1e-6?Math.round(100*i/r):0,a=e.sealed||r<1e-6?"Нет притока":(o>60?"Высокий":o>20?"Средний":"Низкий")+" · "+o+"% без фильтра",c=Math.max(s.cpu-80,(s.gpu??0)-83),l=c>=12?"Перегрев":c>=0?"Высокая температура":c>=-10||n>4?"Умеренное":"Хорошее";return{zones:n,dust:a,grade:l}}function Ua(s){var e;return!!s.group||["curves","failed","links"].some(t=>{var n;return(n=s[t])==null?void 0:n.some(Boolean)})||((e=s.command)==null?void 0:e.some(Number.isFinite))}function Uu(s,e,t){var o;if(Ua(s))return[s];const n=e.capacity[s.size],i=((o=Ti(s,0))==null?void 0:o.max)||1500,r=[s,{...s,count:0,slots:[]}];for(let a=1;a<=n;a++)for(const c of[!1,!0])for(const l of t?[400,600,800,1e3,1250,i]:[1e3,i]){const u=h=>Array(a).fill(h);r.push({...s,count:a,slots:[],enabled:u(!0),reverse:u(c),rpm:u(l)})}return r}function so(s){return Math.max(s.cpu,s.gpu??0)+.25*(s.cpu+(s.gpu??0))+.2*s.case}function Oa(s,e){return s.cpu<=e.cpu&&(s.gpu===null||s.gpu<=e.gpu)}function Fa(s){return s.noise??-1}function ua(s,e){if(!e)return so(s);const t=Math.max(0,s.cpu-e.cpu)+Math.max(0,(s.gpu||0)-e.gpu);return(t>0?100+t*30:0)+Fa(s)+so(s)*.001}const Ou=()=>new Promise(s=>setTimeout(s,0));async function Iy(s,e,t,n,i,r){const o=e.caseDef,a=tr(o,s.cooler,s.vent),c=Object.keys(a),u=to(s,o).count??1/0;let h=0;function d(M,S=!1){const I={...s,fanZones:M};S&&I.auto&&(I.rpm=Xh(o,I));const H=xs(M,o,I.rpm,s.cooler,s.vent),q=io(o,I,I.rpm),N=H.map(k=>[k.zone,k.pos,k.role,k.rpm].join(":")).join("|");return{state:I,stats:q,mounts:H,signature:N,cost:ua(q,t)}}const f=d(s.fanZones,!0);let g=[f];for(const M of c){const S=new Map,I=Uu(s.fanZones[M],a[M],t);for(const N of g){for(const k of I){const P={...N.state.fanZones,[M]:k},z=d(P);h++,!(S.has(z.signature)||!n(z.mounts))&&S.set(z.signature,z)}if(r.aborted)return}const H=[...S.values()].sort((N,k)=>N.cost-k.cost),q=new Map;for(const N of H)q.has(N.mounts.length)||q.set(N.mounts.length,N);g=[...new Set([...H.slice(0,8),...q.values()])],g.length||(g=[f]),await Ou()}const _={...s.fanZones};for(const M of c)Ua(_[M])||(_[M]={..._[M],count:0});const m=[];for(const M of c)if(!Ua(_[M]))for(const S of Uu(_[M],a[M],t)){if(!S.count)continue;const I=d({..._,[M]:S});h++,I.mounts.some(H=>H.zone===M&&H.role==="intake")&&m.push(I)}const p=[...g,...m,d(_)].filter(M=>M.signature!==f.signature&&to(M.state,o).needed<=u&&n(M.mounts)).map(M=>d(M.state.fanZones,!0)).sort((M,S)=>M.cost-S.cost),v=[f],x=new Set,y=[];for(const M of c){const S=p.find(I=>I.mounts.some(H=>H.zone===M&&H.role==="intake"));S&&y.push(S)}for(const M of[...p.slice(0,2),...y,...p]){const S=M.mounts.map(I=>I.zone+I.role).join();if(!x.has(S)&&(x.add(S),v.push(M),v.length===8))break}for(const M of p)v.length<8&&!v.some(S=>S.signature===M.signature)&&v.push(M);const E=[];for(const M of v){if(r.aborted)return;i(h,E.length+1,v.length);const S=M.state,I=new Qh(o,e.obstacles,Yn,!1,S.vent.open);I.ambient=S.ambient;const H=po(o,S,S.rpm),q={cpu:0,gpu:0},N=e.cpuMounts.map(P=>{const z=q[P.zone]++;return P.zone==="cpu"&&H.length?H[z]:mo(P,S.internalFans[P.zone],z,S.rpm)});I.configure([...M.mounts,...N].filter(P=>P.enabled),e.heatSources,S.rpm,S.vent);for(let P=0;P<100;P++)if(I.step(1/40),P%10===9&&(await Ou(),r.aborted))return;const k=io(o,S,S.rpm,qh(I,e.heatSources,S.ambient));E.push({...M,stats:k,...ed(k,I,S.vent)})}const b=E[0],T=E.slice(1).filter(M=>!t||Oa(M.stats,t)).sort((M,S)=>ua(M.stats,t)-ua(S.stats,t))[0],C=T&&(t?!Oa(b.stats,t)||Fa(T.stats)<Fa(b.stats):so(T.stats)<so(b.stats)-.02);return{before:b,after:C?T:null,trials:h,checked:E.length,limits:t}}const zt=s=>document.getElementById(s),Bs=s=>Number.isFinite(s)?s.toFixed(1)+" °C":"—",ka=s=>s===null?"Выключены":s+" дБА",za=s=>(s.delta>0?"+":"")+s.delta+" CFM",Fu={rear:"Сзади",bottom:"Снизу",side:"Сбоку",front:"Спереди",top:"Сверху"};function ku(s,e){const t=s.mounts.filter(i=>i.zone===e);if(!t.length)return"нет";const n=t.map(i=>i.enabled?(i.role==="intake"?"вдув":"выдув")+" "+Math.round(i.rpm*s.state.rpm):"выкл.");return t.length+" × "+Math.round(t[0].size*100)+" мм · "+[...new Set(n)].join(", ")}function Ny({before:s,after:e,limits:t},n){const i=zt("opt-result"),r=document.createElement("table"),o=(...d)=>{const f=r.insertRow();for(const g of d)f.insertCell().textContent=g};o("Прогноз","До","После");for(const[d,f]of[["cpu","CPU"],["gpu","GPU"],["case","Воздух"]])o(f,Bs(s.stats[d]),Bs(e.stats[d]));o("Шум",ka(s.stats.noise),ka(e.stats.noise)),o("Баланс",za(s.stats),za(e.stats)),o("Зоны застоя",s.zones,e.zones),o("Риск пыли",s.dust,e.dust),o("Вентиляторы корпуса",s.mounts.length,e.mounts.length);for(const d of Object.keys(Fu)){const f=ku(s,d),g=ku(e,d);f!==g&&o(Fu[d]+" · об/мин",f,g)}const a=to(e.state,n),c=document.createElement("p"),l=e.mounts.length-s.mounts.length,u=["cpu","gpu"].filter(d=>Number.isFinite(s.stats[d])).map(d=>{const f=e.stats[d]-s.stats[d];return d.toUpperCase()+" "+(Math.abs(f)<.05?"без изменений":(f<0?"холоднее на ":"горячее на ")+Bs(Math.abs(f)))}),h=t?"Пределы CPU "+t.cpu+" °C и GPU "+t.gpu+" °C. ":"";c.textContent=(t?"Выбран самый тихий из проверенных вариантов в заданных пределах.":"Выбран вариант с меньшей тепловой нагрузкой на компоненты. Приоритет у более горячего чипа.")+" "+h+u.join(", ")+". "+(e.stats.delta<-30?"Преобладает выдув, часть воздуха поступит через пассивные отверстия. ":"")+"Вдув "+e.stats.intakeCfm+" CFM, выдув "+e.stats.exhaustCfm+" CFM. "+(l>0?"Дополнительно потребуется вентиляторов: "+l+". ":"")+"Разъёмов нужно "+a.needed+(a.count===null?" · проверьте наличие на плате.":" из "+a.count+"."),i.replaceChildren(c,r)}function Dy(s,e,t){const n=zt("analysis"),i=zt("opt-mode"),r=zt("opt-status"),o=zt("opt-apply"),a=zt("opt-undo"),c=zt("opt-run"),l=[zt("limit-cpu"),zt("limit-gpu")];let u,h,d,f,g=!1;function _(){const x=s.state,y=s.stats,E=ed(y,e.field,x.vent);zt("analysis-context").textContent=s.CASES[x.caseId].name+" · "+ds[x.load].name+" · комната "+x.ambient+" °C";const b=zt("cooling-report");b.replaceChildren();for(const[T,C]of[["Охлаждение",E.grade],["CPU",Bs(y.cpu)],["GPU",Bs(y.gpu)],["Шум",ka(y.noise)],["Баланс давления",za(y)+" · "+y.balance],["Зоны застоя",E.zones??"Наблюдение…"],["Риск пыли",E.dust]]){const M=document.createElement("div"),S=document.createElement("strong");S.textContent=C,M.append(T,S),b.append(M)}}function m(){u=null,o.hidden=!0,zt("opt-result").replaceChildren(),r.textContent=""}function p(x){s.optimizing=c.disabled=i.disabled=a.disabled=x;for(const y of l)y.disabled=x||i.value!=="quiet"}s.invalidateAnalysis=()=>{g||(d==null||d.abort(),p(!1),m(),h=null,a.hidden=!0)},i.onchange=()=>{m();for(const x of l)x.disabled=x.parentElement.hidden=i.value!=="quiet"},i.onchange();for(const x of l)x.oninput=m;zt("open-analysis").onclick=async()=>{await t(),_(),n.showModal(),f=setInterval(()=>{s.optimizing||_()},600)},zt("close-analysis").onclick=()=>n.close(),n.onclose=()=>{clearInterval(f),d==null||d.abort(),p(!1),m()},zt("optimizer").onsubmit=async x=>{if(x.preventDefault(),s.optimizing)return;if(m(),s.state.sealed){r.textContent="Для подбора откройте решётки корпуса.";return}const y=i.value==="quiet"?{cpu:+l[0].value,gpu:+l[1].value}:null;d=new AbortController;const E=d.signal;p(!0),r.textContent="Подбираем расположение вентиляторов…";try{const b=await t();if(E.aborted)return;const T=structuredClone(s.state),C=await Iy(T,b,y,av(b),(M,S,I)=>{r.textContent="Вариантов рассмотрено "+M+" · расчёт потока "+S+" из "+I},E);if(E.aborted)return;if(u=C,r.textContent="Поиск завершён · вариантов "+C.trials+" · проверено в 3D "+C.checked+". ",!C.after){r.textContent+=y&&!Oa(C.before.stats,y)?"Нет подходящего варианта в заданных пределах. Проверьте охлаждение и нагрузку.":"Улучшения не найдено. Текущие настройки сохранены.";return}Ny(C,b.caseDef),o.hidden=!1}catch(b){E.aborted||(r.textContent="Ошибка подбора. "+b.message)}finally{E.aborted||p(!1)}};async function v(x){g=!0;try{s.state.fanZones=structuredClone(x),s.buildFanControls(),s.onChange("fanZones")}finally{g=!1}await t(),_()}o.onclick=async()=>{u!=null&&u.after&&(h=structuredClone(s.state.fanZones),o.hidden=!0,await v(u.after.state.fanZones),a.hidden=!1,r.textContent="Изменения применены. Вверху — текущие показания, в таблице — прогноз.")},a.onclick=async()=>{h&&(a.hidden=!0,m(),await v(h),h=null,r.textContent="Исходные настройки восстановлены.")}}const Ke=s=>document.getElementById("test-"+s),Hs=[["cpu","CPU","#ff79b6"],["gpu","GPU","#52e2d4"],["case","Воздух","#ffc467"],["ram","ОЗУ","#ae98ff"],["storage","Диск","#80bdff"]],Ba=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"),Ha=s=>s.toFixed(1)+" °C";function Uy(s,e){const t=document.createElement("article");t.innerHTML='<strong></strong><div class="test-power"></div><iframe></iframe><canvas height="156" aria-label="Температура во времени"></canvas><div class="test-values"></div>';const n=t.querySelector("strong");n.textContent=(e?"B":"A")+" · "+s.record.name;const i=t.querySelector("iframe");i.title=n.textContent;const r=[],o={},a={};for(const[l,u,h]of Hs){const d=document.createElement("div");d.style.color=h,d.innerHTML="<b>"+u+"</b> <output></output><small></small>",a[l]=d,t.lastElementChild.append(d)}const c=new Promise((l,u)=>{i.benchConfig={...s,ready:l,fail:u}});return i.src=location.pathname+"?bench=1",Ke("scenes").append(t),c.then(l=>{const{cpu:u,gpu:h}=l.power;t.querySelector(".test-power").textContent="CPU "+Math.round(u)+" Вт · GPU "+Math.round(h)+" Вт";function d(g){const _={...l.read(),t:g};r.push(_);for(const[m]of Hs){const p=a[m];p.hidden=!Number.isFinite(_[m]),!p.hidden&&((!o[m]||o[m][m]<_[m])&&(o[m]=_),p.querySelector("output").textContent=Ha(_[m]),p.querySelector("small").textContent="пик "+Ha(o[m][m])+" · "+o[m].t+" с")}}function f(g,_){const m=t.querySelector("canvas"),p=m.clientWidth,v=m.clientHeight;if(!p||!v)return;const x=Math.min(devicePixelRatio,2);m.width=p*x,m.height=v*x;const y=m.getContext("2d");y.scale(x,x);const E=Math.max(1,r.at(-1).t),b=C=>42+(p-68)*C/E,T=C=>v-24-(v-38)*(C-g)/(_-g);y.font="11px system-ui",y.fillStyle="#b2b4c0";for(let C=0;C<=4;C++){const M=g+(_-g)*C/4;y.fillText(M.toFixed(0)+"°",6,T(M)+4),y.fillRect(42,T(M),p-68,.3),C%2===0&&y.fillText(E<5?E*C/4+" с":Ba(E*C/4),b(E*C/4)-14,v-5)}for(const[C,,M]of Hs.slice().reverse()){const S=o[C];if(!S)continue;y.strokeStyle=M,y.lineWidth=1.8,y.beginPath();const I=Math.max(1,Math.floor(r.length/p));for(let H=0;H<r.length;H+=I){const q=r[H];y.lineTo(b(q.t),T(q[C]))}y.lineTo(b(r.at(-1).t),T(r.at(-1)[C])),y.stroke(),y.fillStyle=M,y.beginPath(),y.arc(b(S.t),T(S[C]),4,0,Math.PI*2),y.fill()}}return{...l,sample:d,chart:f,peaks:o}})}function Oy(s,e,t){const n=document.getElementById("bench");let i,r=[],o=0,a=!1,c=!1,l=0,u,h,d;const f=Ke("load"),g=Ke("duration"),_=Ke("info");let m=g.value;f.onchange=()=>{for(const b of["cpu","gpu"]){const T=Ke(b);T.disabled=T.parentElement.hidden=f.value!=="custom"}f.value==="soak"?(m=g.value,g.value=1800,g.readOnly=!0):g.readOnly&&(g.value=m,g.readOnly=!1)},f.onchange(),document.getElementById("open-tests").onclick=()=>{i=e();for(const b of["a","b"])Ke(b).replaceChildren(),b==="b"&&Ke(b).add(new Option("Без соперника","")),i.forEach((T,C)=>Ke(b).add(new Option(T.name,String(C))));i.length>1&&(Ke("b").value="1"),Ke("room").value=s.state.ambient,_.textContent=i.length>1?"Выберите сборки и запустите тест с холодного старта.":"Для сравнения сохраните сборку в библиотеке и измените конфигурацию. Одиночный тест доступен сразу.",n.showModal()};function p(){++o,clearTimeout(d),r=[],Ke("scenes").replaceChildren(),Ke("time").textContent=Ke("diff").textContent=""}function v(b){a=!1,Ke("options").disabled=Ke("run").disabled=!1,Ke("pause").disabled=Ke("stop").disabled=!0,Ke("pause").textContent="Пауза",_.textContent=b}Ke("exit").onclick=()=>n.close(),n.onclose=()=>{p(),v("")},Ke("pause").onclick=()=>{c=!c,Ke("pause").textContent=c?"Продолжить":"Пауза",_.textContent=c?"Тест приостановлен.":"Идёт тестирование."};function x(){if(!r.length)return;const b=Math.floor(h/10)*10;let T=b+40;for(const C of r)for(const[M]of Hs)C.peaks[M]&&(T=Math.max(T,Math.ceil(C.peaks[M][M]/10)*10));r.forEach(C=>C.chart(b,T))}new ResizeObserver(x).observe(Ke("scenes"));function E(){if(r.forEach(b=>b.sample(l/40)),x(),r.length===2){const[b,T]=r,C=[];for(const[M,S]of Hs){if(!b.peaks[M]||!T.peaks[M])continue;const I=b.peaks[M][M]-T.peaks[M][M];C.push(S+" "+(I>=.05?"+":"")+Ha(Math.abs(I)<.05?0:I))}Ke("diff").textContent="Разница пиков A − B  ·  "+C.join("  /  ")}}Ke("stop").onclick=()=>{r.length?l%10&&E():p(),v("Тест остановлен.")},Ke("form").onsubmit=async b=>{if(b.preventDefault(),a)return;p();const T=o;a=!0,c=!1,l=0,u=+g.value*40,h=+Ke("room").value;const C=f.selectedOptions[0].textContent+" · "+h+" °C";Ke("options").disabled=Ke("run").disabled=!0,Ke("stop").disabled=!1,_.textContent="Подготовка 3D-сцен…";const M=f.value==="custom"?{cpu:+Ke("cpu").value,gpu:+Ke("gpu").value}:null,S=M||f.value==="soak"?"stress":f.value,I=[Ke("a").value,Ke("b").value].filter(H=>H!=="").map(H=>({catalog:t,watts:M,record:{...i[H],load:S,ambient:h}}));try{let k=function(P){if(T!==o)return;const z=Math.max(0,Math.min(.1,(P-q)/1e3));if(q=P,a&&!c){N=Math.min(40,N+z*40*Number(Ke("speed").value));const B=performance.now(),G=l;for(;N>=1&&l<u&&(r.forEach(j=>j.step()),l++,N--,l%10===0&&E(),!(performance.now()-B>14)););r.forEach(j=>j.draw((l-G)/40)),Ke("time").textContent=Ba(l/40)+" / "+Ba(u/40),l===u&&v(C+" · Тест завершён. Точки на графике отмечают максимумы.")}else r.forEach(B=>B.draw(0));requestAnimationFrame(k)};d=setTimeout(()=>{p(),v("Не удалось загрузить сцену за минуту. Повторите запуск.")},6e4);const H=await Promise.all(I.map(Uy));if(T!==o)return;clearTimeout(d),r=H,E(),Ke("pause").disabled=!1,_.textContent="Идёт тестирование. График обновляется каждые 0,25 с симуляции.";let q=performance.now(),N=0;requestAnimationFrame(k)}catch(H){if(T!==o)return;p(),v("Ошибка запуска. "+H.message)}}}const qt=s=>document.getElementById(s),zu="airflow-lab.builds.v1";function Ga(s,e){const{caseId:t,fanZones:n,internalFans:i,load:r,rpm:o,auto:a,sealed:c}=s.state,l={};for(const[,u]of s.rows)u!=="caseId"&&(l[u]=s.state[u].id);return structuredClone({name:e,caseId:t,ids:l,fanZones:n,internalFans:i,load:r,rpm:o,auto:a,sealed:c,ambient:s.state.ambient,vent:s.state.vent,stats:s.stats,price:qt("total-price").textContent})}function td(s,e){const{caseId:t,ids:n,fanZones:i,internalFans:r,load:o,rpm:a,auto:c,sealed:l}=structuredClone(e),u={};if(!s.CASES[t])return!1;for(const[h,d]of Object.entries(n))if(u[h]=s.COMPONENTS[h].find(f=>f.id===d),!u[h])return!1;return Object.assign(s.state,u,{caseId:t,fanZones:i,internalFans:r,load:o,rpm:a,auto:c,sealed:l}),s.state.vent=structuredClone(e.vent),s.state.ambient=e.ambient??er,qt("room-temp").value=s.state.ambient,qt("workload").value=o,qt("automatic").checked=c,qt("sealed").checked=!!l,s.enforceCompatibility(),s.buildFanControls(),s.refreshRows(),s.onChange("restore"),!0}function Bu(s,e){const t=qt("comparison");if(t.replaceChildren(),!e){t.textContent="Сохраните сборку и измените настройки для сравнения.";return}const n=Ga(s,"Сейчас"),i=o=>Number.isFinite(o)?o.toFixed(1)+" °C":"—",r=[["",o=>o.name],["Нагрузка",o=>ds[o.load].name],["Корпус",o=>{var a;return((a=s.CASES[o.caseId])==null?void 0:a.name)||"—"}],["CPU",o=>i(o.stats.cpu)],["GPU",o=>i(o.stats.gpu)],["Память",o=>i(o.stats.ram)],["Накопитель",o=>i(o.stats.storage)],["Комната",o=>i(o.ambient??er)],["Push-Pull",o=>{var a;return(a=o.vent)!=null&&a.pushPull?"Да":"Нет"}],["Дней с очистки",o=>{var a;return Math.floor(((a=o.vent)==null?void 0:a.days)||0)}],["Воздух",o=>i(o.stats.case)],["Обороты",o=>(o.auto?"Авто ":"")+Math.round(o.rpm*100)+"%"],["Вдув",o=>o.stats.intakeCfm+" CFM"],["Выдув",o=>o.stats.exhaustCfm+" CFM"],["Шум",o=>o.stats.noise===null?"—":o.stats.noise+" дБА"],["Мощность",o=>o.stats.totalHeat+" Вт"],["Сумма",o=>o.price]];for(const[o,a]of s.rows)a!=="caseId"&&r.push([o,c=>{var l;return((l=s.COMPONENTS[a].find(u=>u.id===c.ids[a]))==null?void 0:l.name)||"—"}]);for(const[o,a]of r){const c=document.createElement("div");for(const l of[o,a(n),a(e)]){const u=document.createElement("span");u.textContent=l,c.append(u)}t.append(c)}n.load!==e.load&&t.prepend("Нагрузки различаются.")}function Fy(s,e){const t=qt("library-message");let n=[];try{n=JSON.parse(localStorage.getItem(zu)||"[]")}catch{t.textContent="Локальное хранилище недоступно."}let i=n[0];const r=()=>{try{localStorage.setItem(zu,JSON.stringify(n)),t.textContent="Сохранено в этом браузере."}catch{t.textContent="Изменения доступны только до закрытия страницы."}};function o(){const a=qt("saved-list");a.replaceChildren();for(const c of n){const l=document.createElement("div");l.className="record";const u=(d,f)=>{const g=document.createElement("button");return g.textContent=d,g.onclick=f,l.append(g),g};u(c.name,()=>{i=c,o()}).classList.toggle("active",i===c),u("Загрузить",()=>{td(s,c)?e():t.textContent="Деталь отсутствует в текущем каталоге."});const h=u("×",()=>{if(h.textContent==="×"){h.textContent="Удалить?";return}n=n.filter(d=>d!==c),i===c&&(i=n[0]),r(),o()});h.setAttribute("aria-label","Удалить "+c.name),a.append(l)}Bu(s,i)}return qt("save-form").onsubmit=a=>{a.preventDefault();const c=qt("build-name");i=Ga(s,c.value.trim()||"Сборка "+(n.length+1)),n.unshift(i),c.value="",r(),o()},document.querySelector('[data-panel="library"]').addEventListener("click",o),s.refreshComparison=()=>{qt("library").hidden||Bu(s,i)},ky(s),()=>[Ga(s,"Текущая сборка"),...n]}function ky(s){let e;const t=qt("advice"),n=qt("undo-fans"),i=r=>{s.state.fanZones=r,s.buildFanControls(),s.onChange("fanTune"),s.refreshTemps()};n.onclick=()=>{e&&i(e),n.hidden=!0,t.textContent="Прежние настройки восстановлены."},s.clearBalance=()=>{n.hidden=!0,e=null,t.textContent=""},qt("balance-fans").onclick=()=>{const r=s.state;if(r.sealed){t.textContent="Для балансировки откройте решётки.";return}const o=structuredClone(r.fanZones),a=()=>xs(o,s.CASES[r.caseId],r.rpm,r.cooler,r.vent).filter(l=>l.enabled);if(a().length<2){t.textContent="Включите минимум два корпусных вентилятора.";return}if(a().some(l=>{var u;return Number.isFinite((u=o[l.zone].command)==null?void 0:u[l.index])})){t.textContent="Для ручной балансировки отключите кривые корпусных вентиляторов.";return}e=structuredClone(r.fanZones);for(const l of a())o[l.zone].reverse[l.index]=!1;if(new Set(a().map(l=>l.role)).size===1){const l=a().at(-1);o[l.zone].reverse[l.index]=!0}const c=()=>[...a(),...po(s.CASES[r.caseId],r,r.rpm)].reduce((l,u)=>l+(u.role==="intake"?1:-1)*u.cfm,0);for(let l=0;l<800;l++){const u=c();if(Math.abs(u)<3)break;const d=a().filter(g=>g.role===(u>0?"intake":"exhaust")).sort((g,_)=>_.cfm-g.cfm).find(g=>(o[g.zone].rpm[g.index]??ni)>400);if(!d)break;const f=o[d.zone];f.rpm[d.index]=(f.rpm[d.index]??ni)-50}i(o),n.hidden=!1,t.textContent="Настроены направления и обороты. Разница потоков "+Math.abs(s.stats.delta)+" CFM. Проверьте температуры."}}function et(s,e,t){const n=document.createElement(s);return n.className=e,t&&(n.textContent=t),n}function bn(s){s.onChange("fanTune"),s.refreshTemps()}function zy(s,e){var _,m,p,v,x,y;const t=s.state;(!t.vent||t.vent.caseId!==e.id)&&(t.vent=Qx(e));const n=t.vent;t.cooler.kind!=="aio"&&delete n.loop,n.loop&&!t.gpu.fans&&(n.loop.gpu=!1),(_=s.refreshAdvanced)==null||_.call(s);const i=document.getElementById("vent-controls");i.replaceChildren(),n.open??(n.open={}),n.slim=((m=t.internalFans.cpu)==null?void 0:m.id)===t.cooler.id&&((p=t.internalFans.cpu)==null?void 0:p.model)==="slim",(v=Yt(e,t.cooler))!=null&&v.fits||(n.frontRad=!0),(x=Yt(e,t.cooler,!1,!0,n))!=null&&x.fits||(n.frontRad=!1),t.gpu.fans||(n.vertical=!1);const r=Yt(e,t.cooler,!0,n.frontRad,n);if(r!=null&&r.dual||(n.pushPull=!1),r){const E=et("label","push-pull"),b=et("input","");b.id="push-pull",b.type="checkbox",b.disabled=!r.dual,b.checked=n.pushPull,E.append(b," Push-Pull · два ряда на СЖО"),i.append(E,et("small","",r.dual?r.pitch===1.2?"Внешний ряд · Noctua NF-A12x15 PWM, 15 мм.":"Внешний ряд · 25 мм.":"Недостаточно места по расчётной компоновке.")),b.onchange=()=>{if(n.pushPull=b.checked,n.pushPull){const T=t.internalFans.cpu;if((T==null?void 0:T.id)===t.cooler.id)for(let C=0;C<r.count;C++)T.reverse[C+r.count]=!!T.reverse[C]}s.buildFanControls(),s.onChange("fanZones")}}const o=et("details","dust-box");o.id="dust-box";const a=et("summary","");o.append(a,et("small","",n.known?"Расположение по спецификации корпуса. Сопротивление расчётное.":"Расположение по шаблону корпуса. Отметьте установленные фильтры."));const c=[],l={front:"Спереди",side:"Сбоку",bottom:"Снизу",rear:"Сзади",top:"Сверху",cpu:"Радиатор CPU",gpu:"Радиатор GPU"},u=new Set([...Object.keys(e.fanMounts||{}),...Object.keys(n.filters),"top","cpu"]);t.gpu.fans&&u.add("gpu");for(const E of u){const b=et("label","dust-row"),T=E==="cpu"||E==="gpu",C=et("span","");if(!T){const I=et("input","");I.type="checkbox",I.checked=!!n.filters[E]&&!n.open[E],I.disabled=!!n.open[E],I.dataset.filter=E,I.onchange=()=>{n.filters[E]=I.checked,s.updateDust(),bn(s)},C.append(I)}C.append(l[E]);const M=et("input","");M.type="range",M.min=0,M.max=100,M.dataset.dust=E,M.setAttribute("aria-label","Загрязнение · "+l[E]);const S=et("output","");M.oninput=()=>{n.dust[E]=M.valueAsNumber,s.updateDust(),bn(s)},c.push(()=>{M.disabled=!T&&(!n.filters[E]||n.open[E]),M.value=Math.round(n.dust[E]||0),S.textContent=M.disabled?"—":M.value+"%"}),b.append(C,M,S),o.append(b)}const h=et("select","");h.id="dust-rate";for(const[E,b]of[["Вручную",0],["1 день за 10 с",.1],["1 день за 1 с",1],["7 дней за 1 с",7]])h.add(new Option(E,b));h.value=n.rate,h.onchange=()=>{n.rate=Number(h.value)};const d=et("button","","Очистить");d.id="clean-dust",d.onclick=()=>{n.days=0,n.dust={cpu:0,gpu:0},s.updateDust(),bn(s)};const f=et("div","dust-actions");f.append(h,d),o.append(et("small","","Накопление пыли · условные дни работы при текущем притоке"),f),s.updateDust=()=>{a.textContent="Фильтры и пыль · "+Math.floor(n.days)+" дн.",c.forEach(E=>E())},s.updateDust(),i.append(o),n.hubs??(n.hubs={});const g=et("details","assembly");g.id="hub-config",g.append(et("summary","","Разветвители и хабы"),et("small","","Выберите группу в настройках отдельного вентилятора. Общая кривая задаёт одинаковый процент оборотов и занимает один разъём платы."));for(const E of["Разветвитель A","Разветвитель B","Хаб C"]){const b=(y=n.hubs)[E]??(y[E]={hub:E,group:{sensor:"cpu",low:35,high:75,min:30,max:100,zero:!1}});g.append(Va(s,b,null))}i.append(g)}function By(s,e,t,n,i){const r=et("select","");r.setAttribute("aria-label","Модель вентилятора · "+n),r.add(new Option("Универсальный "+t.size+" мм","default"));for(const[a,c]of Object.entries(Ra[t.size]))r.add(new Option(c.name,a));Ti(t,0)||(t.model=!1),r.value=t.model===!0?"real":t.model||"default",r.onchange=()=>{if(t.model=r.value==="default"?!1:r.value,n==="cpu"){s.buildFanControls(),s.onChange("fanZones");return}i(),bn(s)},e.replaceChildren(r);const o=Ti(t,0);if(o){const a=et("a","",o.max+" об/мин · "+o.cfm+" CFM · "+o.pressure+" мм вод. ст. · "+o.db+" дБА ↗");a.href=o.url,a.target="_blank",a.rel="noopener",e.append(a)}}function Va(s,e,t){const n=t===null,i=et("details","curve-editor"),r=et("summary",""),o=et("select","curve-source");o.setAttribute("aria-label",n?"Управление группой":"Датчик вентилятора "+(t+1)),e.curves??(e.curves=[]),e.failed??(e.failed=[]),n||o.add(new Option("По группе","inherit"));for(const[m,p]of[["Вручную","manual"],["Процессор","cpu"],["Видеокарта","gpu"],["Воздух","case"]]){const v=new Option(m,p);v.disabled=p==="gpu"&&!s.state.gpu.fans,o.add(v)}e.hub&&o.options[0].remove(),e.links??(e.links=[]);const c=n?e.group:e.curves[t];o.value=(c==null?void 0:c.sensor)||(!n&&c==null?"inherit":"manual"),(c==null?void 0:c.sensor)==="gpu"&&!s.state.gpu.fans&&(o.value=e.hub?"cpu":"manual");const l=et("div","curve-points"),u={low:35,high:75,min:30,max:100,zero:!1,...c};function h(){var p;l.hidden=["manual","inherit"].includes(o.value);const m=l.hidden?o.value==="inherit"?null:!1:{...u,sensor:o.value};n?e.group=m:e.curves[t]=m,r.textContent=(e.hub||(n?"Группа":"№"+(t+1)))+" · "+(!n&&e.links[t]||((p=o.selectedOptions[0])==null?void 0:p.textContent)||"Вручную")+(m!=null&&m.zero?" · Zero RPM":"")+(!n&&e.failed[t]?" · Отказ":""),!n&&e.links[t]&&(l.hidden=!0),i.classList.toggle("failed",!n&&!!e.failed[t])}for(const[m,p,v,x]of[["low","От °C",5,94],["min","Мин. %",0,100],["high","До °C",6,110],["max","Макс. %",1,100]]){const y=et("label","",p),E=et("input","");E.type="number",E.min=v,E.max=x,E.value=u[m],E.dataset.point=m,E.onchange=()=>{let b=Math.round(E.valueAsNumber);Number.isFinite(b)||(b=u[m]);const T=m==="high"?u.low+1:m==="max"?Math.max(1,u.min):v,C=m==="low"?Math.min(x,u.high-1):m==="min"?u.max:x;u[m]=Math.max(T,Math.min(C,b)),E.value=u[m],h(),bn(s)},y.append(E),l.append(y)}const d=et("label","","Середина, %"),f=et("input","");f.type="number",f.min=0,f.max=100,f.placeholder="Авто",f.value=u.mid??"",f.onchange=()=>{f.value===""?delete u.mid:(u.mid=Math.max(u.min,Math.min(u.max,f.valueAsNumber)),f.value=u.mid),h(),bn(s)},f.title="Доля оборотов при температуре посередине между порогами",d.append(f),l.append(d);const g=et("label",""),_=et("input","zero-rpm");if(_.type="checkbox",_.checked=u.zero,_.onchange=()=>{u.zero=_.checked,h(),bn(s)},g.append(_," Zero RPM ниже порога"),l.append(g),i.append(r,o,l),!n){if(e!==s.state.internalFans.gpu){const v=et("select","hub-link");v.setAttribute("aria-label","Разъём вентилятора "+(t+1)),v.add(new Option("Отдельный разъём",""));for(const x of Object.keys(s.state.vent.hubs))v.add(new Option(x,x));v.value=e.links[t]||"",o.disabled=!!v.value,v.onchange=()=>{var x;e.links[t]=v.value,o.disabled=!!v.value,h(),bn(s),(x=s.validateFit)==null||x.call(s)},i.insertBefore(v,o)}const m=et("label",""),p=et("input","fan-failure");p.type="checkbox",p.checked=!!e.failed[t],p.onchange=()=>{e.failed[t]=p.checked,h(),bn(s)},m.append(p," Отказ вентилятора"),i.append(m)}return h(),o.onchange=()=>{h(),bn(s)},i}function ha(s,e){var t;switch(s){case"caseId":return[e.brand,e.form].filter(Boolean).join(" · ");case"mb":return[e.form,e.socket,e.chip].filter(Boolean).join(" · ");case"cpu":return[e.cores?e.cores+" ядер":"",e.tdp+" Вт",e.socket].filter(Boolean).join(" · ");case"cooler":return e.kind==="aio"?["СЖО",e.fan_size].filter(Boolean).join(" ")+` · оценка ${e.capacity} Вт`:[e.kind==="dualtower"?"Башня, 2 секции":"Башенный",e.height?e.height+" мм":""].filter(Boolean).join(" · ")+` · оценка ${e.capacity} Вт`;case"gpu":return[e.chip,e.tdp?e.tdp+" Вт":"",e.vram?e.vram+" ГБ "+e.memory_type:""].filter(Boolean).join(" · ");case"ram":return[(t=e.specs)!=null&&t.capacity?e.specs.capacity+" ГБ":"",e.sticks+" планки",e.ddr,e.speed].filter(Boolean).join(" · ");case"storage":return[e.type,e.gb?e.gb>=1e3?(e.gb/1e3).toFixed(1).replace(/\.0$/,"")+" ТБ":e.gb+" ГБ":""].filter(Boolean).join(" · ");case"psu":return[e.watts+" Вт",e.cert].filter(Boolean).join(" · ");default:return""}}class Hy{constructor(e,t){this.CASES=e.CASES,this.COMPONENTS=e.COMPONENTS,this.onChange=t,this.legacy=e.legacy,this.state=Ly(this.CASES,this.COMPONENTS),this.state.internalFans={},this.state.load="game",this.state.ambient=er,this.state.sealed=!1,this.state.auto=!1,this.rows=[["Корпус","caseId",()=>Object.values(this.CASES)],["Мат. плата","mb",()=>this.COMPONENTS.mb],["Процессор","cpu",()=>this.COMPONENTS.cpu],["Кулер CPU","cooler",()=>this.COMPONENTS.cooler],["Видеокарта","gpu",()=>this.COMPONENTS.gpu],["Память","ram",()=>this.COMPONENTS.ram],["Накопители","storage",()=>this.COMPONENTS.storage],["Блок питания","psu",()=>this.COMPONENTS.psu]],this.picker={key:null,query:""},this.enforceCompatibility(),this.buildModal(),this.buildLeft(),this.buildRight()}fmt(e){return e?this.legacy?e.toLocaleString("ru-RU")+" ₽":"$"+e.toLocaleString("en-US",{maximumFractionDigits:0}):"—"}getSelected(e){return e==="caseId"?this.CASES[this.state.caseId]||Object.values(this.CASES)[0]:this.state[e]}setSelected(e,t){this.state[e]=e==="caseId"?t.id:t}needsCompat(e){return!["fansExtra","storage","fanZones","caseId"].includes(e)}resetOnCaseChange(){this.enforceCompatibility(),this.buildLeft()}buildLeft(){const e=document.getElementById("parts-table");e.innerHTML="";for(const[t,n,i]of this.rows){const r=document.createElement("tr"),o=document.createElement("td");o.className="part-label",o.textContent=t;const a=document.createElement("td");if(n==="fansExtra"){const l=document.createElement("select");l.dataset.key=n;for(const u of i()){const h=document.createElement("option");h.value=u.id,h.textContent=u.name,u.id===this.state.fansExtra.id&&(h.selected=!0),l.appendChild(h)}l.addEventListener("change",()=>this.handleChange(n,l.value)),a.appendChild(l)}else{const l=document.createElement("button");l.type="button",l.className="part-pick",l.dataset.key=n,l.innerHTML='<img alt="" loading="lazy"><span class="part-text"><span class="part-name"></span><span class="part-spec"></span></span>',l.addEventListener("click",()=>this.openPicker(n)),a.appendChild(l)}const c=document.createElement("td");c.className="part-price",c.dataset.key=n,r.append(o,a,c),e.appendChild(r)}this.refreshRows()}refreshRows(){for(const[,e]of this.rows){if(e==="fansExtra")continue;const t=document.querySelector(`.part-pick[data-key="${e}"]`);if(!t)continue;const n=this.getSelected(e),i=t.querySelector("img"),r=t.querySelector(".part-name"),o=t.querySelector(".part-spec");i.onerror=()=>{i.onerror=null,i.src=Fr},i.src=n.img||Fr,i.alt=n.name,r.textContent=n.name,r.title=n.name,o.textContent=ha(e,n)}this.refreshPrices()}buildModal(){const e=document.createElement("div");e.id="picker-overlay",e.hidden=!0,e.innerHTML=`
      <div id="picker" role="dialog" aria-modal="true">
        <header>
          <h3 id="picker-title"></h3>
          <input id="picker-search" type="search" placeholder="Поиск по названию…">
          <button id="picker-close" type="button" aria-label="Закрыть">✕</button>
        </header>
        <div id="picker-grid"></div><footer class="picker-pages"></footer>
      </div>`,document.body.appendChild(e),e.addEventListener("click",t=>{t.target===e&&this.closePicker()}),e.querySelector("#picker-close").addEventListener("click",()=>this.closePicker()),e.querySelector("#picker-search").addEventListener("input",t=>{this.picker.query=t.target.value.trim().toLowerCase(),this.renderPickerGrid()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!e.hidden&&this.closePicker()}),this.pickerEl=e}openPicker(e){this.picker={key:e,query:""};const[t]=this.rows.find(i=>i[1]===e);this.pickerEl.querySelector("#picker-title").textContent="Выбор: "+t;const n=this.pickerEl.querySelector("#picker-search");n.value="",this.pickerEl.hidden=!1,this.renderPickerGrid(),n.focus()}closePicker(){this.pickerEl.hidden=!0,this.picker.key=null}renderPickerGrid(e=0){const[,t,n]=this.rows.find(u=>u[1]===this.picker.key),i=this.picker.query.toLowerCase(),r=this.pickerEl.querySelector("#picker-grid");r.innerHTML="",r.scrollTop=0;const o=n().filter(u=>{var h,d;return!i||[u.name,u.brand,u.chip,ha(t,u),(d=(h=u.specs)==null?void 0:h.metadata)==null?void 0:d.part_numbers].join(" ").toLowerCase().includes(i)}),a=60,c=e*a,l=this.pickerEl.querySelector(".picker-pages");l.replaceChildren();for(const[u,h]of[["Назад",e-1],["Далее",e+1]]){const d=document.createElement("button");d.type="button",d.textContent=u,d.disabled=h<0||h*a>=o.length,d.onclick=()=>this.renderPickerGrid(h),l.append(d),h<e&&l.append(o.length?`${c+1}–${Math.min(c+a,o.length)} из ${o.length}`:"0")}for(const u of o.slice(c,c+a)){const h=!this.needsCompat(t)||zs(t,u,this.state,this.CASES),d=document.createElement("button");d.type="button",d.className="part-card"+(h?"":" blocked")+(u.id===this.getSelected(t).id?" current":""),h||(d.disabled=!0);const f=document.createElement("img");f.loading="lazy",f.src=u.img||Fr,f.alt=u.name,f.onerror=()=>{f.onerror=null,f.src=Fr};const g=document.createElement("span");g.className="card-name",g.textContent=(h?"":"⛔ ")+u.name,g.title=u.name;const _=document.createElement("span");_.className="card-spec",_.textContent=ha(t,u);const m=document.createElement("span");m.className="card-price",m.textContent=this.fmt(u.price),d.append(f,g,_,m),d.addEventListener("click",()=>{this.setSelected(t,u),this.afterChange(t),this.closePicker()});const p=document.createElement("div");if(p.className="catalog-entry",p.append(d),u.specs){const v=document.createElement("details"),x=document.createElement("summary");x.textContent="Характеристики",v.append(x),v.ontoggle=()=>{if(!v.open||v.childElementCount>1)return;const y=(E,b)=>{for(const[T,C]of Object.entries(E)){if(C===null||C==="")continue;const M=document.createElement("div"),S=document.createElement("strong");S.textContent=T.replaceAll("_"," ")+": ",M.append(S),typeof C=="object"?y(C,M):M.append(typeof C=="boolean"?C?"Да":"Нет":String(C)),b.append(M)}};y(u.specs,v)},p.append(v)}r.append(p)}o.length||(r.innerHTML='<p class="picker-empty">Ничего не найдено.</p>')}handleChange(e){this.onChange(e),this.refreshTemps(),this.refreshRows()}afterChange(e){this.enforceCompatibility(),e==="caseId"&&(this.state.fanZones={}),(e==="caseId"||e==="gpu"||this.activeCooler!==this.state.cooler.id)&&this.buildFanControls(),this.onChange(e),this.refreshTemps(),this.refreshRows()}enforceCompatibility(){for(const[,e,t]of this.rows){if(!this.needsCompat(e))continue;const n=this.state[e];if(!zs(e,n,this.state,this.CASES)){const i=t().find(r=>zs(e,r,this.state,this.CASES));i&&(this.state[e]=i)}}}refreshPrices(){var i;const e=this.state,t={caseId:e.caseId&&((i=this.CASES[e.caseId])==null?void 0:i.price)||0,mb:e.mb.price,cpu:e.cpu.price,cooler:e.cooler.price,gpu:e.gpu.price,ram:e.ram.price,storage:e.storage.price,psu:e.psu.price};let n=0;for(const[r,o]of Object.entries(t)){const a=document.querySelector(`.part-price[data-key="${r}"]`);a&&(a.textContent=this.fmt(o)),n+=o||0}document.getElementById("total-price").textContent=this.fmt(n)}buildRight(){const e=document.getElementById("room-temp");e.value=this.state.ambient,e.oninput=()=>{this.state.ambient=e.valueAsNumber,this.onChange("ambient"),this.state.auto&&this.onChange("fanTune"),this.refreshTemps()},document.getElementById("sealed").onchange=n=>{if(this.state.sealed=n.target.checked,this.state.sealed&&Object.values(this.state.vent.open||{}).some(Boolean)){this.state.vent.open={},this.buildFanControls(),this.onChange("fanZones");return}document.getElementById("balance-fans").disabled=this.state.sealed,this.onChange("fanTune"),this.refreshTemps()},document.getElementById("no-extras").onclick=()=>{var n;(n=this.state.fanZones).top??(n.top={count:0,size:120,enabled:[]});for(const i of Object.values(this.state.fanZones))i.count=0,i.enabled=[];this.buildFanControls(),this.onChange("fanZones"),this.refreshTemps()};const t=document.getElementById("workload");for(const[n,i]of Object.entries(ds))t.add(new Option(i.name,n));t.value=this.state.load,t.onchange=()=>{this.state.load=t.value,this.onChange("fanTune"),this.refreshTemps()},document.getElementById("automatic").onchange=n=>{this.state.auto=n.target.checked,this.onChange("fanTune"),this.refreshTemps()},document.getElementById("rpm").addEventListener("input",n=>{this.state.rpm=parseFloat(n.target.value),document.getElementById("rpm-val").textContent=Math.round(this.state.rpm*100)+"%",document.querySelectorAll(".fan-line").forEach(i=>i.updateSpeed()),this.onChange("rpm"),this.refreshTemps()}),this.buildFanControls()}buildFanControls(){var l,u,h;const e=document.getElementById("fan-config-host");e.innerHTML="";const t=document.createElement("div");t.id="fan-config",t.className="fan-config";const n=this.CASES[this.state.caseId];this.activeCooler=this.state.cooler.id,document.getElementById("balance-fans").disabled=this.state.sealed,zy(this,n);const i=tr(n,this.state.cooler,this.state.vent),r=Yt(n,this.state.cooler,(l=this.state.vent)==null?void 0:l.pushPull,(u=this.state.vent)==null?void 0:u.frontRad,this.state.vent);if(r){const d=document.createElement("p");d.className="fan-help",d.textContent=(r.front?"Спереди":"Сверху")+" установлена СЖО "+r.mm+" мм. Вентиляторы радиатора настраиваются в разделе CPU.",e.append(d)}const o=document.createElement("small");o.textContent=n.measured?"Крепления рассчитаны по габаритам корпуса":"Крепления рассчитаны по шаблону корпуса",e.appendChild(o);const a={front:"Передняя",top:"Верхняя",rear:"Задняя",bottom:"Нижняя",side:"Боковая"},c=Object.keys(i).length?Object.keys(i):["front","top","rear"];t.innerHTML=c.map(d=>{const f=i[d],g=(f==null?void 0:f.max)||3,m=((f==null?void 0:f.sizes)||[120,140]).map(v=>`<option value="${v}">${v} мм</option>`).join(""),p=Array.from({length:g+1},(v,x)=>`<option value="${x}">${x}</option>`).join("");return`
        <div class="fan-zone" data-zone="${d}">
          <span class="zone-label">${a[d]||d}</span>
          <label>Кол-во
            <select data-zone="${d}" data-field="count">
              ${p}
            </select>
          </label>
          <label>Размер
            <select data-zone="${d}" data-field="size">
              ${m}
            </select>
          </label>
          <div class="profile" data-profile="${d}"></div>
          <div class="fan-toggles" data-zone="${d}"></div>
        </div>
      `}).join(""),e.appendChild(t);for(const d of c){if(!this.state.fanZones[d]){const m=i[d],p=Math.min(d==="front"?3:2,m.max);this.state.fanZones[d]={count:p,size:((h=m==null?void 0:m.sizes)==null?void 0:h[0])||120,enabled:new Array(p).fill(!0)}}const f=this.state.fanZones[d];if(f.defaultRole=i[d].role,i[d].capacity[f.size]||(f.size=i[d].sizes[0]),f.count=Math.min(f.count,i[d].capacity[f.size]),f.enabled=f.enabled||new Array(f.count).fill(!0),f.enabled.length!==f.count){const m=f.enabled;f.enabled=new Array(f.count).fill(!0).map((p,v)=>m[v]??!0)}const g=t.querySelector(`select[data-zone="${d}"][data-field="count"]`),_=t.querySelector(`select[data-zone="${d}"][data-field="size"]`);if(g){for(const m of g.options)m.disabled=Number(m.value)>i[d].capacity[f.size];g.value=f.count}_&&(_.value=f.size),this.renderFanToggles(t,d)}t.querySelectorAll("select[data-field]").forEach(d=>{d.addEventListener("change",()=>{for(const f of c){const g=t.querySelector(`select[data-zone="${f}"][data-field="count"]`),_=t.querySelector(`select[data-zone="${f}"][data-field="size"]`),m=this.state.fanZones[f];if(g){const p=i[f].capacity[_.value];for(const y of g.options)y.disabled=Number(y.value)>p;const v=Math.min(Number(g.value),p);g.value=v;const x=m.enabled||[];(m.count!==v||m.size!==Number(_.value))&&delete m.slots,m.count=v,m.enabled=new Array(v).fill(!0).map((y,E)=>x[E]??!0)}_&&(m.size=parseInt(_.value,10)),this.renderFanToggles(t,f)}this.onChange("fanZones"),this.refreshTemps()})})}renderInternalFans(e){var n;const t=document.getElementById("internal-fans");t.replaceChildren();for(const i of["cpu","gpu"]){const r=e.filter(u=>u.zone===i).length,o=this.state[i==="gpu"?"gpu":"cooler"].id;((n=this.state.internalFans[i])==null?void 0:n.id)!==o&&(this.state.internalFans[i]={id:o,enabled:[]});const a=this.state.internalFans[i];a.count=r;const c=i==="cpu"?Yt(this.CASES[this.state.caseId],this.state.cooler,this.state.vent.pushPull,this.state.vent.frontRad,this.state.vent):null;if(a.size=c?Math.round(c.pitch*100):null,a.slimFrom=c!=null&&c.dual&&a.size===120?c.count:null,a.pair=c!=null&&c.dual?c.count:0,!r)continue;const l=document.createElement("div");if(l.className="fan-zone",l.dataset.zone=i,l.innerHTML=`<strong class="zone-label">${i.toUpperCase()}</strong>
        <div class="fan-toggles" data-zone="${i}"></div>`,c){const u=document.createElement("div");u.className="profile",u.dataset.profile=i,l.insertBefore(u,l.lastElementChild)}t.append(l),this.renderFanToggles(l,i)}}renderFanToggles(e,t){var o;const n=this.state.fanZones[t]||this.state.internalFans[t],i=e.querySelector(`.fan-toggles[data-zone="${t}"]`),r=e.querySelector('[data-profile="'+t+'"]');r&&By(this,r,n,t,()=>this.renderFanToggles(e,t)),n.reverse??(n.reverse=[]),n.rpm??(n.rpm=[]),i.replaceChildren(),n.count&&i.append(Va(this,n,null));for(let a=0;a<n.count;a++){if(n.pair&&(a===0||a===n.pair)){const p=document.createElement("small");p.textContent=a===0?"Внутренний ряд":"Внешний ряд"+(n.slimFrom?" · NF-A12x15 PWM":""),i.append(p)}const c=document.createElement("div");c.className="fan-line",c.dataset.fan=t+"-"+a,c.onpointerenter=()=>{var p;return(p=this.highlight)==null?void 0:p.call(this,t,a)},c.onpointerleave=()=>{var p;return(p=this.highlight)==null?void 0:p.call(this)};const l=((o=e.querySelector(`[data-zone="${t}"] .zone-label`))==null?void 0:o.textContent)||t,u=n.defaultRole?["Вдув","Выдув"]:t==="cpu"&&this.state.cooler.kind==="aio"?this.state.vent.frontRad?["Вдув спереди","Выдув вперёд"]:["Выдув вверх","Вдув вниз"]:["К радиатору","От радиатора"];n.defaultRole==="exhaust"&&u.reverse(),c.innerHTML=`<button class="fan-toggle" type="button" title="Включить или выключить">${a+1}</button>
        <select class="fan-direction"><option value="0">${u[0]}</option><option value="1">${u[1]}</option></select>
        <input type="range" min="0" max="2500" step="50"><output></output>`;const h=c.querySelector("button"),d=c.querySelector("select"),f=c.querySelector("input"),g=c.querySelector("output");for(const[p,v]of[[h,"Питание"],[d,"Направление"],[f,"Обороты"]])p.setAttribute("aria-label",`${l} №${a+1} · ${v}`);d.value=n.reverse[a]?"1":"0";const _=Ti(n,a);_&&(f.max=_.max,n.rpm[a]=Math.min(n.rpm[a]??ni,Number(f.max))),f.value=n.rpm[a]??ni,c.updateSpeed=()=>{var v;const p=n.enabled[a]!==!1;h.classList.toggle("active",p),h.setAttribute("aria-pressed",String(p)),f.disabled=!p||!!n.failed[a]||Number.isFinite((v=n.command)==null?void 0:v[a]),c.classList.toggle("failed",!!n.failed[a]),g.textContent=n.failed[a]?"Отказ":p?Math.round(mc(n,a,this.state.rpm)):"Выкл",f.title=`Базовая скорость ${f.value} об/мин`,c.dataset.flow=n.defaultRole?d.selectedOptions[0].textContent==="Вдув"?"in":"out":"internal"};const m=()=>{c.updateSpeed(),this.onChange("fanTune"),this.refreshTemps()};h.onclick=()=>{n.enabled[a]=n.enabled[a]===!1,m()},d.onchange=()=>{if(n.reverse[a]=d.value==="1",n.pair){const p=(a+n.pair)%n.count;n.reverse[p]=n.reverse[a],i.querySelectorAll(".fan-direction")[p].value=d.value}m()},f.oninput=()=>{n.rpm[a]=Number(f.value),m()},c.updateSpeed(),i.append(c,Va(this,n,a))}}updateCurve(){this.state.auto&&(this.state.rpm=Xh(this.CASES[this.state.caseId],this.state))}temperatureTarget(e,t){var r;const n=this.state,i=io(this.CASES[n.caseId],n,n.rpm,e);return(r=this.calibration)==null||r.apply(i,t),i}refreshTemps(e=!1){var h,d,f;const t=this.state;this.target=this.temperatureTarget((h=this.measureAir)==null?void 0:h.call(this),!0);const n=((d=this.thermal)==null?void 0:d.snapshot(this.target))??this.target;document.getElementById("room-value").textContent=t.ambient+" °C";const i=["cpu","gpu"].filter(g=>Number.isFinite(n[g])).map(g=>{const _=this.target[g]-n[g];return g.toUpperCase()+" "+n[g].toFixed(1)+" "+(Math.abs(_)<.1?"≈":_>0?"↗":"↘")+" "+this.target[g].toFixed(1)+" °C"});document.getElementById("thermal-forecast").textContent=i.join(" · "),this.stats=n;const r=(g,_)=>{document.getElementById(g).textContent=_},o=(n.delta>0?"+":"")+n.delta+" CFM";r("live-cpu",Math.round(n.cpu)+" °C"),r("live-gpu",n.gpu===null?"—":Math.round(n.gpu)+" °C"),e||(r("live-balance",n.balance+" · "+o),r("balance",n.balance+" · "+o),r("noise","Шум вентиляторов панелей ≈ "+(n.noise===null?"—":n.noise+" дБА")),document.getElementById("rpm").disabled=t.auto,document.getElementById("rpm").value=t.rpm,r("rpm-val",Math.round(t.rpm*100)+"%"),document.querySelectorAll(".fan-line").forEach(g=>g.updateSpeed()),document.getElementById("exhaust-cfm").textContent=n.exhaustCfm+" CFM",document.getElementById("cfm").textContent=n.intakeCfm+" CFM");const a=[["Воздух в корпусе",n.case,35,45],["Процессор",n.cpu,80,95],["Видеокарта",n.gpu,83,95],["Память",n.ram,65,85],["Накопитель",n.storage,65,80],["Вход CPU",n.cpuAir,40,55],["Вход GPU",n.gpuAir,40,55]],c=document.getElementById("temps");let l=0;for(const[g,_,m,p]of a){if(_===null)continue;const v=hv(_,m,p),x=c.children[l++]||document.createElement("div");x.className=`temp-row ${v}`;const y=Math.min(100,Math.max(4,_/100*100));if(x.parentElement){x.querySelector(".temp-label").textContent=g,x.querySelector(".temp-val").textContent=_.toFixed(1)+"°C",x.querySelector(".temp-fill").style.width=y+"%";continue}x.innerHTML=`
        <span class="temp-label">${g}</span>
        <div class="temp-bar"><div class="temp-fill" style="width:${y}%"></div></div>
        <span class="temp-val">${_.toFixed(1)}°C</span>`,c.appendChild(x)}for(;c.children.length>l;)c.lastElementChild.remove();if(document.getElementById("heatload").textContent=n.totalHeat+" Вт",(f=this.refreshComparison)==null||f.call(this),e)return;document.getElementById("psu-need").textContent=hs(t)+" Вт";const u=document.getElementById("warn-box");u.textContent="",u.style.display="none",n.coolerWeak&&(u.textContent="⚠ Кулер не справится с TDP процессора — троттлинг под нагрузкой.",u.style.display="block"),this.refreshPrices()}}var Vu;const nn=(Vu=window.frameElement)==null?void 0:Vu.benchConfig;nn&&document.body.classList.add("test-view");const zn=document.getElementById("viewport"),ii=new bh({antialias:!0});ii.setPixelRatio(Math.min(devicePixelRatio,2));ii.setSize(zn.clientWidth,zn.clientHeight);zn.appendChild(ii.domElement);const sn=new D_;sn.background=new Ie(1118742);sn.fog=new Qa(1118742,14,30);const Zt=new Ht(45,zn.clientWidth/zn.clientHeight,.1,100);Zt.position.set(-8.8,2.45,4.65);const bt=new xv(Zt,ii.domElement);bt.enableDamping=!0;bt.dampingFactor=.04;bt.maxDistance=22;bt.minDistance=2.5;bt.target.set(0,.2,0);bt.autoRotateSpeed=2;bt.enablePan=!1;sn.add(new Ix(16777215,14147046,.95));sn.add(new Fx(12570856,.35));const nd=new hc(16777215,1.5);nd.position.set(-4,7,5);sn.add(nd);const id=new hc(11062527,.8);id.position.set(5,3,-6);sn.add(id);const sd=new Fh(16777215,7,12,1.8);sd.position.set(-.4,.4,.3);sn.add(sd);const _c=new Kx(24,24,3421758,2369069);_c.position.y=-3.4;sn.add(_c);const Ye=new Ey(sn);let Ze=null,pi=!0,Ji=!0;bt.autoRotate=pi;let ce=null,Ks=0,kr,Hu=0;function ro(s=!1,e=!1){var a,c,l;if(!Ze||Ze.revision!==Ks)return;ce.measureAir=()=>Ye.field?qh(Ye.field,Ye.heatSources,ce.state.ambient):null,e||(ce.updateCurve(),Mu(ce.state,{...ce.thermal.current,gpu:ce.state.gpu.fans?ce.thermal.current.gpu:null,case:((a=ce.stats)==null?void 0:a.case)??ce.state.ambient})),Ye.rpmScale=ce.state.rpm;const t=gc(ce.state);(c=fo(ce.state))!=null&&c.gpu&&(t.cpu+=t.gpu,t.gpu=0);for(const u of Ze.sources)u.tdp=t[u.component||"cpu"];const n={cpu:0,gpu:0},i=po(Ze.caseDef,ce.state,ce.state.rpm),r=Ze.cpuMounts.map(u=>{const h=n[u.zone]++;return u.zone==="cpu"&&i.length?i[h]:mo(u,ce.state.internalFans[u.zone],h,ce.state.rpm)}),o=[...xs(ce.state.fanZones,Ze.caseDef,ce.state.rpm,ce.state.cooler,ce.state.vent),...r];o.forEach((u,h)=>Ze.fanGroups[h].applyFan(u)),Ye.configure(Ze.caseDef,Ze.obstacles,Ze.heatSources,o,s,ce.state.sealed,ce.state.vent,e),Ye.field.ambient=ce.state.ambient,s&&Ye.setSurfaces(Ze.surfaces),e||(l=ce.calibration)==null||l.select(o,Ye.field),Ye.field.onThermalStep=u=>{if(Ze.revision!==Ks)return;const h=ce.measureAir(),d=ce.temperatureTarget(h,!1);ce.thermal.advance(d,h,ce.state.cooler.kind,u);const f=ce.state,g=tv(f.vent,Ye.field,u*f.vent.rate);(Mu(f,{...ce.thermal.current,gpu:ce.state.gpu.fans?ce.thermal.current.gpu:null,case:h.case})||g)&&(ro(!1,!0),ce.ventChanged=!0)}}function xc(){if(!Ze)return;const{w:s,h:e,d:t}=Ze.caseDef.size,n=Math.hypot(s,t),i=Math.tan(Ya.degToRad(Zt.fov*.5)),r=(e+1.6)/(2*i)+n*.44,o=n*.57/(i*Zt.aspect)+n*.24,a=Math.max(r,o);bt.maxDistance=Math.max(22,a*1.6),Zt.position.sub(bt.target).setLength(a).add(bt.target),bt.update()}async function Gu(s=!1){if(!Ye)return;const e=++Ks,t=Ze==null?void 0:Ze.caseDef,n={...ce.state,vent:structuredClone(ce.state.vent),fanZones:structuredClone(ce.state.fanZones)},i=ce.CASES[n.caseId],r=await my(i,n.fanZones,n.cooler,n.vent),o=await gy(r,i,n);if(e!==Ks){Du(r.group);return}Ze&&(sn.remove(Ze.root),Du(Ze.root)),r.group.userData.caseId=n.caseId,_c.position.y=-i.size.h/2-.21,sn.add(r.group),Ze={sources:[...o,...r.obstacles.filter(l=>l.fins)],root:r.group,surfaces:r.surfaces,fanGroups:r.fanGroups,cpuMounts:r.cpuMounts,caseDef:i,obstacles:r.obstacles,heatSources:o,revision:e},ce.renderInternalFans(r.cpuMounts),Ye.rpmScale=ce.state.rpm,(!s||!ce.thermal)&&(ce.thermal=new dv(n.ambient)),ro(!0),Vh(ce,Ze),ce.refreshTemps(),document.getElementById("case-desc").textContent=i.desc;const c=document.getElementById("case-link-row");i.link?(document.getElementById("case-link").href=i.link,c.hidden=!1):c.hidden=!0,bt.target.set(0,.2,0),t!==i&&xc()}async function Gy(){const s=(nn==null?void 0:nn.catalog)??await Cy();if(ce=new Hy(s,n=>{var i,r,o;(i=ce.invalidateAnalysis)==null||i.call(ce),n==="ambient"&&Ye.field?Ye.field.ambient=ce.state.ambient:n==="fanTune"?ro():n==="rpm"?(ro(),ce.refreshTemps()):((r=ce.clearBalance)==null||r.call(ce),(o=ce.calibration)==null||o.suspend(),kr=Gu(n==="fanZones"))}),nn){if(ce.state.testWatts=nn.watts,bt.autoRotate=!1,!td(ce,nn.record))throw Error("Деталь отсутствует в каталоге");await kr;const n=gc(ce.state);nn.ready({power:n,read:()=>ce.thermal.snapshot(ce.temperatureTarget(ce.measureAir(),!1)),step:()=>Ye.advance(1/40),draw:i=>od(i)});return}gv(ce),await Gu();const e=Fy(ce,()=>fs(null));if(Oy(ce,e,s),Ev(ce),Dy(ce,Ye,async()=>(await kr,Ze)),Vy(),s.meta){const n=Object.values(s.meta.counts||{}).reduce((i,r)=>i+r,0);document.querySelector(".nav-note").textContent=n.toLocaleString("ru-RU")+" комплектующих"}window.__READY=!0,(localStorage.getItem("debug")==="1"||new URLSearchParams(location.search).has("debug"))&&(window.__projectFan=n=>{const i=Ze.fanGroups[n].target.getWorldPosition(new L).project(Zt),r=ii.domElement.getBoundingClientRect();return[r.left+(i.x+1)*r.width/2,r.top+(1-i.y)*r.height/2]},window.__assembly=()=>Ze,window.__fans=()=>Ze.fanGroups,window.__buildState=async()=>(await kr,sn.children.filter(n=>n.userData.caseId).map(n=>n.userData.caseId)),window.__ui=ce,window.__airflow=Ye,window.__view=(n,i,r,o=0,a=.2,c=0)=>{bt.autoRotate=!1,Zt.position.set(n,i,r),bt.target.set(o,a,c)})}Gy().catch(s=>{nn==null||nn.fail(s),console.error("Initialization failed:",s),document.querySelector(".nav-note").textContent="Ошибка загрузки каталога. Проверьте консоль."});document.getElementById("btn-flow").addEventListener("click",s=>{Ye&&(Ye.running=!Ye.running,!Ye.running&&ce&&ce.refreshTemps(!0),s.target.textContent=Ye.running?"⏸ Пауза потока":"▶ Запустить поток")});document.getElementById("btn-rotate").addEventListener("click",s=>{pi=!pi,bt.autoRotate=pi,s.target.classList.toggle("active",pi)});document.getElementById("btn-rotate").classList.add("active");function fs(s){for(const e of document.querySelectorAll("[data-panel]")){const t=e.dataset.panel===s;document.getElementById(e.dataset.panel).hidden=!t,e.setAttribute("aria-expanded",String(t))}}for(const s of document.querySelectorAll("[data-panel]"))s.onclick=()=>fs(document.getElementById(s.dataset.panel).hidden?s.dataset.panel:null);for(const s of document.querySelectorAll(".dismiss"))s.onclick=()=>fs(null);document.getElementById("pick-case").onclick=()=>ce==null?void 0:ce.openPicker("caseId");document.getElementById("arrows").onclick=s=>{Ji=!Ji,s.currentTarget.setAttribute("aria-pressed",String(Ji)),document.getElementById("legend").hidden=!Ji};document.getElementById("particles").onclick=s=>{Ye.points.visible=!Ye.points.visible,Ye.streaks.visible=Ye.points.visible,s.currentTarget.setAttribute("aria-pressed",String(Ye.points.visible))};document.getElementById("reset-view").onclick=()=>{pi&&document.getElementById("btn-rotate").click(),Zt.position.set(-8.8,2.45,4.65),bt.target.set(0,.2,0),xc()};function Vy(){const s=ii.domElement,e=new Zx;let t;const n=r=>{const o=s.getBoundingClientRect(),a=new ae((r.clientX-o.left)*2/o.width-1,1-(r.clientY-o.top)*2/o.height);e.setFromCamera(a,Zt);const c=e.intersectObjects(Ze.fanGroups.filter(l=>l.target.parent.visible).map(l=>l.target),!1)[0];return c&&Ze.fanGroups.find(l=>l.target===c.object)};lv(s,bt,Zt,ce,()=>Ze,n),i();function i(){const r=document.getElementById("move-fans");r.onchange=()=>{document.getElementById("pick-help").textContent=r.checked?"Перетащите вентилятор на +":"Нажмите на вентилятор в 3D",r.checked&&fs(null)}}ce.highlight=(r,o)=>{for(const a of Ze.fanGroups)a.highlight.visible=a.zone===r&&a.index===o},s.addEventListener("pointerdown",r=>{t=[r.clientX,r.clientY]}),s.addEventListener("pointermove",r=>{if(r.buttons)return;const o=n(r);s.style.cursor=o?"pointer":"grab",ce.highlight(o==null?void 0:o.zone,o==null?void 0:o.index)}),s.addEventListener("pointerleave",()=>ce.highlight()),s.addEventListener("click",r=>{if(!t||Math.hypot(r.clientX-t[0],r.clientY-t[1])>5)return;const o=n(r);if(!o)return;pi&&document.getElementById("btn-rotate").click(),fs("telemetry");const a=document.querySelector(`[data-fan="${o.zone}-${o.index}"]`);a&&(document.querySelectorAll(".fan-line.selected").forEach(c=>c.classList.remove("selected")),a.classList.add("selected"),a.scrollIntoView({block:"center"}),a.querySelector("select").focus({preventScroll:!0}),ce.highlight(o.zone,o.index))})}document.getElementById("thermal").onclick=s=>{Ye.heatMap.visible=!Ye.heatMap.visible,s.currentTarget.setAttribute("aria-pressed",String(Ye.heatMap.visible)),document.getElementById("heat-key").hidden=!Ye.heatMap.visible};document.addEventListener("keydown",s=>{s.key==="Escape"&&(ce!=null&&ce.pickerEl.hidden)&&fs(null)},!0);const Wy=new zx;function rd(){requestAnimationFrame(rd);const s=Math.min(Wy.getDelta(),.05);!document.getElementById("bench").open&&!(ce!=null&&ce.optimizing)&&od(s)}function od(s){var e;if(bt.update(),Ze&&Ye){const t=Ye.running?6*ce.state.rpm:0;for(const n of Ze.fanGroups)n.arrow.visible=Ji&&n.enabled,n.enabled!==!1&&(Ji&&n.updateDirection(Zt),n.blades.rotation.z=(n.blades.rotation.z+t*n.ratio*s*(n.reverseBlade?-1:1))%(2*Math.PI))}Ye&&!nn&&(Ye.update(s),Ye.running&&Ze&&Ze.revision===Ks&&(Hu+=s)>.4&&(Hu=0,ce.refreshTemps(!ce.ventChanged),ce.ventChanged=!1,(e=ce.updateDust)==null||e.call(ce)),ce&&Ze&&Ye.mapHeat(ce.stats)),Ze&&wv(Ze.root,Ye,ce),ii.render(sn,Zt)}nn||rd();addEventListener("resize",()=>{Zt.aspect=zn.clientWidth/zn.clientHeight,Zt.updateProjectionMatrix(),ii.setSize(zn.clientWidth,zn.clientHeight),xc()});
