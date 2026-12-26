(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ja="160",Li={ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_d=0,Rc=1,xd=2,Yu=1,vd=2,Fn=3,Hn=0,Zt=1,jt=2,ti=0,xi=1,Cc=2,Lc=3,Pc=4,yd=5,mi=100,Md=101,bd=102,Ic=103,Nc=104,Sd=200,Ed=201,Td=202,wd=203,ma=204,ga=205,Ad=206,Rd=207,Cd=208,Ld=209,Pd=210,Id=211,Nd=212,Dd=213,Ud=214,Od=0,Fd=1,kd=2,Wr=3,zd=4,Bd=5,Hd=6,Gd=7,Zu=0,Vd=1,Wd=2,ni=0,Xd=1,qd=2,jd=3,Yd=4,Zd=5,Kd=6,Dc="attached",$d="detached",Ku=300,is=301,ss=302,_a=303,xa=304,co=306,rs=1e3,ln=1001,Xr=1002,Pt=1003,va=1004,Hr=1005,Vt=1006,$u=1007,bi=1008,ii=1009,Jd=1010,Qd=1011,Ya=1012,Ju=1013,Qn=1014,kn=1015,Ws=1016,Qu=1017,eh=1018,vi=1020,ef=1021,un=1023,tf=1024,nf=1025,yi=1026,os=1027,sf=1028,th=1029,rf=1030,nh=1031,ih=1033,So=33776,Eo=33777,To=33778,wo=33779,Uc=35840,Oc=35841,Fc=35842,kc=35843,sh=36196,zc=37492,Bc=37496,Hc=37808,Gc=37809,Vc=37810,Wc=37811,Xc=37812,qc=37813,jc=37814,Yc=37815,Zc=37816,Kc=37817,$c=37818,Jc=37819,Qc=37820,el=37821,Ao=36492,tl=36494,nl=36495,of=36283,il=36284,sl=36285,rl=36286,Xs=2300,as=2301,Ro=2302,ol=2400,al=2401,cl=2402,af=2500,cf=0,rh=1,ya=2,oh=3e3,Mi=3001,lf=3200,uf=3201,ah=0,hf=1,hn="",dt="srgb",Et="srgb-linear",Za="display-p3",lo="display-p3-linear",qr="linear",ht="srgb",jr="rec709",Yr="p3",Ii=7680,ll=519,df=512,ff=513,pf=514,ch=515,mf=516,gf=517,_f=518,xf=519,Ma=35044,ul="300 es",ba=1035,zn=2e3,Zr=2001;class Ri{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hl=1234567;const Ns=Math.PI/180,cs=180/Math.PI;function dn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[s&255]+Ut[s>>8&255]+Ut[s>>16&255]+Ut[s>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function St(s,e,t){return Math.max(e,Math.min(t,s))}function Ka(s,e){return(s%e+e)%e}function vf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yf(s,e,t){return s!==e?(t-s)/(e-s):0}function Ds(s,e,t){return(1-t)*s+t*e}function Mf(s,e,t,n){return Ds(s,e,1-Math.exp(-t*n))}function bf(s,e=1){return e-Math.abs(Ka(s,e*2)-e)}function Sf(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ef(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Tf(s,e){return s+Math.floor(Math.random()*(e-s+1))}function wf(s,e){return s+Math.random()*(e-s)}function Af(s){return s*(.5-Math.random())}function Rf(s){s!==void 0&&(hl=s);let e=hl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cf(s){return s*Ns}function Lf(s){return s*cs}function Sa(s){return(s&s-1)===0&&s!==0}function Pf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Kr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function If(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function En(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const $a={DEG2RAD:Ns,RAD2DEG:cs,generateUUID:dn,clamp:St,euclideanModulo:Ka,mapLinear:vf,inverseLerp:yf,lerp:Ds,damp:Mf,pingpong:bf,smoothstep:Sf,smootherstep:Ef,randInt:Tf,randFloat:wf,randFloatSpread:Af,seededRandom:Rf,degToRad:Cf,radToDeg:Lf,isPowerOfTwo:Sa,ceilPowerOfTwo:Pf,floorPowerOfTwo:Kr,setQuaternionFromProperEuler:If,normalize:ct,denormalize:En};class ae{constructor(e=0,t=0){ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,n,i,r,o,a,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],v=i[1],x=i[4],y=i[7],E=i[2],M=i[5],T=i[8];return r[0]=o*_+a*v+c*E,r[3]=o*m+a*x+c*M,r[6]=o*p+a*y+c*T,r[1]=l*_+u*v+h*E,r[4]=l*m+u*x+h*M,r[7]=l*p+u*y+h*T,r[2]=d*_+f*v+g*E,r[5]=d*m+f*x+g*M,r[8]=d*p+f*y+g*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Co.makeScale(e,t)),this}rotate(e){return this.premultiply(Co.makeRotation(-e)),this}translate(e,t){return this.premultiply(Co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Co=new Ye;function lh(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nf(){const s=qs("canvas");return s.style.display="block",s}const dl={};function Us(s){s in dl||(dl[s]=!0,console.warn(s))}const fl=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),pl=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),or={[Et]:{transfer:qr,primaries:jr,toReference:s=>s,fromReference:s=>s},[dt]:{transfer:ht,primaries:jr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[lo]:{transfer:qr,primaries:Yr,toReference:s=>s.applyMatrix3(pl),fromReference:s=>s.applyMatrix3(fl)},[Za]:{transfer:ht,primaries:Yr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(pl),fromReference:s=>s.applyMatrix3(fl).convertLinearToSRGB()}},Df=new Set([Et,lo]),rt={enabled:!0,_workingColorSpace:Et,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Df.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;const n=or[e].toReference,i=or[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return or[s].primaries},getTransfer:function(s){return s===hn?qr:or[s].transfer}};function ts(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ni;class uh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ni===void 0&&(Ni=qs("canvas")),Ni.width=e.width,Ni.height=e.height;const n=Ni.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ni}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ts(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Uf=0;class hh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=dn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Po(i[o].image)):r.push(Po(i[o]))}else r=Po(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Po(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?uh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Of=0;class It extends Ri{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,n=ln,i=ln,r=Vt,o=bi,a=un,c=ii,l=It.DEFAULT_ANISOTROPY,u=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=dn(),this.name="",this.source=new hh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Mi?dt:hn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dt?Mi:oh}set encoding(e){Us("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Mi?dt:hn}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=Ku;It.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,n=0,i=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,y=(f+1)/2,E=(p+1)/2,M=(u+d)/4,T=(h+_)/4,R=(g+m)/4;return x>y&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=M/n,r=T/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=R/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=T/r,i=R/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ff extends Ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const i={width:e,height:t,depth:1};n.encoding!==void 0&&(Us("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Mi?dt:hn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new It(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new hh(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends Ff{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class dh extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fh extends It{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==d||l!==f||u!==g){let m=1-a;const p=c*d+l*f+u*g+h*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const E=Math.sqrt(x),M=Math.atan2(E,p*v);m=Math.sin(m*M)/E,a=Math.sin(a*M)/E}const y=a*v;if(c=c*m+d*y,l=l*m+f*y,u=u*m+g*y,h=h*m+_*y,m===1-a){const E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Io.copy(this).projectOnVector(e),this.sub(Io)}reflect(e){return this.sub(Io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Io=new P,ml=new wn;class Ft{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),cr.subVectors(this.max,bs),Di.subVectors(e.a,bs),Ui.subVectors(e.b,bs),Oi.subVectors(e.c,bs),Gn.subVectors(Ui,Di),Vn.subVectors(Oi,Ui),li.subVectors(Di,Oi);let t=[0,-Gn.z,Gn.y,0,-Vn.z,Vn.y,0,-li.z,li.y,Gn.z,0,-Gn.x,Vn.z,0,-Vn.x,li.z,0,-li.x,-Gn.y,Gn.x,0,-Vn.y,Vn.x,0,-li.y,li.x,0];return!No(t,Di,Ui,Oi,cr)||(t=[1,0,0,0,1,0,0,0,1],!No(t,Di,Ui,Oi,cr))?!1:(lr.crossVectors(Gn,Vn),t=[lr.x,lr.y,lr.z],No(t,Di,Ui,Oi,cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pn=[new P,new P,new P,new P,new P,new P,new P,new P],fn=new P,ar=new Ft,Di=new P,Ui=new P,Oi=new P,Gn=new P,Vn=new P,li=new P,bs=new P,cr=new P,lr=new P,ui=new P;function No(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ui.fromArray(s,r);const a=i.x*Math.abs(ui.x)+i.y*Math.abs(ui.y)+i.z*Math.abs(ui.z),c=e.dot(ui),l=t.dot(ui),u=n.dot(ui);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const kf=new Ft,Ss=new P,Do=new P;class An{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);const t=Ss.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ss,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Do.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(Do)),this.expandByPoint(Ss.copy(e.center).sub(Do))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new P,Uo=new P,ur=new P,Wn=new P,Oo=new P,hr=new P,Fo=new P;class gs{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Uo.copy(e).add(t).multiplyScalar(.5),ur.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Uo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ur),a=Wn.dot(this.direction),c=-Wn.dot(ur),l=Wn.lengthSq(),u=Math.abs(1-o*o);let h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Uo).addScaledVector(ur,d),f}intersectSphere(e,t){In.subVectors(e.center,this.origin);const n=In.dot(this.direction),i=In.dot(In)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,i,r){Oo.subVectors(t,e),hr.subVectors(n,e),Fo.crossVectors(Oo,hr);let o=this.direction.dot(Fo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,e);const c=a*this.direction.dot(hr.crossVectors(Wn,hr));if(c<0)return null;const l=a*this.direction.dot(Oo.cross(Wn));if(l<0||c+l>o)return null;const u=-a*Wn.dot(Fo);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,n,i,r,o,a,c,l,u,h,d,f,g,_,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,d,f,g,_,m)}set(e,t,n,i,r,o,a,c,l,u,h,d,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Fi.setFromMatrixColumn(e,0).length(),r=1/Fi.setFromMatrixColumn(e,1).length(),o=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,g=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,f=o*h,g=a*u,_=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-_*h}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zf,e,Bf)}lookAt(e,t,n){const i=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Xn.crossVectors(n,Jt),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Xn.crossVectors(n,Jt)),Xn.normalize(),dr.crossVectors(Jt,Xn),i[0]=Xn.x,i[4]=dr.x,i[8]=Jt.x,i[1]=Xn.y,i[5]=dr.y,i[9]=Jt.y,i[2]=Xn.z,i[6]=dr.z,i[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],x=n[7],y=n[11],E=n[15],M=i[0],T=i[4],R=i[8],b=i[12],S=i[1],N=i[5],B=i[9],V=i[13],I=i[2],F=i[6],L=i[10],k=i[14],H=i[3],G=i[7],j=i[11],z=i[15];return r[0]=o*M+a*S+c*I+l*H,r[4]=o*T+a*N+c*F+l*G,r[8]=o*R+a*B+c*L+l*j,r[12]=o*b+a*V+c*k+l*z,r[1]=u*M+h*S+d*I+f*H,r[5]=u*T+h*N+d*F+f*G,r[9]=u*R+h*B+d*L+f*j,r[13]=u*b+h*V+d*k+f*z,r[2]=g*M+_*S+m*I+p*H,r[6]=g*T+_*N+m*F+p*G,r[10]=g*R+_*B+m*L+p*j,r[14]=g*b+_*V+m*k+p*z,r[3]=v*M+x*S+y*I+E*H,r[7]=v*T+x*N+y*F+E*G,r[11]=v*R+x*B+y*L+E*j,r[15]=v*b+x*V+y*k+E*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*h-i*l*h-r*a*d+n*l*d+i*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*d+i*o*h-n*o*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=h*m*l-_*d*l+_*c*f-a*m*f-h*c*p+a*d*p,x=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,y=u*_*l-g*h*l+g*a*f-o*_*f-u*a*p+o*h*p,E=g*h*c-u*_*c-g*a*d+o*_*d+u*a*m-o*h*m,M=t*v+n*x+i*y+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/M;return e[0]=v*T,e[1]=(_*d*r-h*m*r-_*i*f+n*m*f+h*i*p-n*d*p)*T,e[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*p+n*c*p)*T,e[3]=(h*c*r-a*d*r-h*i*l+n*d*l+a*i*f-n*c*f)*T,e[4]=x*T,e[5]=(u*m*r-g*d*r+g*i*f-t*m*f-u*i*p+t*d*p)*T,e[6]=(g*c*r-o*m*r-g*i*l+t*m*l+o*i*p-t*c*p)*T,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*f+t*c*f)*T,e[8]=y*T,e[9]=(g*h*r-u*_*r-g*n*f+t*_*f+u*n*p-t*h*p)*T,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*T,e[12]=E*T,e[13]=(u*_*i-g*h*i+g*n*d-t*_*d-u*n*m+t*h*m)*T,e[14]=(g*a*i-o*_*i-g*n*c+t*_*c+o*n*m-t*a*m)*T,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*d+t*a*d)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,_=o*u,m=o*h,p=a*h,v=c*l,x=c*u,y=c*h,E=n.x,M=n.y,T=n.z;return i[0]=(1-(_+p))*E,i[1]=(f+y)*E,i[2]=(g-x)*E,i[3]=0,i[4]=(f-y)*M,i[5]=(1-(d+p))*M,i[6]=(m+v)*M,i[7]=0,i[8]=(g+x)*T,i[9]=(m-v)*T,i[10]=(1-(d+_))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Fi.set(i[0],i[1],i[2]).length();const o=Fi.set(i[4],i[5],i[6]).length(),a=Fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],pn.copy(this);const l=1/r,u=1/o,h=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,t.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=zn){const c=this.elements,l=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===zn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Zr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=zn){const c=this.elements,l=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*l,f=(n+i)*u;let g,_;if(a===zn)g=(o+r)*h,_=-2*h;else if(a===Zr)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fi=new P,pn=new He,zf=new P(0,0,0),Bf=new P(1,1,1),Xn=new P,dr=new P,Jt=new P,gl=new He,_l=new wn;class uo{constructor(e=0,t=0,n=0,i=uo.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _l.setFromEuler(this),this.setFromQuaternion(_l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}uo.DEFAULT_ORDER="XYZ";class Ja{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hf=0;const xl=new P,ki=new wn,Nn=new He,fr=new P,Es=new P,Gf=new P,Vf=new wn,vl=new P(1,0,0),yl=new P(0,1,0),Ml=new P(0,0,1),Wf={type:"added"},Xf={type:"removed"};class mt extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();const e=new P,t=new uo,n=new wn,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new He},normalMatrix:{value:new Ye}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(vl,e)}rotateY(e){return this.rotateOnAxis(yl,e)}rotateZ(e){return this.rotateOnAxis(Ml,e)}translateOnAxis(e,t){return xl.copy(e).applyQuaternion(this.quaternion),this.position.add(xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vl,e)}translateY(e){return this.translateOnAxis(yl,e)}translateZ(e){return this.translateOnAxis(Ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fr.copy(e):fr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Es,fr,this.up):Nn.lookAt(fr,Es,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),ki.setFromRotationMatrix(Nn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Wf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xf)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++){const a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}mt.DEFAULT_UP=new P(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new P,Dn=new P,ko=new P,Un=new P,zi=new P,Bi=new P,bl=new P,zo=new P,Bo=new P,Ho=new P;let pr=!1;class gn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),mn.subVectors(e,t),i.cross(mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){mn.subVectors(i,t),Dn.subVectors(n,t),ko.subVectors(e,t);const o=mn.dot(mn),a=mn.dot(Dn),c=mn.dot(ko),l=Dn.dot(Dn),u=Dn.dot(ko),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getUV(e,t,n,i,r,o,a,c){return pr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pr=!0),this.getInterpolation(e,t,n,i,r,o,a,c)}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(o,Un.y),c.addScaledVector(a,Un.z),c)}static isFrontFacing(e,t,n,i){return mn.subVectors(n,t),Dn.subVectors(e,t),mn.cross(Dn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),mn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return pr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),pr=!0),gn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return gn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;zi.subVectors(i,n),Bi.subVectors(r,n),zo.subVectors(e,n);const c=zi.dot(zo),l=Bi.dot(zo);if(c<=0&&l<=0)return t.copy(n);Bo.subVectors(e,i);const u=zi.dot(Bo),h=Bi.dot(Bo);if(u>=0&&h<=u)return t.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(zi,o);Ho.subVectors(e,r);const f=zi.dot(Ho),g=Bi.dot(Ho);if(g>=0&&f<=g)return t.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Bi,a);const m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return bl.subVectors(r,i),a=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(bl,a);const p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(zi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},mr={h:0,s:0,l:0};function Go(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class we{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=Ka(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Go(o,r,e+1/3),this.g=Go(o,r,e),this.b=Go(o,r,e-1/3)}return rt.toWorkingColorSpace(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){const n=ph[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Lo(e.r),this.g=Lo(e.g),this.b=Lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return rt.fromWorkingColorSpace(Ot.copy(this),e),Math.round(St(Ot.r*255,0,255))*65536+Math.round(St(Ot.g*255,0,255))*256+Math.round(St(Ot.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(Ot.copy(this),t);const n=Ot.r,i=Ot.g,r=Ot.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=dt){rt.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,n=Ot.g,i=Ot.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(mr);const n=Ds(qn.h,mr.h,t),i=Ds(qn.s,mr.s,t),r=Ds(qn.l,mr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new we;we.NAMES=ph;let qf=0;class Tn extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=dn(),this.name="",this.type="Material",this.blending=xi,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=ga,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==Hn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ga&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xt extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new P,gr=new ae;class ft{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ma,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXY(t,gr.x,gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ma&&(e.usage=this.usage),e}}class mh extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class gh extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}}let jf=0;const on=new He,Vo=new mt,Hi=new P,Qt=new Ft,Ts=new Ft,Ct=new P;class pt extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=dn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lh(e)?gh:mh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return on.makeRotationFromQuaternion(e),this.applyMatrix4(on),this}rotateX(e){return on.makeRotationX(e),this.applyMatrix4(on),this}rotateY(e){return on.makeRotationY(e),this.applyMatrix4(on),this}rotateZ(e){return on.makeRotationZ(e),this.applyMatrix4(on),this}translate(e,t,n){return on.makeTranslation(e,t,n),this.applyMatrix4(on),this}scale(e,t,n){return on.makeScale(e,t,n),this.applyMatrix4(on),this}lookAt(e){return Vo.lookAt(e),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=[];for(let n=0,i=e.length;n<i;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new st(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ft);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(Qt.min,Ts.min),Qt.expandByPoint(Ct),Ct.addVectors(Qt.max,Ts.max),Qt.expandByPoint(Ct)):(Qt.expandByPoint(Ts.min),Qt.expandByPoint(Ts.max))}Qt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ct.fromBufferAttribute(a,l),c&&(Hi.fromBufferAttribute(e,l),Ct.add(Hi)),i=Math.max(i,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*a),4));const c=this.getAttribute("tangent").array,l=[],u=[];for(let S=0;S<a;S++)l[S]=new P,u[S]=new P;const h=new P,d=new P,f=new P,g=new ae,_=new ae,m=new ae,p=new P,v=new P;function x(S,N,B){h.fromArray(i,S*3),d.fromArray(i,N*3),f.fromArray(i,B*3),g.fromArray(o,S*2),_.fromArray(o,N*2),m.fromArray(o,B*2),d.sub(h),f.sub(h),_.sub(g),m.sub(g);const V=1/(_.x*m.y-m.x*_.y);isFinite(V)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(V),v.copy(f).multiplyScalar(_.x).addScaledVector(d,-m.x).multiplyScalar(V),l[S].add(p),l[N].add(p),l[B].add(p),u[S].add(v),u[N].add(v),u[B].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let S=0,N=y.length;S<N;++S){const B=y[S],V=B.start,I=B.count;for(let F=V,L=V+I;F<L;F+=3)x(n[F+0],n[F+1],n[F+2])}const E=new P,M=new P,T=new P,R=new P;function b(S){T.fromArray(r,S*3),R.copy(T);const N=l[S];E.copy(N),E.sub(T.multiplyScalar(T.dot(N))).normalize(),M.crossVectors(R,N);const V=M.dot(u[S])<0?-1:1;c[S*4]=E.x,c[S*4+1]=E.y,c[S*4+2]=E.z,c[S*4+3]=V}for(let S=0,N=y.length;S<N;++S){const B=y[S],V=B.start,I=B.count;for(let F=V,L=V+I;F<L;F+=3)b(n[F+0]),b(n[F+1]),b(n[F+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new ft(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sl=new He,hi=new gs,_r=new An,El=new P,Gi=new P,Vi=new P,Wi=new P,Wo=new P,xr=new P,vr=new ae,yr=new ae,Mr=new ae,Tl=new P,wl=new P,Al=new P,br=new P,Sr=new P;class et extends mt{constructor(e=new pt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(Wo.fromBufferAttribute(h,e),o?xr.addScaledVector(Wo,u):xr.addScaledVector(Wo.sub(t),u))}t.add(xr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(_r.containsPoint(hi.origin)===!1&&(hi.intersectSphere(_r,El)===null||hi.origin.distanceToSquared(El)>(e.far-e.near)**2))&&(Sl.copy(r).invert(),hi.copy(e.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=x;y<E;y+=3){const M=a.getX(y),T=a.getX(y+1),R=a.getX(y+2);i=Er(this,p,e,n,l,u,h,M,T,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=Er(this,o,e,n,l,u,h,v,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=x;y<E;y+=3){const M=y,T=y+1,R=y+2;i=Er(this,p,e,n,l,u,h,M,T,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,x=m+1,y=m+2;i=Er(this,o,e,n,l,u,h,v,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function Yf(s,e,t,n,i,r,o,a){let c;if(e.side===Zt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Hn,a),c===null)return null;Sr.copy(a),Sr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Sr);return l<t.near||l>t.far?null:{distance:l,point:Sr.clone(),object:s}}function Er(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Gi),s.getVertexPosition(c,Vi),s.getVertexPosition(l,Wi);const u=Yf(s,e,t,n,Gi,Vi,Wi,br);if(u){i&&(vr.fromBufferAttribute(i,a),yr.fromBufferAttribute(i,c),Mr.fromBufferAttribute(i,l),u.uv=gn.getInterpolation(br,Gi,Vi,Wi,vr,yr,Mr,new ae)),r&&(vr.fromBufferAttribute(r,a),yr.fromBufferAttribute(r,c),Mr.fromBufferAttribute(r,l),u.uv1=gn.getInterpolation(br,Gi,Vi,Wi,vr,yr,Mr,new ae),u.uv2=u.uv1),o&&(Tl.fromBufferAttribute(o,a),wl.fromBufferAttribute(o,c),Al.fromBufferAttribute(o,l),u.normal=gn.getInterpolation(br,Gi,Vi,Wi,Tl,wl,Al,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new P,materialIndex:0};gn.getNormal(Gi,Vi,Wi,h.normal),u.face=h}return u}class _n extends pt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function g(_,m,p,v,x,y,E,M,T,R,b){const S=y/T,N=E/R,B=y/2,V=E/2,I=M/2,F=T+1,L=R+1;let k=0,H=0;const G=new P;for(let j=0;j<L;j++){const z=j*N-V;for(let J=0;J<F;J++){const W=J*S-B;G[_]=W*v,G[m]=z*x,G[p]=I,l.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[p]=M>0?1:-1,u.push(G.x,G.y,G.z),h.push(J/T),h.push(1-j/R),k+=1}}for(let j=0;j<R;j++)for(let z=0;z<T;z++){const J=d+z+F*j,W=d+z+F*(j+1),$=d+(z+1)+F*(j+1),le=d+(z+1)+F*j;c.push(J,W,le),c.push(W,$,le),H+=6}a.addGroup(f,H,b),f+=H,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ls(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(s){const e={};for(let t=0;t<s.length;t++){const n=ls(s[t]);for(const i in n)e[i]=n[i]}return e}function Zf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function _h(s){return s.getRenderTarget()===null?s.outputColorSpace:rt.workingColorSpace}const Kf={clone:ls,merge:Gt};var $f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class xh extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Wt extends xh{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xi=-90,qi=1;class Qf extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Wt(Xi,qi,e,t);i.layers=this.layers,this.add(i);const r=new Wt(Xi,qi,e,t);r.layers=this.layers,this.add(r);const o=new Wt(Xi,qi,e,t);o.layers=this.layers,this.add(o);const a=new Wt(Xi,qi,e,t);a.layers=this.layers,this.add(a);const c=new Wt(Xi,qi,e,t);c.layers=this.layers,this.add(c);const l=new Wt(Xi,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class vh extends It{constructor(e,t,n,i,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:is,super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ep extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Us("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Mi?dt:hn),this.texture=new vh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _n(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:ti});r.uniforms.tEquirect.value=t;const o=new et(i,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=Vt),new Qf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Xo=new P,tp=new P,np=new Ye;class $n{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Xo.subVectors(n,t).cross(tp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Xo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||np.getNormalMatrix(e),i=this.coplanarPoint(Xo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new An,Tr=new P;class Qa{constructor(e=new $n,t=new $n,n=new $n,i=new $n,r=new $n,o=new $n){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],v=i[13],x=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,m-f,y-p).normalize(),n[1].setComponents(c+r,d+l,m+f,y+p).normalize(),n[2].setComponents(c+o,d+u,m+g,y+v).normalize(),n[3].setComponents(c-o,d-u,m-g,y-v).normalize(),n[4].setComponents(c-a,d-h,m-_,y-x).normalize(),t===zn)n[5].setComponents(c+a,d+h,m+_,y+x).normalize();else if(t===Zr)n[5].setComponents(a,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(e){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(e.matrixWorld),this.intersectsSphere(di)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Tr.x=i.normal.x>0?e.max.x:e.min.x,Tr.y=i.normal.y>0?e.max.y:e.min.y,Tr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ip(s,e){const t=e.isWebGL2,n=new WeakMap;function i(l,u){const h=l.array,d=l.usage,f=h.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=s.FLOAT;else if(h instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=s.SHORT;else if(h instanceof Uint32Array)_=s.UNSIGNED_INT;else if(h instanceof Int32Array)_=s.INT;else if(h instanceof Int8Array)_=s.BYTE;else if(h instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,u,h){const d=u.array,f=u._updateRange,g=u.updateRanges;if(s.bindBuffer(h,l),f.count===-1&&g.length===0&&s.bufferSubData(h,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){const p=g[_];t?s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}f.count!==-1&&(t?s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=n.get(l);u&&(s.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);if(h===void 0)n.set(l,i(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,l,u),h.version=l.version}}return{get:o,remove:a,update:c}}class Qs extends pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const v=p*d-o;for(let x=0;x<l;x++){const y=x*h-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const x=v+l*p,y=v+l*(p+1),E=v+1+l*(p+1),M=v+1+l*p;f.push(x,y,M),f.push(y,E,M)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.width,e.height,e.widthSegments,e.heightSegments)}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`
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
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`struct PhysicalMaterial {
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Ge={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:cp,alphatest_pars_fragment:lp,aomap_fragment:up,aomap_pars_fragment:hp,batching_pars_vertex:dp,batching_vertex:fp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:_p,bumpmap_pars_fragment:xp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:bp,color_fragment:Sp,color_pars_fragment:Ep,color_pars_vertex:Tp,color_vertex:wp,common:Ap,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Pp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Np,colorspace_fragment:Dp,colorspace_pars_fragment:Up,envmap_fragment:Op,envmap_common_pars_fragment:Fp,envmap_pars_fragment:kp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:$p,envmap_vertex:Bp,fog_vertex:Hp,fog_pars_vertex:Gp,fog_fragment:Vp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_fragment:qp,lightmap_pars_fragment:jp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Zp,lights_pars_begin:Kp,lights_toon_fragment:Jp,lights_toon_pars_fragment:Qp,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:um,map_fragment:hm,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphcolor_vertex:_m,morphnormal_vertex:xm,morphtarget_pars_vertex:vm,morphtarget_vertex:ym,normal_fragment_begin:Mm,normal_fragment_maps:bm,normal_pars_fragment:Sm,normal_pars_vertex:Em,normal_vertex:Tm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Lm,opaque_fragment:Pm,packing:Im,premultiplied_alpha_fragment:Nm,project_vertex:Dm,dithering_fragment:Um,dithering_pars_fragment:Om,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Bm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Gm,skinbase_vertex:Vm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:jm,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:Km,transmission_fragment:$m,transmission_pars_fragment:Jm,uv_pars_fragment:Qm,uv_pars_vertex:eg,uv_vertex:tg,worldpos_vertex:ng,background_vert:ig,background_frag:sg,backgroundCube_vert:rg,backgroundCube_frag:og,cube_vert:ag,cube_frag:cg,depth_vert:lg,depth_frag:ug,distanceRGBA_vert:hg,distanceRGBA_frag:dg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:_g,meshbasic_frag:xg,meshlambert_vert:vg,meshlambert_frag:yg,meshmatcap_vert:Mg,meshmatcap_frag:bg,meshnormal_vert:Sg,meshnormal_frag:Eg,meshphong_vert:Tg,meshphong_frag:wg,meshphysical_vert:Ag,meshphysical_frag:Rg,meshtoon_vert:Cg,meshtoon_frag:Lg,points_vert:Pg,points_frag:Ig,shadow_vert:Ng,shadow_frag:Dg,sprite_vert:Ug,sprite_frag:Og},xe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},bn={basic:{uniforms:Gt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Gt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new we(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Gt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Gt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Gt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new we(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Gt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Gt([xe.points,xe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Gt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Gt([xe.common,xe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Gt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Gt([xe.sprite,xe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Gt([xe.common,xe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Gt([xe.lights,xe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};bn.physical={uniforms:Gt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const wr={r:0,b:0,g:0};function Fg(s,e,t,n,i,r,o){const a=new we(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(m,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?_(a,c):x&&x.isColor&&(_(x,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===co)?(u===void 0&&(u=new et(new _n(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:ls(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=rt.getTransfer(x.colorSpace)!==ht,(h!==x||d!==x.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new et(new Qs(2,2),new si({name:"BackgroundMaterial",uniforms:ls(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=rt.getTransfer(x.colorSpace)!==ht,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,p){m.getRGB(wr,_h(s)),n.buffers.color.setClear(wr.r,wr.g,wr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,_(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(a,c)},render:g}}function kg(s,e,t,n){const i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null);let l=c,u=!1;function h(I,F,L,k,H){let G=!1;if(o){const j=_(k,L,F);l!==j&&(l=j,f(l.object)),G=p(I,k,L,H),G&&v(I,k,L,H)}else{const j=F.wireframe===!0;(l.geometry!==k.id||l.program!==L.id||l.wireframe!==j)&&(l.geometry=k.id,l.program=L.id,l.wireframe=j,G=!0)}H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(G||u)&&(u=!1,R(I,F,L,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(I){return n.isWebGL2?s.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?s.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function _(I,F,L){const k=L.wireframe===!0;let H=a[I.id];H===void 0&&(H={},a[I.id]=H);let G=H[F.id];G===void 0&&(G={},H[F.id]=G);let j=G[k];return j===void 0&&(j=m(d()),G[k]=j),j}function m(I){const F=[],L=[],k=[];for(let H=0;H<i;H++)F[H]=0,L[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:k,object:I,attributes:{},index:null}}function p(I,F,L,k){const H=l.attributes,G=F.attributes;let j=0;const z=L.getAttributes();for(const J in z)if(z[J].location>=0){const $=H[J];let le=G[J];if(le===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(le=I.instanceColor)),$===void 0||$.attribute!==le||le&&$.data!==le.data)return!0;j++}return l.attributesNum!==j||l.index!==k}function v(I,F,L,k){const H={},G=F.attributes;let j=0;const z=L.getAttributes();for(const J in z)if(z[J].location>=0){let $=G[J];$===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&($=I.instanceColor));const le={};le.attribute=$,$&&$.data&&(le.data=$.data),H[J]=le,j++}l.attributes=H,l.attributesNum=j,l.index=k}function x(){const I=l.newAttributes;for(let F=0,L=I.length;F<L;F++)I[F]=0}function y(I){E(I,0)}function E(I,F){const L=l.newAttributes,k=l.enabledAttributes,H=l.attributeDivisors;L[I]=1,k[I]===0&&(s.enableVertexAttribArray(I),k[I]=1),H[I]!==F&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,F),H[I]=F)}function M(){const I=l.newAttributes,F=l.enabledAttributes;for(let L=0,k=F.length;L<k;L++)F[L]!==I[L]&&(s.disableVertexAttribArray(L),F[L]=0)}function T(I,F,L,k,H,G,j){j===!0?s.vertexAttribIPointer(I,F,L,H,G):s.vertexAttribPointer(I,F,L,k,H,G)}function R(I,F,L,k){if(n.isWebGL2===!1&&(I.isInstancedMesh||k.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();const H=k.attributes,G=L.getAttributes(),j=F.defaultAttributeValues;for(const z in G){const J=G[z];if(J.location>=0){let W=H[z];if(W===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){const $=W.normalized,le=W.itemSize,de=t.get(W);if(de===void 0)continue;const ue=de.buffer,Ae=de.type,Re=de.bytesPerElement,Me=n.isWebGL2===!0&&(Ae===s.INT||Ae===s.UNSIGNED_INT||W.gpuType===Ju);if(W.isInterleavedBufferAttribute){const Ee=W.data,U=Ee.stride,fe=W.offset;if(Ee.isInstancedInterleavedBuffer){for(let Q=0;Q<J.locationSize;Q++)E(J.location+Q,Ee.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Q=0;Q<J.locationSize;Q++)y(J.location+Q);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let Q=0;Q<J.locationSize;Q++)T(J.location+Q,le/J.locationSize,Ae,$,U*Re,(fe+le/J.locationSize*Q)*Re,Me)}else{if(W.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)E(J.location+Ee,W.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ee=0;Ee<J.locationSize;Ee++)y(J.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let Ee=0;Ee<J.locationSize;Ee++)T(J.location+Ee,le/J.locationSize,Ae,$,le*Re,le/J.locationSize*Ee*Re,Me)}}else if(j!==void 0){const $=j[z];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(J.location,$);break;case 3:s.vertexAttrib3fv(J.location,$);break;case 4:s.vertexAttrib4fv(J.location,$);break;default:s.vertexAttrib1fv(J.location,$)}}}}M()}function b(){B();for(const I in a){const F=a[I];for(const L in F){const k=F[L];for(const H in k)g(k[H].object),delete k[H];delete F[L]}delete a[I]}}function S(I){if(a[I.id]===void 0)return;const F=a[I.id];for(const L in F){const k=F[L];for(const H in k)g(k[H].object),delete k[H];delete F[L]}delete a[I.id]}function N(I){for(const F in a){const L=a[F];if(L[I.id]===void 0)continue;const k=L[I.id];for(const H in k)g(k[H].object),delete k[H];delete L[I.id]}}function B(){V(),u=!0,l!==c&&(l=c,f(l.object))}function V(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:B,resetDefaultState:V,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:y,disableUnusedAttributes:M}}function zg(s,e,t,n){const i=n.isWebGL2;let r;function o(u){r=u}function a(u,h){s.drawArrays(r,u,h),t.update(h,r,1)}function c(u,h,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,u,h,d),t.update(h,r,d)}function l(u,h,d){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Bg(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext";let a=t.precision!==void 0?t.precision:"highp";const c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);const l=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,y=o||e.has("OES_texture_float"),E=x&&y,M=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:y,floatVertexTextures:E,maxSamples:M}}function Hg(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new $n,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):l();else{const v=r?0:n,x=v*4;let y=p.clippingState||null;c.value=y,y=u(g,d,x,f);for(let E=0;E!==x;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=f;x!==_;++x,y+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Gg(s){let e=new WeakMap;function t(o,a){return a===_a?o.mapping=is:a===xa&&(o.mapping=ss),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===_a||a===xa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ep(c.height/2);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class ec extends xh{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Zi=4,Rl=[.125,.215,.35,.446,.526,.582],gi=20,qo=new ec,Cl=new we;let jo=null,Yo=0,Zo=0;const pi=(1+Math.sqrt(5))/2,ji=1/pi,Ll=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,pi,ji),new P(0,pi,-ji),new P(ji,0,pi),new P(-ji,0,pi),new P(pi,ji,0),new P(-pi,ji,0)];class Pl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){jo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jo,Yo,Zo),e.scissorTest=!1,Ar(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jo=this._renderer.getRenderTarget(),Yo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Ws,format:un,colorSpace:Et,depthBuffer:!1},i=Il(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Il(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vg(r)),this._blurMaterial=Wg(r,e,t)}return i}_compileMaterial(e){const t=new et(this._lodPlanes[0],e);this._renderer.compile(t,qo)}_sceneToCubeUV(e,t,n,i){const a=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Cl),u.toneMapping=ni,u.autoClear=!1;const f=new Xt({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new et(new _n,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Cl),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;Ar(i,v*x,p>2?x:0,x,x),u.setRenderTarget(i),_&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===is||e.mapping===ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ar(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,qo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){const r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Ll[(i-1)%Ll.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new et(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gi-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):gi;m>gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const p=[];let v=0;for(let T=0;T<gi;++T){const R=T/_,b=Math.exp(-R*R/2);p.push(b),T===0?v+=b:T<m&&(v+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const y=this._sizeLods[i],E=3*y*(i>x-Zi?i-x+Zi:0),M=4*(this._cubeSize-y);Ar(t,E,M,3*y,2*y),c.setRenderTarget(t),c.render(h,qo)}}function Vg(s){const e=[],t=[],n=[];let i=s;const r=s-Zi+1+Rl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Zi?c=Rl[o-s+Zi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let M=0;M<f;M++){const T=M%3*2/3-1,R=M>2?0:-1,b=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];v.set(b,_*g*M),x.set(d,m*g*M);const S=[M,M,M,M,M,M];y.set(S,p*g*M)}const E=new pt;E.setAttribute("position",new ft(v,_)),E.setAttribute("uv",new ft(x,m)),E.setAttribute("faceIndex",new ft(y,p)),e.push(E),i>Zi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Il(s,e,t){const n=new Si(s,e,t);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Wg(s,e,t){const n=new Float32Array(gi),i=new P(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:tc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Nl(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Dl(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function tc(){return`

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
	`}function Xg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===_a||c===xa,u=c===is||c===ss;if(l||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new Pl(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{const h=a.image;if(l&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new Pl(s));const d=l?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function qg(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jg(s,e,t,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const g in d)e.update(d[g],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function l(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let x=0,y=v.length;x<y;x+=3){const E=v[x+0],M=v[x+1],T=v[x+2];d.push(E,M,M,T,T,E)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const E=x+0,M=x+1,T=x+2;d.push(E,M,M,T,T,E)}}else return;const m=new(lh(d)?gh:mh)(d,1);m.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Yg(s,e,t,n){const i=n.isWebGL2;let r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function u(f,g){s.drawElements(r,g,a,f*c),t.update(g,r,1)}function h(f,g,_){if(_===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*c,_),t.update(g,r,_)}function d(f,g,_){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,_);let p=0;for(let v=0;v<_;v++)p+=g[v];t.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function Zg(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Kg(s,e){return s[0]-e[0]}function $g(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Jg(s,e,t){const n={},i=new Float32Array(8),r=new WeakMap,o=new lt,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,u,h){const d=l.morphTargetInfluences;if(e.isWebGL2===!0){const f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0;let _=r.get(u);if(_===void 0||_.count!==g){let I=function(){B.dispose(),r.delete(u),u.removeEventListener("dispose",I)};_!==void 0&&_.texture.dispose();const v=u.morphAttributes.position!==void 0,x=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,E=u.morphAttributes.position||[],M=u.morphAttributes.normal||[],T=u.morphAttributes.color||[];let R=0;v===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let b=u.attributes.position.count*R,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const N=new Float32Array(b*S*4*g),B=new dh(N,b,S,g);B.type=kn,B.needsUpdate=!0;const V=R*4;for(let F=0;F<g;F++){const L=E[F],k=M[F],H=T[F],G=b*S*4*F;for(let j=0;j<L.count;j++){const z=j*V;v===!0&&(o.fromBufferAttribute(L,j),N[G+z+0]=o.x,N[G+z+1]=o.y,N[G+z+2]=o.z,N[G+z+3]=0),x===!0&&(o.fromBufferAttribute(k,j),N[G+z+4]=o.x,N[G+z+5]=o.y,N[G+z+6]=o.z,N[G+z+7]=0),y===!0&&(o.fromBufferAttribute(H,j),N[G+z+8]=o.x,N[G+z+9]=o.y,N[G+z+10]=o.z,N[G+z+11]=H.itemSize===4?o.w:1)}}_={count:g,texture:B,size:new ae(b,S)},r.set(u,_),u.addEventListener("dispose",I)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];const p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",p),h.getUniforms().setValue(s,"morphTargetInfluences",d),h.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{const f=d===void 0?0:d.length;let g=n[u.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[u.id]=g}for(let x=0;x<f;x++){const y=g[x];y[0]=x,y[1]=d[x]}g.sort($g);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(Kg);const _=u.morphAttributes.position,m=u.morphAttributes.normal;let p=0;for(let x=0;x<8;x++){const y=a[x],E=y[0],M=y[1];E!==Number.MAX_SAFE_INTEGER&&M?(_&&u.getAttribute("morphTarget"+x)!==_[E]&&u.setAttribute("morphTarget"+x,_[E]),m&&u.getAttribute("morphNormal"+x)!==m[E]&&u.setAttribute("morphNormal"+x,m[E]),i[x]=M,p+=M):(_&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),m&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),i[x]=0)}const v=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(s,"morphTargetBaseInfluence",v),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function Qg(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class Mh extends It{constructor(e,t,n,i,r,o,a,c,l,u){if(u=u!==void 0?u:yi,u!==yi&&u!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===yi&&(n=Qn),n===void 0&&u===os&&(n=vi),super(null,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Pt,this.minFilter=c!==void 0?c:Pt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const bh=new It,Sh=new Mh(1,1);Sh.compareFunction=ch;const Eh=new dh,Th=new fh,wh=new vh,Ul=[],Ol=[],Fl=new Float32Array(16),kl=new Float32Array(9),zl=new Float32Array(4);function _s(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ul[i];if(r===void 0&&(r=new Float32Array(i),Ul[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Tt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ho(s,e){let t=Ol[e];t===void 0&&(t=new Int32Array(e),Ol[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function e0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function t0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2fv(this.addr,e),wt(t,e)}}function n0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;s.uniform3fv(this.addr,e),wt(t,e)}}function i0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4fv(this.addr,e),wt(t,e)}}function s0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;zl.set(n),s.uniformMatrix2fv(this.addr,!1,zl),wt(t,n)}}function r0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;kl.set(n),s.uniformMatrix3fv(this.addr,!1,kl),wt(t,n)}}function o0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;Fl.set(n),s.uniformMatrix4fv(this.addr,!1,Fl),wt(t,n)}}function a0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function c0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2iv(this.addr,e),wt(t,e)}}function l0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;s.uniform3iv(this.addr,e),wt(t,e)}}function u0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4iv(this.addr,e),wt(t,e)}}function h0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function d0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2uiv(this.addr,e),wt(t,e)}}function f0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;s.uniform3uiv(this.addr,e),wt(t,e)}}function p0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4uiv(this.addr,e),wt(t,e)}}function m0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);const r=this.type===s.SAMPLER_2D_SHADOW?Sh:bh;t.setTexture2D(e||r,i)}function g0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Th,i)}function _0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||wh,i)}function x0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Eh,i)}function v0(s){switch(s){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return o0;case 5124:case 35670:return a0;case 35667:case 35671:return c0;case 35668:case 35672:return l0;case 35669:case 35673:return u0;case 5125:return h0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return x0}}function y0(s,e){s.uniform1fv(this.addr,e)}function M0(s,e){const t=_s(e,this.size,2);s.uniform2fv(this.addr,t)}function b0(s,e){const t=_s(e,this.size,3);s.uniform3fv(this.addr,t)}function S0(s,e){const t=_s(e,this.size,4);s.uniform4fv(this.addr,t)}function E0(s,e){const t=_s(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function T0(s,e){const t=_s(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function w0(s,e){const t=_s(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function A0(s,e){s.uniform1iv(this.addr,e)}function R0(s,e){s.uniform2iv(this.addr,e)}function C0(s,e){s.uniform3iv(this.addr,e)}function L0(s,e){s.uniform4iv(this.addr,e)}function P0(s,e){s.uniform1uiv(this.addr,e)}function I0(s,e){s.uniform2uiv(this.addr,e)}function N0(s,e){s.uniform3uiv(this.addr,e)}function D0(s,e){s.uniform4uiv(this.addr,e)}function U0(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||bh,r[o])}function O0(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Th,r[o])}function F0(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||wh,r[o])}function k0(s,e,t){const n=this.cache,i=e.length,r=ho(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Eh,r[o])}function z0(s){switch(s){case 5126:return y0;case 35664:return M0;case 35665:return b0;case 35666:return S0;case 35674:return E0;case 35675:return T0;case 35676:return w0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return L0;case 5125:return P0;case 36294:return I0;case 36295:return N0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return k0}}class B0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=v0(t.type)}}class H0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}}class G0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function Bl(s,e){s.seq.push(e),s.map[e.id]=e}function V0(s,e,t){const n=s.name,i=n.length;for(Ko.lastIndex=0;;){const r=Ko.exec(n),o=Ko.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Bl(t,l===void 0?new B0(a,s,e):new H0(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new G0(a),Bl(t,h)),t=h}}}class Gr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);V0(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Hl(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const W0=37297;let X0=0;function q0(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function j0(s){const e=rt.getPrimaries(rt.workingColorSpace),t=rt.getPrimaries(s);let n;switch(e===t?n="":e===Yr&&t===jr?n="LinearDisplayP3ToLinearSRGB":e===jr&&t===Yr&&(n="LinearSRGBToLinearDisplayP3"),s){case Et:case lo:return[n,"LinearTransferOETF"];case dt:case Za:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Gl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+q0(s.getShaderSource(e),o)}else return i}function Y0(s,e){const t=j0(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Z0(s,e){let t;switch(e){case Xd:t="Linear";break;case qd:t="Reinhard";break;case jd:t="OptimizedCineon";break;case Yd:t="ACESFilmic";break;case Kd:t="AgX";break;case Zd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function K0(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ki).join(`
`)}function $0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ki).join(`
`)}function J0(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Q0(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ki(s){return s!==""}function Vl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wl(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(s){return s.replace(e_,n_)}const t_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function n_(s,e){let t=Ge[e];if(t===void 0){const n=t_.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ea(t)}const i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(s){return s.replace(i_,s_)}function s_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ql(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function r_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yu?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===vd?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fn&&(e="SHADOWMAP_TYPE_VSM"),e}function o_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function a_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function c_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Zu:e="ENVMAP_BLENDING_MULTIPLY";break;case Vd:e="ENVMAP_BLENDING_MIX";break;case Wd:e="ENVMAP_BLENDING_ADD";break}return e}function l_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function u_(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=r_(t),l=o_(t),u=a_(t),h=c_(t),d=l_(t),f=t.isWebGL2?"":K0(t),g=$0(t),_=J0(r),m=i.createProgram();let p,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ki).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ki).join(`
`),v.length>0&&(v+=`
`)):(p=[ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ki).join(`
`),v=[f,ql(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?Ge.tonemapping_pars_fragment:"",t.toneMapping!==ni?Z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,Y0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ki).join(`
`)),o=Ea(o),o=Vl(o,t),o=Wl(o,t),a=Ea(a),a=Vl(a,t),a=Wl(a,t),o=Xl(o),a=Xl(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const y=x+p+o,E=x+v+a,M=Hl(i,i.VERTEX_SHADER,y),T=Hl(i,i.FRAGMENT_SHADER,E);i.attachShader(m,M),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function R(B){if(s.debug.checkShaderErrors){const V=i.getProgramInfoLog(m).trim(),I=i.getShaderInfoLog(M).trim(),F=i.getShaderInfoLog(T).trim();let L=!0,k=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(L=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,T);else{const H=Gl(i,M,"vertex"),G=Gl(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+V+`
`+H+`
`+G)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(I===""||F==="")&&(k=!1);k&&(B.diagnostics={runnable:L,programLog:V,vertexShader:{log:I,prefix:p},fragmentShader:{log:F,prefix:v}})}i.deleteShader(M),i.deleteShader(T),b=new Gr(i,m),S=Q0(i,m)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(m,W0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}let h_=0;class d_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new f_(e),t.set(e,n)),n}}class f_{constructor(e){this.id=h_++,this.code=e,this.usedTimes=0}}function p_(s,e,t,n,i,r,o){const a=new Ja,c=new d_,l=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return b===0?"uv":`uv${b}`}function m(b,S,N,B,V){const I=B.fog,F=V.geometry,L=b.isMeshStandardMaterial?B.environment:null,k=(b.isMeshStandardMaterial?t:e).get(b.envMap||L),H=k&&k.mapping===co?k.image.height:null,G=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,z=j!==void 0?j.length:0;let J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let W,$,le,de;if(G){const kt=bn[G];W=kt.vertexShader,$=kt.fragmentShader}else W=b.vertexShader,$=b.fragmentShader,c.update(b),le=c.getVertexShaderID(b),de=c.getFragmentShaderID(b);const ue=s.getRenderTarget(),Ae=V.isInstancedMesh===!0,Re=V.isBatchedMesh===!0,Me=!!b.map,Ee=!!b.matcap,U=!!k,fe=!!b.aoMap,Q=!!b.lightMap,oe=!!b.bumpMap,ee=!!b.normalMap,Ce=!!b.displacementMap,ye=!!b.emissiveMap,A=!!b.metalnessMap,w=!!b.roughnessMap,q=b.anisotropy>0,re=b.clearcoat>0,ne=b.iridescence>0,te=b.sheen>0,Te=b.transmission>0,ve=q&&!!b.anisotropyMap,be=re&&!!b.clearcoatMap,Ne=re&&!!b.clearcoatNormalMap,Fe=re&&!!b.clearcoatRoughnessMap,ie=ne&&!!b.iridescenceMap,Xe=ne&&!!b.iridescenceThicknessMap,D=te&&!!b.sheenColorMap,se=te&&!!b.sheenRoughnessMap,_e=!!b.specularMap,he=!!b.specularColorMap,Le=!!b.specularIntensityMap,qe=Te&&!!b.transmissionMap,Je=Te&&!!b.thicknessMap,Ve=!!b.gradientMap,ge=!!b.alphaMap,O=b.alphaTest>0,pe=!!b.alphaHash,me=!!b.extensions,De=!!F.attributes.uv1,Pe=!!F.attributes.uv2,nt=!!F.attributes.uv3;let it=ni;return b.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(it=s.toneMapping),{isWebGL2:u,shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:$,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Re,instancing:Ae,instancingColor:Ae&&V.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ue===null?s.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Et,map:Me,matcap:Ee,envMap:U,envMapMode:U&&k.mapping,envMapCubeUVHeight:H,aoMap:fe,lightMap:Q,bumpMap:oe,normalMap:ee,displacementMap:d&&Ce,emissiveMap:ye,normalMapObjectSpace:ee&&b.normalMapType===hf,normalMapTangentSpace:ee&&b.normalMapType===ah,metalnessMap:A,roughnessMap:w,anisotropy:q,anisotropyMap:ve,clearcoat:re,clearcoatMap:be,clearcoatNormalMap:Ne,clearcoatRoughnessMap:Fe,iridescence:ne,iridescenceMap:ie,iridescenceThicknessMap:Xe,sheen:te,sheenColorMap:D,sheenRoughnessMap:se,specularMap:_e,specularColorMap:he,specularIntensityMap:Le,transmission:Te,transmissionMap:qe,thicknessMap:Je,gradientMap:Ve,opaque:b.transparent===!1&&b.blending===xi,alphaMap:ge,alphaTest:O,alphaHash:pe,combine:b.combine,mapUv:Me&&_(b.map.channel),aoMapUv:fe&&_(b.aoMap.channel),lightMapUv:Q&&_(b.lightMap.channel),bumpMapUv:oe&&_(b.bumpMap.channel),normalMapUv:ee&&_(b.normalMap.channel),displacementMapUv:Ce&&_(b.displacementMap.channel),emissiveMapUv:ye&&_(b.emissiveMap.channel),metalnessMapUv:A&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:ve&&_(b.anisotropyMap.channel),clearcoatMapUv:be&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Ne&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:D&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:se&&_(b.sheenRoughnessMap.channel),specularMapUv:_e&&_(b.specularMap.channel),specularColorMapUv:he&&_(b.specularColorMap.channel),specularIntensityMapUv:Le&&_(b.specularIntensityMap.channel),transmissionMapUv:qe&&_(b.transmissionMap.channel),thicknessMapUv:Je&&_(b.thicknessMap.channel),alphaMapUv:ge&&_(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ee||q),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:De,vertexUv2s:Pe,vertexUv3s:nt,pointsUvs:V.isPoints===!0&&!!F.attributes.uv&&(Me||ge),fog:!!I,useFog:b.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:V.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Me&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jt,flipSided:b.side===Zt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:me&&b.extensions.derivatives===!0,extensionFragDepth:me&&b.extensions.fragDepth===!0,extensionDrawBuffers:me&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const N in b.defines)S.push(N),S.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(v(S,b),x(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function y(b){const S=g[b.type];let N;if(S){const B=bn[S];N=Kf.clone(B.uniforms)}else N=b.uniforms;return N}function E(b,S){let N;for(let B=0,V=l.length;B<V;B++){const I=l[B];if(I.cacheKey===S){N=I,++N.usedTimes;break}}return N===void 0&&(N=new u_(s,S,b,r),l.push(N)),N}function M(b){if(--b.usedTimes===0){const S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),b.destroy()}}function T(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:R}}function m_(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function g_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function jl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,g,_,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=m),e++,p}function a(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(h,d,f,g,_,m){const p=o(h,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||g_),n.length>1&&n.sort(d||jl),i.length>1&&i.sort(d||jl)}function u(){for(let h=e,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function __(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Yl,s.set(n,[o])):i>=r.length?(o=new Yl,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function x_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new we};break;case"SpotLight":t={position:new P,direction:new P,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function v_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let y_=0;function M_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function b_(s,e){const t=new x_,n=v_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new P);const r=new P,o=new He,a=new He;function c(u,h){let d=0,f=0,g=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let _=0,m=0,p=0,v=0,x=0,y=0,E=0,M=0,T=0,R=0,b=0;u.sort(M_);const S=h===!0?Math.PI:1;for(let B=0,V=u.length;B<V;B++){const I=u[B],F=I.color,L=I.intensity,k=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=F.r*L*S,f+=F.g*L*S,g+=F.b*L*S;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],L);b++}else if(I.isDirectionalLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*S),I.castShadow){const j=I.shadow,z=n.get(I);z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.directionalShadow[_]=z,i.directionalShadowMap[_]=H,i.directionalShadowMatrix[_]=I.shadow.matrix,y++}i.directional[_]=G,_++}else if(I.isSpotLight){const G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(F).multiplyScalar(L*S),G.distance=k,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[p]=G;const j=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,j.updateMatrices(I),I.castShadow&&R++),i.spotLightMatrix[p]=j.matrix,I.castShadow){const z=n.get(I);z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,i.spotShadow[p]=z,i.spotShadowMap[p]=H,M++}p++}else if(I.isRectAreaLight){const G=t.get(I);G.color.copy(F).multiplyScalar(L),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=G,v++}else if(I.isPointLight){const G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*S),G.distance=I.distance,G.decay=I.decay,I.castShadow){const j=I.shadow,z=n.get(I);z.shadowBias=j.bias,z.shadowNormalBias=j.normalBias,z.shadowRadius=j.radius,z.shadowMapSize=j.mapSize,z.shadowCameraNear=j.camera.near,z.shadowCameraFar=j.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=I.shadow.matrix,E++}i.point[m]=G,m++}else if(I.isHemisphereLight){const G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(L*S),G.groundColor.copy(I.groundColor).multiplyScalar(L*S),i.hemi[x]=G,x++}}v>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;const N=i.hash;(N.directionalLength!==_||N.pointLength!==m||N.spotLength!==p||N.rectAreaLength!==v||N.hemiLength!==x||N.numDirectionalShadows!==y||N.numPointShadows!==E||N.numSpotShadows!==M||N.numSpotMaps!==T||N.numLightProbes!==b)&&(i.directional.length=_,i.spot.length=p,i.rectArea.length=v,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,N.directionalLength=_,N.pointLength=m,N.spotLength=p,N.rectAreaLength=v,N.hemiLength=x,N.numDirectionalShadows=y,N.numPointShadows=E,N.numSpotShadows=M,N.numSpotMaps=T,N.numLightProbes=b,i.version=y_++)}function l(u,h){let d=0,f=0,g=0,_=0,m=0;const p=h.matrixWorldInverse;for(let v=0,x=u.length;v<x;v++){const y=u[v];if(y.isDirectionalLight){const E=i.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(y.isSpotLight){const E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(y.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){const E=i.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function Zl(s,e){const t=new b_(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(h){n.push(h)}function a(h){i.push(h)}function c(h){t.setup(n,h)}function l(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function S_(s,e){let t=new WeakMap;function n(r,o=0){const a=t.get(r);let c;return a===void 0?(c=new Zl(s,e),t.set(r,[c])):o>=a.length?(c=new Zl(s,e),a.push(c)):c=a[o],c}function i(){t=new WeakMap}return{get:n,dispose:i}}class E_ extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class T_ extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const w_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A_=`uniform sampler2D shadow_pass;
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
}`;function R_(s,e,t){let n=new Qa;const i=new ae,r=new ae,o=new lt,a=new E_({depthPacking:uf}),c=new T_,l={},u=t.maxTextureSize,h={[Hn]:Zt,[Zt]:Hn,[jt]:jt},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:w_,fragmentShader:A_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new pt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let p=this.type;this.render=function(M,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),B=s.state;B.setBlending(ti),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const V=p!==Fn&&this.type===Fn,I=p===Fn&&this.type!==Fn;for(let F=0,L=M.length;F<L;F++){const k=M[F],H=k.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const G=H.getFrameExtents();if(i.multiply(G),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/G.x),i.x=r.x*G.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/G.y),i.y=r.y*G.y,H.mapSize.y=r.y)),H.map===null||V===!0||I===!0){const z=this.type!==Fn?{minFilter:Pt,magFilter:Pt}:{};H.map!==null&&H.map.dispose(),H.map=new Si(i.x,i.y,z),H.map.texture.name=k.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const j=H.getViewportCount();for(let z=0;z<j;z++){const J=H.getViewport(z);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(o),H.updateMatrices(k,z),n=H.getFrustum(),y(T,R,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===Fn&&v(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,S,N)};function v(M,T){const R=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Si(i.x,i.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(T,null,R,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(T,null,R,f,_,null)}function x(M,T,R,b){let S=null;const N=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)S=N;else if(S=R.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const B=S.uuid,V=T.uuid;let I=l[B];I===void 0&&(I={},l[B]=I);let F=I[V];F===void 0&&(F=S.clone(),I[V]=F,T.addEventListener("dispose",E)),S=F}if(S.visible=T.visible,S.wireframe=T.wireframe,b===Fn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const B=s.properties.get(S);B.light=R}return S}function y(M,T,R,b,S){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===Fn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);const V=e.update(M),I=M.material;if(Array.isArray(I)){const F=V.groups;for(let L=0,k=F.length;L<k;L++){const H=F[L],G=I[H.materialIndex];if(G&&G.visible){const j=x(M,G,b,S);M.onBeforeShadow(s,M,T,R,V,j,H),s.renderBufferDirect(R,null,V,j,M,H),M.onAfterShadow(s,M,T,R,V,j,H)}}}else if(I.visible){const F=x(M,I,b,S);M.onBeforeShadow(s,M,T,R,V,F,null),s.renderBufferDirect(R,null,V,F,M,null),M.onAfterShadow(s,M,T,R,V,F,null)}}const B=M.children;for(let V=0,I=B.length;V<I;V++)y(B[V],T,R,b,S)}function E(M){M.target.removeEventListener("dispose",E);for(const R in l){const b=l[R],S=M.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}function C_(s,e,t){const n=t.isWebGL2;function i(){let O=!1;const pe=new lt;let me=null;const De=new lt(0,0,0,0);return{setMask:function(Pe){me!==Pe&&!O&&(s.colorMask(Pe,Pe,Pe,Pe),me=Pe)},setLocked:function(Pe){O=Pe},setClear:function(Pe,nt,it,At,kt){kt===!0&&(Pe*=At,nt*=At,it*=At),pe.set(Pe,nt,it,At),De.equals(pe)===!1&&(s.clearColor(Pe,nt,it,At),De.copy(pe))},reset:function(){O=!1,me=null,De.set(-1,0,0,0)}}}function r(){let O=!1,pe=null,me=null,De=null;return{setTest:function(Pe){Pe?Re(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(Pe){pe!==Pe&&!O&&(s.depthMask(Pe),pe=Pe)},setFunc:function(Pe){if(me!==Pe){switch(Pe){case Od:s.depthFunc(s.NEVER);break;case Fd:s.depthFunc(s.ALWAYS);break;case kd:s.depthFunc(s.LESS);break;case Wr:s.depthFunc(s.LEQUAL);break;case zd:s.depthFunc(s.EQUAL);break;case Bd:s.depthFunc(s.GEQUAL);break;case Hd:s.depthFunc(s.GREATER);break;case Gd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}me=Pe}},setLocked:function(Pe){O=Pe},setClear:function(Pe){De!==Pe&&(s.clearDepth(Pe),De=Pe)},reset:function(){O=!1,pe=null,me=null,De=null}}}function o(){let O=!1,pe=null,me=null,De=null,Pe=null,nt=null,it=null,At=null,kt=null;return{setTest:function(ut){O||(ut?Re(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(ut){pe!==ut&&!O&&(s.stencilMask(ut),pe=ut)},setFunc:function(ut,zt,vn){(me!==ut||De!==zt||Pe!==vn)&&(s.stencilFunc(ut,zt,vn),me=ut,De=zt,Pe=vn)},setOp:function(ut,zt,vn){(nt!==ut||it!==zt||At!==vn)&&(s.stencilOp(ut,zt,vn),nt=ut,it=zt,At=vn)},setLocked:function(ut){O=ut},setClear:function(ut){kt!==ut&&(s.clearStencil(ut),kt=ut)},reset:function(){O=!1,pe=null,me=null,De=null,Pe=null,nt=null,it=null,At=null,kt=null}}}const a=new i,c=new r,l=new o,u=new WeakMap,h=new WeakMap;let d={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,y=null,E=null,M=null,T=null,R=null,b=new we(0,0,0),S=0,N=!1,B=null,V=null,I=null,F=null,L=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,G=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=G>=1):j.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=G>=2);let z=null,J={};const W=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),le=new lt().fromArray(W),de=new lt().fromArray($);function ue(O,pe,me,De){const Pe=new Uint8Array(4),nt=s.createTexture();s.bindTexture(O,nt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<me;it++)n&&(O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY)?s.texImage3D(pe,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,Pe):s.texImage2D(pe+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pe);return nt}const Ae={};Ae[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),Ae[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ae[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ae[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Re(s.DEPTH_TEST),c.setFunc(Wr),ye(!1),A(Rc),Re(s.CULL_FACE),ee(ti);function Re(O){d[O]!==!0&&(s.enable(O),d[O]=!0)}function Me(O){d[O]!==!1&&(s.disable(O),d[O]=!1)}function Ee(O,pe){return f[O]!==pe?(s.bindFramebuffer(O,pe),f[O]=pe,n&&(O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=pe),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=pe)),!0):!1}function U(O,pe){let me=_,De=!1;if(O)if(me=g.get(pe),me===void 0&&(me=[],g.set(pe,me)),O.isWebGLMultipleRenderTargets){const Pe=O.texture;if(me.length!==Pe.length||me[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,it=Pe.length;nt<it;nt++)me[nt]=s.COLOR_ATTACHMENT0+nt;me.length=Pe.length,De=!0}}else me[0]!==s.COLOR_ATTACHMENT0&&(me[0]=s.COLOR_ATTACHMENT0,De=!0);else me[0]!==s.BACK&&(me[0]=s.BACK,De=!0);De&&(t.isWebGL2?s.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function fe(O){return m!==O?(s.useProgram(O),m=O,!0):!1}const Q={[mi]:s.FUNC_ADD,[Md]:s.FUNC_SUBTRACT,[bd]:s.FUNC_REVERSE_SUBTRACT};if(n)Q[Ic]=s.MIN,Q[Nc]=s.MAX;else{const O=e.get("EXT_blend_minmax");O!==null&&(Q[Ic]=O.MIN_EXT,Q[Nc]=O.MAX_EXT)}const oe={[Sd]:s.ZERO,[Ed]:s.ONE,[Td]:s.SRC_COLOR,[ma]:s.SRC_ALPHA,[Pd]:s.SRC_ALPHA_SATURATE,[Cd]:s.DST_COLOR,[Ad]:s.DST_ALPHA,[wd]:s.ONE_MINUS_SRC_COLOR,[ga]:s.ONE_MINUS_SRC_ALPHA,[Ld]:s.ONE_MINUS_DST_COLOR,[Rd]:s.ONE_MINUS_DST_ALPHA,[Id]:s.CONSTANT_COLOR,[Nd]:s.ONE_MINUS_CONSTANT_COLOR,[Dd]:s.CONSTANT_ALPHA,[Ud]:s.ONE_MINUS_CONSTANT_ALPHA};function ee(O,pe,me,De,Pe,nt,it,At,kt,ut){if(O===ti){p===!0&&(Me(s.BLEND),p=!1);return}if(p===!1&&(Re(s.BLEND),p=!0),O!==yd){if(O!==v||ut!==N){if((x!==mi||M!==mi)&&(s.blendEquation(s.FUNC_ADD),x=mi,M=mi),ut)switch(O){case xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cc:s.blendFunc(s.ONE,s.ONE);break;case Lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Cc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Lc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Pc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}y=null,E=null,T=null,R=null,b.set(0,0,0),S=0,v=O,N=ut}return}Pe=Pe||pe,nt=nt||me,it=it||De,(pe!==x||Pe!==M)&&(s.blendEquationSeparate(Q[pe],Q[Pe]),x=pe,M=Pe),(me!==y||De!==E||nt!==T||it!==R)&&(s.blendFuncSeparate(oe[me],oe[De],oe[nt],oe[it]),y=me,E=De,T=nt,R=it),(At.equals(b)===!1||kt!==S)&&(s.blendColor(At.r,At.g,At.b,kt),b.copy(At),S=kt),v=O,N=!1}function Ce(O,pe){O.side===jt?Me(s.CULL_FACE):Re(s.CULL_FACE);let me=O.side===Zt;pe&&(me=!me),ye(me),O.blending===xi&&O.transparent===!1?ee(ti):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);const De=O.stencilWrite;l.setTest(De),De&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),q(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Re(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(O){B!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),B=O)}function A(O){O!==_d?(Re(s.CULL_FACE),O!==V&&(O===Rc?s.cullFace(s.BACK):O===xd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),V=O}function w(O){O!==I&&(H&&s.lineWidth(O),I=O)}function q(O,pe,me){O?(Re(s.POLYGON_OFFSET_FILL),(F!==pe||L!==me)&&(s.polygonOffset(pe,me),F=pe,L=me)):Me(s.POLYGON_OFFSET_FILL)}function re(O){O?Re(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function ne(O){O===void 0&&(O=s.TEXTURE0+k-1),z!==O&&(s.activeTexture(O),z=O)}function te(O,pe,me){me===void 0&&(z===null?me=s.TEXTURE0+k-1:me=z);let De=J[me];De===void 0&&(De={type:void 0,texture:void 0},J[me]=De),(De.type!==O||De.texture!==pe)&&(z!==me&&(s.activeTexture(me),z=me),s.bindTexture(O,pe||Ae[O]),De.type=O,De.texture=pe)}function Te(){const O=J[z];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ve(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function be(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function D(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function _e(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(O){le.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),le.copy(O))}function qe(O){de.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),de.copy(O))}function Je(O,pe){let me=h.get(pe);me===void 0&&(me=new WeakMap,h.set(pe,me));let De=me.get(O);De===void 0&&(De=s.getUniformBlockIndex(pe,O.name),me.set(O,De))}function Ve(O,pe){const De=h.get(pe).get(O);u.get(pe)!==De&&(s.uniformBlockBinding(pe,De,O.__bindingPointIndex),u.set(pe,De))}function ge(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},z=null,J={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,y=null,E=null,M=null,T=null,R=null,b=new we(0,0,0),S=0,N=!1,B=null,V=null,I=null,F=null,L=null,le.set(0,0,s.canvas.width,s.canvas.height),de.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Re,disable:Me,bindFramebuffer:Ee,drawBuffers:U,useProgram:fe,setBlending:ee,setMaterial:Ce,setFlipSided:ye,setCullFace:A,setLineWidth:w,setPolygonOffset:q,setScissorTest:re,activeTexture:ne,bindTexture:te,unbindTexture:Te,compressedTexImage2D:ve,compressedTexImage3D:be,texImage2D:_e,texImage3D:he,updateUBOMapping:Je,uniformBlockBinding:Ve,texStorage2D:D,texStorage3D:se,texSubImage2D:Ne,texSubImage3D:Fe,compressedTexSubImage2D:ie,compressedTexSubImage3D:Xe,scissor:Le,viewport:qe,reset:ge}}function L_(s,e,t,n,i,r,o){const a=i.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return f?new OffscreenCanvas(A,w):qs("canvas")}function _(A,w,q,re){let ne=1;if((A.width>re||A.height>re)&&(ne=re/Math.max(A.width,A.height)),ne<1||w===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const te=w?Kr:Math.floor,Te=te(ne*A.width),ve=te(ne*A.height);h===void 0&&(h=g(Te,ve));const be=q?g(Te,ve):h;return be.width=Te,be.height=ve,be.getContext("2d").drawImage(A,0,0,Te,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Te+"x"+ve+")."),be}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return Sa(A.width)&&Sa(A.height)}function p(A){return a?!1:A.wrapS!==ln||A.wrapT!==ln||A.minFilter!==Pt&&A.minFilter!==Vt}function v(A,w){return A.generateMipmaps&&w&&A.minFilter!==Pt&&A.minFilter!==Vt}function x(A){s.generateMipmap(A)}function y(A,w,q,re,ne=!1){if(a===!1)return w;if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let te=w;if(w===s.RED&&(q===s.FLOAT&&(te=s.R32F),q===s.HALF_FLOAT&&(te=s.R16F),q===s.UNSIGNED_BYTE&&(te=s.R8)),w===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(te=s.R8UI),q===s.UNSIGNED_SHORT&&(te=s.R16UI),q===s.UNSIGNED_INT&&(te=s.R32UI),q===s.BYTE&&(te=s.R8I),q===s.SHORT&&(te=s.R16I),q===s.INT&&(te=s.R32I)),w===s.RG&&(q===s.FLOAT&&(te=s.RG32F),q===s.HALF_FLOAT&&(te=s.RG16F),q===s.UNSIGNED_BYTE&&(te=s.RG8)),w===s.RGBA){const Te=ne?qr:rt.getTransfer(re);q===s.FLOAT&&(te=s.RGBA32F),q===s.HALF_FLOAT&&(te=s.RGBA16F),q===s.UNSIGNED_BYTE&&(te=Te===ht?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(te=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(te=s.RGB5_A1)}return(te===s.R16F||te===s.R32F||te===s.RG16F||te===s.RG32F||te===s.RGBA16F||te===s.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function E(A,w,q){return v(A,q)===!0||A.isFramebufferTexture&&A.minFilter!==Pt&&A.minFilter!==Vt?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function M(A){return A===Pt||A===va||A===Hr?s.NEAREST:s.LINEAR}function T(A){const w=A.target;w.removeEventListener("dispose",T),b(w),w.isVideoTexture&&u.delete(w)}function R(A){const w=A.target;w.removeEventListener("dispose",R),N(w)}function b(A){const w=n.get(A);if(w.__webglInit===void 0)return;const q=A.source,re=d.get(q);if(re){const ne=re[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(A),Object.keys(re).length===0&&d.delete(q)}n.remove(A)}function S(A){const w=n.get(A);s.deleteTexture(w.__webglTexture);const q=A.source,re=d.get(q);delete re[w.__cacheKey],o.memory.textures--}function N(A){const w=A.texture,q=n.get(A),re=n.get(w);if(re.__webglTexture!==void 0&&(s.deleteTexture(re.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(q.__webglFramebuffer[ne]))for(let te=0;te<q.__webglFramebuffer[ne].length;te++)s.deleteFramebuffer(q.__webglFramebuffer[ne][te]);else s.deleteFramebuffer(q.__webglFramebuffer[ne]);q.__webglDepthbuffer&&s.deleteRenderbuffer(q.__webglDepthbuffer[ne])}else{if(Array.isArray(q.__webglFramebuffer))for(let ne=0;ne<q.__webglFramebuffer.length;ne++)s.deleteFramebuffer(q.__webglFramebuffer[ne]);else s.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&s.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&s.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let ne=0;ne<q.__webglColorRenderbuffer.length;ne++)q.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(q.__webglColorRenderbuffer[ne]);q.__webglDepthRenderbuffer&&s.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ne=0,te=w.length;ne<te;ne++){const Te=n.get(w[ne]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(w[ne])}n.remove(w),n.remove(A)}let B=0;function V(){B=0}function I(){const A=B;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),B+=1,A}function F(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function L(A,w){const q=n.get(A);if(A.isVideoTexture&&Ce(A),A.isRenderTargetTexture===!1&&A.version>0&&q.__version!==A.version){const re=A.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(q,A,w);return}}t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+w)}function k(A,w){const q=n.get(A);if(A.version>0&&q.__version!==A.version){le(q,A,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+w)}function H(A,w){const q=n.get(A);if(A.version>0&&q.__version!==A.version){le(q,A,w);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+w)}function G(A,w){const q=n.get(A);if(A.version>0&&q.__version!==A.version){de(q,A,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+w)}const j={[rs]:s.REPEAT,[ln]:s.CLAMP_TO_EDGE,[Xr]:s.MIRRORED_REPEAT},z={[Pt]:s.NEAREST,[va]:s.NEAREST_MIPMAP_NEAREST,[Hr]:s.NEAREST_MIPMAP_LINEAR,[Vt]:s.LINEAR,[$u]:s.LINEAR_MIPMAP_NEAREST,[bi]:s.LINEAR_MIPMAP_LINEAR},J={[df]:s.NEVER,[xf]:s.ALWAYS,[ff]:s.LESS,[ch]:s.LEQUAL,[pf]:s.EQUAL,[_f]:s.GEQUAL,[mf]:s.GREATER,[gf]:s.NOTEQUAL};function W(A,w,q){if(q?(s.texParameteri(A,s.TEXTURE_WRAP_S,j[w.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,j[w.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,j[w.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,z[w.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,z[w.minFilter])):(s.texParameteri(A,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(A,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(w.wrapS!==ln||w.wrapT!==ln)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(A,s.TEXTURE_MAG_FILTER,M(w.magFilter)),s.texParameteri(A,s.TEXTURE_MIN_FILTER,M(w.minFilter)),w.minFilter!==Pt&&w.minFilter!==Vt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const re=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===Pt||w.minFilter!==Hr&&w.minFilter!==bi||w.type===kn&&e.has("OES_texture_float_linear")===!1||a===!1&&w.type===Ws&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||n.get(w).__currentAnisotropy)&&(s.texParameterf(A,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy)}}function $(A,w){let q=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",T));const re=w.source;let ne=d.get(re);ne===void 0&&(ne={},d.set(re,ne));const te=F(w);if(te!==A.__cacheKey){ne[te]===void 0&&(ne[te]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ne[te].usedTimes++;const Te=ne[A.__cacheKey];Te!==void 0&&(ne[A.__cacheKey].usedTimes--,Te.usedTimes===0&&S(w)),A.__cacheKey=te,A.__webglTexture=ne[te].texture}return q}function le(A,w,q){let re=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(re=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(re=s.TEXTURE_3D);const ne=$(A,w),te=w.source;t.bindTexture(re,A.__webglTexture,s.TEXTURE0+q);const Te=n.get(te);if(te.version!==Te.__version||ne===!0){t.activeTexture(s.TEXTURE0+q);const ve=rt.getPrimaries(rt.workingColorSpace),be=w.colorSpace===hn?null:rt.getPrimaries(w.colorSpace),Ne=w.colorSpace===hn||ve===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const Fe=p(w)&&m(w.image)===!1;let ie=_(w.image,Fe,!1,i.maxTextureSize);ie=ye(w,ie);const Xe=m(ie)||a,D=r.convert(w.format,w.colorSpace);let se=r.convert(w.type),_e=y(w.internalFormat,D,se,w.colorSpace,w.isVideoTexture);W(re,w,Xe);let he;const Le=w.mipmaps,qe=a&&w.isVideoTexture!==!0&&_e!==sh,Je=Te.__version===void 0||ne===!0,Ve=E(w,ie,Xe);if(w.isDepthTexture)_e=s.DEPTH_COMPONENT,a?w.type===kn?_e=s.DEPTH_COMPONENT32F:w.type===Qn?_e=s.DEPTH_COMPONENT24:w.type===vi?_e=s.DEPTH24_STENCIL8:_e=s.DEPTH_COMPONENT16:w.type===kn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===yi&&_e===s.DEPTH_COMPONENT&&w.type!==Ya&&w.type!==Qn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Qn,se=r.convert(w.type)),w.format===os&&_e===s.DEPTH_COMPONENT&&(_e=s.DEPTH_STENCIL,w.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=vi,se=r.convert(w.type))),Je&&(qe?t.texStorage2D(s.TEXTURE_2D,1,_e,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,_e,ie.width,ie.height,0,D,se,null));else if(w.isDataTexture)if(Le.length>0&&Xe){qe&&Je&&t.texStorage2D(s.TEXTURE_2D,Ve,_e,Le[0].width,Le[0].height);for(let ge=0,O=Le.length;ge<O;ge++)he=Le[ge],qe?t.texSubImage2D(s.TEXTURE_2D,ge,0,0,he.width,he.height,D,se,he.data):t.texImage2D(s.TEXTURE_2D,ge,_e,he.width,he.height,0,D,se,he.data);w.generateMipmaps=!1}else qe?(Je&&t.texStorage2D(s.TEXTURE_2D,Ve,_e,ie.width,ie.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,D,se,ie.data)):t.texImage2D(s.TEXTURE_2D,0,_e,ie.width,ie.height,0,D,se,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){qe&&Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,_e,Le[0].width,Le[0].height,ie.depth);for(let ge=0,O=Le.length;ge<O;ge++)he=Le[ge],w.format!==un?D!==null?qe?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,he.width,he.height,ie.depth,D,he.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,_e,he.width,he.height,ie.depth,0,he.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,he.width,he.height,ie.depth,D,se,he.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,_e,he.width,he.height,ie.depth,0,D,se,he.data)}else{qe&&Je&&t.texStorage2D(s.TEXTURE_2D,Ve,_e,Le[0].width,Le[0].height);for(let ge=0,O=Le.length;ge<O;ge++)he=Le[ge],w.format!==un?D!==null?qe?t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,he.width,he.height,D,he.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,_e,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?t.texSubImage2D(s.TEXTURE_2D,ge,0,0,he.width,he.height,D,se,he.data):t.texImage2D(s.TEXTURE_2D,ge,_e,he.width,he.height,0,D,se,he.data)}else if(w.isDataArrayTexture)qe?(Je&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,_e,ie.width,ie.height,ie.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,D,se,ie.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,_e,ie.width,ie.height,ie.depth,0,D,se,ie.data);else if(w.isData3DTexture)qe?(Je&&t.texStorage3D(s.TEXTURE_3D,Ve,_e,ie.width,ie.height,ie.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,D,se,ie.data)):t.texImage3D(s.TEXTURE_3D,0,_e,ie.width,ie.height,ie.depth,0,D,se,ie.data);else if(w.isFramebufferTexture){if(Je)if(qe)t.texStorage2D(s.TEXTURE_2D,Ve,_e,ie.width,ie.height);else{let ge=ie.width,O=ie.height;for(let pe=0;pe<Ve;pe++)t.texImage2D(s.TEXTURE_2D,pe,_e,ge,O,0,D,se,null),ge>>=1,O>>=1}}else if(Le.length>0&&Xe){qe&&Je&&t.texStorage2D(s.TEXTURE_2D,Ve,_e,Le[0].width,Le[0].height);for(let ge=0,O=Le.length;ge<O;ge++)he=Le[ge],qe?t.texSubImage2D(s.TEXTURE_2D,ge,0,0,D,se,he):t.texImage2D(s.TEXTURE_2D,ge,_e,D,se,he);w.generateMipmaps=!1}else qe?(Je&&t.texStorage2D(s.TEXTURE_2D,Ve,_e,ie.width,ie.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,D,se,ie)):t.texImage2D(s.TEXTURE_2D,0,_e,D,se,ie);v(w,Xe)&&x(re),Te.__version=te.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function de(A,w,q){if(w.image.length!==6)return;const re=$(A,w),ne=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+q);const te=n.get(ne);if(ne.version!==te.__version||re===!0){t.activeTexture(s.TEXTURE0+q);const Te=rt.getPrimaries(rt.workingColorSpace),ve=w.colorSpace===hn?null:rt.getPrimaries(w.colorSpace),be=w.colorSpace===hn||Te===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,Fe=w.image[0]&&w.image[0].isDataTexture,ie=[];for(let ge=0;ge<6;ge++)!Ne&&!Fe?ie[ge]=_(w.image[ge],!1,!0,i.maxCubemapSize):ie[ge]=Fe?w.image[ge].image:w.image[ge],ie[ge]=ye(w,ie[ge]);const Xe=ie[0],D=m(Xe)||a,se=r.convert(w.format,w.colorSpace),_e=r.convert(w.type),he=y(w.internalFormat,se,_e,w.colorSpace),Le=a&&w.isVideoTexture!==!0,qe=te.__version===void 0||re===!0;let Je=E(w,Xe,D);W(s.TEXTURE_CUBE_MAP,w,D);let Ve;if(Ne){Le&&qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,he,Xe.width,Xe.height);for(let ge=0;ge<6;ge++){Ve=ie[ge].mipmaps;for(let O=0;O<Ve.length;O++){const pe=Ve[O];w.format!==un?se!==null?Le?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O,0,0,pe.width,pe.height,se,pe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O,he,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O,0,0,pe.width,pe.height,se,_e,pe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O,he,pe.width,pe.height,0,se,_e,pe.data)}}}else{Ve=w.mipmaps,Le&&qe&&(Ve.length>0&&Je++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Je,he,ie[0].width,ie[0].height));for(let ge=0;ge<6;ge++)if(Fe){Le?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ie[ge].width,ie[ge].height,se,_e,ie[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,ie[ge].width,ie[ge].height,0,se,_e,ie[ge].data);for(let O=0;O<Ve.length;O++){const me=Ve[O].image[ge].image;Le?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O+1,0,0,me.width,me.height,se,_e,me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O+1,he,me.width,me.height,0,se,_e,me.data)}}else{Le?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,se,_e,ie[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,he,se,_e,ie[ge]);for(let O=0;O<Ve.length;O++){const pe=Ve[O];Le?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O+1,0,0,se,_e,pe.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,O+1,he,se,_e,pe.image[ge])}}}v(w,D)&&x(s.TEXTURE_CUBE_MAP),te.__version=ne.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function ue(A,w,q,re,ne,te){const Te=r.convert(q.format,q.colorSpace),ve=r.convert(q.type),be=y(q.internalFormat,Te,ve,q.colorSpace);if(!n.get(w).__hasExternalTextures){const Fe=Math.max(1,w.width>>te),ie=Math.max(1,w.height>>te);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,te,be,Fe,ie,w.depth,0,Te,ve,null):t.texImage2D(ne,te,be,Fe,ie,0,Te,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),ee(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,re,ne,n.get(q).__webglTexture,0,oe(w)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,re,ne,n.get(q).__webglTexture,te),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(A,w,q){if(s.bindRenderbuffer(s.RENDERBUFFER,A),w.depthBuffer&&!w.stencilBuffer){let re=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(q||ee(w)){const ne=w.depthTexture;ne&&ne.isDepthTexture&&(ne.type===kn?re=s.DEPTH_COMPONENT32F:ne.type===Qn&&(re=s.DEPTH_COMPONENT24));const te=oe(w);ee(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,re,w.width,w.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,te,re,w.width,w.height)}else s.renderbufferStorage(s.RENDERBUFFER,re,w.width,w.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,A)}else if(w.depthBuffer&&w.stencilBuffer){const re=oe(w);q&&ee(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,s.DEPTH24_STENCIL8,w.width,w.height):ee(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,s.DEPTH24_STENCIL8,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,A)}else{const re=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ne=0;ne<re.length;ne++){const te=re[ne],Te=r.convert(te.format,te.colorSpace),ve=r.convert(te.type),be=y(te.internalFormat,Te,ve,te.colorSpace),Ne=oe(w);q&&ee(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ne,be,w.width,w.height):ee(w)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ne,be,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,be,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),L(w.depthTexture,0);const re=n.get(w.depthTexture).__webglTexture,ne=oe(w);if(w.depthTexture.format===yi)ee(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,re,0);else if(w.depthTexture.format===os)ee(w)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0,ne):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Me(A){const w=n.get(A),q=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Re(w.__webglFramebuffer,A)}else if(q){w.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[re]),w.__webglDepthbuffer[re]=s.createRenderbuffer(),Ae(w.__webglDepthbuffer[re],A,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=s.createRenderbuffer(),Ae(w.__webglDepthbuffer,A,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(A,w,q){const re=n.get(A);w!==void 0&&ue(re.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Me(A)}function U(A){const w=A.texture,q=n.get(A),re=n.get(w);A.addEventListener("dispose",R),A.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=w.version,o.memory.textures++);const ne=A.isWebGLCubeRenderTarget===!0,te=A.isWebGLMultipleRenderTargets===!0,Te=m(A)||a;if(ne){q.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(a&&w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer[ve]=[];for(let be=0;be<w.mipmaps.length;be++)q.__webglFramebuffer[ve][be]=s.createFramebuffer()}else q.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){q.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)q.__webglFramebuffer[ve]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(te)if(i.drawBuffers){const ve=A.texture;for(let be=0,Ne=ve.length;be<Ne;be++){const Fe=n.get(ve[be]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&ee(A)===!1){const ve=te?w:[w];q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let be=0;be<ve.length;be++){const Ne=ve[be];q.__webglColorRenderbuffer[be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[be]);const Fe=r.convert(Ne.format,Ne.colorSpace),ie=r.convert(Ne.type),Xe=y(Ne.internalFormat,Fe,ie,Ne.colorSpace,A.isXRRenderTarget===!0),D=oe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,D,Xe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,q.__webglColorRenderbuffer[be])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),Ae(q.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ne){t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture),W(s.TEXTURE_CUBE_MAP,w,Te);for(let ve=0;ve<6;ve++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)ue(q.__webglFramebuffer[ve][be],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,be);else ue(q.__webglFramebuffer[ve],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);v(w,Te)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(te){const ve=A.texture;for(let be=0,Ne=ve.length;be<Ne;be++){const Fe=ve[be],ie=n.get(Fe);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),W(s.TEXTURE_2D,Fe,Te),ue(q.__webglFramebuffer,A,Fe,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,0),v(Fe,Te)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?ve=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ve,re.__webglTexture),W(ve,w,Te),a&&w.mipmaps&&w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)ue(q.__webglFramebuffer[be],A,w,s.COLOR_ATTACHMENT0,ve,be);else ue(q.__webglFramebuffer,A,w,s.COLOR_ATTACHMENT0,ve,0);v(w,Te)&&x(ve),t.unbindTexture()}A.depthBuffer&&Me(A)}function fe(A){const w=m(A)||a,q=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let re=0,ne=q.length;re<ne;re++){const te=q[re];if(v(te,w)){const Te=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ve=n.get(te).__webglTexture;t.bindTexture(Te,ve),x(Te),t.unbindTexture()}}}function Q(A){if(a&&A.samples>0&&ee(A)===!1){const w=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],q=A.width,re=A.height;let ne=s.COLOR_BUFFER_BIT;const te=[],Te=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=n.get(A),be=A.isWebGLMultipleRenderTargets===!0;if(be)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){te.push(s.COLOR_ATTACHMENT0+Ne),A.depthBuffer&&te.push(Te);const Fe=ve.__ignoreDepthValues!==void 0?ve.__ignoreDepthValues:!1;if(Fe===!1&&(A.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),be&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne]),Fe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Te]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Te])),be){const ie=n.get(w[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ie,0)}s.blitFramebuffer(0,0,q,re,0,0,q,re,ne,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,te)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),be)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,ve.__webglColorRenderbuffer[Ne]);const Fe=n.get(w[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}}function oe(A){return Math.min(i.maxSamples,A.samples)}function ee(A){const w=n.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ce(A){const w=o.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function ye(A,w){const q=A.colorSpace,re=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===ba||q!==Et&&q!==hn&&(rt.getTransfer(q)===ht?a===!1?e.has("EXT_sRGB")===!0&&re===un?(A.format=ba,A.minFilter=Vt,A.generateMipmaps=!1):w=uh.sRGBToLinear(w):(re!==un||ne!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),w}this.allocateTextureUnit=I,this.resetTextureUnits=V,this.setTexture2D=L,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=G,this.rebindTextures=Ee,this.setupRenderTarget=U,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ee}function P_(s,e,t){const n=t.isWebGL2;function i(r,o=hn){let a;const c=rt.getTransfer(o);if(r===ii)return s.UNSIGNED_BYTE;if(r===Qu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===eh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Jd)return s.BYTE;if(r===Qd)return s.SHORT;if(r===Ya)return s.UNSIGNED_SHORT;if(r===Ju)return s.INT;if(r===Qn)return s.UNSIGNED_INT;if(r===kn)return s.FLOAT;if(r===Ws)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===ef)return s.ALPHA;if(r===un)return s.RGBA;if(r===tf)return s.LUMINANCE;if(r===nf)return s.LUMINANCE_ALPHA;if(r===yi)return s.DEPTH_COMPONENT;if(r===os)return s.DEPTH_STENCIL;if(r===ba)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===sf)return s.RED;if(r===th)return s.RED_INTEGER;if(r===rf)return s.RG;if(r===nh)return s.RG_INTEGER;if(r===ih)return s.RGBA_INTEGER;if(r===So||r===Eo||r===To||r===wo)if(c===ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===So)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Eo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===To)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===So)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Eo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===To)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Uc||r===Oc||r===Fc||r===kc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Uc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Oc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Fc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===kc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===sh)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zc||r===Bc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===zc)return c===ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Bc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Hc||r===Gc||r===Vc||r===Wc||r===Xc||r===qc||r===jc||r===Yc||r===Zc||r===Kc||r===$c||r===Jc||r===Qc||r===el)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Hc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Gc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Vc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Xc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===jc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$c)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Jc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qc)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===el)return c===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ao||r===tl||r===nl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ao)return c===ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===tl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===of||r===il||r===sl||r===rl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ao)return a.COMPRESSED_RED_RGTC1_EXT;if(r===il)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===sl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===rl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vi?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}class I_ extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Nt extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const N_={type:"move"};class $o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N_)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class D_ extends Ri{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null;const _=t.getContextAttributes();let m=null,p=null;const v=[],x=[],y=new ae;let E=null;const M=new Wt;M.layers.enable(1),M.viewport=new lt;const T=new Wt;T.layers.enable(2),T.viewport=new lt;const R=[M,T],b=new I_;b.layers.enable(1),b.layers.enable(2);let S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=v[W];return $===void 0&&($=new $o,v[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=v[W];return $===void 0&&($=new $o,v[W]=$),$.getGripSpace()},this.getHand=function(W){let $=v[W];return $===void 0&&($=new $o,v[W]=$),$.getHandSpace()};function B(W){const $=x.indexOf(W.inputSource);if($===-1)return;const le=v[$];le!==void 0&&(le.update(W.inputSource,W.frame,l||o),le.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",I);for(let W=0;W<v.length;W++){const $=x[W];$!==null&&(x[W]=null,v[W].disconnect($))}S=null,N=null,e.setRenderTarget(m),f=null,d=null,h=null,i=null,p=null,J.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(y),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const $={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Si(f.framebufferWidth,f.framebufferHeight,{format:un,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let $=null,le=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?os:yi,le=_.stencil?vi:Qn);const ue={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(ue),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Si(d.textureWidth,d.textureHeight,{format:un,type:ii,depthTexture:new Mh(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const Ae=e.properties.get(p);Ae.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),J.setContext(i),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function I(W){for(let $=0;$<W.removed.length;$++){const le=W.removed[$],de=x.indexOf(le);de>=0&&(x[de]=null,v[de].disconnect(le))}for(let $=0;$<W.added.length;$++){const le=W.added[$];let de=x.indexOf(le);if(de===-1){for(let Ae=0;Ae<v.length;Ae++)if(Ae>=x.length){x.push(le),de=Ae;break}else if(x[Ae]===null){x[Ae]=le,de=Ae;break}if(de===-1)break}const ue=v[de];ue&&ue.connect(le)}}const F=new P,L=new P;function k(W,$,le){F.setFromMatrixPosition($.matrixWorld),L.setFromMatrixPosition(le.matrixWorld);const de=F.distanceTo(L),ue=$.projectionMatrix.elements,Ae=le.projectionMatrix.elements,Re=ue[14]/(ue[10]-1),Me=ue[14]/(ue[10]+1),Ee=(ue[9]+1)/ue[5],U=(ue[9]-1)/ue[5],fe=(ue[8]-1)/ue[0],Q=(Ae[8]+1)/Ae[0],oe=Re*fe,ee=Re*Q,Ce=de/(-fe+Q),ye=Ce*-fe;$.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ye),W.translateZ(Ce),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();const A=Re+Ce,w=Me+Ce,q=oe-ye,re=ee+(de-ye),ne=Ee*Me/w*A,te=U*Me/w*A;W.projectionMatrix.makePerspective(q,re,ne,te,A,w),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function H(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;b.near=T.near=M.near=W.near,b.far=T.far=M.far=W.far,(S!==b.near||N!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,N=b.far);const $=W.parent,le=b.cameras;H(b,$);for(let de=0;de<le.length;de++)H(le[de],$);le.length===2?k(b,M,T):b.projectionMatrix.copy(M.projectionMatrix),G(W,b,$)};function G(W,$,le){le===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(le.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=cs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)};let j=null;function z(W,$){if(u=$.getViewerPose(l||o),g=$,u!==null){const le=u.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let de=!1;le.length!==b.cameras.length&&(b.cameras.length=0,de=!0);for(let ue=0;ue<le.length;ue++){const Ae=le[ue];let Re=null;if(f!==null)Re=f.getViewport(Ae);else{const Ee=h.getViewSubImage(d,Ae);Re=Ee.viewport,ue===0&&(e.setRenderTargetTextures(p,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),e.setRenderTarget(p))}let Me=R[ue];Me===void 0&&(Me=new Wt,Me.layers.enable(ue),Me.viewport=new lt,R[ue]=Me),Me.matrix.fromArray(Ae.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Ae.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(Re.x,Re.y,Re.width,Re.height),ue===0&&(b.matrix.copy(Me.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),de===!0&&b.cameras.push(Me)}}for(let le=0;le<v.length;le++){const de=x[le],ue=v[le];de!==null&&ue!==void 0&&ue.update(de,$,l||o)}j&&j(W,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),g=null}const J=new yh;J.setAnimationLoop(z),this.setAnimationLoop=function(W){j=W},this.dispose=function(){}}}function U_(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_h(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function O_(s,e,t,n){let i={},r={},o=[];const a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function l(v,x){let y=i[v.id];y===void 0&&(g(v),y=u(v),i[v.id]=y,v.addEventListener("dispose",m));const E=x.program;n.updateUBOMapping(v,E);const M=e.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function u(v){const x=h();v.__bindingPointIndex=x;const y=s.createBuffer(),E=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,M),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const x=i[v.id],y=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let M=0,T=y.length;M<T;M++){const R=Array.isArray(y[M])?y[M]:[y[M]];for(let b=0,S=R.length;b<S;b++){const N=R[b];if(f(N,M,b,E)===!0){const B=N.__offset,V=Array.isArray(N.value)?N.value:[N.value];let I=0;for(let F=0;F<V.length;F++){const L=V[F],k=_(L);typeof L=="number"||typeof L=="boolean"?(N.__data[0]=L,s.bufferSubData(s.UNIFORM_BUFFER,B+I,N.__data)):L.isMatrix3?(N.__data[0]=L.elements[0],N.__data[1]=L.elements[1],N.__data[2]=L.elements[2],N.__data[3]=0,N.__data[4]=L.elements[3],N.__data[5]=L.elements[4],N.__data[6]=L.elements[5],N.__data[7]=0,N.__data[8]=L.elements[6],N.__data[9]=L.elements[7],N.__data[10]=L.elements[8],N.__data[11]=0):(L.toArray(N.__data,I),I+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,x,y,E){const M=v.value,T=x+"_"+y;if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:E[T]=M.clone(),!0;{const R=E[T];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return E[T]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(v){const x=v.uniforms;let y=0;const E=16;for(let T=0,R=x.length;T<R;T++){const b=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,N=b.length;S<N;S++){const B=b[S],V=Array.isArray(B.value)?B.value:[B.value];for(let I=0,F=V.length;I<F;I++){const L=V[I],k=_(L),H=y%E;H!==0&&E-H<k.boundary&&(y+=E-H),B.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=k.storage}}}const M=y%E;return M>0&&(y+=E-M),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Ah{constructor(e={}){const{canvas:t=Nf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this._useLegacyLights=!1,this.toneMapping=ni,this.toneMappingExposure=1;const x=this;let y=!1,E=0,M=0,T=null,R=-1,b=null;const S=new lt,N=new lt;let B=null;const V=new we(0);let I=0,F=t.width,L=t.height,k=1,H=null,G=null;const j=new lt(0,0,F,L),z=new lt(0,0,F,L);let J=!1;const W=new Qa;let $=!1,le=!1,de=null;const ue=new He,Ae=new ae,Re=new P,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ee(){return T===null?k:1}let U=n;function fe(C,X){for(let Z=0;Z<C.length;Z++){const K=C[Z],Y=t.getContext(K,X);if(Y!==null)return Y}return null}try{const C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ja}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",O,!1),t.addEventListener("webglcontextcreationerror",pe,!1),U===null){const X=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&X.shift(),U=fe(X,C),U===null)throw fe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,oe,ee,Ce,ye,A,w,q,re,ne,te,Te,ve,be,Ne,Fe,ie,Xe,D,se,_e,he,Le,qe;function Je(){Q=new qg(U),oe=new Bg(U,Q,e),Q.init(oe),he=new P_(U,Q,oe),ee=new C_(U,Q,oe),Ce=new Zg(U),ye=new m_,A=new L_(U,Q,ee,ye,oe,he,Ce),w=new Gg(x),q=new Xg(x),re=new ip(U,oe),Le=new kg(U,Q,re,oe),ne=new jg(U,re,Ce,Le),te=new Qg(U,ne,re,Ce),D=new Jg(U,oe,A),Fe=new Hg(ye),Te=new p_(x,w,q,Q,oe,Le,Fe),ve=new U_(x,ye),be=new __,Ne=new S_(Q,oe),Xe=new Fg(x,w,q,ee,te,d,c),ie=new R_(x,te,oe),qe=new O_(U,Ce,oe,ee),se=new zg(U,Q,Ce,oe),_e=new Yg(U,Q,Ce,oe),Ce.programs=Te.programs,x.capabilities=oe,x.extensions=Q,x.properties=ye,x.renderLists=be,x.shadowMap=ie,x.state=ee,x.info=Ce}Je();const Ve=new D_(x,U);this.xr=Ve,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(F,L,!1))},this.getSize=function(C){return C.set(F,L)},this.setSize=function(C,X,Z=!0){if(Ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,L=X,t.width=Math.floor(C*k),t.height=Math.floor(X*k),Z===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(F*k,L*k).floor()},this.setDrawingBufferSize=function(C,X,Z){F=C,L=X,k=Z,t.width=Math.floor(C*Z),t.height=Math.floor(X*Z),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(S)},this.getViewport=function(C){return C.copy(j)},this.setViewport=function(C,X,Z,K){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,X,Z,K),ee.viewport(S.copy(j).multiplyScalar(k).floor())},this.getScissor=function(C){return C.copy(z)},this.setScissor=function(C,X,Z,K){C.isVector4?z.set(C.x,C.y,C.z,C.w):z.set(C,X,Z,K),ee.scissor(N.copy(z).multiplyScalar(k).floor())},this.getScissorTest=function(){return J},this.setScissorTest=function(C){ee.setScissorTest(J=C)},this.setOpaqueSort=function(C){H=C},this.setTransparentSort=function(C){G=C},this.getClearColor=function(C){return C.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(C=!0,X=!0,Z=!0){let K=0;if(C){let Y=!1;if(T!==null){const Se=T.texture.format;Y=Se===ih||Se===nh||Se===th}if(Y){const Se=T.texture.type,Ie=Se===ii||Se===Qn||Se===Ya||Se===vi||Se===Qu||Se===eh,Ue=Xe.getClearColor(),Oe=Xe.getClearAlpha(),We=Ue.r,ke=Ue.g,ze=Ue.b;Ie?(f[0]=We,f[1]=ke,f[2]=ze,f[3]=Oe,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=We,g[1]=ke,g[2]=ze,g[3]=Oe,U.clearBufferiv(U.COLOR,0,g))}else K|=U.COLOR_BUFFER_BIT}X&&(K|=U.DEPTH_BUFFER_BIT),Z&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",O,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),be.dispose(),Ne.dispose(),ye.dispose(),w.dispose(),q.dispose(),te.dispose(),Le.dispose(),qe.dispose(),Te.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",kt),Ve.removeEventListener("sessionend",ut),de&&(de.dispose(),de=null),zt.stop()};function ge(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const C=Ce.autoReset,X=ie.enabled,Z=ie.autoUpdate,K=ie.needsUpdate,Y=ie.type;Je(),Ce.autoReset=C,ie.enabled=X,ie.autoUpdate=Z,ie.needsUpdate=K,ie.type=Y}function pe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function me(C){const X=C.target;X.removeEventListener("dispose",me),De(X)}function De(C){Pe(C),ye.remove(C)}function Pe(C){const X=ye.get(C).programs;X!==void 0&&(X.forEach(function(Z){Te.releaseProgram(Z)}),C.isShaderMaterial&&Te.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,Z,K,Y,Se){X===null&&(X=Me);const Ie=Y.isMesh&&Y.matrixWorld.determinant()<0,Ue=fd(C,X,Z,K,Y);ee.setMaterial(K,Ie);let Oe=Z.index,We=1;if(K.wireframe===!0){if(Oe=ne.getWireframeAttribute(Z),Oe===void 0)return;We=2}const ke=Z.drawRange,ze=Z.attributes.position;let yt=ke.start*We,$t=(ke.start+ke.count)*We;Se!==null&&(yt=Math.max(yt,Se.start*We),$t=Math.min($t,(Se.start+Se.count)*We)),Oe!==null?(yt=Math.max(yt,0),$t=Math.min($t,Oe.count)):ze!=null&&(yt=Math.max(yt,0),$t=Math.min($t,ze.count));const Rt=$t-yt;if(Rt<0||Rt===1/0)return;Le.setup(Y,K,Ue,Z,Oe);let Ln,gt=se;if(Oe!==null&&(Ln=re.get(Oe),gt=_e,gt.setIndex(Ln)),Y.isMesh)K.wireframe===!0?(ee.setLineWidth(K.wireframeLinewidth*Ee()),gt.setMode(U.LINES)):gt.setMode(U.TRIANGLES);else if(Y.isLine){let je=K.linewidth;je===void 0&&(je=1),ee.setLineWidth(je*Ee()),Y.isLineSegments?gt.setMode(U.LINES):Y.isLineLoop?gt.setMode(U.LINE_LOOP):gt.setMode(U.LINE_STRIP)}else Y.isPoints?gt.setMode(U.POINTS):Y.isSprite&&gt.setMode(U.TRIANGLES);if(Y.isBatchedMesh)gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)gt.renderInstances(yt,Rt,Y.count);else if(Z.isInstancedBufferGeometry){const je=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,vo=Math.min(Z.instanceCount,je);gt.renderInstances(yt,Rt,vo)}else gt.render(yt,Rt)};function nt(C,X,Z){C.transparent===!0&&C.side===jt&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,rr(C,X,Z),C.side=Hn,C.needsUpdate=!0,rr(C,X,Z),C.side=jt):rr(C,X,Z)}this.compile=function(C,X,Z=null){Z===null&&(Z=C),m=Ne.get(Z),m.init(),v.push(m),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),C!==Z&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(x._useLegacyLights);const K=new Set;return C.traverse(function(Y){const Se=Y.material;if(Se)if(Array.isArray(Se))for(let Ie=0;Ie<Se.length;Ie++){const Ue=Se[Ie];nt(Ue,Z,Y),K.add(Ue)}else nt(Se,Z,Y),K.add(Se)}),v.pop(),m=null,K},this.compileAsync=function(C,X,Z=null){const K=this.compile(C,X,Z);return new Promise(Y=>{function Se(){if(K.forEach(function(Ie){ye.get(Ie).currentProgram.isReady()&&K.delete(Ie)}),K.size===0){Y(C);return}setTimeout(Se,10)}Q.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let it=null;function At(C){it&&it(C)}function kt(){zt.stop()}function ut(){zt.start()}const zt=new yh;zt.setAnimationLoop(At),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(C){it=C,Ve.setAnimationLoop(C),C===null?zt.stop():zt.start()},Ve.addEventListener("sessionstart",kt),Ve.addEventListener("sessionend",ut),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(X),X=Ve.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,X,T),m=Ne.get(C,v.length),m.init(),v.push(m),ue.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),W.setFromProjectionMatrix(ue),le=this.localClippingEnabled,$=Fe.init(this.clippingPlanes,le),_=be.get(C,p.length),_.init(),p.push(_),vn(C,X,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(H,G),this.info.render.frame++,$===!0&&Fe.beginShadows();const Z=m.state.shadowsArray;if(ie.render(Z,C,X),$===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Xe.render(_,C),m.setupLights(x._useLegacyLights),X.isArrayCamera){const K=X.cameras;for(let Y=0,Se=K.length;Y<Se;Y++){const Ie=K[Y];bc(_,C,Ie,Ie.viewport)}}else bc(_,C,X);T!==null&&(A.updateMultisampleRenderTarget(T),A.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(x,C,X),Le.resetDefaultState(),R=-1,b=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function vn(C,X,Z,K){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)Z=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||W.intersectsSprite(C)){K&&Re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ue);const Ie=te.update(C),Ue=C.material;Ue.visible&&_.push(C,Ie,Ue,Z,Re.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||W.intersectsObject(C))){const Ie=te.update(C),Ue=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Re.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Re.copy(Ie.boundingSphere.center)),Re.applyMatrix4(C.matrixWorld).applyMatrix4(ue)),Array.isArray(Ue)){const Oe=Ie.groups;for(let We=0,ke=Oe.length;We<ke;We++){const ze=Oe[We],yt=Ue[ze.materialIndex];yt&&yt.visible&&_.push(C,Ie,yt,Z,Re.z,ze)}}else Ue.visible&&_.push(C,Ie,Ue,Z,Re.z,null)}}const Se=C.children;for(let Ie=0,Ue=Se.length;Ie<Ue;Ie++)vn(Se[Ie],X,Z,K)}function bc(C,X,Z,K){const Y=C.opaque,Se=C.transmissive,Ie=C.transparent;m.setupLightsView(Z),$===!0&&Fe.setGlobalState(x.clippingPlanes,Z),Se.length>0&&dd(Y,Se,X,Z),K&&ee.viewport(S.copy(K)),Y.length>0&&sr(Y,X,Z),Se.length>0&&sr(Se,X,Z),Ie.length>0&&sr(Ie,X,Z),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function dd(C,X,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;const Se=oe.isWebGL2;de===null&&(de=new Si(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?Ws:ii,minFilter:bi,samples:Se?4:0})),x.getDrawingBufferSize(Ae),Se?de.setSize(Ae.x,Ae.y):de.setSize(Kr(Ae.x),Kr(Ae.y));const Ie=x.getRenderTarget();x.setRenderTarget(de),x.getClearColor(V),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear();const Ue=x.toneMapping;x.toneMapping=ni,sr(C,Z,K),A.updateMultisampleRenderTarget(de),A.updateRenderTargetMipmap(de);let Oe=!1;for(let We=0,ke=X.length;We<ke;We++){const ze=X[We],yt=ze.object,$t=ze.geometry,Rt=ze.material,Ln=ze.group;if(Rt.side===jt&&yt.layers.test(K.layers)){const gt=Rt.side;Rt.side=Zt,Rt.needsUpdate=!0,Sc(yt,Z,K,$t,Rt,Ln),Rt.side=gt,Rt.needsUpdate=!0,Oe=!0}}Oe===!0&&(A.updateMultisampleRenderTarget(de),A.updateRenderTargetMipmap(de)),x.setRenderTarget(Ie),x.setClearColor(V,I),x.toneMapping=Ue}function sr(C,X,Z){const K=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Se=C.length;Y<Se;Y++){const Ie=C[Y],Ue=Ie.object,Oe=Ie.geometry,We=K===null?Ie.material:K,ke=Ie.group;Ue.layers.test(Z.layers)&&Sc(Ue,X,Z,Oe,We,ke)}}function Sc(C,X,Z,K,Y,Se){C.onBeforeRender(x,X,Z,K,Y,Se),C.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(x,X,Z,K,C,Se),Y.transparent===!0&&Y.side===jt&&Y.forceSinglePass===!1?(Y.side=Zt,Y.needsUpdate=!0,x.renderBufferDirect(Z,X,K,Y,C,Se),Y.side=Hn,Y.needsUpdate=!0,x.renderBufferDirect(Z,X,K,Y,C,Se),Y.side=jt):x.renderBufferDirect(Z,X,K,Y,C,Se),C.onAfterRender(x,X,Z,K,Y,Se)}function rr(C,X,Z){X.isScene!==!0&&(X=Me);const K=ye.get(C),Y=m.state.lights,Se=m.state.shadowsArray,Ie=Y.state.version,Ue=Te.getParameters(C,Y.state,Se,X,Z),Oe=Te.getProgramCacheKey(Ue);let We=K.programs;K.environment=C.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(C.isMeshStandardMaterial?q:w).get(C.envMap||K.environment),We===void 0&&(C.addEventListener("dispose",me),We=new Map,K.programs=We);let ke=We.get(Oe);if(ke!==void 0){if(K.currentProgram===ke&&K.lightsStateVersion===Ie)return Tc(C,Ue),ke}else Ue.uniforms=Te.getUniforms(C),C.onBuild(Z,Ue,x),C.onBeforeCompile(Ue,x),ke=Te.acquireProgram(Ue,Oe),We.set(Oe,ke),K.uniforms=Ue.uniforms;const ze=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=Fe.uniform),Tc(C,Ue),K.needsLights=md(C),K.lightsStateVersion=Ie,K.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.directionalShadowMap.value=Y.state.directionalShadowMap,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotShadowMap.value=Y.state.spotShadowMap,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMap.value=Y.state.pointShadowMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),K.currentProgram=ke,K.uniformsList=null,ke}function Ec(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=Gr.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Tc(C,X){const Z=ye.get(C);Z.outputColorSpace=X.outputColorSpace,Z.batching=X.batching,Z.instancing=X.instancing,Z.instancingColor=X.instancingColor,Z.skinning=X.skinning,Z.morphTargets=X.morphTargets,Z.morphNormals=X.morphNormals,Z.morphColors=X.morphColors,Z.morphTargetsCount=X.morphTargetsCount,Z.numClippingPlanes=X.numClippingPlanes,Z.numIntersection=X.numClipIntersection,Z.vertexAlphas=X.vertexAlphas,Z.vertexTangents=X.vertexTangents,Z.toneMapping=X.toneMapping}function fd(C,X,Z,K,Y){X.isScene!==!0&&(X=Me),A.resetTextureUnits();const Se=X.fog,Ie=K.isMeshStandardMaterial?X.environment:null,Ue=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Et,Oe=(K.isMeshStandardMaterial?q:w).get(K.envMap||Ie),We=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ke=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!Z.morphAttributes.position,yt=!!Z.morphAttributes.normal,$t=!!Z.morphAttributes.color;let Rt=ni;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Rt=x.toneMapping);const Ln=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gt=Ln!==void 0?Ln.length:0,je=ye.get(K),vo=m.state.lights;if($===!0&&(le===!0||C!==b)){const rn=C===b&&K.id===R;Fe.setState(K,C,rn)}let vt=!1;K.version===je.__version?(je.needsLights&&je.lightsStateVersion!==vo.state.version||je.outputColorSpace!==Ue||Y.isBatchedMesh&&je.batching===!1||!Y.isBatchedMesh&&je.batching===!0||Y.isInstancedMesh&&je.instancing===!1||!Y.isInstancedMesh&&je.instancing===!0||Y.isSkinnedMesh&&je.skinning===!1||!Y.isSkinnedMesh&&je.skinning===!0||Y.isInstancedMesh&&je.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&je.instancingColor===!1&&Y.instanceColor!==null||je.envMap!==Oe||K.fog===!0&&je.fog!==Se||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Fe.numPlanes||je.numIntersection!==Fe.numIntersection)||je.vertexAlphas!==We||je.vertexTangents!==ke||je.morphTargets!==ze||je.morphNormals!==yt||je.morphColors!==$t||je.toneMapping!==Rt||oe.isWebGL2===!0&&je.morphTargetsCount!==gt)&&(vt=!0):(vt=!0,je.__version=K.version);let ai=je.currentProgram;vt===!0&&(ai=rr(K,X,Y));let wc=!1,Ms=!1,yo=!1;const Dt=ai.getUniforms(),ci=je.uniforms;if(ee.useProgram(ai.program)&&(wc=!0,Ms=!0,yo=!0),K.id!==R&&(R=K.id,Ms=!0),wc||b!==C){Dt.setValue(U,"projectionMatrix",C.projectionMatrix),Dt.setValue(U,"viewMatrix",C.matrixWorldInverse);const rn=Dt.map.cameraPosition;rn!==void 0&&rn.setValue(U,Re.setFromMatrixPosition(C.matrixWorld)),oe.logarithmicDepthBuffer&&Dt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Dt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Ms=!0,yo=!0)}if(Y.isSkinnedMesh){Dt.setOptional(U,Y,"bindMatrix"),Dt.setOptional(U,Y,"bindMatrixInverse");const rn=Y.skeleton;rn&&(oe.floatVertexTextures?(rn.boneTexture===null&&rn.computeBoneTexture(),Dt.setValue(U,"boneTexture",rn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Dt.setOptional(U,Y,"batchingTexture"),Dt.setValue(U,"batchingTexture",Y._matricesTexture,A));const Mo=Z.morphAttributes;if((Mo.position!==void 0||Mo.normal!==void 0||Mo.color!==void 0&&oe.isWebGL2===!0)&&D.update(Y,Z,ai),(Ms||je.receiveShadow!==Y.receiveShadow)&&(je.receiveShadow=Y.receiveShadow,Dt.setValue(U,"receiveShadow",Y.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ci.envMap.value=Oe,ci.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),Ms&&(Dt.setValue(U,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&pd(ci,yo),Se&&K.fog===!0&&ve.refreshFogUniforms(ci,Se),ve.refreshMaterialUniforms(ci,K,k,L,de),Gr.upload(U,Ec(je),ci,A)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Gr.upload(U,Ec(je),ci,A),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Dt.setValue(U,"center",Y.center),Dt.setValue(U,"modelViewMatrix",Y.modelViewMatrix),Dt.setValue(U,"normalMatrix",Y.normalMatrix),Dt.setValue(U,"modelMatrix",Y.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const rn=K.uniformsGroups;for(let bo=0,gd=rn.length;bo<gd;bo++)if(oe.isWebGL2){const Ac=rn[bo];qe.update(Ac,ai),qe.bind(Ac,ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ai}function pd(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function md(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,X,Z){ye.get(C.texture).__webglTexture=X,ye.get(C.depthTexture).__webglTexture=Z;const K=ye.get(C);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,X){const Z=ye.get(C);Z.__webglFramebuffer=X,Z.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,Z=0){T=C,E=X,M=Z;let K=!0,Y=null,Se=!1,Ie=!1;if(C){const Oe=ye.get(C);Oe.__useDefaultFramebuffer!==void 0?(ee.bindFramebuffer(U.FRAMEBUFFER,null),K=!1):Oe.__webglFramebuffer===void 0?A.setupRenderTarget(C):Oe.__hasExternalTextures&&A.rebindTextures(C,ye.get(C.texture).__webglTexture,ye.get(C.depthTexture).__webglTexture);const We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ie=!0);const ke=ye.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ke[X])?Y=ke[X][Z]:Y=ke[X],Se=!0):oe.isWebGL2&&C.samples>0&&A.useMultisampledRTT(C)===!1?Y=ye.get(C).__webglMultisampledFramebuffer:Array.isArray(ke)?Y=ke[Z]:Y=ke,S.copy(C.viewport),N.copy(C.scissor),B=C.scissorTest}else S.copy(j).multiplyScalar(k).floor(),N.copy(z).multiplyScalar(k).floor(),B=J;if(ee.bindFramebuffer(U.FRAMEBUFFER,Y)&&oe.drawBuffers&&K&&ee.drawBuffers(C,Y),ee.viewport(S),ee.scissor(N),ee.setScissorTest(B),Se){const Oe=ye.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Oe.__webglTexture,Z)}else if(Ie){const Oe=ye.get(C.texture),We=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.__webglTexture,Z||0,We)}R=-1},this.readRenderTargetPixels=function(C,X,Z,K,Y,Se,Ie){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ue=Ue[Ie]),Ue){ee.bindFramebuffer(U.FRAMEBUFFER,Ue);try{const Oe=C.texture,We=Oe.format,ke=Oe.type;if(We!==un&&he.convert(We)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ze=ke===Ws&&(Q.has("EXT_color_buffer_half_float")||oe.isWebGL2&&Q.has("EXT_color_buffer_float"));if(ke!==ii&&he.convert(ke)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ke===kn&&(oe.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-K&&Z>=0&&Z<=C.height-Y&&U.readPixels(X,Z,K,Y,he.convert(We),he.convert(ke),Se)}finally{const Oe=T!==null?ye.get(T).__webglFramebuffer:null;ee.bindFramebuffer(U.FRAMEBUFFER,Oe)}}},this.copyFramebufferToTexture=function(C,X,Z=0){const K=Math.pow(2,-Z),Y=Math.floor(X.image.width*K),Se=Math.floor(X.image.height*K);A.setTexture2D(X,0),U.copyTexSubImage2D(U.TEXTURE_2D,Z,0,0,C.x,C.y,Y,Se),ee.unbindTexture()},this.copyTextureToTexture=function(C,X,Z,K=0){const Y=X.image.width,Se=X.image.height,Ie=he.convert(Z.format),Ue=he.convert(Z.type);A.setTexture2D(Z,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,Z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,Z.unpackAlignment),X.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,K,C.x,C.y,Y,Se,Ie,Ue,X.image.data):X.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,K,C.x,C.y,X.mipmaps[0].width,X.mipmaps[0].height,Ie,X.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,K,C.x,C.y,Ie,Ue,X.image),K===0&&Z.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),ee.unbindTexture()},this.copyTextureToTexture3D=function(C,X,Z,K,Y=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Se=C.max.x-C.min.x+1,Ie=C.max.y-C.min.y+1,Ue=C.max.z-C.min.z+1,Oe=he.convert(K.format),We=he.convert(K.type);let ke;if(K.isData3DTexture)A.setTexture3D(K,0),ke=U.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)A.setTexture2DArray(K,0),ke=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);const ze=U.getParameter(U.UNPACK_ROW_LENGTH),yt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),$t=U.getParameter(U.UNPACK_SKIP_PIXELS),Rt=U.getParameter(U.UNPACK_SKIP_ROWS),Ln=U.getParameter(U.UNPACK_SKIP_IMAGES),gt=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,gt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,gt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,C.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,C.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,C.min.z),Z.isDataTexture||Z.isData3DTexture?U.texSubImage3D(ke,Y,X.x,X.y,X.z,Se,Ie,Ue,Oe,We,gt.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(ke,Y,X.x,X.y,X.z,Se,Ie,Ue,Oe,gt.data)):U.texSubImage3D(ke,Y,X.x,X.y,X.z,Se,Ie,Ue,Oe,We,gt),U.pixelStorei(U.UNPACK_ROW_LENGTH,ze),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,$t),U.pixelStorei(U.UNPACK_SKIP_ROWS,Rt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ln),Y===0&&K.generateMipmaps&&U.generateMipmap(ke),ee.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?A.setTextureCube(C,0):C.isData3DTexture?A.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?A.setTexture2DArray(C,0):A.setTexture2D(C,0),ee.unbindTexture()},this.resetState=function(){E=0,M=0,T=null,ee.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Za?"display-p3":"srgb",t.unpackColorSpace=rt.workingColorSpace===lo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dt?Mi:oh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Mi?dt:Et}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class F_ extends Ah{}F_.prototype.isWebGL1Renderer=!0;class nc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new nc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class k_ extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class z_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ma,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new P;class ic{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ic(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Kl=new P,$l=new lt,Jl=new lt,B_=new P,Ql=new He,Rr=new P,Jo=new An,eu=new He,Qo=new gs;class H_ extends et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dc,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ft),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rr),this.boundingBox.expandByPoint(Rr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rr),this.boundingSphere.expandByPoint(Rr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(i),e.ray.intersectsSphere(Jo)!==!1&&(eu.copy(i).invert(),Qo.copy(e.ray).applyMatrix4(eu),!(this.boundingBox!==null&&Qo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Qo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Dc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$d?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;$l.fromBufferAttribute(i.attributes.skinIndex,e),Jl.fromBufferAttribute(i.attributes.skinWeight,e),Kl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Jl.getComponent(r);if(o!==0){const a=$l.getComponent(r);Ql.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(B_.copy(Kl).applyMatrix4(Ql),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class Rh extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class G_ extends It{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Pt,u=Pt,h,d){super(null,o,a,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const tu=new He,V_=new He;class sc{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:V_;tu.multiplyMatrices(a,t[r]),tu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new sc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new G_(t,e,e,un,kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Rh),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Ta extends ft{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Yi=new He,nu=new He,Cr=[],iu=new Ft,W_=new He,ws=new et,As=new An;class fo extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ta(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,W_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ft),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),iu.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(iu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),As.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(As)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const n=this.matrixWorld,i=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),As.copy(this.boundingSphere),As.applyMatrix4(n),e.ray.intersectsSphere(As)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Yi),nu.multiplyMatrices(n,Yi),ws.matrixWorld=nu,ws.raycast(e,Cr);for(let o=0,a=Cr.length;o<a;o++){const c=Cr[o];c.instanceId=r,c.object=this,t.push(c)}Cr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ta(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class js extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const su=new P,ru=new P,ou=new He,ea=new gs,Lr=new An;class rc extends mt{constructor(e=new pt,t=new js){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)su.fromBufferAttribute(t,i-1),ru.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=su.distanceTo(ru);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(i),Lr.radius+=r,e.ray.intersectsSphere(Lr)===!1)return;ou.copy(i).invert(),ea.copy(e.ray).applyMatrix4(ou);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new P,u=new P,h=new P,d=new P,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let x=p,y=v-1;x<y;x+=f){const E=g.getX(x),M=g.getX(x+1);if(l.fromBufferAttribute(m,E),u.fromBufferAttribute(m,M),ea.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);const R=e.ray.origin.distanceTo(d);R<e.near||R>e.far||t.push({distance:R,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let x=p,y=v-1;x<y;x+=f){if(l.fromBufferAttribute(m,x),u.fromBufferAttribute(m,x+1),ea.distanceSqToSegment(l,u,d,h)>c)continue;d.applyMatrix4(this.matrixWorld);const M=e.ray.origin.distanceTo(d);M<e.near||M>e.far||t.push({distance:M,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const au=new P,cu=new P;class $r extends rc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)au.fromBufferAttribute(t,i),cu.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+au.distanceTo(cu);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class X_ extends rc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ys extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lu=new He,wa=new gs,Pr=new An,Ir=new P;class Jr extends mt{constructor(e=new pt,t=new Ys){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;lu.copy(i).invert(),wa.copy(e.ray).applyMatrix4(lu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Ir.fromBufferAttribute(h,m),uu(Ir,m,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Ir.fromBufferAttribute(h,g),uu(Ir,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function uu(s,e,t,n,i,r,o){const a=wa.distanceSqToPoint(s);if(a<t){const c=new P;wa.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,object:o})}}class Ch extends It{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ae:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new P,i=[],r=[],o=[],a=new P,c=new He;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(St(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(St(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class oc extends Rn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t){const n=t||new ae,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class q_ extends oc{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ac(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Nr=new P,ta=new ac,na=new ac,ia=new ac;class cc extends Rn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Nr.subVectors(i[0],i[1]).add(i[0]),l=Nr);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Nr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ta.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,_,m),na.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,_,m),ia.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,_,m)}else this.curveType==="catmullrom"&&(ta.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),na.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),ia.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(ta.calc(c),na.calc(c),ia.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hu(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function j_(s,e){const t=1-s;return t*t*e}function Y_(s,e){return 2*(1-s)*s*e}function Z_(s,e){return s*s*e}function Os(s,e,t,n){return j_(s,e)+Y_(s,t)+Z_(s,n)}function K_(s,e){const t=1-s;return t*t*t*e}function $_(s,e){const t=1-s;return 3*t*t*s*e}function J_(s,e){return 3*(1-s)*s*s*e}function Q_(s,e){return s*s*s*e}function Fs(s,e,t,n,i){return K_(s,e)+$_(s,t)+J_(s,n)+Q_(s,i)}class Lh extends Rn{constructor(e=new ae,t=new ae,n=new ae,i=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,i.x,r.x,o.x,a.x),Fs(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ex extends Rn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fs(e,i.x,r.x,o.x,a.x),Fs(e,i.y,r.y,o.y,a.y),Fs(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ph extends Rn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tx extends Rn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ih extends Rn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Os(e,i.x,r.x,o.x),Os(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nh extends Rn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Os(e,i.x,r.x,o.x),Os(e,i.y,r.y,o.y),Os(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dh extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(hu(a,c.x,l.x,u.x,h.x),hu(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ae().fromArray(i))}return this}}var Qr=Object.freeze({__proto__:null,ArcCurve:q_,CatmullRomCurve3:cc,CubicBezierCurve:Lh,CubicBezierCurve3:ex,EllipseCurve:oc,LineCurve:Ph,LineCurve3:tx,QuadraticBezierCurve:Ih,QuadraticBezierCurve3:Nh,SplineCurve:Dh});class nx extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qr[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Qr[i.type]().fromJSON(i))}return this}}class du extends nx{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ph(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Ih(this.currentPoint.clone(),new ae(e,t),new ae(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Lh(this.currentPoint.clone(),new ae(e,t),new ae(n,i),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Dh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new oc(e,t,n,i,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class eo extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new P,u=new ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ei extends pt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function v(){const y=new P,E=new P;let M=0;const T=(t-e)/n;for(let R=0;R<=r;R++){const b=[],S=R/r,N=S*(t-e)+e;for(let B=0;B<=i;B++){const V=B/i,I=V*c+a,F=Math.sin(I),L=Math.cos(I);E.x=N*F,E.y=-S*n+m,E.z=N*L,h.push(E.x,E.y,E.z),y.set(F,T,L).normalize(),d.push(y.x,y.y,y.z),f.push(V,1-S),b.push(g++)}_.push(b)}for(let R=0;R<i;R++)for(let b=0;b<r;b++){const S=_[b][R],N=_[b+1][R],B=_[b+1][R+1],V=_[b][R+1];u.push(S,N,V),u.push(N,B,V),M+=6}l.addGroup(p,M,0),p+=M}function x(y){const E=g,M=new ae,T=new P;let R=0;const b=y===!0?e:t,S=y===!0?1:-1;for(let B=1;B<=i;B++)h.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const N=g;for(let B=0;B<=i;B++){const I=B/i*c+a,F=Math.cos(I),L=Math.sin(I);T.x=b*L,T.y=m*S,T.z=b*F,h.push(T.x,T.y,T.z),d.push(0,S,0),M.x=F*.5+.5,M.y=L*.5*S+.5,f.push(M.x,M.y),g++}for(let B=0;B<i;B++){const V=E+B,I=N+B;y===!0?u.push(I,I+1,V):u.push(I+1,I,V),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lc extends Ei{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new lc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uh extends du{constructor(e){super(e),this.uuid=dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new du().fromJSON(i))}return this}}const ix={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Oh(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,u,h,d,f;if(n&&(r=cx(s,e,r,t)),s.length>80*t){a=l=s[0],c=u=s[1];for(let g=t;g<i;g+=t)h=s[g],d=s[g+1],h<a&&(a=h),d<c&&(c=d),h>l&&(l=h),d>u&&(u=d);f=Math.max(l-a,u-c),f=f!==0?32767/f:0}return Zs(r,o,t,a,c,f,0),o}};function Oh(s,e,t,n,i){let r,o;if(i===vx(s,e,t,n)>0)for(r=e;r<t;r+=n)o=fu(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=fu(r,s[r],s[r+1],o);return o&&po(o,o.next)&&($s(o),o=o.next),o}function Ti(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(po(t,t.next)||xt(t.prev,t,t.next)===0)){if($s(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zs(s,e,t,n,i,r,o){if(!s)return;!o&&r&&fx(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?rx(s,n,i,r):sx(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),$s(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=ox(Ti(s),e,t),Zs(s,e,t,n,i,r,2)):o===2&&ax(s,e,t,n,i,r):Zs(Ti(s),e,t,n,i,r,1);break}}}function sx(s){const e=s.prev,t=s,n=s.next;if(xt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&$i(i,a,r,c,o,l,g.x,g.y)&&xt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rx(s,e,t,n){const i=s.prev,r=s,o=s.next;if(xt(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=u<h?u<d?u:d:h<d?h:d,_=a>c?a>l?a:l:c>l?c:l,m=u>h?u>d?u:d:h>d?h:d,p=Aa(f,g,e,t,n),v=Aa(_,m,e,t,n);let x=s.prevZ,y=s.nextZ;for(;x&&x.z>=p&&y&&y.z<=v;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$i(a,u,c,h,l,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&$i(a,u,c,h,l,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&$i(a,u,c,h,l,d,x.x,x.y)&&xt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&$i(a,u,c,h,l,d,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ox(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!po(i,r)&&Fh(i,n,n.next,r)&&Ks(i,r)&&Ks(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),$s(n),$s(n.next),n=s=r),n=n.next}while(n!==s);return Ti(n)}function ax(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gx(o,a)){let c=kh(o,a);o=Ti(o,o.next),c=Ti(c,c.next),Zs(o,e,t,n,i,r,0),Zs(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function cx(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Oh(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(mx(l));for(i.sort(lx),r=0;r<i.length;r++)t=ux(i[r],t);return t}function lx(s,e){return s.x-e.x}function ux(s,e){const t=hx(s,e);if(!t)return e;const n=kh(t,s);return Ti(n,n.next),Ti(t,t.next)}function hx(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let u=1/0,h;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&$i(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Ks(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&dx(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function dx(s,e){return xt(s.prev,s,e.prev)<0&&xt(e.next,s,s.next)<0}function fx(s,e,t,n){let i=s;do i.z===0&&(i.z=Aa(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,px(i)}function px(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Aa(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function mx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function $i(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function gx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!_x(s,e)&&(Ks(s,e)&&Ks(e,s)&&xx(s,e)&&(xt(s.prev,s,e.prev)||xt(s,e.prev,e))||po(s,e)&&xt(s.prev,s,s.next)>0&&xt(e.prev,e,e.next)>0)}function xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function po(s,e){return s.x===e.x&&s.y===e.y}function Fh(s,e,t,n){const i=Ur(xt(s,e,t)),r=Ur(xt(s,e,n)),o=Ur(xt(t,n,s)),a=Ur(xt(t,n,e));return!!(i!==r&&o!==a||i===0&&Dr(s,t,e)||r===0&&Dr(s,n,e)||o===0&&Dr(t,s,n)||a===0&&Dr(t,e,n))}function Dr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ur(s){return s>0?1:s<0?-1:0}function _x(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Fh(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ks(s,e){return xt(s.prev,s,s.next)<0?xt(s,e,s.next)>=0&&xt(s,s.prev,e)>=0:xt(s,e,s.prev)<0||xt(s,s.next,e)<0}function xx(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function kh(s,e){const t=new Ra(s.i,s.x,s.y),n=new Ra(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fu(s,e,t,n){const i=new Ra(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function $s(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ra(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ks{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ks.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];pu(e),mu(n,e);let o=e.length;t.forEach(pu);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,mu(n,t[c]);const a=ix.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function pu(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function mu(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class uc extends pt{constructor(e=new Uh([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:yx;let x,y=!1,E,M,T,R;p&&(x=p.getSpacedPoints(u),y=!0,d=!1,E=p.computeFrenetFrames(u,!1),M=new P,T=new P,R=new P),d||(m=0,f=0,g=0,_=0);const b=a.extractPoints(l);let S=b.shape;const N=b.holes;if(!ks.isClockWise(S)){S=S.reverse();for(let U=0,fe=N.length;U<fe;U++){const Q=N[U];ks.isClockWise(Q)&&(N[U]=Q.reverse())}}const V=ks.triangulateShape(S,N),I=S;for(let U=0,fe=N.length;U<fe;U++){const Q=N[U];S=S.concat(Q)}function F(U,fe,Q){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),U.clone().addScaledVector(fe,Q)}const L=S.length,k=V.length;function H(U,fe,Q){let oe,ee,Ce;const ye=U.x-fe.x,A=U.y-fe.y,w=Q.x-U.x,q=Q.y-U.y,re=ye*ye+A*A,ne=ye*q-A*w;if(Math.abs(ne)>Number.EPSILON){const te=Math.sqrt(re),Te=Math.sqrt(w*w+q*q),ve=fe.x-A/te,be=fe.y+ye/te,Ne=Q.x-q/Te,Fe=Q.y+w/Te,ie=((Ne-ve)*q-(Fe-be)*w)/(ye*q-A*w);oe=ve+ye*ie-U.x,ee=be+A*ie-U.y;const Xe=oe*oe+ee*ee;if(Xe<=2)return new ae(oe,ee);Ce=Math.sqrt(Xe/2)}else{let te=!1;ye>Number.EPSILON?w>Number.EPSILON&&(te=!0):ye<-Number.EPSILON?w<-Number.EPSILON&&(te=!0):Math.sign(A)===Math.sign(q)&&(te=!0),te?(oe=-A,ee=ye,Ce=Math.sqrt(re)):(oe=ye,ee=A,Ce=Math.sqrt(re/2))}return new ae(oe/Ce,ee/Ce)}const G=[];for(let U=0,fe=I.length,Q=fe-1,oe=U+1;U<fe;U++,Q++,oe++)Q===fe&&(Q=0),oe===fe&&(oe=0),G[U]=H(I[U],I[Q],I[oe]);const j=[];let z,J=G.concat();for(let U=0,fe=N.length;U<fe;U++){const Q=N[U];z=[];for(let oe=0,ee=Q.length,Ce=ee-1,ye=oe+1;oe<ee;oe++,Ce++,ye++)Ce===ee&&(Ce=0),ye===ee&&(ye=0),z[oe]=H(Q[oe],Q[Ce],Q[ye]);j.push(z),J=J.concat(z)}for(let U=0;U<m;U++){const fe=U/m,Q=f*Math.cos(fe*Math.PI/2),oe=g*Math.sin(fe*Math.PI/2)+_;for(let ee=0,Ce=I.length;ee<Ce;ee++){const ye=F(I[ee],G[ee],oe);ue(ye.x,ye.y,-Q)}for(let ee=0,Ce=N.length;ee<Ce;ee++){const ye=N[ee];z=j[ee];for(let A=0,w=ye.length;A<w;A++){const q=F(ye[A],z[A],oe);ue(q.x,q.y,-Q)}}}const W=g+_;for(let U=0;U<L;U++){const fe=d?F(S[U],J[U],W):S[U];y?(T.copy(E.normals[0]).multiplyScalar(fe.x),M.copy(E.binormals[0]).multiplyScalar(fe.y),R.copy(x[0]).add(T).add(M),ue(R.x,R.y,R.z)):ue(fe.x,fe.y,0)}for(let U=1;U<=u;U++)for(let fe=0;fe<L;fe++){const Q=d?F(S[fe],J[fe],W):S[fe];y?(T.copy(E.normals[U]).multiplyScalar(Q.x),M.copy(E.binormals[U]).multiplyScalar(Q.y),R.copy(x[U]).add(T).add(M),ue(R.x,R.y,R.z)):ue(Q.x,Q.y,h/u*U)}for(let U=m-1;U>=0;U--){const fe=U/m,Q=f*Math.cos(fe*Math.PI/2),oe=g*Math.sin(fe*Math.PI/2)+_;for(let ee=0,Ce=I.length;ee<Ce;ee++){const ye=F(I[ee],G[ee],oe);ue(ye.x,ye.y,h+Q)}for(let ee=0,Ce=N.length;ee<Ce;ee++){const ye=N[ee];z=j[ee];for(let A=0,w=ye.length;A<w;A++){const q=F(ye[A],z[A],oe);y?ue(q.x,q.y+x[u-1].y,x[u-1].x+Q):ue(q.x,q.y,h+Q)}}}$(),le();function $(){const U=i.length/3;if(d){let fe=0,Q=L*fe;for(let oe=0;oe<k;oe++){const ee=V[oe];Ae(ee[2]+Q,ee[1]+Q,ee[0]+Q)}fe=u+m*2,Q=L*fe;for(let oe=0;oe<k;oe++){const ee=V[oe];Ae(ee[0]+Q,ee[1]+Q,ee[2]+Q)}}else{for(let fe=0;fe<k;fe++){const Q=V[fe];Ae(Q[2],Q[1],Q[0])}for(let fe=0;fe<k;fe++){const Q=V[fe];Ae(Q[0]+L*u,Q[1]+L*u,Q[2]+L*u)}}n.addGroup(U,i.length/3-U,0)}function le(){const U=i.length/3;let fe=0;de(I,fe),fe+=I.length;for(let Q=0,oe=N.length;Q<oe;Q++){const ee=N[Q];de(ee,fe),fe+=ee.length}n.addGroup(U,i.length/3-U,1)}function de(U,fe){let Q=U.length;for(;--Q>=0;){const oe=Q;let ee=Q-1;ee<0&&(ee=U.length-1);for(let Ce=0,ye=u+m*2;Ce<ye;Ce++){const A=L*Ce,w=L*(Ce+1),q=fe+oe+A,re=fe+ee+A,ne=fe+ee+w,te=fe+oe+w;Re(q,re,ne,te)}}}function ue(U,fe,Q){c.push(U),c.push(fe),c.push(Q)}function Ae(U,fe,Q){Me(U),Me(fe),Me(Q);const oe=i.length/3,ee=v.generateTopUV(n,i,oe-3,oe-2,oe-1);Ee(ee[0]),Ee(ee[1]),Ee(ee[2])}function Re(U,fe,Q,oe){Me(U),Me(fe),Me(oe),Me(fe),Me(Q),Me(oe);const ee=i.length/3,Ce=v.generateSideWallUV(n,i,ee-6,ee-3,ee-2,ee-1);Ee(Ce[0]),Ee(Ce[1]),Ee(Ce[3]),Ee(Ce[1]),Ee(Ce[2]),Ee(Ce[3])}function Me(U){i.push(c[U*3+0]),i.push(c[U*3+1]),i.push(c[U*3+2])}function Ee(U){r.push(U.x),r.push(U.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Mx(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qr[i.type]().fromJSON(i)),new uc(n,e.options)}}const yx={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new ae(r,o),new ae(a,c),new ae(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ae(o,1-c),new ae(l,1-h),new ae(d,1-g),new ae(_,1-p)]:[new ae(a,1-c),new ae(u,1-h),new ae(f,1-g),new ae(m,1-p)]}};function Mx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class hc extends pt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let h=e;const d=(t-e)/i,f=new P,g=new ae;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const v=p+m,x=v,y=v+n+1,E=v+n+2,M=v+1;a.push(x,y,M),a.push(y,E,M)}}this.setIndex(a),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class dc extends pt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new P,d=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const v=[],x=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const M=E/t;h.x=-e*Math.cos(i+M*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(i+M*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),m.push(M+y,1-x),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){const x=u[p][v+1],y=u[p][v],E=u[p+1][v],M=u[p+1][v+1];(p!==0||o>0)&&f.push(x,y,M),(p!==n-1||c<Math.PI)&&f.push(y,E,M)}this.setIndex(f),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zs extends pt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new P,h=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,v=(i+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class mo extends pt{constructor(e=new Nh(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new ae;let u=new P;const h=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),v(),p()}function m(x){u=e.getPointAt(x/t,u);const y=o.normals[x],E=o.binormals[x];for(let M=0;M<=i;M++){const T=M/i*Math.PI*2,R=Math.sin(T),b=-Math.cos(T);c.x=b*y.x+R*E.x,c.y=b*y.y+R*E.y,c.z=b*y.z+R*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=i;y++){const E=(i+1)*(x-1)+(y-1),M=(i+1)*x+(y-1),T=(i+1)*x+y,R=(i+1)*(x-1)+y;g.push(E,M,R),g.push(M,T,R)}}function v(){for(let x=0;x<=t;x++)for(let y=0;y<=i;y++)l.x=x/t,l.y=y/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new mo(new Qr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class _t extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class xn extends _t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}function Or(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Sx(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function gu(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function zh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class er{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ex extends er{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case al:r=e,a=2*t-n;break;case cl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case al:o=e,c=2*n-t;break;case cl:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+v*o[l+E]+x*o[c+E]+y*o[h+E];return r}}class Tx extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}}class wx extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Cn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Or(t,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Or(e.times,Array),values:Or(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ex(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case as:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return as;case this.InterpolantFactoryMethodSmooth:return Ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&bx(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ro,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){const _=t[h+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=as;class xs extends Cn{}xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Xs;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Bh extends Cn{}Bh.prototype.ValueTypeName="color";class us extends Cn{}us.prototype.ValueTypeName="number";class Ax extends er{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)wn.slerpFlat(r,0,o,l-a,o,l,c);return r}}class wi extends Cn{InterpolantFactoryMethodLinear(e){return new Ax(this.times,this.values,this.getValueSize(),e)}}wi.prototype.ValueTypeName="quaternion";wi.prototype.DefaultInterpolation=as;wi.prototype.InterpolantFactoryMethodSmooth=void 0;class vs extends Cn{}vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Xs;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;class hs extends Cn{}hs.prototype.ValueTypeName="vector";class Rx{constructor(e,t=-1,n,i=af){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=dn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lx(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Sx(c);c=gu(c,1,u),l=gu(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new us(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,g,_){if(f.length!==0){const m=[],p=[];zh(f,m,p,g),m.length!==0&&_.push(new h(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let v=0;v!==d[g].morphTargets.length;++v){const x=d[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new us(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{const f=".bones["+t[h].name+"]";n(hs,f+".position",d,"pos",i),n(wi,f+".quaternion",d,"rot",i),n(hs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Cx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return us;case"vector":case"vector2":case"vector3":case"vector4":return hs;case"color":return Bh;case"quaternion":return wi;case"bool":case"boolean":return xs;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Lx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Cx(s.type);if(s.times===void 0){const t=[],n=[];zh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Px{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const Ix=new Px;class Ci{constructor(e){this.manager=e!==void 0?e:Ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";const On={};class Nx extends Error{constructor(e,t){super(e),this.response=t}}class to extends Ci{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ei.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(On[e]!==void 0){On[e].push({onLoad:t,onProgress:n,onError:i});return}On[e]=[],On[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=On[e],h=l.body.getReader(),d=l.headers.get("Content-Length")||l.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){v();function v(){h.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let M=0,T=u.length;M<T;M++){const R=u[M];R.onProgress&&R.onProgress(E)}p.enqueue(y),v()}})}}});return new Response(m)}else throw new Nx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ei.add(e,l);const u=On[e];delete On[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=On[e];if(u===void 0)throw this.manager.itemError(e),l;delete On[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Dx extends Ci{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ei.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=qs("img");function c(){u(),ei.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Ux extends Ci{constructor(e){super(e)}load(e,t,n,i){const r=new It,o=new Dx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class tr extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class Ox extends tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const sa=new He,_u=new P,xu=new P;class fc{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qa,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),sa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fx extends fc{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=cs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class kx extends tr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const vu=new He,Rs=new P,ra=new P;class zx extends fc{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rs),ra.copy(n.position),ra.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ra),n.updateMatrixWorld(),i.makeTranslation(-Rs.x,-Rs.y,-Rs.z),vu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu)}}class Hh extends tr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Bx extends fc{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pc extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Bx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Hx extends tr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Bs{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Gx extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ei.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ei.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ei.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ei.add(e,c),r.manager.itemStart(e)}}class Vx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=yu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=yu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function yu(){return(typeof performance>"u"?Date:performance).now()}const mc="\\[\\]\\.:\\/",Wx=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",Xx="[^"+mc.replace("\\.","")+"]",qx=/((?:WC+[\/:])*)/.source.replace("WC",gc),jx=/(WCOD+)?/.source.replace("WCOD",Xx),Yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),Kx=new RegExp("^"+qx+jx+Yx+Zx+"$"),$x=["material","materials","bones","map"];class Jx{constructor(e,t,n){const i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wx,"")}static parseTrackName(e){const t=Kx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);$x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=Jx;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Qx{constructor(e,t,n=0,i=1/0){this.ray=new gs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Ca(e,this,n,t),n.sort(Mu),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Ca(e[i],this,n,t);return n.sort(Mu),n}}function Mu(s,e){return s.distance-e.distance}function Ca(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){const i=s.children;for(let r=0,o=i.length;r<o;r++)Ca(i[r],e,t,!0)}}class bu{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(St(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ev extends $r{constructor(e=10,t=10,n=4473924,i=8947848){n=new we(n),i=new we(i);const r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,f=0,g=-a;d<=t;d++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);const _=d===r?n:i;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}const u=new pt;u.setAttribute("position",new st(c,3)),u.setAttribute("color",new st(l,3));const h=new js({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ja);function La(s,e){return s?e==="rear"?s.rear:e==="bottom"?s.base:s.niche&&e==="top"?s.top:s.niche&&(e==="left"||e==="side")?s.side:1/0:1/0}function Gh(s,e){return 1/(1+(La(s,e)/(e==="bottom"?1.5:7))**2)}function tv(s,e){const t=s.room;if(!t||s.sealed)return;let n=0,i=0;for(const a of s.ports){const c=a.sign*s.velocity[a.a][a.face]*a.area;c>0&&(n+=s.heat[a.id]*c*(.04+.74*a.block+(t.niche?.18:0)),i+=c)}const r=t.niche?.2+(t.top+t.side*2)/30:2,o=i+r;s.returnHeat+=(n/o-s.returnHeat)*-Math.expm1(-e*o/3);for(const a of s.ports)s.heat[a.id+a.sign*s.stride[a.a]]=s.returnHeat}function go(s){var t;const e=(t=s.vent)==null?void 0:t.loop;return s.cooler.kind!=="aio"||!e?null:{...e,gpu:!!(s.gpu.fans&&e.gpu)}}function nv(s,e,t,n,i,r,o){const a=s.gpu?e.gpu:0,c=e.cpu+a,l=s.flow*4180/3600,u=.045*(360/n)*(28/i)**.4*(1+o/150)/Math.sqrt(.25+r),h=t+c*u,d=h+(s.first==="gpu"?a/l:0),f=h+(s.first==="cpu"?e.cpu/l:0);return{water:h,returnWater:h+c/l,cpu:d+e.cpu*(.104+.5/l),gpu:f+a*(.067+.5/l)}}const oa=(s,e,t,n,i,r)=>({name:"Noctua "+e+" PWM",max:t,cfm:n,pressure:i,db:r,url:"https://www.noctua.at/en/products/"+s+"-pwm/specifications"}),Su=(s,e,t,n,i)=>({name:"Lian Li SL-INF "+s+" Reverse Blade",max:e,cfm:t,pressure:n,db:i,reverseBlade:!0,url:"https://lian-li.com/product/uni-fan-sl-infinity-reverse-blade/"}),Pa={120:{real:oa("nf-a12x25","NF-A12x25",2e3,60.09,2.34,22.6),slim:oa("nf-a12x15","NF-A12x15",1850,55.44,1.53,23.9),reverse:Su(120,2100,63.6,2.02,32)},140:{real:oa("nf-a14","NF-A14",1500,82.52,2.08,24.6),reverse:Su(140,1600,71.6,2.95,28.6)}};function Ai(s,e){var t;return Number.isFinite(s==null?void 0:s.slimFrom)&&e>=s.slimFrom?Pa[120].slim:(t=Pa[s==null?void 0:s.size])==null?void 0:t[(s==null?void 0:s.model)===!0?"real":s==null?void 0:s.model]}function iv(s){const e=s.panels.front==="glass",t=/HYTE.*Y(?:60|70)/i.test(s.name),n=/Meshify 2(?! Compact| Mini| Lite| XL)/i.test(s.name),i=t?["bottom","side","top"]:n?["front","top","bottom"]:e?["bottom","side"]:["front"];return{caseId:s.id,known:t||n,filters:Object.fromEntries(i.map(r=>[r,!0])),dust:{cpu:0,gpu:0},days:0,rate:0,pushPull:!1}}function Vh(s,e){var n,i;if((n=s==null?void 0:s.open)!=null&&n[e]||!((i=s==null?void 0:s.filters)!=null&&i[e]))return 0;const t=(s.dust[e]||0)/100;return .26+.9*t+5*t*t}function Wh(s,e){var r;const t=s.radiator?s.sideRad?"side":s.frontRad?"front":"top":s.zone,n=Vh(e,t)+Gh(e==null?void 0:e.room,t)*1.5+(s.radiator?1.4+5*(((r=e==null?void 0:e.dust)==null?void 0:r.cpu)||0)/100:0),i=1/Math.sqrt(1+n/s.pressure);return{...s,freeCfm:s.cfm,cfm:s.cfm*i,jetRatio:s.jetRatio*i}}function sv(s,e,t){const n=e==null?void 0:e[s.sensor];if(!Number.isFinite(n))return t;if(s.zero&&n<s.low)return 0;const i=Math.min(1,Math.max(0,(n-s.low)/(s.high-s.low))),r=Math.min(s.max,Math.max(s.min,s.mid??(s.min+s.max)/2)),o=i<.5?s.min+(r-s.min)*i*2:r+(s.max-r)*(i-.5)*2;return Math.round(t*o/100/10)*10}function Eu(s,e){var n,i,r,o,a,c,l;let t=!1;for(const u of[...Object.values(s.fanZones),...Object.values(s.internalFans)]){u.command??(u.command=[]);for(let h=0;h<u.count;h++){const f=((o=(r=(n=s.vent)==null?void 0:n.hubs)==null?void 0:r[(i=u.links)==null?void 0:i[h]])==null?void 0:o.group)||(((a=u.curves)==null?void 0:a[h])===!1?null:((c=u.curves)==null?void 0:c[h])||u.group),g=f?sv(f,e,((l=Ai(u,h))==null?void 0:l.max)||2500):null;(u.command[h]??null)!==g&&(t=!0),u.command[h]=g}}return t}function rv(s,e,t){var a;if(!(t>0)||(s.days=Math.round((s.days+t)*1e9)/1e9,e.sealed))return!1;const n={};for(const c of e.ports)n[c.zone]=(n[c.zone]||0)+c.weight;let i=0,r=!1;function o(c,l){const u=s.dust[c]||0;s.dust[c]=Math.min(100,u+l),s.dust[c]!==u&&(r=!0)}for(const[c,l]of Object.entries(n))s.filters[c]&&!((a=s.open)!=null&&a[c])?(o(c,t*.42*l),i+=l*.22):i+=l;for(const c of["cpu","gpu"]){const l=e.fins.filter(([,h])=>(h.component||"cpu")===c);if(!l.length)continue;const u=l.reduce((h,[d])=>h+Math.hypot(...e.u.map(f=>f[d])),0)/l.length;o(c,t*.14*i*Math.min(2,u+.15))}return r}const no="mesh",_c={120:1.2,140:1.4},Ia={120:62,140:85},ds={mesh:{id:"mesh",name:"AeroMesh 500",desc:"Mid-Tower, сетчатая передняя панель. Классика продувания.",price:6490,size:{w:2.2,h:4.8,d:4.2},panels:{front:"mesh",left:"glass"},shroud:"normal",maxMB:3.05,maxGPULen:2.4,maxRadLen:2,frontMountZ:1.91,rearMountZ:-1.91,fanZones:{front:{normal:[0,0,-1],role:"intake",max:3,sizes:[120,140],x:0,yRange:[-1.4,1.4],z:1.91},top:{normal:[0,1,0],role:"exhaust",max:3,sizes:[120,140],x:.3,y:2.2,zRange:[-1,1]},rear:{normal:[0,0,-1],role:"exhaust",max:1,sizes:[120,140],x:0,yRange:[.4,1.2],z:-1.91}},flow:{dir:[0,.15,-1],resistance:.9}},compact:{id:"compact",name:"Compact 300",desc:"Mini-ITX, компактный. Ограниченное место для кулеров и GPU.",price:4990,size:{w:1.8,h:3.6,d:3.4},panels:{front:"mesh",left:"glass"},shroud:"compact",maxMB:1.7,maxGPULen:1.8,maxRadLen:1.2,frontMountZ:1.5,rearMountZ:-1.5,fanZones:{front:{normal:[0,0,-1],role:"intake",max:2,sizes:[120],x:0,yRange:[-1,1],z:1.5},top:{normal:[0,1,0],role:"exhaust",max:2,sizes:[120,140],x:.2,y:1.6,zRange:[-.8,.8]},rear:{normal:[0,0,-1],role:"exhaust",max:1,sizes:[120],x:0,yRange:[.2,.8],z:-1.5}},flow:{dir:[0,.1,-1],resistance:1.1}},aquarium:{id:"aquarium",name:"Panoramic 700",desc:"Dual-chamber, панорамное стекло. Отдельная камера для БП и проводов.",price:12990,size:{w:2.6,h:5.2,d:4.6},panels:{front:"glass",left:"glass"},shroud:"normal",maxMB:3.05,maxGPULen:3,maxRadLen:2.4,frontMountZ:2.1,rearMountZ:-2.1,fanZones:{front:{normal:[0,0,-1],role:"intake",max:3,sizes:[120,140],x:0,yRange:[-1.6,1.6],z:2.1},top:{normal:[0,1,0],role:"exhaust",max:3,sizes:[120,140],x:.4,y:2.4,zRange:[-1.2,1.2]},rear:{normal:[0,0,-1],role:"exhaust",max:1,sizes:[120,140],x:0,yRange:[.5,1.4],z:-2.1},bottom:{normal:[0,-1,0],role:"intake",max:3,sizes:[120,140],x:0,y:-2.3,zRange:[-1.2,1.2]},side:{normal:[1,0,0],role:"intake",max:2,sizes:[120],x:-1.1,yRange:[-1.2,1.2],zRange:[-1,1]}},flow:{dir:[0,.2,-1],resistance:.8}},titan:{id:"titan",name:"Titan 900",desc:"Full-Tower, максимальное пространство. Под E-ATX, 2×360 радиаторы, XL GPU.",price:18990,size:{w:2.8,h:6,d:5.2},panels:{front:"mesh",left:"glass"},shroud:"normal",maxMB:3.3,maxGPULen:3.3,maxRadLen:2.8,frontMountZ:2.4,rearMountZ:-2.4,fanZones:{front:{normal:[0,0,-1],role:"intake",max:4,sizes:[140],x:0,yRange:[-2,2],z:2.4},top:{normal:[0,1,0],role:"exhaust",max:4,sizes:[140],x:.5,y:2.8,zRange:[-1.4,1.4]},rear:{normal:[0,0,-1],role:"exhaust",max:1,sizes:[140],x:0,yRange:[.6,1.6],z:-2.4},bottom:{normal:[0,-1,0],role:"intake",max:3,sizes:[140],x:0,y:-2.8,zRange:[-1.4,1.4]}},flow:{dir:[0,.2,-1],resistance:.7}}},ov={mb:[{id:"mb-itx",name:"Мат. плата Mini-ITX",size:1.7,slots:2,price:12990,socket:"AM5",ram_type:"DDR5"},{id:"mb-matx",name:"Мат. плата Micro-ATX",size:2.44,slots:4,price:10990,socket:"LGA1700",ram_type:"DDR4"},{id:"mb-atx",name:"Мат. плата ATX",size:3.05,slots:4,price:14990,socket:"AM5",ram_type:"DDR5"}],cpu:[{id:"r5-5600",name:"AMD Ryzen 5 5600 (65 Вт)",tdp:65,price:11990,socket:"AM4"},{id:"r5-7600",name:"AMD Ryzen 5 7600 (65 Вт)",tdp:65,price:21990,socket:"AM5"},{id:"i5-12400f",name:"Intel Core i5-12400F (65 Вт)",tdp:65,price:13990,socket:"LGA1700"},{id:"i5-13600k",name:"Intel Core i5-13600K (125 Вт)",tdp:125,price:28990,socket:"LGA1700"},{id:"r7-7800x3d",name:"AMD Ryzen 7 7800X3D (120 Вт)",tdp:120,price:38990,socket:"AM5"},{id:"i7-14700k",name:"Intel Core i7-14700K (125 Вт)",tdp:125,price:44990,socket:"LGA1700"},{id:"r9-7950x",name:"AMD Ryzen 9 7950X (170 Вт)",tdp:170,price:52990,socket:"AM5"},{id:"i9-14900k",name:"Intel Core i9-14900K (253 Вт)",tdp:253,price:58990,socket:"LGA1700"}],cooler:[{id:"box",name:"Боксовый кулер",capacity:95,price:0,kind:"box"},{id:"tower4",name:"Башенный 4 трубки, 120 мм",capacity:150,price:3490,kind:"tower"},{id:"tower6",name:"Башенный 6 трубок, две секции",capacity:235,price:5490,kind:"dualtower"},{id:"aio120",name:"СЖО 120 мм (сзади/сверху)",capacity:180,price:4990,kind:"aio",radLen:.72},{id:"aio240",name:"СЖО 240 мм (сверху)",capacity:265,price:8990,kind:"aio",radLen:1.32},{id:"aio360",name:"СЖО 360 мм (сверху)",capacity:350,price:12990,kind:"aio",radLen:1.92}],gpu:[{id:"none",name:"Нет (встроенная графика)",tdp:0,price:0,fans:0,len:0,slots:0},{id:"gtx1650",name:"GTX 1650 (75 Вт, 1 вент.)",tdp:75,price:16990,fans:1,len:1.1,slots:2},{id:"rtx4060",name:"RTX 4060 (115 Вт, 2 вент.)",tdp:115,price:34990,fans:2,len:1.5,slots:2},{id:"rx7600",name:"RX 7600 (165 Вт, 2 вент.)",tdp:165,price:31990,fans:2,len:1.6,slots:2},{id:"rtx4070",name:"RTX 4070 (200 Вт, 2 вент.)",tdp:200,price:59990,fans:2,len:1.9,slots:2.5},{id:"rtx4080",name:"RTX 4080 (320 Вт, 3 вент.)",tdp:320,price:119990,fans:3,len:2.4,slots:3},{id:"rx7900xtx",name:"RX 7900 XTX (355 Вт, 3 вент.)",tdp:355,price:94990,fans:3,len:2.5,slots:3},{id:"rtx4090",name:"RTX 4090 (450 Вт, 3 вент., 3.5 слота)",tdp:450,price:179990,fans:3,len:2.6,slots:3.5}],ram:[{id:"ram-2x8",name:"16 ГБ (2×8) DDR4",sticks:2,heat:6,rgb:!1,price:3290},{id:"ram-2x16",name:"32 ГБ (2×16) DDR5",sticks:2,heat:10,rgb:!1,price:8990},{id:"ram-2x32",name:"64 ГБ (2×32) DDR5",sticks:2,heat:14,rgb:!1,price:18990},{id:"ram-4x16",name:"64 ГБ (4×16) DDR5 RGB",sticks:4,heat:16,rgb:!0,price:21990}],storage:[{id:"st-none",name:"Без накопителей",heat:0,price:0,nvme:!1,ssd:0,hdd:0},{id:"st-nvme1",name:"NVMe 1 ТБ",heat:8,price:4990,nvme:!0,ssd:0,hdd:0},{id:"st-mix",name:'NVMe 2 ТБ + 2.5" SSD 1 ТБ',heat:12,price:11990,nvme:!0,ssd:1,hdd:0},{id:"st-full",name:"NVMe 2 ТБ + HDD 4 ТБ",heat:16,price:14500,nvme:!0,ssd:0,hdd:1}],psu:[{id:"psu-550",name:"БП 550 Вт 80+ Bronze",watts:550,price:3990,size:.8},{id:"psu-750",name:"БП 750 Вт 80+ Gold",watts:750,price:6490,size:.9},{id:"psu-1000",name:"БП 1000 Вт 80+ Gold",watts:1e3,price:9990,size:1},{id:"psu-1200",name:"БП 1200 Вт 80+ Platinum",watts:1200,price:14990,size:1.1}],fansExtra:[{id:"fans-stock",name:"Только штатные вентиляторы",mult:1,price:0},{id:"fans-plus",name:"Вентиляторы на все посадки",mult:1.25,price:4500},{id:"fans-pro",name:"Тихие premium-вентиляторы",mult:1.35,price:9e3}]},nr=24;function fs(s){return Math.ceil((s.cpu.tdp+s.gpu.tdp+120)*1.25/50)*50}function Xh(s,e){var o,a,c,l;if(!s.socket||!e.socket)return{ok:!0,note:"Нет данных о сокете"};if(s.socket!==e.socket)return{ok:!1,note:"Сокеты не совпадают · "+s.socket+" / "+e.socket};const t=((o=e.specs)==null?void 0:o.chipset)||"",n=(c=(a=s.name)==null?void 0:a.match(/Core i[3579][ -]([6789])\d{3}/i))==null?void 0:c[1],i=(l=t.match(/(?:Z|H|B|Q)([123])\d{2}/i))==null?void 0:l[1];return/1151/.test(s.socket)&&n&&i&&Number(n)>=8!=(i==="3")?{ok:!1,note:t+" несовместим с поколением процессора, несмотря на одинаковый сокет."}:{ok:!0,note:(e.id==="xy81tonxw"&&/Ryzen (?:[3579] )?[789]\d{3}/i.test(s.name)?"Серия CPU поддерживается платой. ":"Сокет "+s.socket+" совпадает. ")+"Уточните модель CPU и версию BIOS по списку производителя."}}function Hs(s,e,t,n=ds){var r,o,a,c,l,u;const i=n[t.caseId||no];if(!i)return!0;switch(s){case"mb":{const h=(r=i.specs)==null?void 0:r.supported_motherboard_form_factors;if(h!=null&&h.length&&((o=e.specs)!=null&&o.form_factor)){const d=f=>f.toLowerCase().replace(/[- ]/g,"").replace("extendedatx","eatx");return h.some(f=>d(f)===d(e.form))}return e.size<=i.maxMB+1e-6}case"cpu":return Xh(e,t.mb).ok;case"gpu":return e.len<=i.maxGPULen+1e-6;case"cooler":{const h=e.kind!=="aio"||((a=qt(i,e))==null?void 0:a.fits)===!0||((c=qt(i,e,!1,!0))==null?void 0:c.fits)===!0||((l=qt(i,e,!1,"side"))==null?void 0:l.fits)===!0,d=!((u=e.sockets)!=null&&u.length)||!t.cpu.socket||e.sockets.includes(t.cpu.socket);return h&&d}case"ram":{const h=!e.ddr||!t.mb.ram_type||e.ddr===t.mb.ram_type;return e.sticks<=t.mb.slots&&h}case"psu":return e.watts>=fs({...t,gpu:t.gpu,cpu:t.cpu});default:return!0}}function qh(s){var e;return(e=s.fanMounts)!=null&&e.side?/HYTE Y70\b/i.test(s.name)?[120,140,240,280,360]:/HYTE Y60\b/i.test(s.name)?[240,280]:/O11 Dynamic EVO XL/i.test(s.name)?[240,280,360,420]:/O11 Dynamic EVO RGB/i.test(s.name)?[240,280,360]:[]:[]}function qt(s,e,t=!1,n=!1,i={}){var b,S,N,B,V;if((e==null?void 0:e.kind)!=="aio")return null;const{w:r,h:o,d:a}=s.size,c=Number((b=e.specs)==null?void 0:b.radiator_size),l=[120,140,240,280,360,420],u=Number((N=(S=e.name)==null?void 0:S.match(/\b(120|140|240|280|360|420)\s*(?:mm|мм)\b/i))==null?void 0:N[1]),h=l.includes(c)?c:u||(c===394?360:0)||((B=e.specs)!=null&&B.fan_quantity&&[120,140].includes(e.specs.fan_size)?e.specs.fan_quantity*e.specs.fan_size:Math.max(1,Math.round(((e.radLen||1.32)-.12)/.6))*120),d=h%140===0?1.4:1.2,f=Math.round(h/(100*d)),g=Math.max(h/100+.24,c===394?3.94:0),_=((i==null?void 0:i.radMM)||28)/100,m=i!=null&&i.slim?.15:.25,p=r/2-(s.panels.front==="glass"?.78:.2),v=Math.max(-r/2+d/2+.12,Math.min(-.06,p-.42-d/2)),x=d===1.2?.15:.25;if(n==="side"||!n&&(i!=null&&i.sideRad)){const I=(V=s.fanMounts)==null?void 0:V.side,F=(I==null?void 0:I.center[2])??0,L=Math.min(r/2-.31,/HYTE Y70/i.test(s.name)?1.25:1.5),k=!!t&&_+m+x<=L+1e-6,H=_+m+(k?x:0),G=r/2-.07-_/2-(k?x:0),j=qh(s).includes(h)&&I.capacity[Math.round(d*100)]>=f&&o>=g+.68-1e-6&&H<=L+1e-6&&F-d/2>=-a/2+2.55&&F+d/2<a/2;return{side:!0,mm:h,pitch:d,count:f,length:g,thickness:_,x:G,y:0,z:F,dual:k,second:x,depth:H,fits:j,fans:Array.from({length:f*(k?2:1)},(z,J)=>[J<f?G-_/2-m/2-.015:G+_/2+x/2,(J%f-(f-1)/2)*d,F])}}const y=t&&o>=3.65&&(!/HYTE.*Y70/i.test(s.name)||_+m+x<=.68001)&&!/HYTE.*Y60/i.test(s.name),E=_+m+(y?x:0);if(n){const I=a/2-.07-_/2-(y?x:0),F=s.panels.front!=="glass"&&l.includes(h)&&r>=d+.39&&o>=g+.16&&a>E+1;return{mm:h,pitch:d,count:f,length:g,thickness:_,x:v,y:0,z:I,dual:y,second:x,fits:F,front:!0,depth:E,fans:Array.from({length:f*(y?2:1)},(L,k)=>[v,(k%f-(f-1)/2)*d,k<f?I-_/2-m/2-.015:I+_/2+x/2])}}const M=o/2-.07-_/2-(y?x:0),T=M-_/2-m/2-.015,R=l.includes(h)&&a>=g+.16-1e-6&&r>=d+.39-1e-6;return{mm:h,pitch:d,count:f,length:g,thickness:_,x:v,y:M,depth:E,fanY:T,dual:y,second:x,fits:R,fans:Array.from({length:f*(y?2:1)},(I,F)=>[v,F<f?T:M+_/2+x/2,(F%f-(f-1)/2)*d])}}function ir(s,e,t){const n=qt(s,e,t==null?void 0:t.pushPull,t==null?void 0:t.frontRad,t);if(!n)return s.fanMounts||Vr(s.size,s.panels.front==="glass");if(n.side){const r={...s.fanMounts};return delete r.side,r}if(n.front){const r=Vr(s.size,!1);if(delete r.front,r.top){const o=s.size.d-.76-n.depth;r.top.center[2]-=n.depth/2;for(const a of r.top.sizes){const c=Math.floor((o+1e-4)/_c[a]);c<1?delete r.top.capacity[a]:r.top.capacity[a]=Math.min(c,r.top.capacity[a])}r.top.sizes=Object.keys(r.top.capacity).map(Number),r.top.max=Math.max(...Object.values(r.top.capacity)),r.top.sizes.length||delete r.top}return r}const i=Vr(s.size,s.panels.front==="glass",!0,Math.max(0,n.depth-.53));return delete i.top,i}function _o(s,e,t=1){var o,a,c;const n=qt(s,e.cooler,(o=e.vent)==null?void 0:o.pushPull,(a=e.vent)==null?void 0:a.frontRad,e.vent);if(!(n!=null&&n.fits))return[];const i=(c=e.internalFans)==null?void 0:c.cpu,r=n.fans.map((l,u)=>{var h;return xo({zone:"cpu",pos:l,sideRad:!!n.side,normal:n.side?[-1,0,0]:n.front?[0,0,-1]:[0,1,0],frontRad:!!n.front,frame:u>=n.count?n.second:(h=e.vent)!=null&&h.slim?.15:.25,size:n.pitch,radiator:!0,role:n.front||n.side?"intake":"exhaust",cfm:Ia[Math.round(n.pitch*100)]},(i==null?void 0:i.id)===e.cooler.id?i:null,u,t)}).map(l=>Wh(l,e.vent));if(n.dual)for(let l=0;l<n.count;l++){const u=r[l],h=r[l+n.count];if(!(!u.enabled||!h.enabled))if(u.role===h.role){const d=Math.max(u.cfm,h.cfm)+.2*Math.min(u.cfm,h.cfm);u.cfm=h.cfm=d/2,u.jetRatio=h.jetRatio=d/Ia[Math.round(n.pitch*100)]}else{const d=u.cfm-h.cfm;u.cfm=Math.max(0,d),h.cfm=Math.max(0,-d)}}return r}function Vr({w:s,h:e,d:t},n,i=!1,r=0){const o=i?.31+r:0,a={};function c(l,u,h,d,f,g,_,m=4){const p={};for(const x of[120,140]){const y=_c[x];_>=y&&g>=y&&(p[x]=Math.min(m,Math.floor((g+1e-4)/y)))}const v=Object.keys(p).map(Number);v.length&&(a[l]={normal:u,role:h,center:d,axis:f,capacity:p,sizes:v,max:p[v[0]]})}return n?(c("side",[-1,0,0],"intake",[s/2-.23,-o/2,t/2-.82],1,e-.76-o,1.4,3),c("bottom",[0,1,0],"intake",[-.16,-e/2+.2,0],2,t-.24,s-.56)):c("front",[0,0,-1],"intake",[-.06,-.13-o/2,t/2-.2],1,e-.38-o,s-.32),c("top",[0,1,0],"exhaust",[-.06,e/2-.2,n?.13:0],2,t-(n?.5:.76),s-.32),c("rear",[0,0,-1],"exhaust",[-.06,e/2-1.1-o,-t/2+.2],1,1.4,s-.32,1),a}const ri=1500;function xc(s,e,t){var r,o,a,c,l;const n=((r=s==null?void 0:s.command)==null?void 0:r[e])??((o=s==null?void 0:s.rpm)==null?void 0:o[e])??ri,i=Ai(s,e);return((a=s==null?void 0:s.enabled)==null?void 0:a[e])===!1||(c=s==null?void 0:s.failed)!=null&&c[e]?0:Math.min(Number.isFinite((l=s==null?void 0:s.command)==null?void 0:l[e])?n:n*t,(i==null?void 0:i.max)??1/0)}function xo(s,e,t,n=1){var u,h,d;const i=Ai(e,t),r=xc(e,t,n)/n,o=((u=e==null?void 0:e.enabled)==null?void 0:u[t])!==!1&&r>0,a=((h=e==null?void 0:e.reverse)==null?void 0:h[t])===!0,c=a&&s.role!=="cpu"?s.role==="intake"?"exhaust":"intake":s.role,l=o?r/ri:0;return{...s,index:t,enabled:o,role:c,ratio:l,rpm:r,reversed:a,failed:!!((d=e==null?void 0:e.failed)!=null&&d[t]),reverseBlade:!!(i!=null&&i.reverseBlade),pressure:(i==null?void 0:i.pressure)??1.7,normal:a?s.normal.map(f=>-f):s.normal,cfm:i?i.cfm*r/i.max:s.cfm*l,jetRatio:i?i.cfm*r/i.max/s.cfm:l,noisePower:o?10**(((i==null?void 0:i.db)??26)/10)*(r*n/((i==null?void 0:i.max)??ri))**5:0}}function ys(s,e=ds[no],t=1,n=null,i=null){const r=ir(e,n,i),o=[];for(const[a,c]of Object.entries(s||{})){const l=r[a];if(!l)continue;const u=l.capacity[c.size]?c.size:l.sizes[0],h=Math.min(c.count,l.capacity[u]),d=_c[u];for(let f=0;f<h;f++){const g=[...l.center],_=c.slots,m=(_==null?void 0:_.length)===h&&new Set(_).size===h&&_.every(p=>Number.isInteger(p)&&p>=0&&p<l.capacity[u]);g[l.axis]+=(m?_[f]-(l.capacity[u]-1)/2:f-(h-1)/2)*d,o.push(xo({zone:a,pos:g,normal:l.normal,role:l.role,size:d,cfm:Ia[u]},c,f,t))}}return o.map(a=>Wh(a,i))}function io(s,e){var c,l,u;const t=(c=s.mb.specs)==null?void 0:c.fan_headers,n=new Set,i=ys(s.fanZones,e,s.rpm,s.cooler,s.vent),r=s.internalFans.cpu;for(let h=0;h<((r==null?void 0:r.count)||0);h++)i.push({zone:"cpu",index:h});for(const h of i){const f=(l=(h.zone==="cpu"?r:s.fanZones[h.zone]).links)==null?void 0:l[h.index];n.add(f&&((u=s.vent.hubs)!=null&&u[f])?"hub-"+f:h.zone+"-"+h.index)}const o=t&&["case_fan","cpu_fan","cpu_opt"].some(h=>Number.isFinite(t[h]))?(t.case_fan||0)+(t.cpu_fan||0)+(t.cpu_opt||0):null,a=s.cooler.kind==="aio"&&!((t==null?void 0:t.pump)>0)?1:0;return{needed:n.size+a,count:o,pump:a}}function av(s,e){var d,f,g;const t=[],n=(_,m=!1)=>t.push({text:_,bad:m}),i=Xh(s.cpu,s.mb);n(i.note,!i.ok);const{needed:r,count:o,pump:a}=io(s,e);n("Разъёмы вентиляторов · нужно "+r+(o===null?" · число на плате неизвестно":" из "+o)+(a?" (с помпой)":""),o!==null&&r>o);const c=fs(s);if(n("БП · "+s.psu.watts+" Вт, рекомендуется от "+c+" Вт",s.psu.watts<c),s.vent.vertical){const _=(d=e.specs)==null?void 0:d.riser_expansion_slots;n("Вертикальная GPU · "+(Number.isFinite(_)?_+" слотов, нужно "+s.gpu.slots:"проверьте наличие райзера и крепления"),Number.isFinite(_)&&_<s.gpu.slots)}const l=qt(e,s.cooler,s.vent.pushPull,s.vent.frontRad,s.vent);l&&n("СЖО "+l.mm+" мм · "+(l.side?"сбоку":l.front?"спереди":"сверху")+" · пакет ≈ "+Math.round(l.depth*100)+" мм");const u=(f=s.cooler.specs)==null?void 0:f.height,h=(g=e.specs)==null?void 0:g.max_cpu_cooler_height;return!l&&u&&h&&n("Высота кулера · "+u+" из "+h+" мм",u>h),t}function jh(s,e,t){const n=ir(e,s.cooler,s.vent),i=[],r=Math.round(t.size*100);for(const[o,a]of Object.entries(n)){const c=s.fanZones[o],l=a.capacity[r];if(!l||!c||c.count&&c.size!==r||c.count&&c.model!==s.fanZones[t.zone].model)continue;const u=Na(c,l);for(let h=0;h<l;h++){if(u.includes(h)&&!(o===t.zone&&h===u[t.index]))continue;const d=[...a.center];d[a.axis]+=(h-(l-1)/2)*t.size,i.push({zone:o,slot:h,pos:d,cap:l})}}return i}function Na(s,e){var t;return((t=s.slots)==null?void 0:t.length)===s.count&&s.slots.every(n=>n<e)?[...s.slots]:Array.from({length:s.count},(n,i)=>i+Math.floor((e-s.count)/2))}function cv(s,e,t,n){const i=ir(e,s.cooler,s.vent);if(!jh(s,e,t).some(a=>a.zone===n.zone&&a.slot===n.slot))return!1;const r=s.fanZones[t.zone],o=s.fanZones[n.zone];if(r.slots=Na(r,i[t.zone].capacity[r.size]),r===o)return r.slots[t.index]=n.slot,!0;o.count||(o.size=r.size,o.model=r.model),o.slots=Na(o,i[n.zone].capacity[r.size]);for(const a of["enabled","failed","rpm","reverse","links","curves","command"]){r[a]??(r[a]=[]),o[a]??(o[a]=[]);const c=r[a][t.index];r[a].splice(t.index,1),o[a][o.count]=a==="reverse"?t.role!==i[n.zone].role:c}return r.slots.splice(t.index,1),r.count--,o.slots.push(n.slot),o.count++,!0}const Lt=s=>document.getElementById(s),lv={case:"Каркас",fans:"Вентиляторы",mb:"Плата",cpu:"CPU",cooler:"Кулер / СЖО",ram:"Память",gpu:"Видеокарта",storage:"Диски",psu:"Блок питания"},uv=["x","y","z"];function Ji(s){const e=s.normal.map(t=>t?s.zone==="gpu"?.12:s.frame??.25:s.size);return new Ft().setFromCenterAndSize(new P(...s.pos),new P(...e))}function so(s,e){return Math.max(...uv.map(t=>Math.max(e.min[t]-s.max[t],s.min[t]-e.max[t])))}function hv(s){const e=[...s.surfaces.filter(t=>["cpu","gpu","ram"].includes(t.key)).map(t=>t.box),...s.fanGroups.filter(t=>["cpu","gpu"].includes(t.zone)).map(Ji)];return t=>{const n=t.map(Ji);return n.every((i,r)=>!e.some(o=>so(i,o)<-.001)&&!n.slice(0,r).some(o=>so(i,o)<-.001))}}function dv(s,e){var p;const t=s.state,n=e.caseDef,i=av(t,n),r=(p=e.surfaces.find(v=>v.key==="gpu"))==null?void 0:p.box,o=e.surfaces.filter(v=>v.key==="ram").map(v=>v.box),a=e.surfaces.filter(v=>v.key==="cpu").map(v=>v.box),c=e.fanGroups.filter(v=>v.zone==="cpu").map(Ji),l=[];function u(v,x,y){let E=1/0,M;for(const R of x)for(const b of y){const S=so(R,b);S<E&&(E=S,M=[R,b])}if(!M)return;const T=E<-.001;i.push({text:v+" · "+(T?"пересечение ":"зазор ")+Math.round(Math.abs(E)*100)+" мм",bad:T}),T&&l.push(...M)}const h=[...a,...c];if(u(t.cooler.kind==="aio"?"СЖО / RAM":"Кулер / RAM",h,o),r){const v=[r,...e.fanGroups.filter(y=>y.zone==="gpu").map(Ji)];u(t.vent.frontRad?"GPU / передняя СЖО":"GPU / кулер",v,h),u("GPU / корпусные вентиляторы",v,e.fanGroups.filter(y=>!["gpu","cpu"].includes(y.zone)).map(Ji));const x=Math.round((t.gpu.len-n.maxGPULen)*100);x>0&&(l.push(r),i.push({bad:!0,text:"GPU превышает лимит на "+x+" мм"}))}const d=e.fanGroups.filter(v=>!["gpu","cpu"].includes(v.zone)).map(Ji);d.some(v=>h.some(x=>so(x,v)<-.001))&&u("Кулер / корпусные вентиляторы",h,d);const f=n.size.w/2-.03;h.some(v=>v.min.x<-f)&&(l.push(...h),i.push({text:"Кулер выходит за боковую стенку",bad:!0})),e.alerts||(e.alerts=new Nt,e.root.add(e.alerts));const g=e.alerts;if(!g.children.length)for(const v of new Set(l)){const x=new et(new _n(...v.getSize(new P).addScalar(.02).toArray()),new Xt({color:16717118,transparent:!0,opacity:.38,depthWrite:!1,depthTest:!1}));v.getCenter(x.position),x.renderOrder=23,g.add(x)}const _=Lt("fit-results");_.replaceChildren();for(const v of i){const x=document.createElement("li");x.textContent=v.text,x.className=v.bad?"issue":"",_.append(x)}const m=i.filter(v=>v.bad).length;Lt("fit-count").textContent=m?"Замечаний · "+m:"Явных конфликтов нет",Lt("fit-count").classList.toggle("issue",!!m)}function Tu(s,e){e.root.userData.layerRevision=(e.root.userData.layerRevision||0)+1;const t=s.layers||{};e.root.traverse(n=>{var o;const i=n.userData.layer;if(!i)return;const r=t[i]||"show";n.visible=r!=="hide"&&!((o=s.state.vent.open)!=null&&o[n.userData.panel]),n.traverse(a=>{if(!(!a.material||a.material.visible===!1)){if(!a.original){if(r!=="xray")return;a.original=a.material;const c=l=>{const u=l.clone();return u.transparent=!0,u.opacity=Math.min(l.opacity,.16),u.depthWrite=!1,u};a.faded=Array.isArray(a.material)?a.material.map(c):c(a.material)}a.material=r==="xray"?a.faded:a.original}})})}function Yh(s,e){var h;const t=s.state,n=e.caseDef,i=t.vent,r=Lt("gpu-vertical");r.disabled=!t.gpu.fans,r.checked=!!i.vertical,r.onchange=()=>{i.vertical=r.checked,s.onChange("fanZones")};const o=Lt("rad-position"),a=Lt("telemetry");for(const d of a.querySelectorAll("[data-cool]"))d.onclick=()=>{for(const f of a.querySelectorAll("[data-cool]")){const g=f===d;f.setAttribute("aria-pressed",String(g)),Lt("cool-"+f.dataset.cool).hidden=!g}a.scrollTop=0};Lt("open-radiator").disabled=t.cooler.kind!=="aio",Lt("open-radiator").onclick=()=>{a.hidden&&document.querySelector('[data-panel="telemetry"]').click(),a.querySelector('[data-cool="parts"]').click(),o.focus()},Lt("rad-settings").hidden=t.cooler.kind!=="aio";const c=Lt("rad-mm");c.disabled=t.cooler.kind!=="aio",c.value=i.radMM||28,c.onchange=()=>{i.radMM=Math.round(Math.max(15,Math.min(65,c.valueAsNumber||28))),s.buildFanControls(),s.onChange("fanZones")};const l=qh(n);for(const d of o.options)d.disabled=!((h=qt(n,t.cooler,!1,d.value==="side"?"side":d.value==="front",{...i,sideRad:!1}))!=null&&h.fits);o.value=i.sideRad?"side":i.frontRad?"front":"top",o.onchange=()=>{i.sideRad=o.value==="side",i.frontRad=o.value==="front",s.buildFanControls(),s.onChange("fanZones")},Lt("rad-note").textContent=l.length?o.options[1].disabled?"Сбоку нет места для этой СЖО. Размеры крепления — "+l.join(", ")+" мм.":i.sideRad?"Боковая стойка занята СЖО. Сверху можно поставить вентиляторы.":"Боковая стойка поддерживает "+l.join(", ")+" мм.":"Боковое крепление СЖО не подтверждено для этого корпуса.";for(const d of document.querySelectorAll("[data-cover]")){const f=d.dataset.cover;d.checked=!!i.open[f],d.onchange=()=>{i.open[f]=d.checked,t.sealed=!1,Lt("sealed").checked=!1,s.buildFanControls(),s.onChange("fanZones")}}s.layers??(s.layers={});const u=Lt("layer-switches");u.replaceChildren();for(const[d,f]of Object.entries(lv)){const g=document.createElement("label"),_=document.createElement("select");_.dataset.layer=d;for(const[m,p]of[["show","Видно"],["xray","X-Ray"],["hide","Скрыть"]])_.add(new Option(p,m));_.value=s.layers[d]||"show",_.onchange=()=>{s.layers[d]=_.value,Tu(s,e)},g.append(f,_),u.append(g)}Lt("layers-reset").onclick=()=>{s.layers={},Yh(s,e)},Tu(s,e),s.validateFit=()=>dv(s,e),s.validateFit()}function fv(s,e,t,n,i,r){const o=Lt("drop-targets");let a;const c=()=>{e.enabled=!0,a=null,o.replaceChildren()};s.addEventListener("pointerdown",l=>{if(l.button!==0||a||!Lt("move-fans").checked)return;const u=r(l);if(!u||["cpu","gpu"].includes(u.zone))return;const h=i();e.autoRotate&&Lt("btn-rotate").click(),e.enabled=!1,s.setPointerCapture(l.pointerId),a={f:u,b:h,x:l.clientX,y:l.clientY,id:l.pointerId};const d=s.getBoundingClientRect();a.spots=jh(n.state,h.caseDef,u).map(f=>{const g=new P(...f.pos).project(t),_=d.left+(1+g.x)*d.width/2,m=d.top+(1-g.y)*d.height/2,p=document.createElement("span");return p.dataset.zone=f.zone,p.dataset.slot=f.slot,p.style.left=_+"px",p.style.top=m+"px",p.textContent="+",o.append(p),{...f,x:_,y:m,el:p}}),l.stopImmediatePropagation()},!0),s.addEventListener("pointermove",l=>{var h;if(!a||a.id!==l.pointerId)return;let u=48;a.target=null;for(const d of a.spots){d.el.classList.remove("near");const f=Math.hypot(l.clientX-d.x,l.clientY-d.y);f<u&&(u=f,a.target=d)}(h=a.target)==null||h.el.classList.add("near"),l.stopImmediatePropagation()},!0),s.addEventListener("pointerup",l=>{if(!a||a.id!==l.pointerId)return;const{target:u,b:h,f:d,x:f,y:g}=a;c(),u&&h===i()&&Math.hypot(f-l.clientX,g-l.clientY)>5&&cv(n.state,h.caseDef,d,u)&&(n.buildFanControls(),n.onChange("fanZones")),l.stopImmediatePropagation()},!0),s.addEventListener("lostpointercapture",()=>{a&&c()}),s.addEventListener("pointercancel",c)}function Da(s){const e=new Uint8Array(s);if(e[0]===255&&e[1]===254)return new TextDecoder("utf-16le").decode(e);if(e[0]===254&&e[1]===255)return new TextDecoder("utf-16be").decode(e);try{return new TextDecoder("utf-8",{fatal:!0}).decode(e)}catch{return new TextDecoder("windows-1251").decode(e)}}function wu(s,e){if(!s.includes('"'))return s.split(e);const t=[];let n="",i=!1;for(let r=0;r<s.length;r++){const o=s[r];o==='"'?i&&s[r+1]==='"'?(n+=o,r++):i=!i:o===e&&!i?(t.push(n),n=""):n+=o}if(i)throw Error("Незакрытые кавычки в журнале.");return t.push(n),t}function pv(s){const e={cpu:[],gpu:[]};s.forEach((n,i)=>{const r=n.trim().toLowerCase().replace(/\s+/g," ");if(/\[(?![°º]?[cfсф]\])|power|hot.?spot|junction|memory|distance|памят|горяч|лимит|мощност|usage|загрузка|%/.test(r))return;const o=r.replace(/\s*(?:\[[^\]]+\]|[°º][cfсф])$/,"").trim(),a={index:i,name:n.trim(),fahrenheit:/[°º\[]f\]?$/i.test(r)};/^(?:cpu package|cpu \(tctl\/tdie\)|cpu \(tdie\)|пакет цп|цп \(tctl\/tdie\)|температура пакета цп)$/.test(o)?e.cpu.push({...a,rank:0}):/^(?:cpu(?: die \(average\)| temperature| temp)?|температура (?:цп|процессора|cpu)|цп|цп \(общая\))$/.test(o)?e.cpu.push({...a,rank:1}):/^(?:gpu\s*\d*[ -](?:temperature|temperatur|temp)|температура (?:гп|gpu|графического процессора|видеокарты)\s*\d*|гп\s*\d*)$/.test(o)&&e.gpu.push({...a,rank:0})});const t={};for(const n of["cpu","gpu"]){const i=e[n].sort((r,o)=>r.rank-o.rank);if(i.length){if(i.length>1&&i[0].rank===i[1].rank)throw Error("Несколько датчиков "+n.toUpperCase()+". Оставьте в журнале один основной датчик этого типа.");t[n]=i[0]}}if(!t.cpu&&!t.gpu)throw Error("Нет датчиков температуры CPU или GPU. Проверьте столбцы журнала.");return t}function Zh(s,e,t=!0){if(!Number.isFinite(e)||e<-10||e>55)throw Error("Перед загрузкой журнала укажите температуру комнаты в °C.");const n=s.trim().split(/\r?\n/),i=/^\s*"?(?:00|01|02)"?\s*[,;\t]/.test(n[0])&&n.find(f=>/^\s*"?02"?\s*[,;\t]/.test(f))||n[0],r=/^\s*"?02"?\s*[,;\t]/.test(i),o=[";","	",","].find(f=>wu(i,f).length>1);if(!o)throw Error("Не удалось определить разделитель журнала.");let a,c;const l={cpu:[],gpu:[]};let u=0;for(const f of n){if(!f.trim()||r&&!/^\s*"?(?:02|80)"?\s*[,;\t]/.test(f))continue;const g=wu(f,o);if(r?g[0].trim()==="02":!c){c=g,a=pv(c),t||delete a.gpu;continue}if(!(!c||g.length!==c.length)){for(const[_,m]of Object.entries(a)){const p=g[m.index].trim().replace(",",".");if(!/^-?\d+(?:\.\d+)?$/.test(p))continue;const v=m.fahrenheit?(Number(p)-32)*5/9:Number(p);v>=e&&v<=130&&v!==0&&l[_].push(v)}u++}}const h={ambient:e},d=[];for(const[f,g]of Object.entries(l))g.length&&(g.sort((_,m)=>_-m),h[f]=+((g[Math.floor(g.length/2)]+g[Math.floor((g.length-1)/2)])/2).toFixed(2),d.push(f.toUpperCase()+" "+h[f]+" °C ("+g.length+"/"+u+")"));if(!d.length)throw Error("Нет допустимых показаний. Проверьте датчики, температуру комнаты и формат строк.");return{values:h,summary:(r?"MSI Afterburner":"CSV датчиков")+" · "+d.join(" · ")}}function Au(s,e="cpu"){return!s||s<=0?0:s*(e==="cpu"?1.45:e==="gpu"?1.2:1)}const ps={idle:{name:"Простой",cpu:.09,gpu:.05,ram:.35,storage:.15},game:{name:"Игра",cpu:.48,gpu:.88},render:{name:"Рендер CPU",cpu:.95,gpu:.16},cpu:{name:"Стресс CPU",cpu:1,gpu:.05},gpu:{name:"Стресс GPU",cpu:.09,gpu:1},stress:{name:"Стресс-тест",cpu:1,gpu:1}};function Kh(s,e){let t=.4,n=1.5;for(let i=0;i<9;i++){const r=(t+n)/2,o=ro(s,e,r);.4+(Math.max(o.cpu,o.gpu??0)-35)*1.1/55>r?t=r:n=r}return Math.round((t+n)*10)/20}function vc(s){var t,n;const e=ps[s.load]||ps.stress;return{cpu:((t=s.testWatts)==null?void 0:t.cpu)??Au(s.cpu.tdp)*e.cpu,gpu:s.gpu.tdp?((n=s.testWatts)==null?void 0:n.gpu)??Au(s.gpu.tdp,"gpu")*e.gpu:0,ram:(s.ram.heat||0)*(e.ram??1),storage:(s.storage.heat||0)*(e.storage??1),board:30}}function $h(s,e,t=nr){var g;const{cells:n,heat:i,positions:[r,o,a],velocity:c,stride:l,dx:u,u:h}=s,d=_=>t+42*_,f={case:d(n.reduce((_,m)=>_+i[m],0)/n.length)};for(const _ of["cpu","gpu","ram","storage"]){const m=new Set(s.fins.filter(([,T])=>(T.component||"cpu")===_).map(([T])=>T));let p=0,v=0,x=0;for(const T of m)for(let R=0;R<3;R++)for(const b of[-1,1]){const S=T+b*l[R];if(m.has(S))continue;const N=u[(R+1)%3]*u[(R+2)%3],B=Math.max(0,-b*c[R][b>0?T:S])*N;p+=B,v+=B*i[S],x+=N}if(p>1e-6){f[_]={air:d(v/p),speed:p*2/x};continue}if(m.size){let T=0;for(const R of m)T+=i[R];f[_]={air:d(T/m.size),speed:0};continue}const y=(g=e.find(T=>T.component===_))==null?void 0:g.pos;if(!y)continue;let E=0,M=0;for(const T of n){const R=Math.exp(-((r[T]-y.x)**2+(o[T]-y.y)**2+(a[T]-y.z)**2)/.15);E+=R,v+=R*i[T],M+=R*Math.hypot(h[0][T],h[1][T],h[2][T])}E&&(f[_]={air:d(v/E),speed:M/E})}return f}function ro(s,e,t,n=null){var N,B,V,I,F;const i=[...ys(e.fanZones,s,t,e.cooler,e.vent),..._o(s,e,t)],r=e.sealed?0:i.filter(L=>L.role==="intake"&&L.enabled!==!1).reduce((L,k)=>L+k.cfm,0)*t,o=e.sealed?0:i.filter(L=>L.role==="exhaust").reduce((L,k)=>L+k.cfm,0)*t,a=.6*Math.max(r,o)+.4*Math.min(r,o);function c(L){var G;const k=(G=e.internalFans)==null?void 0:G[L];if(!(k!=null&&k.count))return 1;let H=0;for(let j=0;j<k.count;j++)k.enabled[j]!==!1&&(H+=xc(k,j,t)/t/ri);return .3+.7*Math.sqrt(H*t/k.count)}const{cpu:l,gpu:u,ram:h,storage:d,board:f}=vc(e),g=l+u+h+d+f,_=1.35/s.flow.resistance,m=g/(Math.max(a,e.sealed?6:12)*_),p=e.ambient??nr,v=(n==null?void 0:n.case)??p+m;function x(L,k,H){var z,J;const G=n==null?void 0:n[L],j=G?.45+.55*Math.sqrt(.65/(.12+G.speed)):1/c(L);return((G==null?void 0:G.air)??v)+k*H*j*(1+.55*(((J=(z=e.vent)==null?void 0:z.dust)==null?void 0:J[L])||0)/100)}let y=x("cpu",l,.12+36/e.cooler.capacity),E=e.gpu.tdp>0?x("gpu",u,.07+.16/Math.max(1,e.gpu.fans)):null;const M=go(e);let T;if(M){const L=((N=n==null?void 0:n.cpu)==null?void 0:N.speed)??.65*c("cpu")**2;T=nv(M,{cpu:l,gpu:u},((B=n==null?void 0:n.cpu)==null?void 0:B.air)??v,qt(s,e.cooler,e.vent.pushPull,e.vent.frontRad,e.vent).mm,e.vent.radMM||28,L,((V=e.vent.dust)==null?void 0:V.cpu)||0),T.volume=M.volume,T.shared=M.gpu,y=T.cpu,M.gpu&&(E=T.gpu)}const R=i.reduce((L,k)=>L+k.noisePower,0),b=Math.round(r-o),S=!r&&!o?e.sealed?"Замкнутый объём":"Пассивный обмен":Math.abs(b)<.1*Math.max(r,o)?"Баланс":b>0?"Преобладает вдув":"Преобладает выдув";return{noise:R?Math.max(0,Math.round(10*Math.log10(R))):null,balance:S,delta:b,ambient:p,case:v,liquid:T,cpu:y,ram:h?x("ram",h,2/Math.max(1,e.ram.sticks)):null,storage:d?x("storage",d,2.4):null,cpuAir:((I=n==null?void 0:n.cpu)==null?void 0:I.air)??null,gpuAir:((F=n==null?void 0:n.gpu)==null?void 0:F.air)??null,gpu:E,exhaustCfm:Math.round(o),intakeCfm:Math.round(r),totalHeat:Math.round(g),coolerWeak:l>e.cooler.capacity}}function mv(s,e,t){return s>=t?"crit":s>=e?"warn":"ok"}class gv{constructor(e){this.current={cpu:e,gpu:e,ram:e,storage:e}}advance(e,t,n,i){var o;const r={cpu:n==="aio"?12:7,gpu:10,ram:25,storage:32};e.liquid&&(r.cpu=8+e.liquid.volume/25,e.liquid.shared&&(r.gpu=r.cpu));for(const a of Object.keys(r)){if(!Number.isFinite(e[a]))continue;const c=((o=t==null?void 0:t[a])==null?void 0:o.speed)??0,l=r[a]/Math.sqrt(.7+Math.min(3,c));this.current[a]+=(e[a]-this.current[a])*-Math.expm1(-i/l)}}snapshot(e){const t={...e};for(const n of Object.keys(this.current))Number.isFinite(e[n])&&(t[n]=this.current[n]);return t}}const Qi=["cpu","gpu"],Jh="ambient;cpu;gpu",en=s=>document.getElementById(s);function _v(s,e){var t,n,i,r,o,a,c,l,u,h;return"airflow.cal.v1."+JSON.stringify([s.caseId,...["mb","cpu","gpu","cooler","ram","storage","psu"].map(d=>s[d].id),s.load,!!s.sealed,s.rpm,(t=s.vent)==null?void 0:t.filters,(n=s.vent)==null?void 0:n.pushPull,(i=s.vent)==null?void 0:i.open,(r=s.vent)==null?void 0:r.vertical,(o=s.vent)!=null&&o.sideRad?"side":(a=s.vent)==null?void 0:a.frontRad,(c=s.vent)==null?void 0:c.radMM,(l=s.vent)==null?void 0:l.hubs,...(u=s.vent)!=null&&u.room||(h=s.vent)!=null&&h.loop?[s.vent.room,s.vent.loop]:[],e.map(d=>{var _,m,p,v;const f=s.fanZones[d.zone]||s.internalFans[d.zone],g=d.index;return[d.zone,d.pos,d.normal,d.size,((_=f==null?void 0:f.enabled)==null?void 0:_[g])!==!1,!!d.failed,(f==null?void 0:f.model)||null,((m=f==null?void 0:f.rpm)==null?void 0:m[g])??1500,((p=f==null?void 0:f.curves)==null?void 0:p[g])??(f==null?void 0:f.group),(v=f==null?void 0:f.links)==null?void 0:v[g]]})])}function Ru(s){const e=String(s??"").trim().replace(",",".");if(!e)return null;if(!/^-?\d+(?:\.\d+)?$/.test(e))throw Error("Введите температуры числами в °C.");return Number(e)}function Ua(s,e){const t=Ru(s.ambient);if(t===null||t<-10||t>55)throw Error("Укажите температуру комнаты от −10 до 55 °C.");const n={ambient:t,time:Date.now(),base:{ambient:e.ambient}};for(const i of Qi)if(n[i]=Ru(s[i]),n[i]!==null){if(!Number.isFinite(e[i]))throw Error("Для этого чипа нет расчёта.");if(n[i]<t||n[i]>130)throw Error("Температура чипа должна быть от комнатной до 130 °C.");n.base[i]=e[i]}if(n.cpu===null&&n.gpu===null)throw Error("Введите температуру CPU или GPU.");return n}function xv(s,e){const t=s.trim().split(/\r?\n/),n=t.shift().trim().toLowerCase(),i=n.includes(";")?";":",";if(n.split(i).map(r=>r.trim()).join(";")!==Jh||!t.length)throw Error("Проверьте заголовок и строки по шаблону CSV.");return t.map((r,o)=>{const a=r.split(i);try{if(a.length!==3)throw Error("Нужно три столбца.");const[c,l,u]=a;return Ua({ambient:c,cpu:l,gpu:u},e)}catch(c){throw Error("Строка "+(o+2)+". "+c.message)}})}function vv(s){const e={};for(const t of Qi){const n=s.filter(i=>Number.isFinite(i[t])).map(i=>i[t]-i.ambient-(i.base[t]-i.base.ambient)).sort((i,r)=>i-r);n.length&&(e[t]=(n[Math.floor(n.length/2)]+n[Math.floor((n.length-1)/2)])/2)}return e}function yv(s){const e=en("cal-form"),t=en("cal-file"),n=en("cal-enabled"),i=en("cal-message");let r,o,a,c=[],l={},u=!1,h=0,d=!0;function f(){l=vv(c);const p=en("cal-history");p.replaceChildren(),c.forEach((v,x)=>{const y=document.createElement("div"),E=document.createElement("button");y.textContent="Комната "+v.ambient+"°"+Qi.filter(M=>v[M]!==null).map(M=>" · "+M.toUpperCase()+" "+v[M]+"°").join(""),y.title=new Date(v.time).toLocaleString(),E.textContent="Удалить",E.onclick=()=>g(c.filter((M,T)=>T!==x)),y.append(E),p.prepend(y)}),en("cal-export").textContent=c.length?"Скачать CSV":"Шаблон CSV"}function g(p){if(!(!o||!d)){if(p.length>500)throw Error("Максимум 500 замеров на один профиль.");try{p.length?localStorage.setItem(r,JSON.stringify(p)):localStorage.removeItem(r)}catch{i.textContent="Не удалось записать замеры. Проверьте свободное место и доступ к хранилищу.";return}return c=p,f(),i.textContent="",e.reset(),s.refreshTemps(),!0}}function _(){if(!u)throw Error("Дождитесь прогрева модели при запущенном потоке.")}e.onsubmit=p=>{p.preventDefault();try{_(),g([...c,Ua(Object.fromEntries(new FormData(e)),a)])}catch(v){i.textContent=v.message}},n.onchange=()=>s.refreshTemps();let m;en("cal-import").onclick=()=>{m=h,t.click()},t.onchange=async()=>{const p=t.files[0],v=m;if(t.value="",!!p)try{if(p.size>25*1024*1024)throw Error("Максимальный размер файла — 25 МБ.");const x=Da(await p.arrayBuffer());if(v!==h)throw Error("Конфигурация изменилась. Выберите файл заново.");if(_(),/^ambient\s*[,;]/i.test(x.trim()))g([...c,...xv(x,a)]);else{const{values:y,summary:E}=Zh(x,e.elements.ambient.valueAsNumber,a.gpu!==null),M=Ua(y,a);g([...c,M])&&(e.elements.ambient.value=y.ambient,i.textContent=E+" · принято показаний из строк журнала")}}catch(x){i.textContent=x.message}},en("cal-export").onclick=()=>{const p=document.createElement("a");p.href=URL.createObjectURL(new Blob([[Jh,...c.map(v=>[v.ambient,v.cpu,v.gpu].join(";"))].join(`\r
`)+`\r
`],{type:"text/csv"})),p.download="airflow-temperatures.csv",p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e3)},s.calibration={suspend(){h++,o=null,u=!1,e.querySelector("button").disabled=en("cal-import").disabled=!0},select(p,v){h++,o=v,u=!1;const x=s.state,y=_v(x,p);if(r!==y){r=y,e.reset(),i.textContent="",d=!0;try{if(c=JSON.parse(localStorage.getItem(r)||"[]"),!Array.isArray(c)||c.some(E=>!(E!=null&&E.base)||!Number.isFinite(E.base.ambient)||Qi.some(M=>E[M]!==null&&(!Number.isFinite(E[M])||!Number.isFinite(E.base[M])))))throw Error()}catch{c=[],d=!1,i.textContent="База замеров недоступна."}f()}en("cal-context").textContent=ps[x.load].name+" · "+Math.round(x.rpm*100)+"% · "+s.CASES[x.caseId].name},apply(p,v=!0){if(!o)return;const x={...p};if(n.checked)for(const M of Qi)Number.isFinite(p[M])&&Number.isFinite(l[M])&&(p[M]=Math.max(p.ambient,p[M]+l[M]));if(!v)return;a=x;const y=Math.max(0,Math.ceil(6-o.runSeconds-1e-6));u=d&&!y,e.querySelector("button").disabled=en("cal-import").disabled=!u,e.elements.gpu.disabled=p.gpu===null;const E=n.checked&&c.length>0;en("cal-state").textContent=y?"Прогрев модели · ещё "+y+" с потока":c.length?(E?"По замерам":"Без поправок")+" · "+c.length:"Без замеров",en("cal-model").textContent=Qi.filter(M=>Number.isFinite(a[M])).map(M=>{const T=a[M],R=l[M];let b=M.toUpperCase()+" · "+T.toFixed(1)+" °C";return E&&Number.isFinite(R)&&(b+=" "+(R>=0?"+":"−")+" "+Math.abs(R).toFixed(1)+" → "+p[M].toFixed(1)+" °C"),b}).join(`
`)}}}const Cu={type:"change"},aa={type:"start"},Lu={type:"end"},Fr=new gs,Pu=new $n,Mv=Math.cos(70*$a.DEG2RAD);class bv extends Ri{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Li.ROTATE,MIDDLE:Li.DOLLY,RIGHT:Li.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(D){D.addEventListener("keydown",te),this._domElementKeyEvents=D},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",te),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Cu),n.update(),r=i.NONE},this.update=function(){const D=new P,se=new wn().setFromUnitVectors(e.up,new P(0,1,0)),_e=se.clone().invert(),he=new P,Le=new wn,qe=new P,Je=2*Math.PI;return function(ge=null){const O=n.object.position;D.copy(O).sub(n.target),D.applyQuaternion(se),a.setFromVector3(D),n.autoRotate&&r===i.NONE&&N(b(ge)),n.enableDamping?(a.theta+=c.theta*n.dampingFactor,a.phi+=c.phi*n.dampingFactor):(a.theta+=c.theta,a.phi+=c.phi);let pe=n.minAzimuthAngle,me=n.maxAzimuthAngle;isFinite(pe)&&isFinite(me)&&(pe<-Math.PI?pe+=Je:pe>Math.PI&&(pe-=Je),me<-Math.PI?me+=Je:me>Math.PI&&(me-=Je),pe<=me?a.theta=Math.max(pe,Math.min(me,a.theta)):a.theta=a.theta>(pe+me)/2?Math.max(pe,a.theta):Math.min(me,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&M||n.object.isOrthographicCamera?a.radius=G(a.radius):a.radius=G(a.radius*l),D.setFromSpherical(a),D.applyQuaternion(_e),O.copy(n.target).add(D),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0));let De=!1;if(n.zoomToCursor&&M){let Pe=null;if(n.object.isPerspectiveCamera){const nt=D.length();Pe=G(nt*l);const it=nt-Pe;n.object.position.addScaledVector(y,it),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){const nt=new P(E.x,E.y,0);nt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),De=!0;const it=new P(E.x,E.y,0);it.unproject(n.object),n.object.position.sub(it).add(nt),n.object.updateMatrixWorld(),Pe=D.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Pe!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Pe).add(n.object.position):(Fr.origin.copy(n.object.position),Fr.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Fr.direction))<Mv?e.lookAt(n.target):(Pu.setFromNormalAndCoplanarPoint(n.object.up,n.target),Fr.intersectPlane(Pu,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),De=!0);return l=1,M=!1,De||he.distanceToSquared(n.object.position)>o||8*(1-Le.dot(n.object.quaternion))>o||qe.distanceToSquared(n.target)>0?(n.dispatchEvent(Cu),he.copy(n.object.position),Le.copy(n.object.quaternion),qe.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",be),n.domElement.removeEventListener("pointerdown",ye),n.domElement.removeEventListener("pointercancel",w),n.domElement.removeEventListener("wheel",ne),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",w),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",te),n._domElementKeyEvents=null)};const n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=i.NONE;const o=1e-6,a=new bu,c=new bu;let l=1;const u=new P,h=new ae,d=new ae,f=new ae,g=new ae,_=new ae,m=new ae,p=new ae,v=new ae,x=new ae,y=new P,E=new ae;let M=!1;const T=[],R={};function b(D){return D!==null?2*Math.PI/60*n.autoRotateSpeed*D:2*Math.PI/60/60*n.autoRotateSpeed}function S(D){const se=Math.abs(D)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*se)}function N(D){c.theta-=D}function B(D){c.phi-=D}const V=function(){const D=new P;return function(_e,he){D.setFromMatrixColumn(he,0),D.multiplyScalar(-_e),u.add(D)}}(),I=function(){const D=new P;return function(_e,he){n.screenSpacePanning===!0?D.setFromMatrixColumn(he,1):(D.setFromMatrixColumn(he,0),D.crossVectors(n.object.up,D)),D.multiplyScalar(_e),u.add(D)}}(),F=function(){const D=new P;return function(_e,he){const Le=n.domElement;if(n.object.isPerspectiveCamera){const qe=n.object.position;D.copy(qe).sub(n.target);let Je=D.length();Je*=Math.tan(n.object.fov/2*Math.PI/180),V(2*_e*Je/Le.clientHeight,n.object.matrix),I(2*he*Je/Le.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(V(_e*(n.object.right-n.object.left)/n.object.zoom/Le.clientWidth,n.object.matrix),I(he*(n.object.top-n.object.bottom)/n.object.zoom/Le.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function L(D){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function k(D){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=D:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function H(D,se){if(!n.zoomToCursor)return;M=!0;const _e=n.domElement.getBoundingClientRect(),he=D-_e.left,Le=se-_e.top,qe=_e.width,Je=_e.height;E.x=he/qe*2-1,E.y=-(Le/Je)*2+1,y.set(E.x,E.y,1).unproject(n.object).sub(n.object.position).normalize()}function G(D){return Math.max(n.minDistance,Math.min(n.maxDistance,D))}function j(D){h.set(D.clientX,D.clientY)}function z(D){H(D.clientX,D.clientX),p.set(D.clientX,D.clientY)}function J(D){g.set(D.clientX,D.clientY)}function W(D){d.set(D.clientX,D.clientY),f.subVectors(d,h).multiplyScalar(n.rotateSpeed);const se=n.domElement;N(2*Math.PI*f.x/se.clientHeight),B(2*Math.PI*f.y/se.clientHeight),h.copy(d),n.update()}function $(D){v.set(D.clientX,D.clientY),x.subVectors(v,p),x.y>0?L(S(x.y)):x.y<0&&k(S(x.y)),p.copy(v),n.update()}function le(D){_.set(D.clientX,D.clientY),m.subVectors(_,g).multiplyScalar(n.panSpeed),F(m.x,m.y),g.copy(_),n.update()}function de(D){H(D.clientX,D.clientY),D.deltaY<0?k(S(D.deltaY)):D.deltaY>0&&L(S(D.deltaY)),n.update()}function ue(D){let se=!1;switch(D.code){case n.keys.UP:D.ctrlKey||D.metaKey||D.shiftKey?B(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),se=!0;break;case n.keys.BOTTOM:D.ctrlKey||D.metaKey||D.shiftKey?B(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),se=!0;break;case n.keys.LEFT:D.ctrlKey||D.metaKey||D.shiftKey?N(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),se=!0;break;case n.keys.RIGHT:D.ctrlKey||D.metaKey||D.shiftKey?N(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),se=!0;break}se&&(D.preventDefault(),n.update())}function Ae(D){if(T.length===1)h.set(D.pageX,D.pageY);else{const se=Xe(D),_e=.5*(D.pageX+se.x),he=.5*(D.pageY+se.y);h.set(_e,he)}}function Re(D){if(T.length===1)g.set(D.pageX,D.pageY);else{const se=Xe(D),_e=.5*(D.pageX+se.x),he=.5*(D.pageY+se.y);g.set(_e,he)}}function Me(D){const se=Xe(D),_e=D.pageX-se.x,he=D.pageY-se.y,Le=Math.sqrt(_e*_e+he*he);p.set(0,Le)}function Ee(D){n.enableZoom&&Me(D),n.enablePan&&Re(D)}function U(D){n.enableZoom&&Me(D),n.enableRotate&&Ae(D)}function fe(D){if(T.length==1)d.set(D.pageX,D.pageY);else{const _e=Xe(D),he=.5*(D.pageX+_e.x),Le=.5*(D.pageY+_e.y);d.set(he,Le)}f.subVectors(d,h).multiplyScalar(n.rotateSpeed);const se=n.domElement;N(2*Math.PI*f.x/se.clientHeight),B(2*Math.PI*f.y/se.clientHeight),h.copy(d)}function Q(D){if(T.length===1)_.set(D.pageX,D.pageY);else{const se=Xe(D),_e=.5*(D.pageX+se.x),he=.5*(D.pageY+se.y);_.set(_e,he)}m.subVectors(_,g).multiplyScalar(n.panSpeed),F(m.x,m.y),g.copy(_)}function oe(D){const se=Xe(D),_e=D.pageX-se.x,he=D.pageY-se.y,Le=Math.sqrt(_e*_e+he*he);v.set(0,Le),x.set(0,Math.pow(v.y/p.y,n.zoomSpeed)),L(x.y),p.copy(v);const qe=(D.pageX+se.x)*.5,Je=(D.pageY+se.y)*.5;H(qe,Je)}function ee(D){n.enableZoom&&oe(D),n.enablePan&&Q(D)}function Ce(D){n.enableZoom&&oe(D),n.enableRotate&&fe(D)}function ye(D){n.enabled!==!1&&(T.length===0&&(n.domElement.setPointerCapture(D.pointerId),n.domElement.addEventListener("pointermove",A),n.domElement.addEventListener("pointerup",w)),Ne(D),D.pointerType==="touch"?Te(D):q(D))}function A(D){n.enabled!==!1&&(D.pointerType==="touch"?ve(D):re(D))}function w(D){Fe(D),T.length===0&&(n.domElement.releasePointerCapture(D.pointerId),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",w)),n.dispatchEvent(Lu),r=i.NONE}function q(D){let se;switch(D.button){case 0:se=n.mouseButtons.LEFT;break;case 1:se=n.mouseButtons.MIDDLE;break;case 2:se=n.mouseButtons.RIGHT;break;default:se=-1}switch(se){case Li.DOLLY:if(n.enableZoom===!1)return;z(D),r=i.DOLLY;break;case Li.ROTATE:if(D.ctrlKey||D.metaKey||D.shiftKey){if(n.enablePan===!1)return;J(D),r=i.PAN}else{if(n.enableRotate===!1)return;j(D),r=i.ROTATE}break;case Li.PAN:if(D.ctrlKey||D.metaKey||D.shiftKey){if(n.enableRotate===!1)return;j(D),r=i.ROTATE}else{if(n.enablePan===!1)return;J(D),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(aa)}function re(D){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;W(D);break;case i.DOLLY:if(n.enableZoom===!1)return;$(D);break;case i.PAN:if(n.enablePan===!1)return;le(D);break}}function ne(D){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(D.preventDefault(),n.dispatchEvent(aa),de(D),n.dispatchEvent(Lu))}function te(D){n.enabled===!1||n.enablePan===!1||ue(D)}function Te(D){switch(ie(D),T.length){case 1:switch(n.touches.ONE){case Pi.ROTATE:if(n.enableRotate===!1)return;Ae(D),r=i.TOUCH_ROTATE;break;case Pi.PAN:if(n.enablePan===!1)return;Re(D),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case Pi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ee(D),r=i.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;U(D),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(aa)}function ve(D){switch(ie(D),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;fe(D),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Q(D),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ee(D),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Ce(D),n.update();break;default:r=i.NONE}}function be(D){n.enabled!==!1&&D.preventDefault()}function Ne(D){T.push(D.pointerId)}function Fe(D){delete R[D.pointerId];for(let se=0;se<T.length;se++)if(T[se]==D.pointerId){T.splice(se,1);return}}function ie(D){let se=R[D.pointerId];se===void 0&&(se=new ae,R[D.pointerId]=se),se.set(D.pageX,D.pageY)}function Xe(D){const se=D.pointerId===T[0]?T[1]:T[0];return R[se]}n.domElement.addEventListener("contextmenu",be),n.domElement.addEventListener("pointerdown",ye),n.domElement.addEventListener("pointercancel",w),n.domElement.addEventListener("wheel",ne,{passive:!1}),this.update()}}async function Sv(s,e=Date.now()){if(e-s.lastModified>15e3)throw Error("Нет свежих данных более 15 с. Проверьте запись журнала.");if(s.name.toLowerCase().endsWith(".json")){if(s.size>4096)throw Error("Выберите live.json из AirFlow Lab.");const c=JSON.parse(await s.text());if(!Number.isFinite(c.time)||Math.abs(e-c.time)>15e3)throw Error("Данные устарели.");const l={};for(const u of["cpu","gpu","load"]){const h=c[u];Number.isFinite(h)&&h>=0&&h<=(u==="load"?100:130)&&(l[u]=h)}if(!Object.keys(l).length)throw Error("Нет доступных показаний.");return l}const t=Da(await s.slice(0,131072).arrayBuffer()).split(/\r?\n/),n=s.name.toLowerCase().endsWith(".hml"),i=n?t.find(c=>/^\s*"?02"?[,;\t]/.test(c)):t[0],r=Da(await s.slice(Math.max(0,s.size-131072)).arrayBuffer()).split(/\r?\n/),o=n&&r.findLast(c=>/^\s*"?02"?[,;\t]/.test(c))||i,a=r.reverse().find(c=>n?/^\s*"?80"?[,;\t]/.test(c):c.trim()&&c!==o);if(!o||!a)throw Error("Ожидание первой строки журнала.");return Zh(o+`
`+a,0).values}const Ev=`# AirFlow Lab - local Windows sensors. Stop with Ctrl+C.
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
}`;function Tv(){const s=a=>document.getElementById(a),e=s("sync-start"),t=s("sync-stop"),n=s("sync-readout"),i=s("sync-status");let r=0,o;s("sync-download").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([Ev],{type:"text/plain"})),a.download="AirFlow-Sensors.ps1",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3)},t.onclick=()=>{r++,clearTimeout(o),e.disabled=!1,t.disabled=!0,n.textContent="",i.textContent="Отключено"},e.onclick=async()=>{if(!window.showOpenFilePicker){i.textContent="Откройте сайт в Chrome или Edge на компьютере.";return}const a=++r;try{const[c]=await window.showOpenFilePicker({multiple:!1});if(a!==r)return;e.disabled=!0,t.disabled=!1;async function l(){if(a===r){try{const u=await c.getFile(),h=await Sv(u);if(a!==r)return;n.textContent=[["cpu","CPU"],["gpu","GPU"],["load","Загрузка CPU"]].filter(([d])=>Number.isFinite(h[d])).map(([d,f])=>f+" "+h[d].toFixed(1)+(d==="load"?" %":" °C")).join(" · "),i.textContent="ПК · "+new Date(u.lastModified).toLocaleTimeString()}catch(u){if(a!==r)return;n.textContent="",i.textContent=u.message}o=setTimeout(l,2e3)}}await l()}catch(c){c.name!=="AbortError"&&(i.textContent=c.message)}}}const tn=s=>document.getElementById(s),Qh=new WeakMap,wv={rear:12,base:2,side:5,top:8,niche:!1},Av={gpu:!1,first:"cpu",flow:120,volume:250,color:"#36dfed"};function Rv(s){Tv();const e=s.state,t={room:wv,loop:Av};s.refreshAdvanced=()=>{var n,i;for(const[r,o]of Object.entries(t)){const a=e.vent[r];tn(r+"-enabled").checked=!!a,tn(r+"-inputs").hidden=!a;for(const[c,l]of Object.entries(o)){const u=tn(r+"-"+c);u[typeof l=="boolean"?"checked":"value"]=(a==null?void 0:a[c])??l}}tn("room-niche-gaps").hidden=!((n=e.vent.room)!=null&&n.niche),tn("loop-enabled").disabled=e.cooler.kind!=="aio",tn("loop-gpu").disabled=!e.gpu.fans,tn("loop-first").disabled=!((i=e.vent.loop)!=null&&i.gpu),tn("loop-tip").textContent=e.cooler.kind==="aio"?"Используется радиатор выбранной СЖО. Его положение и толщину можно менять в настройках сборки.":"Выберите СЖО в «Сборке ПК», чтобы использовать её радиатор как основу контура.",tn("loop-route").textContent=e.vent.loop?"Помпа → "+(e.vent.loop.gpu?e.vent.loop.first==="cpu"?"CPU → GPU":"GPU → CPU":"CPU")+" → радиатор → резервуар":""};for(const[n,i]of Object.entries(t)){const r=()=>{s.refreshAdvanced(),s.onChange("fanZones")};tn(n+"-enabled").onchange=o=>{o.target.checked?e.vent[n]={...i}:delete e.vent[n],r()};for(const[o,a]of Object.entries(i))tn(n+"-"+o).onchange=c=>{const l=c.target;if(e.vent[n]){if(!l.checkValidity()||l.value===""){s.refreshAdvanced();return}e.vent[n][o]=typeof a=="boolean"?l.checked:typeof a=="number"?+l.value:l.value,r()}}}s.refreshAdvanced()}function Cv(s,e,t,n,i){const r=e.vent.room,o=go(e);if(!r&&!o)return;const a={room:r,loop:o,phase:[]};Qh.set(s,a);const{w:c,h:l,d:u}=t.size,h=(...y)=>new P(...y);if(r){const y=(N,B)=>{const V=new et(new _n(...N),new _t({color:7374762,transparent:!0,opacity:.21,depthWrite:!1}));V.position.set(...B),V.name="room-wall",s.add(V)},E=-l/2-r.base/10,M=-u/2-r.rear/10,T=l/2+r.top/10,R=r.niche?c+r.side/5:c+3,b=u/2+.6-M;if(y([R,.08,b],[0,E-.04,M+b/2]),y([R,T-E,.08],[0,(T+E)/2,M-.04]),r.niche){y([R,.08,b],[0,T+.04,M+b/2]);for(const N of[-1,1])y([.06,T-E,b],[N*(R/2+.03),(T+E)/2,M+b/2])}const S=new pt;for(const N of["position","color"])S.setAttribute(N,new ft(new Float32Array(1500),3));a.points=new Jr(S,new Ys({vertexColors:!0,size:.037,transparent:!0,opacity:.88,depthWrite:!1})),a.points.name="outside-air",a.points.frustumCulled=!1,s.add(a.points)}if(!o)return;const d=n.find(y=>y.radiator);if(!d)return;const f=new Nt;f.name="custom-loop",f.userData.layer="cooler",s.add(f);const g=new _t({color:o.color,emissive:o.color,emissiveIntensity:.28}),_=h(-c/2+.27,-.16,u/2-(e.vent.frontRad?1.32:.73)),m=.46+o.volume/650;for(const y of[-1,0,1]){const E=new et(new Ei(.17,.17,y?.12:m,24),y?new _t({color:3557474}):g);E.position.copy(_),E.position.y+=y*m/2,f.add(E)}const p=[h(...i)];if(o.gpu){const y=n.find(T=>T.component==="gpu"),E=y.getCenter(h());E.x=y.min.x-.035;const M=new et(new _n(.08,.19,Math.min(1,y.max.z-y.min.z)),g);M.position.copy(E),f.add(M),p.push(E),o.first==="gpu"&&p.reverse()}const v=d.getCenter(h());v.z=d.max.z-.12,v.y=d.max.y-.13;const x=[_.clone().add(h(0,-m/2,0)),...p,v,_.clone().add(h(0,m/2,0))];a.paths=[];for(let y=1;y<x.length;y++){const E=x[y-1],M=x[y],T=-c/2+.12+.06*y,R=new cc([E,h(T,E.y,E.z),h(T,M.y,M.z),M]),b=new et(new mo(R,48,.04,10,!1),g),S=new et(new dc(.055,10,8),new Xt({color:16777215}));f.add(b,S),a.paths.push({curve:R,dot:S})}}function Lv(s,e,t){const n=Qh.get(s);if(!n)return;const i=e.field;if(n.points){const{geometry:r}=n.points,{position:o,color:a}=r.attributes,c=e.time-(n.time??e.time);n.time=e.time;let l=0;n.points.visible=e.points.visible;for(let u=0;u<i.ports.length;u+=Math.max(1,Math.ceil(i.ports.length/500))){const h=i.ports[u],d=h.sign*i.velocity[h.a][h.face];if(Math.abs(d)<.012)continue;const f=Math.min(1.6,La(n.room,h.zone)/10),g=((n.phase[u]??u*.618%1)+c*Math.sign(d)*Math.min(1.8,Math.abs(d)/f)+1)%1;n.phase[u]=g;const _=i.positions.map(m=>m[h.id]);_[h.a]=h.sign*(i.span[h.a]/2+.05+f*g),h.a!==1&&(_[1]+=Math.min(.25,La(n.room,"top")/12)*g*g*(d>0?1:0)),o.setXYZ(l,..._),d>0?a.setXYZ(l,1,.45,.18):a.setXYZ(l,.15,.8,1),l++}r.setDrawRange(0,l),o.needsUpdate=a.needsUpdate=!0}for(const{curve:r,dot:o}of n.paths||[])r.getPoint(e.time*n.loop.flow/240%1,o.position);if(t.refreshAdvanced&&n.last!==t.stats){n.last=t.stats,n.room&&(tn("room-data").textContent=t.state.sealed?"Герметичный корпус · нет обмена":"Воздух на входе "+(t.state.ambient+42*i.returnHeat).toFixed(1)+" °C · синий вдув, оранжевый выдув");const r=t.stats.liquid;r&&(tn("loop-data").textContent="Прогноз жидкости · подача "+r.water.toFixed(1)+" °C · возврат "+r.returnWater.toFixed(1)+" °C")}}function Pv(s,e,{psuPos:t,dual:n,ramHeight:i,mbX:r,mbY:o,mbZ:a,mbSize:c,mbWidth:l,cpuY:u,sticks:h,firstSlotZ:d,slotPitch:f,obstacles:g,w:_}){var I,F;const m=new Nt;m.name="hardware",s.add(m);const p=1515825,v=8754344,x=13951471,y=4778751,E=15438673,M=L=>{var k;return String((k=L.specs)==null?void 0:k.color).includes("WHITE")?x:3753561};let T="mb";const R={};function b(L,k,H,G,j,z,J="#182535"){const W=document.createElement("canvas");W.width=512,W.height=96;const $=W.getContext("2d");$.fillStyle=J,$.fillRect(0,0,512,96),$.font="bold 56px Arial",$.textAlign="center",$.textBaseline="middle",$.fillStyle="#edfbff",$.fillText(L,256,50,490);const le=new Ch(W);le.colorSpace=dt;const de=new et(new Qs(j,z),new Xt({map:le}));de.position.set(k,H,G),de.rotation.y=-Math.PI/2,de.userData.layer=T,de.userData.badge=!0,de.userData.layer=T,m.add(de)}function S(L,k,H,G,j,z,J){(R[T]??(R[T]=[])).push({color:L,x:k,y:H,z:G,a:j,b:z,c:J})}function N(L,k,H,G,j,z){const J=new et(new Ei(j,j,z,40),new _t({color:L,roughness:.36,metalness:.25}));J.position.set(k,H,G),J.rotation.z=Math.PI/2,J.userData.layer=T,m.add(J)}const B=o+c/2;if(S(p,r-.055,o,a,.04,c,l),S(v,r-.11,u,a,.08,.51,.51),T="cpu",S(x,r-.16,u,a,.04,.39,.39),e.cpu.id==="7xjqsomhr"){S(3435872,r-.135,u,a,.013,.43,.43);for(const L of[-1,1])for(const k of[-1,1])S(E,r-.185,u+L*.166,a+k*.165,.014,.038,.038);b("RYZEN 7 9800X3D",r-.183,u,a,.36,.076,"#536272")}T="mb";const V=a-l/2+.22;S(M(e.mb),r-.21,u,V,.31,.98,.39);for(let L=0;L<14;L++)S(v,r-.38,u-.39+L*.06,V,.04,.026,.32),S(M(e.mb),r-.19,B-.14,V+.26+L*.055,.22,.21,.036);for(let L=0;L<8;L++)S(p,r-.13,u-.33+L*.09,a-.39,.12,.075,.09),N(v,r-.15,u-.33+L*.09,a-.51,.034,.15);for(let L=0;L<Math.floor(c-1);L++){const k=o-c/2+.24+L*.3;S(v,r-.12,k,a-.22,.1,.085,1.02),S(p,r-.174,k,a-.22,.016,.034,.94)}if(e.mb.id==="xy81tonxw"){for(let L=0;L<3;L++){const k=o-c/2+.38+L*.32;S(x,r-.172,k,a+.19,.087,.232,1.15);for(const H of[-.49,.49])N(v,r-.224,k,a+.19+H,.024,.022)}b("ROG STRIX B850-A",r-.23,o-c/2+.38,a+.19,.83,.15,"#566778");for(let L=0;L<12;L++)S(p,r-.2,B-.5-L*.036,a+l/2-.095,.16,.022,.09)}if(T="psu",e.psu.id==="bm3uemsq0"){const[L,k,H]=t,G=n?.86:1.5;S(p,L,k,H,G,n?1.5:.86,1.6),b("NZXT   C850",L-G/2-.01,k,H,1.05,.23);for(let j=0;j<6;j++)for(let z=0;z<2;z++)S(v,L-G*.38+j*G*.15,k-.14+z*.28,H+.81,G*.115,.15,.035)}T="ram";for(let L=0;L<h;L++){const k=d+L*f;if(e.ram.id==="3z798wdqg")for(const H of[-1,1])for(let G=0;G<6;G++)S(v,r-.1-G*.048,B-.75+H*(.39+G*.022),k,.024,.2,.076);S(M(e.ram),r-.05-i/2,B-.75,k,i-.04,1.3,.07),S(e.ram.rgb?y:x,r-.04-i,B-.75,k,.04,1.23,.074);for(const H of[-.57,.57])S(p,r-.05-i,B-.75+H,k,.06,.045,.08)}if(T="storage",e.storage.nvme){e.storage.id==="0bkvs17po"&&b("990 EVO   2 TB",r-.245,u-.55,a-.25,.57,.125),S(p,r-.15,u-.55,a-.25,.12,.22,.81);for(let L=0;L<5;L++)S(v,r-.22,u-.63+L*.04,a-.25,.04,.02,.72);N(x,r-.23,u-.55,a+.12,.028,.03)}for(const L of g.filter(k=>k.fins)){const k=L.getSize(new P),H=L.getCenter(new P),G=L.min.x;if(T=L.component==="gpu"?"gpu":"cooler",L.component==="gpu"&&L.fins==="x"){const j=k.z;S(p,H.x,L.min.y-.04,H.z,k.x+.1,.08,j),S(v,H.x,H.y,L.min.z-.035,k.x+.12,k.y+.08,.06);for(let z=0;z<8;z++)S(p,(H.x+r)/2,L.min.y-.052,L.min.z+.35+z*.055,r-H.x,.026,.046);S(M(e.gpu),L.max.x+.015,H.y,H.z,.03,k.y,j);for(const z of[-1,1])S(v,G-.025,H.y+z*(k.y/2-.03),H.z,.06,.065,j),S(p,G-.025,H.y,H.z+z*(j/2-.03),.06,k.y,.06);for(let z=0;z<j-.04;z+=.045)S(v,H.x,L.max.y+.012,L.min.z+z+.02,k.x,.022,.015);e.gpu.id==="kfuly7jyu"&&b("WINDFORCE MAX",G-.072,L.max.y-.048,H.z,.72,.08)}else if(L.component==="gpu"){const j=M(e.gpu);S(j,H.x,L.max.y+.012,H.z,k.x,.024,k.z),S(p,G-.02,H.y,H.z,.045,k.y,k.z);for(let z=0;z<k.z-.05;z+=.045)S(v,G-.05,H.y,L.min.z+.03+z,.055,k.y*.74,.015);for(const z of[-1,1])S(j,G-.056,H.y+z*k.y*.44,H.z,.09,.055,k.z);if(S(j,G-.085,H.y,H.z,.035,k.y*.85,k.z*.48),S(y,G-.107,H.y,H.z,.012,.025,k.z*.35),e.gpu.id==="kfuly7jyu"){b("GEFORCE RTX",G-.128,H.y,H.z,.83,.15);for(let z=0;z<4;z++)S(v,H.x-.38+z*.24,H.y,L.min.z-.02,.15,.07,.045);for(let z=0;z<8;z++)S(p,G+.14,L.max.y+.05,H.z+.05*z,.13,.06,.035)}for(let z=0;z<9;z++)S(p,H.x,L.max.y+.028,L.max.z-.08-z*.06,k.x*.74,.01,.034)}else if(L.radiator){if(e.cooler.id==="pz46peaw6"){S(x,r-.41,u,a,.53,.62,.7),S(p,r-.683,u,a,.03,.565,.64),b("PANORAMA SE",r-.706,u,a,.58,.13);for(let j=0;j<9;j++)S(y,r-.704,u-.17,a-.22+j*.054,.014,.025+.04*Math.sin(j*.7)**2,.03)}else N(p,r-.45,u,a,.26,.35),N(y,r-.633,u,a,.235,.025),N(p,r-.65,u,a,.2,.022);if((I=e.vent)!=null&&I.loop)continue;for(const j of[-1,1]){const z=L.fins==="x",J=z?H.z:L.max.z-.09,W=Math.max(-_/2+.1,G-(z?.55:.12)),$=new cc([new P(r-.48,u+j*.085,a+.19),new P(r-.76,u+j*.085,a+.52),new P(W,u+.19+j*.1,J-.4),new P(W,z?L.max.y-.08:L.fins==="z"?L.max.y-.38:H.y-.32,J+j*.065),new P(G,z?L.max.y-.08:L.fins==="z"?L.max.y-.11+j*.055:H.y,L.fins==="z"?H.z:J+j*.065)]);m.add(new et(new mo($,48,.048,12,!1),new _t({color:2569026,roughness:.6})))}}else if(L.fins==="z"){for(let j=0;j<25;j++)S(v,G-.01,L.min.y+.025+j*.048,H.z,.045,.018,k.z);for(let j=0;j<4;j++)for(const z of[-1,1])N(E,G-.045,H.y+z*.39,H.z-.24+j*.16,.044,.08)}}for(const L of m.children)(F=L.userData).layer??(F.layer="cooler");for(const[L,k]of Object.entries(R)){const H=new fo(new _n,new _t({metalness:.24,roughness:.48}),k.length);k.forEach(({color:G,x:j,y:z,z:J,a:W,b:$,c:le},de)=>{H.setMatrixAt(de,new He().makeScale(W,$,le).setPosition(j,z,J)),H.setColorAt(de,new we(G))}),H.userData.layer=L,m.add(H)}}function Iu(s,e){if(e===cf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ya||e===rh){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===ya)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Iv extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Fv(t)}),this.register(function(t){return new qv(t)}),this.register(function(t){return new jv(t)}),this.register(function(t){return new Yv(t)}),this.register(function(t){return new zv(t)}),this.register(function(t){return new Bv(t)}),this.register(function(t){return new Hv(t)}),this.register(function(t){return new Gv(t)}),this.register(function(t){return new Ov(t)}),this.register(function(t){return new Vv(t)}),this.register(function(t){return new kv(t)}),this.register(function(t){return new Xv(t)}),this.register(function(t){return new Wv(t)}),this.register(function(t){return new Dv(t)}),this.register(function(t){return new Zv(t)}),this.register(function(t){return new Kv(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Bs.extractUrlBase(e);o=Bs.resolveURL(l,this.path)}else o=Bs.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new to(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ed){try{o[$e.KHR_BINARY_GLTF]=new $v(e)}catch(h){i&&i(h);return}r=JSON.parse(o[$e.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new uy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case $e.KHR_MATERIALS_UNLIT:o[h]=new Uv;break;case $e.KHR_DRACO_MESH_COMPRESSION:o[h]=new Jv(r,this.dracoLoader);break;case $e.KHR_TEXTURE_TRANSFORM:o[h]=new Qv;break;case $e.KHR_MESH_QUANTIZATION:o[h]=new ey;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Nv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const $e={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Dv{constructor(e){this.parser=e,this.name=$e.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new we(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Et);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new pc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Hh(u),l.distance=h;break;case"spot":l=new kx(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Jn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Uv{constructor(){this.name=$e.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){const i=[];e.color=new we(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Et),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(i)}}class Ov{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Fv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(a,a)}return Promise.all(r)}}class kv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class zv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Et)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Bv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Hv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],Et),Promise.all(r)}}class Gv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Vv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],Et),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dt)),Promise.all(r)}}class Wv{constructor(e){this.parser=e,this.name=$e.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Xv{constructor(e){this.parser=e,this.name=$e.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:xn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class qv{constructor(e){this.parser=e,this.name=$e.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class jv{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Yv{constructor(e){this.parser=e,this.name=$e.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Zv{constructor(e){this.name=$e.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class Kv{constructor(e){this.name=$e.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==cn.TRIANGLES&&l.mode!==cn.TRIANGLE_STRIP&&l.mode!==cn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const g of h){const _=new He,m=new P,p=new wn,v=new P(1,1,1),x=new fo(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),x.setMatrixAt(y,_.compose(m,p,v));for(const y in c)if(y==="_COLOR_0"){const E=c[y];x.instanceColor=new Ta(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);mt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const ed="glTF",Cs=12,Nu={JSON:1313821514,BIN:5130562};class $v{constructor(e){this.name=$e.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Cs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ed)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Cs,r=new DataView(e,Cs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Nu.JSON){const l=new Uint8Array(e,Cs+o,a);this.content=n.decode(l)}else if(c===Nu.BIN){const l=Cs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Jv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$e.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=Oa[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Oa[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],f=ns[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}h(f)},a,l,Et,d)})})}}class Qv{constructor(){this.name=$e.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class ey{constructor(){this.name=$e.KHR_MESH_QUANTIZATION}}class td extends er{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,v=1-m,x=p-d+h;for(let y=0;y!==a;y++){const E=o[_+y+a],M=o[_+y+c]*u,T=o[g+y+a],R=o[g+y]*u;r[y]=v*E+x*M+m*T+p*R}return r}}const ty=new wn;class ny extends td{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return ty.fromArray(r).normalize().toArray(r),r}}const cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ns={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Du={9728:Pt,9729:Vt,9984:va,9985:$u,9986:Hr,9987:bi},Uu={33071:ln,33648:Xr,10497:rs},ca={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Oa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},jn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iy={CUBICSPLINE:void 0,LINEAR:as,STEP:Xs},la={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new _t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hn})),s.DefaultMaterial}function fi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Jn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ry(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function oy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ay(s){let e;const t=s.extensions&&s.extensions[$e.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ua(t.attributes):e=s.indices+":"+ua(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ua(s.targets[n]);return e}function ua(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Fa(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const ly=new He;class uy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Nv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new Ux(this.options.manager):this.textureLoader=new Gx(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new to(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return fi(r,a,i),Jn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$e.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Bs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ca[i.type],a=ns[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new ft(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=ca[i.type],l=ns[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(f&&f!==h){const p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=t.cache.get(v);x||(_=new l(a,p*f,i.count*f/u),x=new z_(_,f/u),t.cache.add(v,x)),m=new ic(x,c,d%f/u,g)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),m=new ft(_,c,g);if(i.sparse!==void 0){const p=ca.SCALAR,v=ns[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new v(o[1],x,i.sparse.count*p),M=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new ft(m.array.slice(),m.itemSize,m.normalized));for(let T=0,R=E.length;T<R;T++){const b=E[T];if(m.setX(b,M[T*c]),c>=2&&m.setY(b,M[T*c+1]),c>=3&&m.setZ(b,M[T*c+2]),c>=4&&m.setW(b,M[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Du[d.magFilter]||Vt,u.minFilter=Du[d.minFilter]||bi,u.wrapS=Uu[d.wrapS]||rs,u.wrapT=Uu[d.wrapT]||rs,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const m=new It(_);m.needsUpdate=!0,d(m)}),t.load(Bs.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),h.userData.mimeType=o.mimeType||cy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[$e.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[$e.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[$e.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Ys,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new js,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return _t}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[$e.KHR_MATERIALS_UNLIT]){const h=i[$e.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Et),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,dt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=jt);const u=r.alphaMode||la.OPAQUE;if(u===la.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===la.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Xt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Xt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Xt){const h=r.emissiveFactor;a.emissive=new we().setRGB(h[0],h[1],h[2],Et)}return r.emissiveTexture!==void 0&&o!==Xt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dt)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Jn(h,r),t.associations.set(h,{materials:e}),r.extensions&&fi(i,h,r),h})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[$e.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ou(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=ay(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[$e.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ou(new pt,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?sy(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){const _=u[f],m=o[f];let p;const v=l[f];if(m.mode===cn.TRIANGLES||m.mode===cn.TRIANGLE_STRIP||m.mode===cn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new H_(_,v):new et(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===cn.TRIANGLE_STRIP?p.geometry=Iu(p.geometry,rh):m.mode===cn.TRIANGLE_FAN&&(p.geometry=Iu(p.geometry,ya));else if(m.mode===cn.LINES)p=new $r(_,v);else if(m.mode===cn.LINE_STRIP)p=new rc(_,v);else if(m.mode===cn.LINE_LOOP)p=new X_(_,v);else if(m.mode===cn.POINTS)p=new Jr(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&oy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Jn(p,r),m.extensions&&fi(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&fi(i,h[0],r),h[0];const d=new Nt;r.extensions&&fi(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt($a.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ec(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Jn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const d=new He;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new sc(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],g=i.samplers[f.sampler],_=f.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],g=h[2],_=h[3],m=h[4],p=[];for(let v=0,x=d.length;v<x;v++){const y=d[v],E=f[v],M=g[v],T=_[v],R=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const b=n._createAnimationTracks(y,E,M,T,R);if(b)for(let S=0;S<b.length;S++)p.push(b[S])}return new Rx(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ly)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Rh:l.length>1?u=new Nt:l.length===1?u=l[0]:u=new mt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Jn(u,r),r.extensions&&fi(n,u,r),r.matrix!==void 0){const h=new He;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Nt;n.name&&(r.name=i.createUniqueName(n.name)),Jn(r,n),n.extensions&&fi(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof Tn||d instanceof It)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];jn[r.path]===jn.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(jn[r.path]){case jn.weights:l=us;break;case jn.rotation:l=wi;break;case jn.position:case jn.scale:l=hs;break;default:switch(n.itemSize){case 1:l=us;break;case 2:case 3:default:l=hs;break}break}const u=i.interpolation!==void 0?iy[i.interpolation]:as,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+jn[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Fa(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof wi?ny:td;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function hy(s,e,t){const n=e.attributes,i=new Ft;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){const u=Fa(ns[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new P,c=new P;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=Fa(ns[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new An;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Ou(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Oa[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return rt.workingColorSpace!==Et&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),Jn(s,e),hy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ry(s,e.targets,t):s})}const ha=new WeakMap;class dy extends Ci{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){const r=new to(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,dt).catch(n)}decodeDracoFile(e,t,n,i,r=Et,o=()=>{}){const a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){const n=JSON.stringify(t);if(ha.has(e)){const c=ha.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i;const r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(c=>(i=c,new Promise((l,u)=>{i._callbacks[r]={resolve:l,reject:u},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),ha.set(e,{key:n,promise:a}),a}_createGeometry(e){const t=new pt;e.index&&t.setIndex(new ft(e.index.array,1));for(let n=0;n<e.attributes.length;n++){const i=e.attributes[n],r=i.name,o=i.array,a=i.itemSize,c=new ft(o,a);r==="color"&&(this._assignVertexColorSpace(c,i.vertexColorSpace),c.normalized=!(o instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==dt)return;const n=new we;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i).convertSRGBToLinear(),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){const n=new to(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;const e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{const i=n[0];e||(this.decoderConfig.wasmBinary=n[1]);const r=fy.toString(),o=["/* draco decoder */",i,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){const i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){const o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});const n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}}function fy(){let s,e;onmessage=function(o){const a=o.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(u){s.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(s)});break;case"decode":const c=a.buffer,l=a.taskConfig;e.then(u=>{const h=u.draco,d=new h.Decoder;try{const f=t(h,d,new Int8Array(c),l),g=f.attributes.map(_=>_.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{h.destroy(d)}});break}};function t(o,a,c,l){const u=l.attributeIDs,h=l.attributeTypes;let d,f;const g=a.GetEncodedGeometryType(c);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(c,c.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());const _={index:null,attributes:[]};for(const m in u){const p=self[h[m]];let v,x;if(l.useUniqueIDs)x=u[m],v=a.GetAttributeByUniqueId(d,x);else{if(x=a.GetAttributeId(d,o[u[m]]),x===-1)continue;v=a.GetAttribute(d,x)}const y=i(o,a,d,m,p,v);m==="color"&&(y.vertexColorSpace=l.vertexColorSpace),_.attributes.push(y)}return g===o.TRIANGULAR_MESH&&(_.index=n(o,a,d)),o.destroy(d),_}function n(o,a,c){const u=c.num_faces()*3,h=u*4,d=o._malloc(h);a.GetTrianglesUInt32Array(c,h,d);const f=new Uint32Array(o.HEAPF32.buffer,d,u).slice();return o._free(d),{array:f,itemSize:1}}function i(o,a,c,l,u,h){const d=h.num_components(),g=c.num_points()*d,_=g*u.BYTES_PER_ELEMENT,m=r(o,u),p=o._malloc(_);a.GetAttributeDataArrayForAllPoints(c,h,m,_,p);const v=new u(o.HEAPF32.buffer,p,g).slice();return o._free(p),{name:l,array:v,itemSize:d}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}const py={mb:"./vendor/ghost-parts/atx_ghost_mobo.glb",psu:"./vendor/ghost-parts/atx_ghost_psu.glb",ram:"./vendor/ghost-parts/ghost_ddr5.glb",cpuBlock:"./vendor/ghost-parts/ghost_cpu_block.glb"},da=new Map,nd=new Iv,id=new dy;id.setDecoderPath(new URL("./vendor/",document.baseURI).href);nd.setDRACOLoader(id);function my(s){if(da.has(s))return da.get(s);const e=new Promise((t,n)=>{nd.load(s,i=>t(i.scene),void 0,i=>n(i))});return da.set(s,e),e}async function gy(s){const e=py[s];return e?(await my(e)).clone():null}const Qe={steel:new _t({color:4737877,metalness:.15,roughness:.6}),whiteTrim:new _t({color:3553605,metalness:.2,roughness:.5}),darkSteel:new _t({color:5857646,metalness:.35,roughness:.55}),glass:new xn({color:15398139,metalness:0,roughness:.05,transparent:!0,opacity:.1,side:jt,depthWrite:!1}),meshPanel:new _t({color:6777208,metalness:.25,roughness:.6,transparent:!0,opacity:.28}),pcb:new _t({color:2830907,metalness:.2,roughness:.8}),gpuBody:new _t({color:2764342,metalness:.6,roughness:.4}),accent:new _t({color:14024825,metalness:.3,roughness:.3,emissive:14024825,emissiveIntensity:.35}),rgbGlow:new _t({color:13921279,metalness:.2,roughness:.3,emissive:13921279,emissiveIntensity:.8}),fanHub:new _t({color:2764600,metalness:.2,roughness:.6}),ghost:new xn({color:9740986,metalness:.05,roughness:.3,transparent:!0,opacity:.23,side:jt,depthWrite:!1}),heatsink:new _t({color:9279139,metalness:.55,roughness:.45}),copper:new _t({color:12088115,metalness:.8,roughness:.35}),ramStick:new _t({color:1919546,metalness:.3,roughness:.6}),drive2:new _t({color:4082526,metalness:.5,roughness:.5})};function at(s,e,t,n,i=0,r=0,o=0){const a=new et(new _n(s,e,t),n);return a.position.set(i,r,o),a}function _y(s){return s.traverse(e=>{e.isMesh&&(e.material=Qe.ghost)}),s}async function Ls(s){try{const e=await gy(s);return e?_y(e):null}catch(e){return console.warn("ghost load failed:",s,e),null}}function Ps(s,e,t,n,i,r){Array.isArray(e)?s.scale.set(e[0],e[1],e[2]):s.scale.setScalar(e),r&&s.rotation.set(r[0],r[1],r[2]),s.updateMatrixWorld(!0);const o=new Ft().setFromObject(s),a=o.getCenter(new P);return s.position.add(new P(t-a.x,n-a.y,i-a.z)),o.getSize(new P)}function Yn(s){return s.updateMatrixWorld(!0),new Ft().setFromObject(s)}function xy(s,e,t){return s==="tower"||s==="dualtower"?e-.55-t/2-.02:s==="box"?e-.45-t/2-.02:e-.275-t/2-.02}function Is(s,e,t,n,i,r=!0,o="cpu"){const a=new Nt,c=new Nt,l=i==="intake"?2284543:i==="exhaust"?16746046:11967231,u=new et(new zs(n*.47,n*.029,10,64),Qe.darkSteel),h=new et(new zs(n*.443,n*.009,8,64),new Xt({color:r?l:6448759})),d=new Uh;d.moveTo(.08,-.035),d.bezierCurveTo(.21,-.09,.35,-.065,.43,.045),d.quadraticCurveTo(.42,.13,.36,.185),d.quadraticCurveTo(.21,.04,.08,.035),d.closePath();const f=new uc(d,{depth:.012,bevelEnabled:!1});f.translate(0,0,-.006),f.rotateX(.42),f.scale(n,n,n);const g=new _t({color:7832727,metalness:.32,roughness:.45});for(let V=0;V<7;V++){const I=new et(f,g);I.rotation.z=V*Math.PI*2/7,c.add(I)}const _=new et(new Ei(n*.115,n*.115,.14,32),Qe.fanHub);_.rotation.x=Math.PI/2,c.add(_);const m=new Nt,p=new Xt({color:l,transparent:!0,opacity:.96,depthTest:!1,depthWrite:!1}),v=new et(new Ei(.034,.034,.49,16),p),x=new et(new lc(.115,.26,24),p);v.rotation.x=x.rotation.x=Math.PI/2,v.position.z=.245,x.position.z=.62,v.renderOrder=x.renderOrder=20,m.add(v,x);const y=new Nt,E=new et(new hc(.13,.158,36),p),M=new et(new eo(.05,24),p),T=new Nt;for(const V of[-1,1]){const I=new et(new Qs(.2,.032),p);I.rotation.z=V*Math.PI/4,T.add(I)}p.side=jt,y.add(E,M,T),y.position.z=.36,y.traverse(V=>{V.renderOrder=21}),m.add(y);const R=new P;function b(V){a.worldToLocal(R.copy(V.position)).normalize();const I=Math.hypot(R.x,R.y);y.visible=I<.31,M.visible=R.z>0,T.visible=!M.visible,v.visible=x.visible=!y.visible,m.rotation.z=Math.atan2(-R.x,R.y),x.scale.z=.06,v.scale.z=.08}m.scale.setScalar(i==="cpu"?.66:n),m.position.z=i==="intake"?-.29:i==="cpu"?-.24:-.12,m.visible=r;const S=new et(new eo(n*.49,32),new Xt({side:jt,visible:!1})),N=new et(new zs(n*.53,.015,6,56),new Xt({color:16777215,transparent:!0,depthTest:!1}));N.renderOrder=19,N.visible=!1,a.add(u,h,c,m,S,N),a.position.set(...e),a.quaternion.setFromUnitVectors(new P(0,0,1),new P(...t).normalize()),a.userData.rotorAssembly=!0,a.userData.layer=i==="cpu"?o==="gpu"?"gpu":"cooler":"fans",s.group.add(a);function B(V){const I=V.role==="intake"?2284543:V.role==="exhaust"?16746046:11967231;c.scale.x=V.reverseBlade?-1:1,h.material.color.setHex(V.failed?16722254:V.enabled?I:6448759),p.color.setHex(I),m.position.z=V.role==="intake"?-.29:V.role==="cpu"?-.24:-.12,a.quaternion.setFromUnitVectors(new P(0,0,1),new P(...V.normal).normalize()),Object.assign(this,V)}s.fanGroups.push({blades:c,arrow:m,role:i,enabled:r,normal:t,pos:e,updateDirection:b,applyFan:B,target:S,highlight:N}),i==="cpu"&&s.cpuMounts.push({pos:e,normal:t,size:n,role:i,zone:o,cfm:0,enabled:r})}function Mn(s){return s.updateWorldMatrix(!0,!0),new Ft().setFromObject(s)}function kr(s,e,t){return s.fins=e,s.tdp=t,s}async function vy(s,e,t,n){var x;const{w:i,h:r,d:o}=s.size,a=new Nt,c=.06,l=[];a.add(at(i,c,o,s.panels.front==="glass"?Qe.meshPanel:Qe.steel,0,-r/2,0)),a.add(at(i,r,c,Qe.meshPanel,0,0,-o/2)),s.panels.front==="glass"?(a.add(at(c,r,o-1.6,Qe.steel,i/2,0,-.8)),a.add(at(c,r,1.6,Qe.meshPanel,i/2,0,o/2-.8))):a.add(at(c,r,o,Qe.steel,i/2,0,0)),a.add(at(i,r,c,s.panels.front==="glass"?Qe.glass:Qe.meshPanel,0,0,o/2)),a.add(at(i,c,o,Qe.meshPanel,0,r/2,0));const u=s.panels.left==="glass"?Qe.glass:Qe.steel;a.add(at(c,r,o,u,-i/2,0,0));for(const[y,E]of["front","top","left"].entries()){const M=a.children[a.children.length-3+y];M.userData.panel=E,M.visible=!((x=n==null?void 0:n.open)!=null&&x[E])}for(const y of[-1,1])for(const E of[-1,1])a.add(at(.1,r,.1,Qe.steel,y*i/2,0,E*o/2));for(const y of[-1,1])for(const E of[-1,1])a.add(at(.14,.22,.14,Qe.darkSteel,y*(i/2-.15),-r/2-.1,E*(o/2-.15)));const h=s.shroud==="compact"?.7:.9,d=s.panels.front==="glass",f=at(d?.4:i-2*c,h,o-.55,Qe.whiteTrim,d?i/2-.26:0,-r/2+c+h/2,-.21);a.add(f),l.push(Mn(f));const g=i/2-.35,_=at(c,r-h,o-(d?1.62:2*c),Qe.whiteTrim,i/2-.08,h/2,d?-.75:0);a.add(_),l.push(Mn(_));for(const y of a.children)y.userData.layer="case";const m=[],p={group:a,fanGroups:m,cpuMounts:[]},v=ys(e||{},s,1,t,n);for(const y of v)Is(p,y.pos,y.normal,y.size,y.role,y.enabled);return{group:a,fanGroups:m,cpuMounts:p.cpuMounts,obstacles:l,trayX:g,shroudTop:-r/2+c+h,interior:{w:i-2*c,h:r-2*c,d:o-2*c}}}async function yy(s,e,t){var F,L,k,H,G,j;const n=s.group,i=s.obstacles,{shroudTop:r}=s,{w:o,h:a,d:c}=e.size,l=[];let u=n.children.length;function h(z){for(const J of n.children.slice(u))J.userData.layer=z;u=n.children.length}const d=s.surfaces=[];function f(z,J,W,$,le,de,ue){d.push({key:z,box:new Ft().setFromCenterAndSize(new P(J,W,$),new P(le,de,ue))})}const g=.06,_=e.panels.front==="glass",m=_?[o/2-.53,-a/2+.88,-c/2+.86]:[o/2-.8,-a/2+g+.45,-c/2+.8],p=await Ls("psu");if(p){n.add(p);const z=Yn(p).getSize(new P);Ps(p,1.5/Math.max(z.x,z.z),...m,_?[0,0,Math.PI/2]:null),i.push(Yn(p))}else{const z=at(1.5,.86,1.4,Qe.darkSteel,...m);n.add(z),i.push(Mn(z))}h("psu");const v=t.mb.size,x=v===3.05||v===2.44?2.44:1.7,y=r+.01+v/2,E=-.4,M=o/2-(_?.78:.2),T=await Ls("mb");if(T){n.add(T);const z=Yn(T).getSize(new P);Ps(T,v/z.y,M,y,E),i.push(Yn(T))}else{const z=at(.04,v,x,Qe.pcb,M,y,E);n.add(z),i.push(Mn(z))}h("mb");const R=y+v*.18,b=E;t.cooler.kind!=="aio"&&l.push({component:"cpu",pos:new P(M-.35,R+.02,b),tdp:t.cpu.tdp});const S=Math.min(t.ram.sticks,t.mb.slots),N=Math.max(.2,Math.min(.9,(((F=t.ram.specs)==null?void 0:F.height)||44)/100)),B=b+.48,V=.12,I=await Ls("ram");for(let z=0;z<S;z++){const J=B+z*V;if(f("ram",M-.05-N/2,y+v/2-.75,J,N,1.3,.085),I){const W=I.clone();n.add(W);const $=Yn(W).getSize(new P);Ps(W,1.3/$.y,M-.05-N/2,y+v/2-.75,J)}else n.add(at(.3,1.3,.03,t.ram.rgb?Qe.rgbGlow:Qe.ramStick,M-.2,y+v/2-.75,J))}if(h("ram"),t.storage.nvme&&(f("storage",M-.15,R-.55,b-.25,.18,.23,.82),n.add(at(.05,.22,.8,Qe.drive2,M-.09,R-.55,b-.25))),t.storage.ssd>0&&(f("storage",M-.15,r+.06,-.9,.7,.1,1),n.add(at(.7,.1,1,Qe.drive2,M-.15,r+.06,-.9))),t.storage.hdd>0){const z=at(1,1,1.5,Qe.drive2,-.3,-a/2+g+.55,c/2-.8);n.add(z),i.push(Mn(z)),d.push({key:"storage",box:Mn(z)})}if(h("storage"),t.cooler.kind==="box"){const z=await Ls("cpuBlock");let J=!1;if(z){n.add(z);const W=Yn(z).getSize(new P);Ps(z,.9/Math.max(W.x,W.y,W.z),M-.5,R+.02,b,[0,-Math.PI/2,0]),i.push(kr(Yn(z),"x",t.cpu.tdp)),J=!0}if(!J){const W=at(.5,.5,.5,Qe.heatsink,M-.3,R+.02,b);n.add(W),i.push(kr(Mn(W),"x",t.cpu.tdp))}Is(s,[M-.86,R+.02,b],[1,0,0],.84,"cpu")}else if(t.cooler.kind==="tower"||t.cooler.kind==="dualtower"){const z=Math.max(1.05,Math.min(2,(((L=t.cooler.specs)==null?void 0:L.height)||162)/100)),J=1.2,W=.75,$=z-.4,le=t.cooler.kind==="dualtower"?2:1,de=.35,ue=le===2?[b-(W+de)/2,b+(W+de)/2]:[b];for(const Re of ue){const Me=at($,J,W,Qe.heatsink,M-.4-$/2,R+.05,Re);n.add(Me),i.push(kr(Mn(Me),"z",t.cpu.tdp))}const Ae=le===2?[b,ue[1]+W/2+.14]:[b+W/2+.14];for(const Re of Ae)Is(s,[M-z+.6,R+.05,Re],[0,0,-1],1.2,"cpu")}else{const z=await Ls("cpuBlock");if(z){n.add(z);const Ee=Yn(z).getSize(new P);Ps(z,.55/Math.max(Ee.x,Ee.y,Ee.z),M-.35,R+.02,b,[0,-Math.PI/2,0])}else n.add(at(.35,.35,.35,Qe.accent,M-.25,R+.02,b));const J=qt(e,t.cooler,(k=t.vent)==null?void 0:k.pushPull,(H=t.vent)==null?void 0:H.frontRad,t.vent);if(!J.fits)throw new Error("Радиатор не помещается под верхней панелью");const{x:W,y:$,length:le,thickness:de,pitch:ue,fans:Ae}=J,Re=J.side?at(de,le,ue,Qe.heatsink,W,$,J.z):J.front?at(ue,le,de,Qe.heatsink,W,$,J.z):at(ue,de,le,Qe.heatsink,W,$,0);Re.name="aio-radiator",n.add(Re);const Me=kr(Mn(Re),J.side?"x":J.front?"z":"y",t.cpu.tdp);Me.radiator=!0,i.push(Me);for(let Ee=0;Ee<Math.floor(le/.065);Ee++){const U=-le/2+.05+Ee*.065;n.add(J.side?at(.015,.018,ue-.06,Qe.darkSteel,W-de/2,U,J.z):J.front?at(ue-.06,.018,.015,Qe.darkSteel,W,U,J.z-de/2):at(ue-.06,.015,.018,Qe.darkSteel,W,$-de/2,U))}for(const Ee of Ae)Is(s,Ee,J.side?[-1,0,0]:J.front?[0,0,-1]:[0,1,0],ue,"cpu")}if(h("cooler"),t.gpu.fans>0){const z=t.gpu.len,J=-c/2+.15+z/2,W=t.gpu.id==="kfuly7jyu",$=W?.3:Math.max(.16,.203*(t.gpu.slots||2)-.09),le=Math.max(r+$/2+.18,Math.min(xy(t.cooler.kind,R,$),R-.7-$/2)),de=W?1.16:Math.min(1.42,1.08+z*.085),ue=(G=t.vent)==null?void 0:G.vertical,Ae=ue?-o/2+.32+$/2:M-.05-de/2,Re=ue?r+de/2+.12:le,Me=at(ue?$:de,ue?de:$,z,Qe.gpuBody,Ae,Re,J);n.add(Me);const Ee=Mn(Me);Ee.fins=ue?"x":"y",Ee.component="gpu",Ee.tdp=t.gpu.tdp,i.push(Ee);const U=(j=go(t))!=null&&j.gpu?0:Math.max(1,Math.min(4,t.gpu.fans)),fe=z*.93/Math.max(1,U),Q=Math.min(fe*.96,de*.88,1.05);for(let oe=0;oe<U;oe++)Is(s,[ue?Ee.min.x-.065:Ae,ue?Re:Ee.min.y-.065,J+(oe-(U-1)/2)*fe],ue?[1,0,0]:[0,1,0],Q,"cpu",!0,"gpu");l.push({component:"gpu",pos:new P(Ae,Re,J),tdp:t.gpu.tdp})}h("gpu"),l.push({component:"ram",pos:new P(M-.25,y+v/2-.75,B+(S-1)*V/2)},{component:"storage",pos:t.storage.nvme?new P(M-.15,R-.55,b-.25):t.storage.hdd?new P(-.3,-a/2+g+1.1,c/2-.8):new P(M-.25,r+.15,-.9)},{component:"board",pos:new P(M-.18,R,b-.55)});for(const z of i.filter(J=>J.fins))d.push({key:z.component||"cpu",box:z});return Pv(n,t,{psuPos:m,dual:_,ramHeight:N,mbX:M,mbY:y,mbZ:E,mbSize:v,mbWidth:x,cpuY:R,sticks:S,firstSlotZ:B,slotPitch:V,obstacles:i,w:o}),Cv(n,t,e,i,[M-.52,R,b]),l}function Fu(s){s&&s.traverse(e=>{if(e.isInstancedMesh&&e.dispose(),e.geometry&&e.geometry.dispose(),e.faded){for(const t of[e.faded].flat())t.dispose();e.material=e.original}e.userData.badge&&e.material.map.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())})}function an(s,e,t,n){const i=s.stride[n],r=s.mask[n][t],o=s.mask[n][t-i],a=r+o;return a?(r*(e[t+i]-e[t])+o*(e[t]-e[t-i]))/(a*s.dx[n]):0}function My(s){const[e,t,n]=s.u,[i,r,o]=s.curl,a=Math.min(...s.dx);for(const h of s.cells){const d=an(s,e,h,1),f=an(s,e,h,2),g=an(s,t,h,0),_=an(s,t,h,2),m=an(s,n,h,0),p=an(s,n,h,1);i[h]=p-_,r[h]=f-m,o[h]=g-d,s.spin[h]=Math.sqrt(i[h]**2+r[h]**2+o[h]**2);const v=Math.sqrt(2*(an(s,e,h,0)**2+an(s,t,h,1)**2+an(s,n,h,2)**2)+(d+g)**2+(f+m)**2+(_+p)**2);s.eddy[h]=Math.min(.018,(.17*a)**2*v)}const[c,l,u]=s.swirl;for(const h of s.cells){const d=an(s,s.spin,h,0),f=an(s,s.spin,h,1),g=an(s,s.spin,h,2),_=.52*a/Math.sqrt(d*d+f*f+g*g+1e-6);c[h]=_*(f*o[h]-g*r[h]),l[h]=_*(g*i[h]-d*o[h]),u[h]=_*(d*r[h]-f*i[h])}}function by(s,e,t){const n=Math.round((s.n[e]-1)*t/100),i=s.origin[e]+(n+.5)*s.dx[e],r=s.cells.reduce((u,h)=>u+s.pressure[h],0)/s.cells.length,o=[];let a=1/0,c=-1/0,l=0;for(const u of s.cells){const h=r-s.pressure[u];l=Math.max(l,Math.abs(h)),!(Math.abs(s.positions[e][u]-i)>s.dx[e]*.5)&&(o.push([u,h]),a=Math.min(a,h),c=Math.max(c,h))}return{samples:o,min:a,max:c,range:l,offset:i,layer:n}}const Zn=s=>document.getElementById(s),ku={cpu:1,cooler:.5,gpu:.72,ram:.88,storage:.82,mb:.32,psu:.22},Sy=`
varying vec3 world;
void main(){
 vec4 p=vec4(position,1.);
 #ifdef USE_INSTANCING
 p=instanceMatrix*p;
 #endif
 vec4 wp=modelMatrix*p;
 world=wp.xyz;
 gl_Position=projectionMatrix*viewMatrix*wp;
}`,Ey=`
uniform highp sampler3D air;
uniform vec3 span,center,radius;
uniform float rise,ambientRise;
varying vec3 world;
void main(){
 vec3 uv=clamp(world/span+.5,0.,1.);
 vec3 sampleAir=texture(air,uv).rgb;
 float weight=sampleAir.b;
 float heat=(sampleAir.r+ambientRise*(1.-weight));
 float wind=sampleAir.g;
 vec3 offset=(world-center)/radius;
 float spread=.48+.52*exp(-1.6*dot(offset,offset));
 float temp=heat+(rise-heat)*spread/(1.+wind*.85);
 float t=clamp(temp,0.,1.);
 vec3 rgb=clamp(abs(mod((1.-t)*3.84+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);
 gl_FragColor=vec4(rgb,.88);
 #include <colorspace_fragment>
}`;class Ty{constructor(e,t,n){this.group=e;const[i,r,o]=n.n;this.buffer=new Uint8Array(i*r*o*4);const a=this.texture=new fh(this.buffer,i,r,o);a.minFilter=a.magFilter=Vt,this.materials=new Map;const c=new Map;t.updateMatrixWorld(!0),t.traverse(l=>{var f;if(!l.isMesh||l.userData.badge||((f=l.material)==null?void 0:f.visible)===!1)return;let u;for(let g=l;g;g=g.parent){if(g.userData.rotorAssembly||g.name==="custom-loop")return;u??(u=g.userData.layer)}if(!ku[u])return;if(!this.materials.has(u)){const g={air:{value:a},span:{value:new P(...n.span)},center:{value:new P},radius:{value:new P},rise:{value:0},ambientRise:{value:0}},_=new si({vertexShader:Sy,fragmentShader:Ey,uniforms:g,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.materials.set(u,_),c.set(u,new Ft)}const h=this.materials.get(u),d=l.isInstancedMesh?new fo(l.geometry,h,l.count):new et(l.geometry,h);l.isInstancedMesh&&d.instanceMatrix.copy(l.instanceMatrix),d.matrixAutoUpdate=!1,d.matrix.copy(l.matrixWorld),d.renderOrder=11,d.userData.key=u,d.sourcePart=l,e.add(d),c.get(u).expandByObject(d)});for(const[l,u]of c){const h=this.materials.get(l).uniforms;u.getCenter(h.center.value),u.getSize(h.radius.value).multiplyScalar(.5).clampScalar(.16,10)}}pick(e){this.hit=e.intersectObjects(this.group.children.filter(t=>t.visible),!1)[0]}reading(e){var p;if(!((p=this.hit)!=null&&p.object.visible))return"";const{point:t,object:n}=this.hit,i=n.material.uniforms,{width:r,height:o,depth:a}=this.texture.image,c=[r,o,a],l=t.toArray().map((v,x)=>Math.min(c[x]-1,Math.max(0,(v/i.span.value.getComponent(x)+.5)*c[x]-.5))),u=l.map(Math.floor),h=l.map((v,x)=>v-u[x]);let d=0,f=0;for(let v=0;v<8;v++){let x=1,y=0;for(let E=2;E>=0;E--){const M=v>>E&1;x*=M?h[E]:1-h[E],y=y*c[E]+Math.min(c[E]-1,u[E]+M)}d+=x*(this.buffer[y*4]/255+i.ambientRise.value*(1-this.buffer[y*4+2]/255)),f+=x*this.buffer[y*4+1]/255}const g=t.clone().sub(i.center.value).divide(i.radius.value),_=.48+.52*Math.exp(-1.6*g.lengthSq()),m=e+42*(d+(i.rise.value-d)*_/(1+f*.85));return Zn("surface-part").querySelector('[value="'+n.userData.key+'"]').textContent+" · в точке ≈ "+m.toFixed(1)+" °C"}update(e,t,n){const[i,r,o]=e.n,a=this.buffer;let c=0;for(let h=1;h<=o;h++)for(let d=1;d<=r;d++)for(let f=1;f<=i;f++){const g=f+d*e.stride[1]+h*e.stride[2];a[c++]=Math.round(255*e.heat[g]),a[c++]=Math.min(255,Math.round(200*Math.sqrt(e.u[0][g]**2+e.u[1][g]**2+e.u[2][g]**2))),a[c++]=255*e.free[g],a[c++]=255}this.texture.needsUpdate=!0;const l={...t,cooler:t.cpu,mb:t.cpu,psu:t.ambient+t.totalHeat*.12};for(const[h,d]of this.materials)d.uniforms.rise.value=((l[h]??t.case)-t.ambient)*ku[h]/42,d.uniforms.ambientRise.value=(t.case-t.ambient)/42;let u=0;for(const h of this.group.children){const d=h.userData.key;h.visible=(!n||d===n)&&Number.isFinite(l[d]);for(let f=h.sourcePart;f&&h.visible;f=f.parent)f.visible||(h.visible=!1);h.visible&&u++}return u}dispose(){this.texture.dispose();for(const e of this.materials.values())e.dispose();for(const e of this.group.children)e.isInstancedMesh&&e.dispose();this.group.clear()}}function wy(){const s=new fo(new _n,new Xt({transparent:!0,opacity:.79,depthWrite:!1,depthTest:!1}),576);return s.visible=!1,s.frustumCulled=!1,s.renderOrder=12,s}function Ay(s,e){const t=Number(Zn("slice-axis").value),n=by(e,t,Number(Zn("slice-pos").value)),i=e.dx.map((u,h)=>h===t?.002:u*.985),r=new He().makeScale(...i),o=new we,a=new we("#d9e3ed"),c=new we("#1755fa"),l=new we("#f72844");s.count=n.samples.length,n.samples.forEach(([u,h],d)=>{r.setPosition(e.positions[0][u],e.positions[1][u],e.positions[2][u]),s.setMatrixAt(d,r),o.copy(a).lerp(h>0?l:c,Math.sqrt(Math.abs(h)/Math.max(n.range,1e-8))),s.setColorAt(d,o)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),Zn("slice-depth").textContent="XYZ"[t]+" "+Math.round(n.offset*100)+" мм",Zn("heat-low").textContent="−"+n.range.toFixed(3),Zn("heat-high").textContent="+"+n.range.toFixed(3),Zn("heat-values").textContent=s.count?"Перепад на срезе · "+(n.max-n.min).toFixed(3)+" отн. ед.":"На срезе нет воздуха",Zn("heat-info").textContent="От центра корпуса · синий ниже среднего давления, красный выше. Пропуски — твёрдые детали."}class Ry{constructor(e,t){this.traces=new Array(e),this.paths=[],this.fans=t.map(n=>{const i=n.normal.findIndex(r=>r!==0);return{axis:i,sign:n.normal[i],pos:n.pos,r2:(n.size*.49)**2}})}reset(e){this.traces[e]=null}sample(e,t,n,i,r,o,a,c,l){let u=this.traces[e];if(u&&l-u.start>12&&(this.reset(e),u=null),u&&l-u.last>=.075){u.points.push(t,n,i),u.last=l;const h=u.fan.pos;(t-h[0])**2+(n-h[1])**2+(i-h[2])**2>u.fan.r2*1.21&&(u.away=!0)}for(const h of this.fans){const{axis:d,sign:f,pos:g,r2:_}=h,m=d===0?r:d===1?o:a,p=d===0?t:d===1?n:i;if(!((m-g[d])*f>=0||(p-g[d])*f<0)&&!((t-g[0])**2+(n-g[1])**2+(i-g[2])**2>_)){(u==null?void 0:u.fan)===h&&u.away&&c*42>=2&&(u.points.push(t,n,i),this.paths.push({points:u.points,time:l}),this.paths.length>36&&this.paths.shift()),this.traces[e]={fan:h,start:l,last:l,points:[t,n,i],away:!1};return}}}recent(e){for(;this.paths.length&&e-this.paths[0].time>6;)this.paths.shift();return this.paths}}class sd{constructor(e,t,n,i=!1,r={}){this.caseDef=e,this.sealed=i,this.thermalElapsed=0;const{w:o,h:a,d:c}=e.size;this.span=[o,a,c].map(y=>y-2*n),this.n=this.span.map(y=>Math.max(8,Math.min(24,Math.round(y/.255))));const[l,u,h]=this.n;this.dx=this.span.map((y,E)=>y/this.n[E]),this.origin=this.span.map(y=>-y/2);const d=l+2,f=(u+2)*d;this.stride=[1,d,f],this.length=(h+2)*f;const g=()=>new Float32Array(this.length),_=()=>[g(),g(),g()];this.velocity=_(),this.mask=_(),this.u=_(),this.curl=_(),this.spin=g(),this.swirl=_(),this.eddy=g(),this.heat=g(),this.stillTime=g(),this.ambient=24,this.change=[..._(),g()],this.drag=g(),this.source=g(),this.drive=_(),this.gain=_(),this.inverse=g(),this.pressure=g(),this.free=new Uint8Array(this.length),this.positions=_(),this.cells=[],this.ports=[],this.faces=[],this.fins=[];const m=e.panels.front==="glass",p=t.find(y=>y.radiator),v=(y,E,M,T)=>E>y.min.x&&E<y.max.x&&M>y.min.y&&M<y.max.y&&T>y.min.z&&T<y.max.z;for(let y=1;y<=h;y++)for(let E=1;E<=u;E++)for(let M=1;M<=l;M++){const T=M+E*d+y*f,R=[M,E,y].map((S,N)=>this.origin[N]+(S-.5)*this.dx[N]);if(t.some(S=>!S.fins&&v(S,...R)))continue;this.free[T]=1,this.cells.push(T);for(let S=0;S<3;S++)this.positions[S][T]=R[S];const b=M===1||M===l||E===1||E===u||y===1||y===h;this.drag[T]=b?1.05:.36;for(const S of t)S.fins&&["x","y","z"].every((N,B)=>R[B]>=S.min[N]-.025&&R[B]<=S.max[N]+.025)&&(this.drag[T]+=S.radiator?3.5:2.2,this.fins.push([T,S]))}const x=(y,E,M,T,R)=>i?!1:y===0&&E<0&&r.left||y===1&&E>0&&r.top||y===2&&E>0&&r.front?!0:y===0?(p==null?void 0:p.fins)==="x"?E===1&&R>=p.min.z&&R<=p.max.z&&T>=p.min.y&&T<=p.max.y:m&&E===1&&R>c/2-1.6&&Math.abs(T)<a/2-.25:y===1?E===1&&(p==null?void 0:p.fins)==="y"?M>=p.min.x&&M<=p.max.x&&R>=p.min.z&&R<=p.max.z:(E===1||m)&&Math.abs(M+(E===1?.06:.16))<.82&&Math.abs(R)<c/2-.08:E===1?(p==null?void 0:p.fins)==="z"?M>=p.min.x&&M<=p.max.x&&T>=p.min.y&&T<=p.max.y:!m&&Math.abs(M)<.82:Math.abs(M)<.82&&T>a/2-2.25;for(const y of this.cells){const E=this.positions.map(M=>M[y]);for(let M=0;M<3;M++){const T=this.stride[M];for(const R of[-1,1]){const b=y+R*T,S=R>0?y:b,N=R*E[M]>this.span[M]/2-this.dx[M]*.75,B=N&&x(M,R,...E);if(!(!this.free[b]&&!B)&&!t.some(V=>{if(V.fins)return!1;const I=E[M]+R*this.dx[M]*(N?.5:1);return["x","y","z"].every((F,L)=>L===M?Math.min(E[M],I)<V.max[F]&&Math.max(E[M],I)>V.min[F]:E[L]>V.min[F]&&E[L]<V.max[F])})){if(this.mask[M][S]=1,this.inverse[y]+=1/this.dx[M]**2,B){const V=M===0?R<0?"left":"side":M===1?R===1?"top":"bottom":R===1?"front":"rear";this.ports.push({id:y,face:S,a:M,sign:R,zone:V,area:this.dx[(M+1)%3]*this.dx[(M+2)%3],weight:0})}(R>0||B)&&this.faces.push({a:M,face:S,left:S,right:S+T,open:B})}}}this.inverse[y]=this.inverse[y]?1/this.inverse[y]:0}this.cleanDrag=this.drag.slice(),this.cells=Int32Array.from(this.cells),this.exchange={incoming:0,outgoing:0}}configure(e,t,n,i,r=!1){var h;this.room=i==null?void 0:i.room,r||(this.returnHeat=0),this.drag.set(this.cleanDrag);for(const d of this.ports)d.block=Gh(this.room,d.zone),this.drag[d.id]+=d.block*12,this.drag[d.id]+=Vh(i,d.zone)*2.5;for(const[d,f]of this.fins)this.drag[d]+=9*(((h=i==null?void 0:i.dust)==null?void 0:h[f.component||"cpu"])||0)/100;r||(this.runSeconds=0,this.stillTime.fill(0)),this.source.fill(0);for(const d of[...this.drive,...this.gain])d.fill(0);const[o,a,c]=this.positions;for(const d of this.cells)for(const f of e){const g=o[d]-f.pos[0],_=a[d]-f.pos[1],m=c[d]-f.pos[2],p=f.normal,v=g*p[0]+_*p[1]+m*p[2],x=(g*g+_*_+m*m-v*v)/(f.size*.49)**2;if(x>=1||Math.abs(v)>.42)continue;const y=p[0]?0:p[1]?1:2,E=22*(1-x**2)*Math.exp(-18*v*v);this.gain[y][d]+=E,this.drive[y][d]+=E*p[y]*2.05*n*(f.jetRatio??f.ratio??1)}const l=this.dx.reduce((d,f)=>d*f,1),u={};for(const[,d]of this.fins){const f=d.component||"cpu";u[f]=(u[f]||0)+1}for(const[d,f]of this.fins)this.source[d]+=f.tdp/(350*l*u[f.component||"cpu"]);for(const d of t){if(u[d.component])continue;const f=Float64Array.from(this.cells,_=>Math.exp(-((o[_]-d.pos.x)**2+(a[_]-d.pos.y)**2+(c[_]-d.pos.z)**2)/.32)),g=f.reduce((_,m)=>_+m,0);g&&this.cells.forEach((_,m)=>{this.source[_]+=f[m]*d.tdp/(350*l*g)})}}project(){const[e,t,n]=this.velocity,[i,r,o]=this.mask,[,a,c]=this.stride,[l,u,h]=this.dx.map(p=>1/p),{cells:d,inverse:f,pressure:g}=this;for(const p of d){const v=g[p];e[p]-=v*l*i[p],e[p-1]+=v*l*i[p-1],t[p]-=v*u*r[p],t[p-a]+=v*u*r[p-a],n[p]-=v*h*o[p],n[p-c]+=v*h*o[p-c]}for(let p=0;p<22;p++)for(let v=0;v<d.length;v++){const x=d[v],E=1.65*((e[x]-e[x-1])*l+(t[x]-t[x-a])*u+(n[x]-n[x-c])*h)*f[x];g[x]+=E,e[x]-=E*l*i[x],e[x-1]+=E*l*i[x-1],t[x]-=E*u*r[x],t[x-a]+=E*u*r[x-a],n[x]-=E*h*o[x],n[x-c]+=E*h*o[x-c]}let _=0,m=0;for(const p of this.ports){const v=p.sign*this.velocity[p.a][p.face]*p.area;p.weight=Math.max(0,-v),_+=p.weight,m+=Math.max(0,v)}this.exchange={incoming:_,outgoing:m}}step(e){this.runSeconds+=e,tv(this,e),My(this);const{u:t,heat:n,change:i,velocity:r,dx:o,drive:a,gain:c,drag:l,source:u,stride:h}=this,d=[...t,n];for(const m of i)m.fill(0);for(const m of this.faces){const{a:p,face:v,left:x,right:y,open:E}=m,M=r[p][v],T=M>0?x:y,R=1/o[p],b=Math.sqrt((t[0][x]-t[0][y])**2+(t[1][x]-t[1][y])**2+(t[2][x]-t[2][y])**2),S=.5*(this.eddy[x]+this.eddy[y]),N=.006+S/.85+Math.min(.025,.065*o[p]*b);for(let B=0;B<4;B++){const V=d[B],I=M*V[T],F=E?0:(V[y]-V[x])*R*(B===3?N:.009+S),L=e*R*(I-F);i[B][x]-=L,i[B][y]+=L}}let f=0;for(const m of this.cells){const p=.035+Math.max(0,l[m]-.36)*.012;n[m]=Math.max(0,Math.min(1,(n[m]+i[3][m]+e*u[m])/(1+e*(p+u[m])))),f+=n[m]}const g=this.sealed?f/this.cells.length:0,_=2.45*297.15/(273.15+this.ambient+42*g);for(const m of this.cells)for(let p=0;p<3;p++){const v=a[p][m]+this.swirl[p][m]+(p===1?_*(n[m]-g):0),x=(t[p][m]+i[p][m]+e*v)/(1+e*(l[m]+c[p][m]));t[p][m]=Math.max(-3,Math.min(3,x))}for(const m of this.faces){const{a:p,face:v,left:x,right:y,open:E}=m;r[p][v]=(t[p][x]+t[p][y])*(E?.72/this.caseDef.flow.resistance:.5)}this.project();for(const m of this.cells){for(let v=0;v<3;v++)t[v][m]=(r[v][m]+r[v][m-h[v]])*.5;const p=t[0][m]**2+t[1][m]**2+t[2][m]**2<.045**2;this.stillTime[m]=p?this.stillTime[m]+e:0}this.onThermalStep&&(this.thermalElapsed+=e,this.thermalElapsed>=.25-1e-9&&(this.onThermalStep(this.thermalElapsed),this.thermalElapsed=0))}sample(e,t,n,i){const{origin:r,dx:o,stride:a,velocity:c}=this,l=(e-r[0])/o[0],u=(t-r[1])/o[1],h=(n-r[2])/o[2],d=Math.floor(l),f=Math.floor(u),g=Math.floor(h),_=d+1+(f+1)*a[1]+(g+1)*a[2],[m,p,v]=c;return i[0]=m[_-1]+(m[_]-m[_-1])*(l-d),i[1]=p[_-a[1]]+(p[_]-p[_-a[1]])*(u-f),i[2]=v[_-a[2]]+(v[_]-v[_-a[2]])*(h-g),i[3]=this.heat[_],_}}const Cy=1600,Ly=.09,Py=.85,Kn=.05,Iy=32736,Ny=16358400,Dy=14437452,yn=Cy;class Uy{constructor(e){this.scene=e,this.positions=new Float32Array(yn*3),this.colors=new Float32Array(yn*3),this.velocities=new Float32Array(yn*3),this.heat=new Float32Array(yn),this.age=new Float32Array(yn);const t=new pt;t.setAttribute("position",new ft(this.positions,3)),t.setAttribute("color",new ft(this.colors,3));const n=document.createElement("canvas");n.width=n.height=32;const i=n.getContext("2d"),r=i.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,"#fff"),r.addColorStop(.38,"#ffffffcc"),r.addColorStop(1,"#ffffff00"),i.fillStyle=r,i.fillRect(0,0,32,32),this.tint=new we,this.ends=new Float32Array(yn*6),this.shades=new Float32Array(yn*6);const o=new pt;o.setAttribute("position",new ft(this.ends,3)),o.setAttribute("color",new ft(this.shades,3)),this.streaks=new $r(o,new js({vertexColors:!0,transparent:!0,opacity:.38,depthWrite:!1})),this.streaks.frustumCulled=!1,e.add(this.streaks);const a=new Ys({map:new Ch(n),size:Ly*.73,vertexColors:!0,transparent:!0,opacity:Py,depthWrite:!1,blending:xi});this.points=new Jr(t,a),this.points.frustumCulled=!1,e.add(this.points);const c=24**3;this.skins=new Nt,this.slice=wy(),e.add(this.slice);const l=new pt;l.setAttribute("position",new ft(new Float32Array(36*164*6),3)),l.setDrawRange(0,0),this.lines=new $r(l,new js({color:16746813,transparent:!0,opacity:.94,depthWrite:!1,depthTest:!1})),this.lines.renderOrder=12,this.lines.frustumCulled=!1,e.add(this.lines,this.skins);const u=new pt;for(const h of["position","color"]){const d=h==="color"?4:3;u.setAttribute(h,new ft(new Float32Array(c*d),d))}this.heatMap=new Jr(u,new Ys({map:a.map,vertexColors:!0,size:.43,transparent:!0,opacity:.37,depthWrite:!1,depthTest:!1})),this.heatMap.frustumCulled=!1,this.heatMap.visible=!1,this.heatMap.renderOrder=10,e.add(this.heatMap),this.rpmScale=1,this.running=!0,this.time=0,this.cold=new we(Iy),this.warm=new we(Ny),this.hot=new we(Dy)}configure(e,t,n,i,r=!0,o=!1,a,c=!1){this.caseDef=e,this.obstacles=t,this.heatSources=n,this.fanMounts=i.filter(g=>g.enabled!==!1),this.intakes=this.fanMounts.filter(g=>g.role==="intake"),this.exhausts=this.fanMounts.filter(g=>g.role==="exhaust");const{w:l,h:u,d:h}=e.size;this.bounds=new Ft(new P(-l/2+Kn,-u/2+Kn,-h/2+Kn),new P(l/2-Kn,u/2-Kn,h/2-Kn));const d=r?null:this.field;if((!d||d.sealed!==o)&&(this.field=new sd(e,t,Kn,o,a==null?void 0:a.open),d&&(this.field.heat.set(d.heat),this.field.u.forEach((g,_)=>g.set(d.u[_]))),this.solids=t.filter(g=>!g.fins),this.sample=new Float64Array(4),this.elapsed=0,this.exits=0),(!c||this.returns.fans.length!==this.fanMounts.length)&&(this.returns=new Ry(yn,this.fanMounts)),this.lastMap=-1,this.field.configure(this.fanMounts,n,this.rpmScale,a,c),!d){for(let g=0;g<yn;g++)this.spawn(g,!1);this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0,this.streaks.geometry.attributes.position.needsUpdate=!0}}spawn(e,t){this.returns.reset(e);const n=this.field;let i;if(t&&n.exchange.incoming>0){let a=Math.random()*n.exchange.incoming;i=n.ports.find(c=>(a-=c.weight)<0)}const r=this.positions,o=e*3;for(let a=0;a<12;a++){const c=(i==null?void 0:i.id)??n.cells[Math.floor(Math.random()*n.cells.length)];for(let l=0;l<3;l++){const u=a===11?0:(i==null?void 0:i.a)===l?.48*i.sign:(Math.random()-.5)*.94;r[o+l]=n.positions[l][c]+u*n.dx[l]}if(!this.solids.some(l=>r[o]>l.min.x&&r[o]<l.max.x&&r[o+1]>l.min.y&&r[o+1]<l.max.y&&r[o+2]>l.min.z&&r[o+2]<l.max.z))break}this.heat[e]=0,this.age[e]=0,this.cold.toArray(this.colors,o);for(let a=0;a<3;a++)this.velocities[o+a]=0,this.ends[o*2+a]=this.ends[o*2+a+3]=r[o+a]}update(e){if(!this.running||!this.caseDef)return;this.elapsed+=e;const t=1/40;for(;this.elapsed+1e-9>=t;)this.advance(t),this.elapsed-=t}advance(e){this.time+=e;const t=this.field;t.step(e);const{min:n,max:i}=this.bounds,r=this.sample;for(let o=0;o<yn;o++){const a=o*3,c=this.positions[a],l=this.positions[a+1],u=this.positions[a+2];t.sample(c,l,u,r);let h=r[0],d=r[1],f=r[2],g=c+h*e,_=l+d*e,m=u+f*e;for(const y of this.solids){const E=y.min,M=y.max;l>E.y&&l<M.y&&u>E.z&&u<M.z&&(c<=E.x&&g>E.x&&(g=E.x-1e-5,h=0),c>=M.x&&g<M.x&&(g=M.x+1e-5,h=0)),g>E.x&&g<M.x&&u>E.z&&u<M.z&&(l<=E.y&&_>E.y&&(_=E.y-1e-5,d=0),l>=M.y&&_<M.y&&(_=M.y+1e-5,d=0)),g>E.x&&g<M.x&&_>E.y&&_<M.y&&(u<=E.z&&m>E.z&&(m=E.z-1e-5,f=0),u>=M.z&&m<M.z&&(m=M.z+1e-5,f=0))}if((g<n.x||_<n.y||m<n.z||g>i.x||_>i.y||m>i.z)&&!t.sealed&&t.exchange.incoming>0){this.exits++,this.spawn(o,!0);continue}g=Math.max(n.x+1e-5,Math.min(i.x-1e-5,g)),_=Math.max(n.y+1e-5,Math.min(i.y-1e-5,_)),m=Math.max(n.z+1e-5,Math.min(i.z-1e-5,m)),g=Math.fround(g),_=Math.fround(_),m=Math.fround(m);for(const{min:y,max:E}of this.solids)if(g>y.x&&g<E.x&&_>y.y&&_<E.y&&m>y.z&&m<E.z){g=c,_=l,m=u,h=d=f=0;break}this.age[o]+=e;const p=this.heat[o]+(r[3]-this.heat[o])*(1-Math.exp(-e*9));this.heat[o]=p,this.returns.sample(o,g,_,m,c,l,u,p,this.time);const v=1-Math.exp(-e/.14);this.ends[a*2]=g,this.ends[a*2+1]=_,this.ends[a*2+2]=m,this.ends[a*2+3]+=(c-this.ends[a*2+3])*v,this.ends[a*2+4]+=(l-this.ends[a*2+4])*v,this.ends[a*2+5]+=(u-this.ends[a*2+5])*v,this.positions[a]=g,this.positions[a+1]=_,this.positions[a+2]=m,this.velocities[a]=h,this.velocities[a+1]=d,this.velocities[a+2]=f;const x=p<.5?this.tint.copy(this.cold).lerp(this.warm,p*2):this.tint.copy(this.warm).lerp(this.hot,(p-.5)*2);x.toArray(this.shades,a*2),x.toArray(this.shades,a*2+3),this.colors[a]=x.r,this.colors[a+1]=x.g,this.colors[a+2]=x.b}this.streaks.geometry.attributes.position.needsUpdate=!0,this.streaks.geometry.attributes.color.needsUpdate=!0,this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}setSurfaces(e){var t;this.surfaceRoot=e,(t=this.surfaceMap)==null||t.dispose(),this.surfaceMap=e?new Ty(this.skins,e,this.field):null,this.lastMap=-1}mapHeat(e){var y,E;const t=this.heatMap.visible,n=document.getElementById("heat-mode").value,i=n==="surface",r=n==="pressure",o=n==="vortex";if(this.skins.visible=t&&(i||n==="heat"),this.lines.visible=t&&n==="flow",this.slice.visible=t&&r,!t||!this.field){this.lastMap=-1;return}const a=document.getElementById("surface-part").value,c=n+a+"/"+((y=this.surfaceRoot)==null?void 0:y.userData.layerRevision)+"/"+document.getElementById("slice-axis").value+"/"+document.getElementById("slice-pos").value;if(this.lastMode!==c&&this.surfaceMap&&(this.surfaceMap.hit=null),this.lastMode===c&&this.lastMap===this.time&&this.lastStats===e)return;this.lastMap=this.time,this.lastStats=e,this.lastMode=c;const l=this.heatMap.geometry,{position:u,color:h}=l.attributes,d=this.field,f=document.getElementById("heat-values"),g=document.getElementById("heat-info");if(document.getElementById("heat-key").dataset.mode=n,document.getElementById("slice-controls").hidden=!r,document.getElementById("surface-part").hidden=!i,document.getElementById("heat-scale").hidden=n==="flow",l.setDrawRange(0,0),r){Ay(this.slice,d);return}if(this.skins.visible){const M=(E=this.surfaceMap)==null?void 0:E.update(d,e,i?a:"");if(document.getElementById("heat-low").textContent=e.ambient+"°",document.getElementById("heat-high").textContent=e.ambient+42+"°+",g.textContent="Оценка в °C по локальному нагреву и обдуву. Красным показаны самые горячие участки.",i){f.textContent=M?this.surfaceMap.reading(e.ambient)||"Нажмите на деталь, чтобы узнать температуру":"Деталь скрыта или отсутствует";return}}let _=0,m=0;const{ambient:p}=e,v=(M,T)=>M.setHSL(.64*(1-Math.max(0,Math.min(1,(T-p)/42))),1,.54);let x=p;for(const M of d.cells){const T=p+42*d.heat[M];if(x=Math.max(x,T),o){const b=d.spin[M];if(_=Math.max(_,b),b<.12)continue;this.tint.setHSL(.64*(1-Math.min(1,b/5)),1,.54)}else if(n==="flow"){if(d.stillTime[M]<2)continue;this.tint.setHex(12028671)}else v(this.tint,T);u.setXYZ(m,d.positions[0][M],d.positions[1][M],d.positions[2][M]);const R=o?Math.min(1,d.spin[M]/2):n==="flow"?.82:Math.min(1,.12+d.heat[M]*3);h.setXYZW(m++,this.tint.r,this.tint.g,this.tint.b,R)}if(l.setDrawRange(0,m),u.needsUpdate=h.needsUpdate=!0,o)document.getElementById("heat-low").textContent="0",document.getElementById("heat-high").textContent="5+",f.textContent="Пик завихренности · "+_.toFixed(2)+" с⁻¹",g.textContent="Цвет показывает скорость вращения потока. Красные зоны — самые сильные вихри.";else if(n==="heat")f.textContent="Воздух · средняя "+e.case.toFixed(1)+" °C · пик "+x.toFixed(1)+" °C";else{const M=this.returns.recent(this.time),T=this.lines.geometry.attributes.position;let R=0;for(const{points:b}of M)for(let S=3;S<b.length;S+=3)T.setXYZ(R++,b[S-3],b[S-2],b[S-1]),T.setXYZ(R++,b[S],b[S+1],b[S+2]);this.lines.geometry.setDrawRange(0,R),T.needsUpdate=!0,f.textContent=d.runSeconds<2?"Наблюдаем движение воздуха…":"Застой ≥ 2 с · "+(100*m/d.cells.length).toFixed(1)+"% объёма",g.textContent="Возвраты к тому же вентилятору за 6 с · "+(M.length===36?"36+":M.length)}}dispose(){this.setSurfaces(null),this.slice.dispose(),this.slice.geometry.dispose(),this.slice.material.dispose(),this.scene.remove(this.slice),this.lines.geometry.dispose(),this.lines.material.dispose(),this.scene.remove(this.points,this.streaks,this.heatMap,this.lines,this.skins),this.heatMap.geometry.dispose(),this.heatMap.material.dispose(),this.streaks.geometry.dispose(),this.streaks.material.dispose(),this.points.material.map.dispose(),this.points.geometry.dispose(),this.points.material.dispose()}}const zr="data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="90">
     <rect width="120" height="90" fill="#1a1e27"/>
     <rect x="30" y="22" width="60" height="46" rx="5" fill="none" stroke="#3a4356" stroke-width="2"/>
     <circle cx="60" cy="45" r="12" fill="none" stroke="#3a4356" stroke-width="2"/>
     <path d="M60 33v24M48 45h24" stroke="#3a4356" stroke-width="2"/>
   </svg>`);function Oy(s){var t,n;const e={};for(const i of s){let r=i.template||"mesh";const o=(i.name+" "+i.form).toLowerCase();/dual[ -]?chamber|aquarium|panoramic|hyte y[467]|o11[ -]?dynamic|nzxt h[69] flow/.test(o)&&(r="aquarium");const a=ds[r]||ds.mesh,c=(t=i.specs)==null?void 0:t.dimensions_mm,[l,u,h]=String(((n=i.specs)==null?void 0:n.dimensions)||"").split(/\s*[x×]\s*/i).map(Number),d=((c==null?void 0:c.width)||u)/100,f=((c==null?void 0:c.height)||h)/100,g=((c==null?void 0:c.depth)||l)/100,_=d>=1.8&&d<=4.5&&f>=3.4&&f<=6.6&&g>=3.3&&g<=7,m=_?{w:d,h:f,d:g}:{...a.size};/HYTE Y60\b/i.test(i.name)&&Object.assign(m,{w:2.85,h:4.62,d:4.56}),/O11 Dynamic EVO RGB/i.test(i.name)&&Object.assign(m,{w:2.9,h:4.71,d:4.78}),/O11 Dynamic EVO XL/i.test(i.name)&&Object.assign(m,{w:3.04,h:5.319,d:5.22});const p=a.panels.front==="glass",v=Vr(m,p);e[i.id]={id:i.id,name:i.name,specs:i.specs,img:i.img,brand:i.brand,link:i.link,price:i.price,desc:`${i.form||r}${i.side?" · "+i.side:""}`+(i.maxGpuLen?` · карта до ${Math.round(i.maxGpuLen*100)} мм`:""),form:i.form,side:i.side,size:m,measured:_,panels:a.panels,shroud:r==="compact"?"compact":"normal",maxMB:a.maxMB,maxGPULen:i.maxGpuLen&&i.maxGpuLen>.6?Math.min(i.maxGpuLen,a.maxGPULen*1.6):a.maxGPULen,maxRadLen:a.maxRadLen,fanMounts:v,flow:a.flow}}return e}const Fy={id:"gpu-none",name:"Нет (встроенная графика)",img:"",tdp:0,price:0,fans:0,len:0,slots:0},ky={id:"st-none",name:"Без накопителей",img:"",heat:0,price:0,nvme:!1,ssd:0,hdd:0},zy={id:"cooler-box",name:"Боксовый кулер (штатный)",img:"",kind:"box",capacity:95,price:0};async function By(){try{const s=new URL(""+new URL("parts-db-oKSqAun8.json",import.meta.url).href,import.meta.url),e=await(await fetch(s)).json(),t=e.catalog,n=Oy(t.PCCase||[]),i={mb:t.Motherboard||[],cpu:t.CPU||[],cooler:[zy,...t.CPUCooler||[]],gpu:[Fy,...t.GPU||[]],ram:t.RAM||[],storage:[ky,...t.Storage||[]],psu:t.PSU||[],fansExtra:[{id:"fans-stock",name:"Только штатные вентиляторы",mult:1,price:0},{id:"fans-plus",name:"Вентиляторы на все посадки",mult:1.25,price:45},{id:"fans-pro",name:"Тихие premium-вентиляторы",mult:1.35,price:90}]};if(Object.keys(n).length||(n[no]=ds[no]),!Object.keys(n).length||!i.cpu.length||!i.gpu.length)throw new Error("catalog empty");return{CASES:n,COMPONENTS:i,meta:e.meta,isCompatible:Hs,requiredWatts:fs,legacy:!1}}catch{return{CASES:ds,COMPONENTS:ov,meta:null,isCompatible:Hs,requiredWatts:fs,legacy:!0}}}function Hy(s,e){const t=Object.values(s)[0],n=h=>(h.form||"").toLowerCase(),i=e.mb.find(h=>n(h).includes("atx")&&!n(h).includes("micro")&&!n(h).includes("mini"))||e.mb[0],r=e.cpu.find(h=>h.tdp&&h.tdp<=130&&(!h.socket||h.socket===i.socket))||e.cpu[0],o=e.cooler.find(h=>h.kind!=="box"&&h.kind!=="dualtower"&&h.capacity>=r.tdp*1.3&&(!h.sockets||!r.socket||h.sockets.includes(r.socket)))||e.cooler[0],a=e.gpu.find(h=>h.fans>=2&&h.tdp>=100&&h.tdp<=260)||e.gpu[0],c=e.ram.find(h=>h.sticks===2&&(!h.ddr||!i.ram_type||h.ddr===i.ram_type))||e.ram[0],l=e.storage.find(h=>h.nvme)||e.storage[0],u=e.psu.find(h=>h.watts>=fs({cpu:r,gpu:a}))||e.psu[e.psu.length-1];return{caseId:t.id,mb:i,cpu:r,cooler:o,gpu:a,ram:c,storage:l,psu:u,fansExtra:e.fansExtra[0],fanZones:{},rpm:1}}function Gy(s){if(s.runSeconds<2-1e-6)return null;const e=new Uint8Array(s.length),t=[];let n=0;for(const i of s.cells)if(!(e[i]||s.stillTime[i]<1.99999))for(n++,e[i]=1,t.push(i);t.length;){const r=t.pop();for(const o of s.stride)for(const a of[r-o,r+o])!e[a]&&s.stillTime[a]>=1.99999&&(e[a]=1,t.push(a))}return n}function rd(s,e,t){var u,h;const n=Gy(e);let i=0,r=0;for(const d of e.ports)r+=d.weight,(!((u=t.filters)!=null&&u[d.zone])||(h=t.open)!=null&&h[d.zone])&&(i+=d.weight);const o=r>1e-6?Math.round(100*i/r):0,a=e.sealed||r<1e-6?"Нет притока":(o>60?"Высокий":o>20?"Средний":"Низкий")+" · "+o+"% без фильтра",c=Math.max(s.cpu-80,(s.gpu??0)-83),l=c>=12?"Перегрев":c>=0?"Высокая температура":c>=-10||n>4?"Умеренное":"Хорошее";return{zones:n,dust:a,grade:l}}function ka(s){var e;return!!s.group||["curves","failed","links"].some(t=>{var n;return(n=s[t])==null?void 0:n.some(Boolean)})||((e=s.command)==null?void 0:e.some(Number.isFinite))}function zu(s,e,t){var o;if(ka(s))return[s];const n=e.capacity[s.size],i=((o=Ai(s,0))==null?void 0:o.max)||1500,r=[s,{...s,count:0,slots:[]}];for(let a=1;a<=n;a++)for(const c of[!1,!0])for(const l of t?[400,600,800,1e3,1250,i]:[1e3,i]){const u=h=>Array(a).fill(h);r.push({...s,count:a,slots:[],enabled:u(!0),reverse:u(c),rpm:u(l)})}return r}function oo(s){return Math.max(s.cpu,s.gpu??0)+.25*(s.cpu+(s.gpu??0))+.2*s.case}function za(s,e){return s.cpu<=e.cpu&&(s.gpu===null||s.gpu<=e.gpu)}function Ba(s){return s.noise??-1}function fa(s,e){if(!e)return oo(s);const t=Math.max(0,s.cpu-e.cpu)+Math.max(0,(s.gpu||0)-e.gpu);return(t>0?100+t*30:0)+Ba(s)+oo(s)*.001}const Bu=()=>new Promise(s=>setTimeout(s,0));async function Vy(s,e,t,n,i,r){const o=e.caseDef,a=ir(o,s.cooler,s.vent),c=Object.keys(a),u=io(s,o).count??1/0;let h=0;function d(b,S=!1){const N={...s,fanZones:b};S&&N.auto&&(N.rpm=Kh(o,N));const B=ys(b,o,N.rpm,s.cooler,s.vent),V=ro(o,N,N.rpm),I=B.map(F=>[F.zone,F.pos,F.role,F.rpm].join(":")).join("|");return{state:N,stats:V,mounts:B,signature:I,cost:fa(V,t)}}const f=d(s.fanZones,!0);let g=[f];for(const b of c){const S=new Map,N=zu(s.fanZones[b],a[b],t);for(const I of g){for(const F of N){const L={...I.state.fanZones,[b]:F},k=d(L);h++,!(S.has(k.signature)||!n(k.mounts))&&S.set(k.signature,k)}if(r.aborted)return}const B=[...S.values()].sort((I,F)=>I.cost-F.cost),V=new Map;for(const I of B)V.has(I.mounts.length)||V.set(I.mounts.length,I);g=[...new Set([...B.slice(0,8),...V.values()])],g.length||(g=[f]),await Bu()}const _={...s.fanZones};for(const b of c)ka(_[b])||(_[b]={..._[b],count:0});const m=[];for(const b of c)if(!ka(_[b]))for(const S of zu(_[b],a[b],t)){if(!S.count)continue;const N=d({..._,[b]:S});h++,N.mounts.some(B=>B.zone===b&&B.role==="intake")&&m.push(N)}const p=[...g,...m,d(_)].filter(b=>b.signature!==f.signature&&io(b.state,o).needed<=u&&n(b.mounts)).map(b=>d(b.state.fanZones,!0)).sort((b,S)=>b.cost-S.cost),v=[f],x=new Set,y=[];for(const b of c){const S=p.find(N=>N.mounts.some(B=>B.zone===b&&B.role==="intake"));S&&y.push(S)}for(const b of[...p.slice(0,2),...y,...p]){const S=b.mounts.map(N=>N.zone+N.role).join();if(!x.has(S)&&(x.add(S),v.push(b),v.length===8))break}for(const b of p)v.length<8&&!v.some(S=>S.signature===b.signature)&&v.push(b);const E=[];for(const b of v){if(r.aborted)return;i(h,E.length+1,v.length);const S=b.state,N=new sd(o,e.obstacles,Kn,!1,S.vent.open);N.ambient=S.ambient;const B=_o(o,S,S.rpm),V={cpu:0,gpu:0},I=e.cpuMounts.map(L=>{const k=V[L.zone]++;return L.zone==="cpu"&&B.length?B[k]:xo(L,S.internalFans[L.zone],k,S.rpm)});N.configure([...b.mounts,...I].filter(L=>L.enabled),e.heatSources,S.rpm,S.vent);for(let L=0;L<100;L++)if(N.step(1/40),L%10===9&&(await Bu(),r.aborted))return;const F=ro(o,S,S.rpm,$h(N,e.heatSources,S.ambient));E.push({...b,stats:F,...rd(F,N,S.vent)})}const M=E[0],T=E.slice(1).filter(b=>!t||za(b.stats,t)).sort((b,S)=>fa(b.stats,t)-fa(S.stats,t))[0],R=T&&(t?!za(M.stats,t)||Ba(T.stats)<Ba(M.stats):oo(T.stats)<oo(M.stats)-.02);return{before:M,after:R?T:null,trials:h,checked:E.length,limits:t}}const Ht=s=>document.getElementById(s),Gs=s=>Number.isFinite(s)?s.toFixed(1)+" °C":"—",Ha=s=>s===null?"Выключены":s+" дБА",Ga=s=>(s.delta>0?"+":"")+s.delta+" CFM",Hu={rear:"Сзади",bottom:"Снизу",side:"Сбоку",front:"Спереди",top:"Сверху"};function Gu(s,e){const t=s.mounts.filter(i=>i.zone===e);if(!t.length)return"нет";const n=t.map(i=>i.enabled?(i.role==="intake"?"вдув":"выдув")+" "+Math.round(i.rpm*s.state.rpm):"выкл.");return t.length+" × "+Math.round(t[0].size*100)+" мм · "+[...new Set(n)].join(", ")}function Wy({before:s,after:e,limits:t},n){const i=Ht("opt-result"),r=document.createElement("table"),o=(...d)=>{const f=r.insertRow();for(const g of d)f.insertCell().textContent=g};o("Прогноз","До","После");for(const[d,f]of[["cpu","CPU"],["gpu","GPU"],["case","Воздух"]])o(f,Gs(s.stats[d]),Gs(e.stats[d]));o("Шум",Ha(s.stats.noise),Ha(e.stats.noise)),o("Баланс",Ga(s.stats),Ga(e.stats)),o("Зоны застоя",s.zones,e.zones),o("Риск пыли",s.dust,e.dust),o("Вентиляторы корпуса",s.mounts.length,e.mounts.length);for(const d of Object.keys(Hu)){const f=Gu(s,d),g=Gu(e,d);f!==g&&o(Hu[d]+" · об/мин",f,g)}const a=io(e.state,n),c=document.createElement("p"),l=e.mounts.length-s.mounts.length,u=["cpu","gpu"].filter(d=>Number.isFinite(s.stats[d])).map(d=>{const f=e.stats[d]-s.stats[d];return d.toUpperCase()+" "+(Math.abs(f)<.05?"без изменений":(f<0?"холоднее на ":"горячее на ")+Gs(Math.abs(f)))}),h=t?"Пределы CPU "+t.cpu+" °C и GPU "+t.gpu+" °C. ":"";c.textContent=(t?"Выбран самый тихий из проверенных вариантов в заданных пределах.":"Выбран вариант с меньшей тепловой нагрузкой на компоненты. Приоритет у более горячего чипа.")+" "+h+u.join(", ")+". "+(e.stats.delta<-30?"Преобладает выдув, часть воздуха поступит через пассивные отверстия. ":"")+"Вдув "+e.stats.intakeCfm+" CFM, выдув "+e.stats.exhaustCfm+" CFM. "+(l>0?"Дополнительно потребуется вентиляторов: "+l+". ":"")+"Разъёмов нужно "+a.needed+(a.count===null?" · проверьте наличие на плате.":" из "+a.count+"."),i.replaceChildren(c,r)}function Xy(s,e,t){const n=Ht("analysis"),i=Ht("opt-mode"),r=Ht("opt-status"),o=Ht("opt-apply"),a=Ht("opt-undo"),c=Ht("opt-run"),l=[Ht("limit-cpu"),Ht("limit-gpu")];let u,h,d,f,g=!1;function _(){const x=s.state,y=s.stats,E=rd(y,e.field,x.vent);Ht("analysis-context").textContent=s.CASES[x.caseId].name+" · "+ps[x.load].name+" · комната "+x.ambient+" °C";const M=Ht("cooling-report");M.replaceChildren();for(const[T,R]of[["Охлаждение",E.grade],["CPU",Gs(y.cpu)],["GPU",Gs(y.gpu)],["Шум",Ha(y.noise)],["Баланс давления",Ga(y)+" · "+y.balance],["Зоны застоя",E.zones??"Наблюдение…"],["Риск пыли",E.dust]]){const b=document.createElement("div"),S=document.createElement("strong");S.textContent=R,b.append(T,S),M.append(b)}}function m(){u=null,o.hidden=!0,Ht("opt-result").replaceChildren(),r.textContent=""}function p(x){s.optimizing=c.disabled=i.disabled=a.disabled=x;for(const y of l)y.disabled=x||i.value!=="quiet"}s.invalidateAnalysis=()=>{g||(d==null||d.abort(),p(!1),m(),h=null,a.hidden=!0)},i.onchange=()=>{m();for(const x of l)x.disabled=x.parentElement.hidden=i.value!=="quiet"},i.onchange();for(const x of l)x.oninput=m;Ht("open-analysis").onclick=async()=>{await t(),_(),n.showModal(),f=setInterval(()=>{s.optimizing||_()},600)},Ht("close-analysis").onclick=()=>n.close(),n.onclose=()=>{clearInterval(f),d==null||d.abort(),p(!1),m()},Ht("optimizer").onsubmit=async x=>{if(x.preventDefault(),s.optimizing)return;if(m(),s.state.sealed){r.textContent="Для подбора откройте решётки корпуса.";return}const y=i.value==="quiet"?{cpu:+l[0].value,gpu:+l[1].value}:null;d=new AbortController;const E=d.signal;p(!0),r.textContent="Подбираем расположение вентиляторов…";try{const M=await t();if(E.aborted)return;const T=structuredClone(s.state),R=await Vy(T,M,y,hv(M),(b,S,N)=>{r.textContent="Вариантов рассмотрено "+b+" · расчёт потока "+S+" из "+N},E);if(E.aborted)return;if(u=R,r.textContent="Поиск завершён · вариантов "+R.trials+" · проверено в 3D "+R.checked+". ",!R.after){r.textContent+=y&&!za(R.before.stats,y)?"Нет подходящего варианта в заданных пределах. Проверьте охлаждение и нагрузку.":"Улучшения не найдено. Текущие настройки сохранены.";return}Wy(R,M.caseDef),o.hidden=!1}catch(M){E.aborted||(r.textContent="Ошибка подбора. "+M.message)}finally{E.aborted||p(!1)}};async function v(x){g=!0;try{s.state.fanZones=structuredClone(x),s.buildFanControls(),s.onChange("fanZones")}finally{g=!1}await t(),_()}o.onclick=async()=>{u!=null&&u.after&&(h=structuredClone(s.state.fanZones),o.hidden=!0,await v(u.after.state.fanZones),a.hidden=!1,r.textContent="Изменения применены. Вверху — текущие показания, в таблице — прогноз.")},a.onclick=async()=>{h&&(a.hidden=!0,m(),await v(h),h=null,r.textContent="Исходные настройки восстановлены.")}}const Ke=s=>document.getElementById("test-"+s),Vs=[["cpu","CPU","#ff79b6"],["gpu","GPU","#52e2d4"],["case","Воздух","#ffc467"],["ram","ОЗУ","#ae98ff"],["storage","Диск","#80bdff"]],Va=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"),Wa=s=>s.toFixed(1)+" °C";function qy(s,e){const t=document.createElement("article");t.innerHTML='<strong></strong><div class="test-power"></div><iframe></iframe><canvas height="156" aria-label="Температура во времени"></canvas><div class="test-values"></div>';const n=t.querySelector("strong");n.textContent=(e?"B":"A")+" · "+s.record.name;const i=t.querySelector("iframe");i.title=n.textContent;const r=[],o={},a={};for(const[l,u,h]of Vs){const d=document.createElement("div");d.style.color=h,d.innerHTML="<b>"+u+"</b> <output></output><small></small>",a[l]=d,t.lastElementChild.append(d)}const c=new Promise((l,u)=>{i.benchConfig={...s,ready:l,fail:u}});return i.src=location.pathname+"?bench=1",Ke("scenes").append(t),c.then(l=>{const{cpu:u,gpu:h}=l.power;t.querySelector(".test-power").textContent="CPU "+Math.round(u)+" Вт · GPU "+Math.round(h)+" Вт";function d(g){const _={...l.read(),t:g};r.push(_);for(const[m]of Vs){const p=a[m];p.hidden=!Number.isFinite(_[m]),!p.hidden&&((!o[m]||o[m][m]<_[m])&&(o[m]=_),p.querySelector("output").textContent=Wa(_[m]),p.querySelector("small").textContent="пик "+Wa(o[m][m])+" · "+o[m].t+" с")}}function f(g,_){const m=t.querySelector("canvas"),p=m.clientWidth,v=m.clientHeight;if(!p||!v)return;const x=Math.min(devicePixelRatio,2);m.width=p*x,m.height=v*x;const y=m.getContext("2d");y.scale(x,x);const E=Math.max(1,r.at(-1).t),M=R=>42+(p-68)*R/E,T=R=>v-24-(v-38)*(R-g)/(_-g);y.font="11px system-ui",y.fillStyle="#b2b4c0";for(let R=0;R<=4;R++){const b=g+(_-g)*R/4;y.fillText(b.toFixed(0)+"°",6,T(b)+4),y.fillRect(42,T(b),p-68,.3),R%2===0&&y.fillText(E<5?E*R/4+" с":Va(E*R/4),M(E*R/4)-14,v-5)}for(const[R,,b]of Vs.slice().reverse()){const S=o[R];if(!S)continue;y.strokeStyle=b,y.lineWidth=1.8,y.beginPath();const N=Math.max(1,Math.floor(r.length/p));for(let B=0;B<r.length;B+=N){const V=r[B];y.lineTo(M(V.t),T(V[R]))}y.lineTo(M(r.at(-1).t),T(r.at(-1)[R])),y.stroke(),y.fillStyle=b,y.beginPath(),y.arc(M(S.t),T(S[R]),4,0,Math.PI*2),y.fill()}}return{...l,sample:d,chart:f,peaks:o}})}function jy(s,e,t){const n=document.getElementById("bench");let i,r=[],o=0,a=!1,c=!1,l=0,u,h,d;const f=Ke("load"),g=Ke("duration"),_=Ke("info");let m=g.value;f.onchange=()=>{for(const M of["cpu","gpu"]){const T=Ke(M);T.disabled=T.parentElement.hidden=f.value!=="custom"}f.value==="soak"?(m=g.value,g.value=1800,g.readOnly=!0):g.readOnly&&(g.value=m,g.readOnly=!1)},f.onchange(),document.getElementById("open-tests").onclick=()=>{i=e();for(const M of["a","b"])Ke(M).replaceChildren(),M==="b"&&Ke(M).add(new Option("Без соперника","")),i.forEach((T,R)=>Ke(M).add(new Option(T.name,String(R))));i.length>1&&(Ke("b").value="1"),Ke("room").value=s.state.ambient,_.textContent=i.length>1?"Выберите сборки и запустите тест с холодного старта.":"Для сравнения сохраните сборку в библиотеке и измените конфигурацию. Одиночный тест доступен сразу.",n.showModal()};function p(){++o,clearTimeout(d),r=[],Ke("scenes").replaceChildren(),Ke("time").textContent=Ke("diff").textContent=""}function v(M){a=!1,Ke("options").disabled=Ke("run").disabled=!1,Ke("pause").disabled=Ke("stop").disabled=!0,Ke("pause").textContent="Пауза",_.textContent=M}Ke("exit").onclick=()=>n.close(),n.onclose=()=>{p(),v("")},Ke("pause").onclick=()=>{c=!c,Ke("pause").textContent=c?"Продолжить":"Пауза",_.textContent=c?"Тест приостановлен.":"Идёт тестирование."};function x(){if(!r.length)return;const M=Math.floor(h/10)*10;let T=M+40;for(const R of r)for(const[b]of Vs)R.peaks[b]&&(T=Math.max(T,Math.ceil(R.peaks[b][b]/10)*10));r.forEach(R=>R.chart(M,T))}new ResizeObserver(x).observe(Ke("scenes"));function E(){if(r.forEach(M=>M.sample(l/40)),x(),r.length===2){const[M,T]=r,R=[];for(const[b,S]of Vs){if(!M.peaks[b]||!T.peaks[b])continue;const N=M.peaks[b][b]-T.peaks[b][b];R.push(S+" "+(N>=.05?"+":"")+Wa(Math.abs(N)<.05?0:N))}Ke("diff").textContent="Разница пиков A − B  ·  "+R.join("  /  ")}}Ke("stop").onclick=()=>{r.length?l%10&&E():p(),v("Тест остановлен.")},Ke("form").onsubmit=async M=>{if(M.preventDefault(),a)return;p();const T=o;a=!0,c=!1,l=0,u=+g.value*40,h=+Ke("room").value;const R=f.selectedOptions[0].textContent+" · "+h+" °C";Ke("options").disabled=Ke("run").disabled=!0,Ke("stop").disabled=!1,_.textContent="Подготовка 3D-сцен…";const b=f.value==="custom"?{cpu:+Ke("cpu").value,gpu:+Ke("gpu").value}:null,S=b||f.value==="soak"?"stress":f.value,N=[Ke("a").value,Ke("b").value].filter(B=>B!=="").map(B=>({catalog:t,watts:b,record:{...i[B],load:S,ambient:h}}));try{let F=function(L){if(T!==o)return;const k=Math.max(0,Math.min(.1,(L-V)/1e3));if(V=L,a&&!c){I=Math.min(40,I+k*40*Number(Ke("speed").value));const H=performance.now(),G=l;for(;I>=1&&l<u&&(r.forEach(j=>j.step()),l++,I--,l%10===0&&E(),!(performance.now()-H>14)););r.forEach(j=>j.draw((l-G)/40)),Ke("time").textContent=Va(l/40)+" / "+Va(u/40),l===u&&v(R+" · Тест завершён. Точки на графике отмечают максимумы.")}else r.forEach(H=>H.draw(0));requestAnimationFrame(F)};d=setTimeout(()=>{p(),v("Не удалось загрузить сцену за минуту. Повторите запуск.")},6e4);const B=await Promise.all(N.map(qy));if(T!==o)return;clearTimeout(d),r=B,E(),Ke("pause").disabled=!1,_.textContent="Идёт тестирование. График обновляется каждые 0,25 с симуляции.";let V=performance.now(),I=0;requestAnimationFrame(F)}catch(B){if(T!==o)return;p(),v("Ошибка запуска. "+B.message)}}}const Yt=s=>document.getElementById(s),Vu="airflow-lab.builds.v1";function Xa(s,e){const{caseId:t,fanZones:n,internalFans:i,load:r,rpm:o,auto:a,sealed:c}=s.state,l={};for(const[,u]of s.rows)u!=="caseId"&&(l[u]=s.state[u].id);return structuredClone({name:e,caseId:t,ids:l,fanZones:n,internalFans:i,load:r,rpm:o,auto:a,sealed:c,ambient:s.state.ambient,vent:s.state.vent,stats:s.stats,price:Yt("total-price").textContent})}function od(s,e){const{caseId:t,ids:n,fanZones:i,internalFans:r,load:o,rpm:a,auto:c,sealed:l}=structuredClone(e),u={};if(!s.CASES[t])return!1;for(const[h,d]of Object.entries(n))if(u[h]=s.COMPONENTS[h].find(f=>f.id===d),!u[h])return!1;return Object.assign(s.state,u,{caseId:t,fanZones:i,internalFans:r,load:o,rpm:a,auto:c,sealed:l}),s.state.vent=structuredClone(e.vent),s.state.ambient=e.ambient??nr,Yt("room-temp").value=s.state.ambient,Yt("workload").value=o,Yt("automatic").checked=c,Yt("sealed").checked=!!l,s.enforceCompatibility(),s.buildFanControls(),s.refreshRows(),s.onChange("restore"),!0}function Wu(s,e){const t=Yt("comparison");if(t.replaceChildren(),!e){t.textContent="Сохраните сборку и измените настройки для сравнения.";return}const n=Xa(s,"Сейчас"),i=o=>Number.isFinite(o)?o.toFixed(1)+" °C":"—",r=[["",o=>o.name],["Нагрузка",o=>ps[o.load].name],["Корпус",o=>{var a;return((a=s.CASES[o.caseId])==null?void 0:a.name)||"—"}],["CPU",o=>i(o.stats.cpu)],["GPU",o=>i(o.stats.gpu)],["Память",o=>i(o.stats.ram)],["Накопитель",o=>i(o.stats.storage)],["Комната",o=>i(o.ambient??nr)],["Push-Pull",o=>{var a;return(a=o.vent)!=null&&a.pushPull?"Да":"Нет"}],["Дней с очистки",o=>{var a;return Math.floor(((a=o.vent)==null?void 0:a.days)||0)}],["Воздух",o=>i(o.stats.case)],["Обороты",o=>(o.auto?"Авто ":"")+Math.round(o.rpm*100)+"%"],["Вдув",o=>o.stats.intakeCfm+" CFM"],["Выдув",o=>o.stats.exhaustCfm+" CFM"],["Шум",o=>o.stats.noise===null?"—":o.stats.noise+" дБА"],["Мощность",o=>o.stats.totalHeat+" Вт"],["Сумма",o=>o.price]];for(const[o,a]of s.rows)a!=="caseId"&&r.push([o,c=>{var l;return((l=s.COMPONENTS[a].find(u=>u.id===c.ids[a]))==null?void 0:l.name)||"—"}]);for(const[o,a]of r){const c=document.createElement("div");for(const l of[o,a(n),a(e)]){const u=document.createElement("span");u.textContent=l,c.append(u)}t.append(c)}n.load!==e.load&&t.prepend("Нагрузки различаются.")}function Yy(s,e){const t=Yt("library-message");let n=[];try{n=JSON.parse(localStorage.getItem(Vu)||"[]")}catch{t.textContent="Локальное хранилище недоступно."}let i=n[0];const r=()=>{try{localStorage.setItem(Vu,JSON.stringify(n)),t.textContent="Сохранено в этом браузере."}catch{t.textContent="Изменения доступны только до закрытия страницы."}};function o(){const a=Yt("saved-list");a.replaceChildren();for(const c of n){const l=document.createElement("div");l.className="record";const u=(d,f)=>{const g=document.createElement("button");return g.textContent=d,g.onclick=f,l.append(g),g};u(c.name,()=>{i=c,o()}).classList.toggle("active",i===c),u("Загрузить",()=>{od(s,c)?e():t.textContent="Деталь отсутствует в текущем каталоге."});const h=u("×",()=>{if(h.textContent==="×"){h.textContent="Удалить?";return}n=n.filter(d=>d!==c),i===c&&(i=n[0]),r(),o()});h.setAttribute("aria-label","Удалить "+c.name),a.append(l)}Wu(s,i)}return Yt("save-form").onsubmit=a=>{a.preventDefault();const c=Yt("build-name");i=Xa(s,c.value.trim()||"Сборка "+(n.length+1)),n.unshift(i),c.value="",r(),o()},document.querySelector('[data-panel="library"]').addEventListener("click",o),s.refreshComparison=()=>{Yt("library").hidden||Wu(s,i)},Zy(s),()=>[Xa(s,"Текущая сборка"),...n]}function Zy(s){let e;const t=Yt("advice"),n=Yt("undo-fans"),i=r=>{s.state.fanZones=r,s.buildFanControls(),s.onChange("fanTune"),s.refreshTemps()};n.onclick=()=>{e&&i(e),n.hidden=!0,t.textContent="Прежние настройки восстановлены."},s.clearBalance=()=>{n.hidden=!0,e=null,t.textContent=""},Yt("balance-fans").onclick=()=>{const r=s.state;if(r.sealed){t.textContent="Для балансировки откройте решётки.";return}const o=structuredClone(r.fanZones),a=()=>ys(o,s.CASES[r.caseId],r.rpm,r.cooler,r.vent).filter(l=>l.enabled);if(a().length<2){t.textContent="Включите минимум два корпусных вентилятора.";return}if(a().some(l=>{var u;return Number.isFinite((u=o[l.zone].command)==null?void 0:u[l.index])})){t.textContent="Для ручной балансировки отключите кривые корпусных вентиляторов.";return}e=structuredClone(r.fanZones);for(const l of a())o[l.zone].reverse[l.index]=!1;if(new Set(a().map(l=>l.role)).size===1){const l=a().at(-1);o[l.zone].reverse[l.index]=!0}const c=()=>[...a(),..._o(s.CASES[r.caseId],r,r.rpm)].reduce((l,u)=>l+(u.role==="intake"?1:-1)*u.cfm,0);for(let l=0;l<800;l++){const u=c();if(Math.abs(u)<3)break;const d=a().filter(g=>g.role===(u>0?"intake":"exhaust")).sort((g,_)=>_.cfm-g.cfm).find(g=>(o[g.zone].rpm[g.index]??ri)>400);if(!d)break;const f=o[d.zone];f.rpm[d.index]=(f.rpm[d.index]??ri)-50}i(o),n.hidden=!1,t.textContent="Настроены направления и обороты. Разница потоков "+Math.abs(s.stats.delta)+" CFM. Проверьте температуры."}}function tt(s,e,t){const n=document.createElement(s);return n.className=e,t&&(n.textContent=t),n}function Sn(s){s.onChange("fanTune"),s.refreshTemps()}function Ky(s,e){var x,y,E,M,T,R,b;const t=s.state;(!t.vent||t.vent.caseId!==e.id)&&(t.vent=iv(e));const n=t.vent;t.cooler.kind!=="aio"&&delete n.loop,n.loop&&!t.gpu.fans&&(n.loop.gpu=!1),(x=s.refreshAdvanced)==null||x.call(s);const i=document.getElementById("vent-controls");i.replaceChildren(),n.open??(n.open={}),n.slim=((y=t.internalFans.cpu)==null?void 0:y.id)===t.cooler.id&&((E=t.internalFans.cpu)==null?void 0:E.model)==="slim";const r=(M=qt(e,t.cooler))==null?void 0:M.fits,o=(T=qt(e,t.cooler,!1,"side",n))==null?void 0:T.fits,a=(R=qt(e,t.cooler,!1,!0,n))==null?void 0:R.fits;n.sideRad=!!(o&&(n.sideRad||!r&&!a)),n.frontRad=!!(!n.sideRad&&a&&(n.frontRad||!r));const c=document.getElementById("rad-options");c.replaceChildren(),t.gpu.fans||(n.vertical=!1);const l=qt(e,t.cooler,!0,n.frontRad,n);if(l!=null&&l.dual||(n.pushPull=!1),l){const S=tt("label","push-pull"),N=tt("input","");N.id="push-pull",N.type="checkbox",N.disabled=!l.dual,N.checked=n.pushPull,S.append(N," Push-Pull · два ряда на СЖО"),c.append(S,tt("small","",l.dual?l.pitch===1.2?"Внешний ряд · Noctua NF-A12x15 PWM, 15 мм.":"Внешний ряд · 25 мм.":"Недостаточно места по расчётной компоновке.")),N.onchange=()=>{if(n.pushPull=N.checked,n.pushPull){const B=t.internalFans.cpu;if((B==null?void 0:B.id)===t.cooler.id)for(let V=0;V<l.count;V++)B.reverse[V+l.count]=!!B.reverse[V]}s.buildFanControls(),s.onChange("fanZones")}}const u=tt("details","dust-box");u.id="dust-box";const h=tt("summary","");u.append(h,tt("small","",n.known?"Расположение по спецификации корпуса. Сопротивление расчётное.":"Расположение по шаблону корпуса. Отметьте установленные фильтры."));const d=[],f={front:"Спереди",side:"Сбоку",bottom:"Снизу",rear:"Сзади",top:"Сверху",cpu:"Радиатор CPU",gpu:"Радиатор GPU"},g=new Set([...Object.keys(e.fanMounts||{}),...Object.keys(n.filters),"top","cpu"]);t.gpu.fans&&g.add("gpu");for(const S of g){const N=tt("label","dust-row"),B=S==="cpu"||S==="gpu",V=tt("span","");if(!B){const L=tt("input","");L.type="checkbox",L.checked=!!n.filters[S]&&!n.open[S],L.disabled=!!n.open[S],L.dataset.filter=S,L.onchange=()=>{n.filters[S]=L.checked,s.updateDust(),Sn(s)},V.append(L)}V.append(f[S]);const I=tt("input","");I.type="range",I.min=0,I.max=100,I.dataset.dust=S,I.setAttribute("aria-label","Загрязнение · "+f[S]);const F=tt("output","");I.oninput=()=>{n.dust[S]=I.valueAsNumber,s.updateDust(),Sn(s)},d.push(()=>{I.disabled=!B&&(!n.filters[S]||n.open[S]),I.value=Math.round(n.dust[S]||0),F.textContent=I.disabled?"—":I.value+"%"}),N.append(V,I,F),u.append(N)}const _=tt("select","");_.id="dust-rate";for(const[S,N]of[["Вручную",0],["1 день за 10 с",.1],["1 день за 1 с",1],["7 дней за 1 с",7]])_.add(new Option(S,N));_.value=n.rate,_.onchange=()=>{n.rate=Number(_.value)};const m=tt("button","","Очистить");m.id="clean-dust",m.onclick=()=>{n.days=0,n.dust={cpu:0,gpu:0},s.updateDust(),Sn(s)};const p=tt("div","dust-actions");p.append(_,m),u.append(tt("small","","Накопление пыли · условные дни работы при текущем притоке"),p),s.updateDust=()=>{h.textContent="Фильтры и пыль · "+Math.floor(n.days)+" дн.",d.forEach(S=>S())},s.updateDust(),i.append(u),n.hubs??(n.hubs={});const v=tt("details","assembly");v.id="hub-config",v.append(tt("summary","","Разветвители и хабы"),tt("small","","Выберите группу в настройках отдельного вентилятора. Общая кривая задаёт одинаковый процент оборотов и занимает один разъём платы."));for(const S of["Разветвитель A","Разветвитель B","Хаб C"]){const N=(b=n.hubs)[S]??(b[S]={hub:S,group:{sensor:"cpu",low:35,high:75,min:30,max:100,zero:!1}});v.append(qa(s,N,null))}i.append(v)}function $y(s,e,t,n,i){const r=tt("select","");r.setAttribute("aria-label","Модель вентилятора · "+n),r.add(new Option("Универсальный "+t.size+" мм","default"));for(const[a,c]of Object.entries(Pa[t.size]))r.add(new Option(c.name,a));Ai(t,0)||(t.model=!1),r.value=t.model===!0?"real":t.model||"default",r.onchange=()=>{if(t.model=r.value==="default"?!1:r.value,n==="cpu"){s.buildFanControls(),s.onChange("fanZones");return}i(),Sn(s)},e.replaceChildren(r);const o=Ai(t,0);if(o){const a=tt("a","",o.max+" об/мин · "+o.cfm+" CFM · "+o.pressure+" мм вод. ст. · "+o.db+" дБА ↗");a.href=o.url,a.target="_blank",a.rel="noopener",e.append(a)}}function qa(s,e,t){const n=t===null,i=tt("details","curve-editor"),r=tt("summary",""),o=tt("select","curve-source");o.setAttribute("aria-label",n?"Управление группой":"Датчик вентилятора "+(t+1)),e.curves??(e.curves=[]),e.failed??(e.failed=[]),n||o.add(new Option("По группе","inherit"));for(const[m,p]of[["Вручную","manual"],["Процессор","cpu"],["Видеокарта","gpu"],["Воздух","case"]]){const v=new Option(m,p);v.disabled=p==="gpu"&&!s.state.gpu.fans,o.add(v)}e.hub&&o.options[0].remove(),e.links??(e.links=[]);const c=n?e.group:e.curves[t];o.value=(c==null?void 0:c.sensor)||(!n&&c==null?"inherit":"manual"),(c==null?void 0:c.sensor)==="gpu"&&!s.state.gpu.fans&&(o.value=e.hub?"cpu":"manual");const l=tt("div","curve-points"),u={low:35,high:75,min:30,max:100,zero:!1,...c};function h(){var p;l.hidden=["manual","inherit"].includes(o.value);const m=l.hidden?o.value==="inherit"?null:!1:{...u,sensor:o.value};n?e.group=m:e.curves[t]=m,r.textContent=(e.hub||(n?"Группа":"№"+(t+1)))+" · "+(!n&&e.links[t]||((p=o.selectedOptions[0])==null?void 0:p.textContent)||"Вручную")+(m!=null&&m.zero?" · Zero RPM":"")+(!n&&e.failed[t]?" · Отказ":""),!n&&e.links[t]&&(l.hidden=!0),i.classList.toggle("failed",!n&&!!e.failed[t])}for(const[m,p,v,x]of[["low","От °C",5,94],["min","Мин. %",0,100],["high","До °C",6,110],["max","Макс. %",1,100]]){const y=tt("label","",p),E=tt("input","");E.type="number",E.min=v,E.max=x,E.value=u[m],E.dataset.point=m,E.onchange=()=>{let M=Math.round(E.valueAsNumber);Number.isFinite(M)||(M=u[m]);const T=m==="high"?u.low+1:m==="max"?Math.max(1,u.min):v,R=m==="low"?Math.min(x,u.high-1):m==="min"?u.max:x;u[m]=Math.max(T,Math.min(R,M)),E.value=u[m],h(),Sn(s)},y.append(E),l.append(y)}const d=tt("label","","Середина, %"),f=tt("input","");f.type="number",f.min=0,f.max=100,f.placeholder="Авто",f.value=u.mid??"",f.onchange=()=>{f.value===""?delete u.mid:(u.mid=Math.max(u.min,Math.min(u.max,f.valueAsNumber)),f.value=u.mid),h(),Sn(s)},f.title="Доля оборотов при температуре посередине между порогами",d.append(f),l.append(d);const g=tt("label",""),_=tt("input","zero-rpm");if(_.type="checkbox",_.checked=u.zero,_.onchange=()=>{u.zero=_.checked,h(),Sn(s)},g.append(_," Zero RPM ниже порога"),l.append(g),i.append(r,o,l),!n){if(e!==s.state.internalFans.gpu){const v=tt("select","hub-link");v.setAttribute("aria-label","Разъём вентилятора "+(t+1)),v.add(new Option("Отдельный разъём",""));for(const x of Object.keys(s.state.vent.hubs))v.add(new Option(x,x));v.value=e.links[t]||"",o.disabled=!!v.value,v.onchange=()=>{var x;e.links[t]=v.value,o.disabled=!!v.value,h(),Sn(s),(x=s.validateFit)==null||x.call(s)},i.insertBefore(v,o)}const m=tt("label",""),p=tt("input","fan-failure");p.type="checkbox",p.checked=!!e.failed[t],p.onchange=()=>{e.failed[t]=p.checked,h(),Sn(s)},m.append(p," Отказ вентилятора"),i.append(m)}return h(),o.onchange=()=>{h(),Sn(s)},i}function pa(s,e){var t;switch(s){case"caseId":return[e.brand,e.form].filter(Boolean).join(" · ");case"mb":return[e.form,e.socket,e.chip].filter(Boolean).join(" · ");case"cpu":return[e.cores?e.cores+" ядер":"",e.tdp+" Вт",e.socket].filter(Boolean).join(" · ");case"cooler":return e.kind==="aio"?["СЖО",e.fan_size].filter(Boolean).join(" ")+` · оценка ${e.capacity} Вт`:[e.kind==="dualtower"?"Башня, 2 секции":"Башенный",e.height?e.height+" мм":""].filter(Boolean).join(" · ")+` · оценка ${e.capacity} Вт`;case"gpu":return[e.chip,e.tdp?e.tdp+" Вт":"",e.vram?e.vram+" ГБ "+e.memory_type:""].filter(Boolean).join(" · ");case"ram":return[(t=e.specs)!=null&&t.capacity?e.specs.capacity+" ГБ":"",e.sticks+" планки",e.ddr,e.speed].filter(Boolean).join(" · ");case"storage":return[e.type,e.gb?e.gb>=1e3?(e.gb/1e3).toFixed(1).replace(/\.0$/,"")+" ТБ":e.gb+" ГБ":""].filter(Boolean).join(" · ");case"psu":return[e.watts+" Вт",e.cert].filter(Boolean).join(" · ");default:return""}}class Jy{constructor(e,t){this.CASES=e.CASES,this.COMPONENTS=e.COMPONENTS,this.onChange=t,this.legacy=e.legacy,this.state=Hy(this.CASES,this.COMPONENTS),this.state.internalFans={},this.state.load="game",this.state.ambient=nr,this.state.sealed=!1,this.state.auto=!1,this.rows=[["Корпус","caseId",()=>Object.values(this.CASES)],["Мат. плата","mb",()=>this.COMPONENTS.mb],["Процессор","cpu",()=>this.COMPONENTS.cpu],["Кулер CPU","cooler",()=>this.COMPONENTS.cooler],["Видеокарта","gpu",()=>this.COMPONENTS.gpu],["Память","ram",()=>this.COMPONENTS.ram],["Накопители","storage",()=>this.COMPONENTS.storage],["Блок питания","psu",()=>this.COMPONENTS.psu]],this.picker={key:null,query:""},this.enforceCompatibility(),this.buildModal(),this.buildLeft(),this.buildRight()}fmt(e){return e?this.legacy?e.toLocaleString("ru-RU")+" ₽":"$"+e.toLocaleString("en-US",{maximumFractionDigits:0}):"—"}getSelected(e){return e==="caseId"?this.CASES[this.state.caseId]||Object.values(this.CASES)[0]:this.state[e]}setSelected(e,t){this.state[e]=e==="caseId"?t.id:t}needsCompat(e){return!["fansExtra","storage","fanZones","caseId"].includes(e)}resetOnCaseChange(){this.enforceCompatibility(),this.buildLeft()}buildLeft(){const e=document.getElementById("parts-table");e.innerHTML="";for(const[t,n,i]of this.rows){const r=document.createElement("tr"),o=document.createElement("td");o.className="part-label",o.textContent=t;const a=document.createElement("td");if(n==="fansExtra"){const l=document.createElement("select");l.dataset.key=n;for(const u of i()){const h=document.createElement("option");h.value=u.id,h.textContent=u.name,u.id===this.state.fansExtra.id&&(h.selected=!0),l.appendChild(h)}l.addEventListener("change",()=>this.handleChange(n,l.value)),a.appendChild(l)}else{const l=document.createElement("button");l.type="button",l.className="part-pick",l.dataset.key=n,l.innerHTML='<img alt="" loading="lazy"><span class="part-text"><span class="part-name"></span><span class="part-spec"></span></span>',l.addEventListener("click",()=>this.openPicker(n)),a.appendChild(l)}const c=document.createElement("td");c.className="part-price",c.dataset.key=n,r.append(o,a,c),e.appendChild(r)}this.refreshRows()}refreshRows(){for(const[,e]of this.rows){if(e==="fansExtra")continue;const t=document.querySelector(`.part-pick[data-key="${e}"]`);if(!t)continue;const n=this.getSelected(e),i=t.querySelector("img"),r=t.querySelector(".part-name"),o=t.querySelector(".part-spec");i.onerror=()=>{i.onerror=null,i.src=zr},i.src=n.img||zr,i.alt=n.name,r.textContent=n.name,r.title=n.name,o.textContent=pa(e,n)}this.refreshPrices()}buildModal(){const e=document.createElement("div");e.id="picker-overlay",e.hidden=!0,e.innerHTML=`
      <div id="picker" role="dialog" aria-modal="true">
        <header>
          <h3 id="picker-title"></h3>
          <input id="picker-search" type="search" placeholder="Поиск по названию…">
          <button id="picker-close" type="button" aria-label="Закрыть">✕</button>
        </header>
        <div id="picker-grid"></div><footer class="picker-pages"></footer>
      </div>`,document.body.appendChild(e),e.addEventListener("click",t=>{t.target===e&&this.closePicker()}),e.querySelector("#picker-close").addEventListener("click",()=>this.closePicker()),e.querySelector("#picker-search").addEventListener("input",t=>{this.picker.query=t.target.value.trim().toLowerCase(),this.renderPickerGrid()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&!e.hidden&&this.closePicker()}),this.pickerEl=e}openPicker(e){this.picker={key:e,query:""};const[t]=this.rows.find(i=>i[1]===e);this.pickerEl.querySelector("#picker-title").textContent="Выбор: "+t;const n=this.pickerEl.querySelector("#picker-search");n.value="",this.pickerEl.hidden=!1,this.renderPickerGrid(),n.focus()}closePicker(){this.pickerEl.hidden=!0,this.picker.key=null}renderPickerGrid(e=0){const[,t,n]=this.rows.find(u=>u[1]===this.picker.key),i=this.picker.query.toLowerCase(),r=this.pickerEl.querySelector("#picker-grid");r.innerHTML="",r.scrollTop=0;const o=n().filter(u=>{var h,d;return!i||[u.name,u.brand,u.chip,pa(t,u),(d=(h=u.specs)==null?void 0:h.metadata)==null?void 0:d.part_numbers].join(" ").toLowerCase().includes(i)}),a=60,c=e*a,l=this.pickerEl.querySelector(".picker-pages");l.replaceChildren();for(const[u,h]of[["Назад",e-1],["Далее",e+1]]){const d=document.createElement("button");d.type="button",d.textContent=u,d.disabled=h<0||h*a>=o.length,d.onclick=()=>this.renderPickerGrid(h),l.append(d),h<e&&l.append(o.length?`${c+1}–${Math.min(c+a,o.length)} из ${o.length}`:"0")}for(const u of o.slice(c,c+a)){const h=!this.needsCompat(t)||Hs(t,u,this.state,this.CASES),d=document.createElement("button");d.type="button",d.className="part-card"+(h?"":" blocked")+(u.id===this.getSelected(t).id?" current":""),h||(d.disabled=!0);const f=document.createElement("img");f.loading="lazy",f.src=u.img||zr,f.alt=u.name,f.onerror=()=>{f.onerror=null,f.src=zr};const g=document.createElement("span");g.className="card-name",g.textContent=(h?"":"⛔ ")+u.name,g.title=u.name;const _=document.createElement("span");_.className="card-spec",_.textContent=pa(t,u);const m=document.createElement("span");m.className="card-price",m.textContent=this.fmt(u.price),d.append(f,g,_,m),d.addEventListener("click",()=>{this.setSelected(t,u),this.afterChange(t),this.closePicker()});const p=document.createElement("div");if(p.className="catalog-entry",p.append(d),u.specs){const v=document.createElement("details"),x=document.createElement("summary");x.textContent="Характеристики",v.append(x),v.ontoggle=()=>{if(!v.open||v.childElementCount>1)return;const y=(E,M)=>{for(const[T,R]of Object.entries(E)){if(R===null||R==="")continue;const b=document.createElement("div"),S=document.createElement("strong");S.textContent=T.replaceAll("_"," ")+": ",b.append(S),typeof R=="object"?y(R,b):b.append(typeof R=="boolean"?R?"Да":"Нет":String(R)),M.append(b)}};y(u.specs,v)},p.append(v)}r.append(p)}o.length||(r.innerHTML='<p class="picker-empty">Ничего не найдено.</p>')}handleChange(e){this.onChange(e),this.refreshTemps(),this.refreshRows()}afterChange(e){this.enforceCompatibility(),e==="caseId"&&(this.state.fanZones={}),(e==="caseId"||e==="gpu"||this.activeCooler!==this.state.cooler.id)&&this.buildFanControls(),this.onChange(e),this.refreshTemps(),this.refreshRows()}enforceCompatibility(){for(const[,e,t]of this.rows){if(!this.needsCompat(e))continue;const n=this.state[e];if(!Hs(e,n,this.state,this.CASES)){const i=t().find(r=>Hs(e,r,this.state,this.CASES));i&&(this.state[e]=i)}}}refreshPrices(){var i;const e=this.state,t={caseId:e.caseId&&((i=this.CASES[e.caseId])==null?void 0:i.price)||0,mb:e.mb.price,cpu:e.cpu.price,cooler:e.cooler.price,gpu:e.gpu.price,ram:e.ram.price,storage:e.storage.price,psu:e.psu.price};let n=0;for(const[r,o]of Object.entries(t)){const a=document.querySelector(`.part-price[data-key="${r}"]`);a&&(a.textContent=this.fmt(o)),n+=o||0}document.getElementById("total-price").textContent=this.fmt(n)}buildRight(){const e=document.getElementById("room-temp");e.value=this.state.ambient,e.oninput=()=>{this.state.ambient=e.valueAsNumber,this.onChange("ambient"),this.state.auto&&this.onChange("fanTune"),this.refreshTemps()},document.getElementById("sealed").onchange=n=>{if(this.state.sealed=n.target.checked,this.state.sealed&&Object.values(this.state.vent.open||{}).some(Boolean)){this.state.vent.open={},this.buildFanControls(),this.onChange("fanZones");return}document.getElementById("balance-fans").disabled=this.state.sealed,this.onChange("fanTune"),this.refreshTemps()},document.getElementById("no-extras").onclick=()=>{var n;(n=this.state.fanZones).top??(n.top={count:0,size:120,enabled:[]});for(const i of Object.values(this.state.fanZones))i.count=0,i.enabled=[];this.buildFanControls(),this.onChange("fanZones"),this.refreshTemps()};const t=document.getElementById("workload");for(const[n,i]of Object.entries(ps))t.add(new Option(i.name,n));t.value=this.state.load,t.onchange=()=>{this.state.load=t.value,this.onChange("fanTune"),this.refreshTemps()},document.getElementById("automatic").onchange=n=>{this.state.auto=n.target.checked,this.onChange("fanTune"),this.refreshTemps()},document.getElementById("rpm").addEventListener("input",n=>{this.state.rpm=parseFloat(n.target.value),document.getElementById("rpm-val").textContent=Math.round(this.state.rpm*100)+"%",document.querySelectorAll(".fan-line").forEach(i=>i.updateSpeed()),this.onChange("rpm"),this.refreshTemps()}),this.buildFanControls()}buildFanControls(){var l,u,h;const e=document.getElementById("fan-config-host");e.innerHTML="";const t=document.createElement("div");t.id="fan-config",t.className="fan-config";const n=this.CASES[this.state.caseId];this.activeCooler=this.state.cooler.id,document.getElementById("balance-fans").disabled=this.state.sealed,Ky(this,n);const i=ir(n,this.state.cooler,this.state.vent),r=qt(n,this.state.cooler,(l=this.state.vent)==null?void 0:l.pushPull,(u=this.state.vent)==null?void 0:u.frontRad,this.state.vent);if(r){const d=document.createElement("p");d.className="fan-help",d.textContent=(r.side?"Сбоку":r.front?"Спереди":"Сверху")+" установлена СЖО "+r.mm+" мм. Вентиляторы радиатора настраиваются в разделе CPU.",e.append(d)}const o=document.createElement("small");o.textContent=n.measured?"Крепления рассчитаны по габаритам корпуса":"Крепления рассчитаны по шаблону корпуса",e.appendChild(o);const a={front:"Передняя",top:"Верхняя",rear:"Задняя",bottom:"Нижняя",side:"Боковая"},c=Object.keys(i).length?Object.keys(i):["front","top","rear"];t.innerHTML=c.map(d=>{const f=i[d],g=(f==null?void 0:f.max)||3,m=((f==null?void 0:f.sizes)||[120,140]).map(v=>`<option value="${v}">${v} мм</option>`).join(""),p=Array.from({length:g+1},(v,x)=>`<option value="${x}">${x}</option>`).join("");return`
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
      `}).join(""),e.appendChild(t);for(const d of c){if(!this.state.fanZones[d]){const m=i[d],p=Math.min(d==="front"?3:2,m.max);this.state.fanZones[d]={count:p,size:((h=m==null?void 0:m.sizes)==null?void 0:h[0])||120,enabled:new Array(p).fill(!0)}}const f=this.state.fanZones[d];if(f.defaultRole=i[d].role,i[d].capacity[f.size]||(f.size=i[d].sizes[0]),f.count=Math.min(f.count,i[d].capacity[f.size]),f.enabled=f.enabled||new Array(f.count).fill(!0),f.enabled.length!==f.count){const m=f.enabled;f.enabled=new Array(f.count).fill(!0).map((p,v)=>m[v]??!0)}const g=t.querySelector(`select[data-zone="${d}"][data-field="count"]`),_=t.querySelector(`select[data-zone="${d}"][data-field="size"]`);if(g){for(const m of g.options)m.disabled=Number(m.value)>i[d].capacity[f.size];g.value=f.count}_&&(_.value=f.size),this.renderFanToggles(t,d)}t.querySelectorAll("select[data-field]").forEach(d=>{d.addEventListener("change",()=>{for(const f of c){const g=t.querySelector(`select[data-zone="${f}"][data-field="count"]`),_=t.querySelector(`select[data-zone="${f}"][data-field="size"]`),m=this.state.fanZones[f];if(g){const p=i[f].capacity[_.value];for(const y of g.options)y.disabled=Number(y.value)>p;const v=Math.min(Number(g.value),p);g.value=v;const x=m.enabled||[];(m.count!==v||m.size!==Number(_.value))&&delete m.slots,m.count=v,m.enabled=new Array(v).fill(!0).map((y,E)=>x[E]??!0)}_&&(m.size=parseInt(_.value,10)),this.renderFanToggles(t,f)}this.onChange("fanZones"),this.refreshTemps()})})}renderInternalFans(e){var n;const t=document.getElementById("internal-fans");t.replaceChildren();for(const i of["cpu","gpu"]){const r=e.filter(u=>u.zone===i).length,o=this.state[i==="gpu"?"gpu":"cooler"].id;((n=this.state.internalFans[i])==null?void 0:n.id)!==o&&(this.state.internalFans[i]={id:o,enabled:[]});const a=this.state.internalFans[i];a.count=r;const c=i==="cpu"?qt(this.CASES[this.state.caseId],this.state.cooler,this.state.vent.pushPull,this.state.vent.frontRad,this.state.vent):null;if(a.size=c?Math.round(c.pitch*100):null,a.slimFrom=c!=null&&c.dual&&a.size===120?c.count:null,a.pair=c!=null&&c.dual?c.count:0,!r)continue;const l=document.createElement("div");if(l.className="fan-zone",l.dataset.zone=i,l.innerHTML=`<strong class="zone-label">${i.toUpperCase()}</strong>
        <div class="fan-toggles" data-zone="${i}"></div>`,c){const u=document.createElement("div");u.className="profile",u.dataset.profile=i,l.insertBefore(u,l.lastElementChild)}t.append(l),this.renderFanToggles(l,i)}}renderFanToggles(e,t){var o;const n=this.state.fanZones[t]||this.state.internalFans[t],i=e.querySelector(`.fan-toggles[data-zone="${t}"]`),r=e.querySelector('[data-profile="'+t+'"]');r&&$y(this,r,n,t,()=>this.renderFanToggles(e,t)),n.reverse??(n.reverse=[]),n.rpm??(n.rpm=[]),i.replaceChildren(),n.count&&i.append(qa(this,n,null));for(let a=0;a<n.count;a++){if(n.pair&&(a===0||a===n.pair)){const p=document.createElement("small");p.textContent=a===0?"Внутренний ряд":"Внешний ряд"+(n.slimFrom?" · NF-A12x15 PWM":""),i.append(p)}const c=document.createElement("div");c.className="fan-line",c.dataset.fan=t+"-"+a,c.onpointerenter=()=>{var p;return(p=this.highlight)==null?void 0:p.call(this,t,a)},c.onpointerleave=()=>{var p;return(p=this.highlight)==null?void 0:p.call(this)};const l=((o=e.querySelector(`[data-zone="${t}"] .zone-label`))==null?void 0:o.textContent)||t,u=n.defaultRole?["Вдув","Выдув"]:t==="cpu"&&this.state.cooler.kind==="aio"?this.state.vent.sideRad?["Вдув сбоку","Выдув вбок"]:this.state.vent.frontRad?["Вдув спереди","Выдув вперёд"]:["Выдув вверх","Вдув вниз"]:["К радиатору","От радиатора"];n.defaultRole==="exhaust"&&u.reverse(),c.innerHTML=`<button class="fan-toggle" type="button" title="Включить или выключить">${a+1}</button>
        <select class="fan-direction"><option value="0">${u[0]}</option><option value="1">${u[1]}</option></select>
        <input type="range" min="0" max="2500" step="50"><output></output>`;const h=c.querySelector("button"),d=c.querySelector("select"),f=c.querySelector("input"),g=c.querySelector("output");for(const[p,v]of[[h,"Питание"],[d,"Направление"],[f,"Обороты"]])p.setAttribute("aria-label",`${l} №${a+1} · ${v}`);d.value=n.reverse[a]?"1":"0";const _=Ai(n,a);_&&(f.max=_.max,n.rpm[a]=Math.min(n.rpm[a]??ri,Number(f.max))),f.value=n.rpm[a]??ri,c.updateSpeed=()=>{var v;const p=n.enabled[a]!==!1;h.classList.toggle("active",p),h.setAttribute("aria-pressed",String(p)),f.disabled=!p||!!n.failed[a]||Number.isFinite((v=n.command)==null?void 0:v[a]),c.classList.toggle("failed",!!n.failed[a]),g.textContent=n.failed[a]?"Отказ":p?Math.round(xc(n,a,this.state.rpm)):"Выкл",f.title=`Базовая скорость ${f.value} об/мин`,c.dataset.flow=n.defaultRole?d.selectedOptions[0].textContent==="Вдув"?"in":"out":"internal"};const m=()=>{c.updateSpeed(),this.onChange("fanTune"),this.refreshTemps()};h.onclick=()=>{n.enabled[a]=n.enabled[a]===!1,m()},d.onchange=()=>{if(n.reverse[a]=d.value==="1",n.pair){const p=(a+n.pair)%n.count;n.reverse[p]=n.reverse[a],i.querySelectorAll(".fan-direction")[p].value=d.value}m()},f.oninput=()=>{n.rpm[a]=Number(f.value),m()},c.updateSpeed(),i.append(c,qa(this,n,a))}}updateCurve(){this.state.auto&&(this.state.rpm=Kh(this.CASES[this.state.caseId],this.state))}temperatureTarget(e,t){var r;const n=this.state,i=ro(this.CASES[n.caseId],n,n.rpm,e);return(r=this.calibration)==null||r.apply(i,t),i}refreshTemps(e=!1){var h,d,f;const t=this.state;this.target=this.temperatureTarget((h=this.measureAir)==null?void 0:h.call(this),!0);const n=((d=this.thermal)==null?void 0:d.snapshot(this.target))??this.target;document.getElementById("room-value").textContent=t.ambient+" °C";const i=["cpu","gpu"].filter(g=>Number.isFinite(n[g])).map(g=>{const _=this.target[g]-n[g];return g.toUpperCase()+" "+n[g].toFixed(1)+" "+(Math.abs(_)<.1?"≈":_>0?"↗":"↘")+" "+this.target[g].toFixed(1)+" °C"});document.getElementById("thermal-forecast").textContent=i.join(" · "),this.stats=n;const r=(g,_)=>{document.getElementById(g).textContent=_},o=(n.delta>0?"+":"")+n.delta+" CFM";r("live-cpu",Math.round(n.cpu)+" °C"),r("live-gpu",n.gpu===null?"—":Math.round(n.gpu)+" °C"),e||(r("live-balance",n.balance+" · "+o),r("balance",n.balance+" · "+o),r("noise","Шум вентиляторов панелей ≈ "+(n.noise===null?"—":n.noise+" дБА")),document.getElementById("rpm").disabled=t.auto,document.getElementById("rpm").value=t.rpm,r("rpm-val",Math.round(t.rpm*100)+"%"),document.querySelectorAll(".fan-line").forEach(g=>g.updateSpeed()),document.getElementById("exhaust-cfm").textContent=n.exhaustCfm+" CFM",document.getElementById("cfm").textContent=n.intakeCfm+" CFM");const a=[["Воздух в корпусе",n.case,35,45],["Процессор",n.cpu,80,95],["Видеокарта",n.gpu,83,95],["Память",n.ram,65,85],["Накопитель",n.storage,65,80],["Вход CPU",n.cpuAir,40,55],["Вход GPU",n.gpuAir,40,55]],c=document.getElementById("temps");let l=0;for(const[g,_,m,p]of a){if(_===null)continue;const v=mv(_,m,p),x=c.children[l++]||document.createElement("div");x.className=`temp-row ${v}`;const y=Math.min(100,Math.max(4,_/100*100));if(x.parentElement){x.querySelector(".temp-label").textContent=g,x.querySelector(".temp-val").textContent=_.toFixed(1)+"°C",x.querySelector(".temp-fill").style.width=y+"%";continue}x.innerHTML=`
        <span class="temp-label">${g}</span>
        <div class="temp-bar"><div class="temp-fill" style="width:${y}%"></div></div>
        <span class="temp-val">${_.toFixed(1)}°C</span>`,c.appendChild(x)}for(;c.children.length>l;)c.lastElementChild.remove();if(document.getElementById("heatload").textContent=n.totalHeat+" Вт",(f=this.refreshComparison)==null||f.call(this),e)return;document.getElementById("psu-need").textContent=fs(t)+" Вт";const u=document.getElementById("warn-box");u.textContent="",u.style.display="none",n.coolerWeak&&(u.textContent="⚠ Кулер не справится с TDP процессора — троттлинг под нагрузкой.",u.style.display="block"),this.refreshPrices()}}var ju;const nn=(ju=window.frameElement)==null?void 0:ju.benchConfig;nn&&document.body.classList.add("test-view");const Bn=document.getElementById("viewport"),oi=new Ah({antialias:!0});oi.setPixelRatio(Math.min(devicePixelRatio,2));oi.setSize(Bn.clientWidth,Bn.clientHeight);Bn.appendChild(oi.domElement);const sn=new k_;sn.background=new we(1118742);sn.fog=new nc(1118742,14,30);const Kt=new Wt(45,Bn.clientWidth/Bn.clientHeight,.1,100);Kt.position.set(-8.8,2.45,4.65);const bt=new bv(Kt,oi.domElement);bt.enableDamping=!0;bt.dampingFactor=.04;bt.maxDistance=22;bt.minDistance=2.5;bt.target.set(0,.2,0);bt.autoRotateSpeed=2;bt.enablePan=!1;sn.add(new Ox(16777215,14147046,.95));sn.add(new Hx(12570856,.35));const ad=new pc(16777215,1.5);ad.position.set(-4,7,5);sn.add(ad);const cd=new pc(11062527,.8);cd.position.set(5,3,-6);sn.add(cd);const ld=new Hh(16777215,7,12,1.8);ld.position.set(-.4,.4,.3);sn.add(ld);const yc=new ev(24,24,3421758,2369069);yc.position.y=-3.4;sn.add(yc);const Be=new Uy(sn);let Ze=null,_i=!0,es=!0;bt.autoRotate=_i;let ce=null,Js=0,Br,Xu=0;function ao(s=!1,e=!1){var a,c,l;if(!Ze||Ze.revision!==Js)return;ce.measureAir=()=>Be.field?$h(Be.field,Be.heatSources,ce.state.ambient):null,e||(ce.updateCurve(),Eu(ce.state,{...ce.thermal.current,gpu:ce.state.gpu.fans?ce.thermal.current.gpu:null,case:((a=ce.stats)==null?void 0:a.case)??ce.state.ambient})),Be.rpmScale=ce.state.rpm;const t=vc(ce.state);(c=go(ce.state))!=null&&c.gpu&&(t.cpu+=t.gpu,t.gpu=0);for(const u of Ze.sources)u.tdp=t[u.component||"cpu"];const n={cpu:0,gpu:0},i=_o(Ze.caseDef,ce.state,ce.state.rpm),r=Ze.cpuMounts.map(u=>{const h=n[u.zone]++;return u.zone==="cpu"&&i.length?i[h]:xo(u,ce.state.internalFans[u.zone],h,ce.state.rpm)}),o=[...ys(ce.state.fanZones,Ze.caseDef,ce.state.rpm,ce.state.cooler,ce.state.vent),...r];o.forEach((u,h)=>Ze.fanGroups[h].applyFan(u)),Be.configure(Ze.caseDef,Ze.obstacles,Ze.heatSources,o,s,ce.state.sealed,ce.state.vent,e),Be.field.ambient=ce.state.ambient,s&&Be.setSurfaces(Ze.root),e||(l=ce.calibration)==null||l.select(o,Be.field),Be.field.onThermalStep=u=>{if(Ze.revision!==Js)return;const h=ce.measureAir(),d=ce.temperatureTarget(h,!1);ce.thermal.advance(d,h,ce.state.cooler.kind,u);const f=ce.state,g=rv(f.vent,Be.field,u*f.vent.rate);(Eu(f,{...ce.thermal.current,gpu:ce.state.gpu.fans?ce.thermal.current.gpu:null,case:h.case})||g)&&(ao(!1,!0),ce.ventChanged=!0)}}function Mc(){if(!Ze)return;const{w:s,h:e,d:t}=Ze.caseDef.size,n=Math.hypot(s,t),i=Math.tan($a.degToRad(Kt.fov*.5)),r=(e+1.6)/(2*i)+n*.44,o=n*.57/(i*Kt.aspect)+n*.24,a=Math.max(r,o);bt.maxDistance=Math.max(22,a*1.6),Kt.position.sub(bt.target).setLength(a).add(bt.target),bt.update()}async function qu(s=!1){if(!Be)return;const e=++Js,t=Ze==null?void 0:Ze.caseDef,n={...ce.state,vent:structuredClone(ce.state.vent),fanZones:structuredClone(ce.state.fanZones)},i=ce.CASES[n.caseId],r=await vy(i,n.fanZones,n.cooler,n.vent),o=await yy(r,i,n);if(e!==Js){Fu(r.group);return}Ze&&(sn.remove(Ze.root),Fu(Ze.root)),r.group.userData.caseId=n.caseId,yc.position.y=-i.size.h/2-.21,sn.add(r.group),Ze={sources:[...o,...r.obstacles.filter(l=>l.fins)],root:r.group,surfaces:r.surfaces,fanGroups:r.fanGroups,cpuMounts:r.cpuMounts,caseDef:i,obstacles:r.obstacles,heatSources:o,revision:e},ce.renderInternalFans(r.cpuMounts),Be.rpmScale=ce.state.rpm,(!s||!ce.thermal)&&(ce.thermal=new gv(n.ambient)),ao(!0),Yh(ce,Ze),ce.refreshTemps(),document.getElementById("case-desc").textContent=i.desc;const c=document.getElementById("case-link-row");i.link?(document.getElementById("case-link").href=i.link,c.hidden=!1):c.hidden=!0,bt.target.set(0,.2,0),t!==i&&Mc()}async function Qy(){const s=(nn==null?void 0:nn.catalog)??await By();if(ce=new Jy(s,n=>{var i,r,o;(i=ce.invalidateAnalysis)==null||i.call(ce),n==="ambient"&&Be.field?Be.field.ambient=ce.state.ambient:n==="fanTune"?ao():n==="rpm"?(ao(),ce.refreshTemps()):((r=ce.clearBalance)==null||r.call(ce),(o=ce.calibration)==null||o.suspend(),Br=qu(n==="fanZones"))}),nn){if(ce.state.testWatts=nn.watts,bt.autoRotate=!1,!od(ce,nn.record))throw Error("Деталь отсутствует в каталоге");await Br;const n=vc(ce.state);nn.ready({power:n,read:()=>ce.thermal.snapshot(ce.temperatureTarget(ce.measureAir(),!1)),step:()=>Be.advance(1/40),draw:i=>hd(i)});return}yv(ce),await qu();const e=Yy(ce,()=>ms(null));if(jy(ce,e,s),Rv(ce),Xy(ce,Be,async()=>(await Br,Ze)),eM(),s.meta){const n=Object.values(s.meta.counts||{}).reduce((i,r)=>i+r,0);document.querySelector(".nav-note").textContent=n.toLocaleString("ru-RU")+" комплектующих"}window.__READY=!0,(localStorage.getItem("debug")==="1"||new URLSearchParams(location.search).has("debug"))&&(window.__projectFan=n=>{const i=Ze.fanGroups[n].target.getWorldPosition(new P).project(Kt),r=oi.domElement.getBoundingClientRect();return[r.left+(i.x+1)*r.width/2,r.top+(1-i.y)*r.height/2]},window.__assembly=()=>Ze,window.__fans=()=>Ze.fanGroups,window.__buildState=async()=>(await Br,sn.children.filter(n=>n.userData.caseId).map(n=>n.userData.caseId)),window.__ui=ce,window.__airflow=Be,window.__view=(n,i,r,o=0,a=.2,c=0)=>{bt.autoRotate=!1,Kt.position.set(n,i,r),bt.target.set(o,a,c)})}Qy().catch(s=>{nn==null||nn.fail(s),console.error("Initialization failed:",s),document.querySelector(".nav-note").textContent="Ошибка загрузки каталога. Проверьте консоль."});document.getElementById("btn-flow").addEventListener("click",s=>{Be&&(Be.running=!Be.running,!Be.running&&ce&&ce.refreshTemps(!0),s.target.textContent=Be.running?"⏸ Пауза потока":"▶ Запустить поток")});document.getElementById("btn-rotate").addEventListener("click",s=>{_i=!_i,bt.autoRotate=_i,s.target.classList.toggle("active",_i)});document.getElementById("btn-rotate").classList.add("active");function ms(s){for(const e of document.querySelectorAll("[data-panel]")){const t=e.dataset.panel===s;document.getElementById(e.dataset.panel).hidden=!t,e.setAttribute("aria-expanded",String(t))}}for(const s of document.querySelectorAll("[data-panel]"))s.onclick=()=>ms(document.getElementById(s.dataset.panel).hidden?s.dataset.panel:null);for(const s of document.querySelectorAll(".dismiss"))s.onclick=()=>ms(null);document.getElementById("pick-case").onclick=()=>ce==null?void 0:ce.openPicker("caseId");document.getElementById("arrows").onclick=s=>{es=!es,s.currentTarget.setAttribute("aria-pressed",String(es)),document.getElementById("legend").hidden=!es};document.getElementById("particles").onclick=s=>{Be.points.visible=!Be.points.visible,Be.streaks.visible=Be.points.visible,s.currentTarget.setAttribute("aria-pressed",String(Be.points.visible))};document.getElementById("reset-view").onclick=()=>{_i&&document.getElementById("btn-rotate").click(),Kt.position.set(-8.8,2.45,4.65),bt.target.set(0,.2,0),Mc()};function eM(){const s=oi.domElement,e=new Qx;let t;const n=r=>{const o=s.getBoundingClientRect(),a=new ae((r.clientX-o.left)*2/o.width-1,1-(r.clientY-o.top)*2/o.height);e.setFromCamera(a,Kt);const c=e.intersectObjects(Ze.fanGroups.filter(l=>l.target.parent.visible).map(l=>l.target),!1)[0];return c&&Ze.fanGroups.find(l=>l.target===c.object)};fv(s,bt,Kt,ce,()=>Ze,n),i();function i(){const r=document.getElementById("move-fans");r.onchange=()=>{document.getElementById("pick-help").textContent=r.checked?"Перетащите вентилятор на +":"Нажмите на вентилятор в 3D",r.checked&&ms(null)}}ce.highlight=(r,o)=>{for(const a of Ze.fanGroups)a.highlight.visible=a.zone===r&&a.index===o},s.addEventListener("pointerdown",r=>{t=[r.clientX,r.clientY]}),s.addEventListener("pointermove",r=>{if(r.buttons)return;const o=n(r);s.style.cursor=o?"pointer":"grab",ce.highlight(o==null?void 0:o.zone,o==null?void 0:o.index)}),s.addEventListener("pointerleave",()=>ce.highlight()),s.addEventListener("click",r=>{if(!t||Math.hypot(r.clientX-t[0],r.clientY-t[1])>5)return;const o=n(r);if(Be.skins.visible&&document.getElementById("heat-mode").value==="surface"){Be.surfaceMap.pick(e),Be.lastMap=-1;return}if(!o)return;_i&&document.getElementById("btn-rotate").click(),ms("telemetry"),document.querySelector('[data-cool="'+(["cpu","gpu"].includes(o.zone)?"parts":"fans")+'"]').click();const a=document.querySelector(`[data-fan="${o.zone}-${o.index}"]`);a&&(document.querySelectorAll(".fan-line.selected").forEach(c=>c.classList.remove("selected")),a.classList.add("selected"),a.scrollIntoView({block:"center"}),a.querySelector("select").focus({preventScroll:!0}),ce.highlight(o.zone,o.index))})}document.getElementById("thermal").onclick=s=>{Be.heatMap.visible=!Be.heatMap.visible,s.currentTarget.setAttribute("aria-pressed",String(Be.heatMap.visible)),document.getElementById("heat-key").hidden=!Be.heatMap.visible};document.addEventListener("keydown",s=>{s.key==="Escape"&&(ce!=null&&ce.pickerEl.hidden)&&ms(null)},!0);const tM=new Vx;function ud(){requestAnimationFrame(ud);const s=Math.min(tM.getDelta(),.05);!document.getElementById("bench").open&&!(ce!=null&&ce.optimizing)&&hd(s)}function hd(s){var e;if(bt.update(),Ze&&Be){const t=Be.running?6*ce.state.rpm:0;for(const n of Ze.fanGroups)n.arrow.visible=es&&n.enabled,n.enabled!==!1&&(es&&n.updateDirection(Kt),n.blades.rotation.z=(n.blades.rotation.z+t*n.ratio*s*(n.reverseBlade?-1:1))%(2*Math.PI))}Be&&!nn&&(Be.update(s),Be.running&&Ze&&Ze.revision===Js&&(Xu+=s)>.4&&(Xu=0,ce.refreshTemps(!ce.ventChanged),ce.ventChanged=!1,(e=ce.updateDust)==null||e.call(ce)),ce&&Ze&&Be.mapHeat(ce.stats)),Ze&&Lv(Ze.root,Be,ce),oi.render(sn,Kt)}nn||ud();addEventListener("resize",()=>{Kt.aspect=Bn.clientWidth/Bn.clientHeight,Kt.updateProjectionMatrix(),oi.setSize(Bn.clientWidth,Bn.clientHeight),Mc()});
